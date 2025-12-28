import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import type { Resume } from "@/lib/types/resume";

export async function exportToDOCX(resume: Resume): Promise<void> {
  const children: Paragraph[] = [];

  // Header
  children.push(
    new Paragraph({
      text: `${resume.personalInfo.firstName} ${resume.personalInfo.lastName}`,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    })
  );

  // Contact Information
  const contactInfo = [
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location,
  ]
    .filter(Boolean)
    .join(" | ");

  children.push(
    new Paragraph({
      text: contactInfo,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  // Optional links
  const links = [
    resume.personalInfo.linkedIn,
    resume.personalInfo.portfolio,
    resume.personalInfo.github,
  ]
    .filter(Boolean);

  if (links.length > 0) {
    children.push(
      new Paragraph({
        text: links.join(" | "),
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
      })
    );
  }

  // Professional Summary
  if (resume.summary) {
    children.push(
      new Paragraph({
        text: "PROFESSIONAL SUMMARY",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    children.push(
      new Paragraph({
        text: resume.summary,
        spacing: { after: 400 },
      })
    );
  }

  // Work Experience
  if (resume.workExperience.length > 0) {
    children.push(
      new Paragraph({
        text: "WORK EXPERIENCE",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    resume.workExperience.forEach((exp) => {
      children.push(
        new Paragraph({
          text: exp.position,
          spacing: { after: 100 },
        })
      );

      children.push(
        new Paragraph({
          text: `${exp.company} | ${exp.startDate} - ${exp.current ? "Present" : exp.endDate}`,
          spacing: { after: 200 },
        })
      );

      exp.responsibilities.forEach((resp) => {
        children.push(
          new Paragraph({
            text: `• ${resp}`,
            indent: { left: 400 },
            spacing: { after: 100 },
          })
        );
      });

      if (exp.achievements && exp.achievements.length > 0) {
        children.push(
          new Paragraph({
            text: "Key Achievements:",
            spacing: { before: 200, after: 100 },
          })
        );

        exp.achievements.forEach((ach) => {
          children.push(
            new Paragraph({
              text: `• ${ach}`,
              indent: { left: 400 },
              spacing: { after: 100 },
            })
          );
        });
      }

      children.push(
        new Paragraph({
          text: "",
          spacing: { after: 200 },
        })
      );
    });
  }

  // Education
  if (resume.education.length > 0) {
    children.push(
      new Paragraph({
        text: "EDUCATION",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    resume.education.forEach((edu) => {
      children.push(
        new Paragraph({
          text: `${edu.degree} in ${edu.field}`,
          spacing: { after: 100 },
        })
      );

      children.push(
        new Paragraph({
          text: `${edu.institution} | ${edu.startDate} - ${edu.endDate}`,
          spacing: { after: 200 },
        })
      );

      if (edu.gpa) {
        children.push(
          new Paragraph({
            text: `GPA: ${edu.gpa}`,
            spacing: { after: 200 },
          })
        );
      }

      if (edu.honors && edu.honors.length > 0) {
        children.push(
          new Paragraph({
            text: `Honors: ${edu.honors.join(", ")}`,
            spacing: { after: 200 },
          })
        );
      }
    });
  }

  // Skills
  if (resume.skills.length > 0) {
    children.push(
      new Paragraph({
        text: "SKILLS",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    const skillsByCategory = resume.skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill.name);
      return acc;
    }, {} as Record<string, string[]>);

    Object.entries(skillsByCategory).forEach(([category, skills]) => {
      children.push(
        new Paragraph({
          text: `${category.charAt(0).toUpperCase() + category.slice(1)}: ${skills.join(", ")}`,
          spacing: { after: 100 },
        })
      );
    });
  }

  // Certifications
  if (resume.certifications.length > 0) {
    children.push(
      new Paragraph({
        text: "CERTIFICATIONS",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    resume.certifications.forEach((cert) => {
      const certText = [
        cert.name,
        cert.issuer,
        cert.date,
        cert.credentialId ? `Credential ID: ${cert.credentialId}` : "",
      ]
        .filter(Boolean)
        .join(" - ");

      children.push(
        new Paragraph({
          text: certText,
          spacing: { after: 100 },
        })
      );
    });
  }

  // Projects
  if (resume.projects.length > 0) {
    children.push(
      new Paragraph({
        text: "PROJECTS",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    resume.projects.forEach((project) => {
      children.push(
        new Paragraph({
          text: project.name,
          spacing: { after: 100 },
        })
      );

      children.push(
        new Paragraph({
          text: project.description,
          spacing: { after: 100 },
        })
      );

      if (project.technologies.length > 0) {
        children.push(
          new Paragraph({
            text: `Technologies: ${project.technologies.join(", ")}`,
            spacing: { after: 200 },
          })
        );
      }
    });
  }

  // Awards
  if (resume.awards.length > 0) {
    children.push(
      new Paragraph({
        text: "AWARDS & ACHIEVEMENTS",
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 200 },
      })
    );

    resume.awards.forEach((award) => {
      const awardText = [
        award.title,
        award.issuer,
        award.date,
      ]
        .filter(Boolean)
        .join(" - ");

      children.push(
        new Paragraph({
          text: awardText,
          spacing: { after: 100 },
        })
      );

      if (award.description) {
        children.push(
          new Paragraph({
            text: award.description,
            spacing: { after: 200 },
          })
        );
      }
    });
  }

  const doc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const filename = `${resume.personalInfo.firstName}_${resume.personalInfo.lastName}_Resume.docx`;
  saveAs(blob, filename);
}

