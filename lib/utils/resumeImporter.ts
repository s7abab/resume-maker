import type { Resume, PersonalInfo, WorkExperience, Education, Skill } from "@/lib/types/resume";

export interface ImportResult {
  success: boolean;
  resume?: Resume;
  error?: string;
}

// Basic PDF text extraction (simplified - in production, use pdf-parse or pdfjs-dist)
export async function importFromPDF(file: File): Promise<ImportResult> {
  try {
    // This is a simplified version. In production, you'd use pdf-parse or pdfjs-dist
    // For now, we'll return an error suggesting manual entry
    return {
      success: false,
      error: "PDF import requires additional setup. Please use DOCX import or enter your information manually.",
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to import PDF. Please try again or enter information manually.",
    };
  }
}

// DOCX import using mammoth
export async function importFromDOCX(file: File): Promise<ImportResult> {
  try {
    const mammoth = await import("mammoth");
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    const text = result.value;

    // Parse the text and extract resume information
    const resume = parseResumeText(text);

    return {
      success: true,
      resume,
    };
  } catch (error) {
    console.error("Error importing DOCX:", error);
    return {
      success: false,
      error: "Failed to import DOCX file. Please check the file format and try again.",
    };
  }
}

function parseResumeText(text: string): Resume {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  
  // Extract personal info (first few lines usually contain name and contact)
  const personalInfo = extractPersonalInfo(lines);
  
  // Extract sections
  const summary = extractSection(lines, ["summary", "professional summary", "objective"]);
  const workExperience = extractWorkExperience(lines);
  const education = extractEducation(lines);
  const skills = extractSkills(lines);
  
  const now = new Date().toISOString();
  
  return {
    id: `resume-${Date.now()}`,
    name: "Imported Resume",
    personalInfo,
    summary: summary || "",
    workExperience,
    education,
    skills,
    certifications: [],
    projects: [],
    awards: [],
    createdAt: now,
    updatedAt: now,
  };
}

function extractPersonalInfo(lines: string[]): PersonalInfo {
  const personalInfo: PersonalInfo = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
  };

  // First line is usually the name
  if (lines.length > 0) {
    const nameParts = lines[0].split(" ");
    personalInfo.firstName = nameParts[0] || "";
    personalInfo.lastName = nameParts.slice(1).join(" ") || "";
  }

  // Look for email, phone, location in first few lines
  const contactLines = lines.slice(1, 5).join(" ");
  
  // Extract email
  const emailMatch = contactLines.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
  if (emailMatch) {
    personalInfo.email = emailMatch[0];
  }

  // Extract phone
  const phoneMatch = contactLines.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  if (phoneMatch) {
    personalInfo.phone = phoneMatch[0];
  }

  // Extract location (city, state pattern)
  const locationMatch = contactLines.match(/([A-Z][a-z]+,\s*[A-Z]{2})/);
  if (locationMatch) {
    personalInfo.location = locationMatch[0];
  }

  return personalInfo;
}

function extractSection(lines: string[], sectionNames: string[]): string | null {
  let sectionStart = -1;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    if (sectionNames.some((name) => line.includes(name))) {
      sectionStart = i + 1;
      break;
    }
  }

  if (sectionStart === -1) return null;

  const sectionLines: string[] = [];
  for (let i = sectionStart; i < lines.length; i++) {
    if (lines[i].match(/^[A-Z\s]+$/) && lines[i].length > 3) {
      // Likely a new section header
      break;
    }
    sectionLines.push(lines[i]);
  }

  return sectionLines.join(" ").trim() || null;
}

function extractWorkExperience(lines: string[]): WorkExperience[] {
  const experiences: WorkExperience[] = [];
  let inExperienceSection = false;
  let currentExp: Partial<WorkExperience> | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();

    if (line.includes("work experience") || line.includes("employment") || line.includes("experience")) {
      inExperienceSection = true;
      continue;
    }

    if (inExperienceSection) {
      // Check if this is a new position (usually has company/position pattern)
      if (line.match(/\d{4}|\d{1,2}\/\d{4}/) && currentExp) {
        // Date found, likely end of current experience
        if (currentExp.position && currentExp.company) {
          experiences.push({
            id: `exp-${Date.now()}-${experiences.length}`,
            company: currentExp.company,
            position: currentExp.position,
            startDate: currentExp.startDate || "",
            endDate: currentExp.endDate || "",
            current: currentExp.current || false,
            responsibilities: currentExp.responsibilities || [],
          } as WorkExperience);
        }
        currentExp = null;
      }

      // Try to extract position and company
      if (!currentExp && line.length > 5 && !line.startsWith("•") && !line.startsWith("-")) {
        const parts = lines[i].split("|");
        if (parts.length >= 2) {
          currentExp = {
            position: parts[0].trim(),
            company: parts[1].trim(),
            responsibilities: [],
          };
        }
      }

      // Extract responsibilities (bullet points)
      if (line.startsWith("•") || line.startsWith("-")) {
        if (currentExp) {
          if (!currentExp.responsibilities) {
            currentExp.responsibilities = [];
          }
          currentExp.responsibilities.push(lines[i].replace(/^[•\-]\s*/, ""));
        }
      }
    }
  }

  // Add last experience if exists
  if (currentExp && currentExp.position && currentExp.company) {
    experiences.push({
      id: `exp-${Date.now()}-${experiences.length}`,
      company: currentExp.company,
      position: currentExp.position,
      startDate: currentExp.startDate || "",
      endDate: currentExp.endDate || "",
      current: currentExp.current || false,
      responsibilities: currentExp.responsibilities || [],
    } as WorkExperience);
  }

  return experiences;
}

function extractEducation(lines: string[]): Education[] {
  const education: Education[] = [];
  let inEducationSection = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();

    if (line.includes("education")) {
      inEducationSection = true;
      continue;
    }

    if (inEducationSection) {
      // Look for degree patterns
      if (line.match(/\b(bachelor|master|phd|doctorate|associate|diploma)\b/i)) {
        const fullLine = lines[i];
        const parts = fullLine.split("|");
        
        if (parts.length >= 2) {
          const degreeParts = parts[0].split("in");
          education.push({
            id: `edu-${Date.now()}-${education.length}`,
            degree: degreeParts[0]?.trim() || "",
            field: degreeParts[1]?.trim() || "",
            institution: parts[1]?.trim() || "",
            startDate: "",
            endDate: "",
          });
        }
      }
    }
  }

  return education;
}

function extractSkills(lines: string[]): Skill[] {
  const skills: Skill[] = [];
  let inSkillsSection = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();

    if (line.includes("skill")) {
      inSkillsSection = true;
      continue;
    }

    if (inSkillsSection) {
      // Extract skills (usually comma-separated or bullet points)
      const skillText = lines[i];
      const skillList = skillText
        .split(/[,•\-]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 2);

      skillList.forEach((skillName) => {
        skills.push({
          id: `skill-${Date.now()}-${skills.length}`,
          name: skillName,
          category: "technical",
        });
      });

      // Stop if we hit another section
      if (skillText.match(/^[A-Z\s]+$/) && skillText.length > 3) {
        break;
      }
    }
  }

  return skills;
}

