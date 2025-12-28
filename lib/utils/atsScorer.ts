import type { Resume, ATSScore } from "@/lib/types/resume";

export function calculateATSScore(resume: Resume): ATSScore {
  const suggestions: string[] = [];
  let formatting = 0;
  let sectionCompleteness = 0;
  let keywordDensity = 0;
  let contactInfo = 0;
  let dateFormats = 0;
  let fileFormat = 15; // Always full points for exportable format

  // Formatting Score (20 points)
  // Check for standard fonts (Arial, Times New Roman, Calibri)
  // This is handled by templates, so give full points
  formatting = 20;

  // Section Completeness (25 points)
  const requiredSections = {
    personalInfo: resume.personalInfo.firstName && resume.personalInfo.lastName ? 1 : 0,
    summary: resume.summary.length > 0 ? 1 : 0,
    workExperience: resume.workExperience.length > 0 ? 1 : 0,
    education: resume.education.length > 0 ? 1 : 0,
    skills: resume.skills.length > 0 ? 1 : 0,
  };

  const completedSections = Object.values(requiredSections).reduce((sum, val) => sum + val, 0);
  sectionCompleteness = Math.round((completedSections / 5) * 25);

  if (!requiredSections.personalInfo) {
    suggestions.push("Add your first and last name");
  }
  if (!requiredSections.summary) {
    suggestions.push("Add a professional summary");
  }
  if (!requiredSections.workExperience) {
    suggestions.push("Add at least one work experience");
  }
  if (!requiredSections.education) {
    suggestions.push("Add your education information");
  }
  if (!requiredSections.skills) {
    suggestions.push("Add your skills");
  }

  // Contact Information (10 points)
  const contactFields = {
    email: resume.personalInfo.email ? 1 : 0,
    phone: resume.personalInfo.phone ? 1 : 0,
    location: resume.personalInfo.location ? 1 : 0,
  };

  const contactCount = Object.values(contactFields).reduce((sum, val) => sum + val, 0);
  contactInfo = Math.round((contactCount / 3) * 10);

  if (!contactFields.email) {
    suggestions.push("Add your email address");
  }
  if (!contactFields.phone) {
    suggestions.push("Add your phone number");
  }
  if (!contactFields.location) {
    suggestions.push("Add your location");
  }

  // Date Formats (10 points)
  const dateRegex = /^(0[1-9]|1[0-2])\/\d{4}$|^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}$/i;
  let validDates = 0;
  let totalDates = 0;

  resume.workExperience.forEach((exp) => {
    totalDates += 2;
    if (dateRegex.test(exp.startDate)) validDates++;
    if (exp.endDate && dateRegex.test(exp.endDate)) validDates++;
  });

  resume.education.forEach((edu) => {
    totalDates += 2;
    if (dateRegex.test(edu.startDate)) validDates++;
    if (dateRegex.test(edu.endDate)) validDates++;
  });

  if (totalDates > 0) {
    dateFormats = Math.round((validDates / totalDates) * 10);
  } else {
    dateFormats = 0;
    suggestions.push("Use consistent date formats (MM/YYYY or Month YYYY)");
  }

  if (dateFormats < 10 && totalDates > 0) {
    suggestions.push("Ensure all dates follow MM/YYYY or Month YYYY format");
  }

  // Keyword Density (20 points)
  // Basic keyword analysis - check for common professional terms
  const resumeText = [
    resume.summary,
    ...resume.workExperience.flatMap((exp) => [
      exp.position,
      exp.company,
      ...exp.responsibilities,
      ...(exp.achievements || []),
    ]),
    ...resume.education.map((edu) => `${edu.degree} ${edu.field}`),
    ...resume.skills.map((s) => s.name),
  ]
    .join(" ")
    .toLowerCase();

  const commonKeywords = [
    "lead",
    "manage",
    "develop",
    "implement",
    "analyze",
    "design",
    "collaborate",
    "improve",
    "optimize",
    "achieve",
    "experience",
    "skills",
    "project",
    "team",
    "client",
  ];

  const foundKeywords = commonKeywords.filter((keyword) =>
    resumeText.includes(keyword)
  ).length;

  keywordDensity = Math.min(20, Math.round((foundKeywords / commonKeywords.length) * 20));

  if (keywordDensity < 15) {
    suggestions.push("Add more action verbs and professional keywords to improve ATS matching");
  }

  // Additional checks
  if (resume.workExperience.length === 0 && resume.education.length === 0) {
    suggestions.push("Add work experience or education to improve your resume");
  }

  if (resume.skills.length < 5) {
    suggestions.push("Add more skills (aim for at least 5-10 relevant skills)");
  }

  const total = formatting + sectionCompleteness + keywordDensity + contactInfo + dateFormats + fileFormat;

  return {
    total,
    formatting,
    sectionCompleteness,
    keywordDensity,
    contactInfo,
    dateFormats,
    fileFormat,
    suggestions,
  };
}

