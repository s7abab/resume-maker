import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import type { Resume } from "@/lib/types/resume";

export async function exportToPDF(resume: Resume, templateElement: HTMLElement): Promise<void> {
  try {
    // Wait a bit to ensure rendering is complete
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Create canvas from the template element
    const canvas = await html2canvas(templateElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      allowTaint: true,
      windowWidth: templateElement.scrollWidth,
      windowHeight: templateElement.scrollHeight,
    });

    // Calculate PDF dimensions (A4: 210mm x 297mm)
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const pdf = new jsPDF("p", "mm", "a4");
    
    // Handle multi-page if content is too tall
    const maxHeight = 297; // A4 height in mm
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= maxHeight;

    // Add additional pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= maxHeight;
    }

    // Generate filename
    const firstName = resume.personalInfo.firstName || "Resume";
    const lastName = resume.personalInfo.lastName || "";
    const filename = `${firstName}${lastName ? "_" + lastName : ""}_Resume.pdf`;

    // Save PDF
    pdf.save(filename);
  } catch (error) {
    console.error("Error exporting to PDF:", error);
    throw new Error("Failed to export PDF. Please try again.");
  }
}

export function exportToPDFText(resume: Resume): void {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;
  const lineHeight = 7;
  const fontSize = 11;

  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.text(
    `${resume.personalInfo.firstName} ${resume.personalInfo.lastName}`,
    margin,
    yPosition
  );
  yPosition += lineHeight;

  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  const contactInfo = [
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location,
  ]
    .filter(Boolean)
    .join(" | ");
  pdf.text(contactInfo, margin, yPosition);
  yPosition += lineHeight * 1.5;

  // Professional Summary
  if (resume.summary) {
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.text("PROFESSIONAL SUMMARY", margin, yPosition);
    yPosition += lineHeight;

    pdf.setFontSize(fontSize);
    pdf.setFont("helvetica", "normal");
    const summaryLines = pdf.splitTextToSize(resume.summary, pageWidth - 2 * margin);
    summaryLines.forEach((line: string) => {
      if (yPosition > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }
      pdf.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
    yPosition += lineHeight * 0.5;
  }

  // Work Experience
  if (resume.workExperience.length > 0) {
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.text("WORK EXPERIENCE", margin, yPosition);
    yPosition += lineHeight;

    resume.workExperience.forEach((exp) => {
      if (yPosition > pageHeight - margin - 20) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.setFontSize(fontSize);
      pdf.setFont("helvetica", "bold");
      pdf.text(exp.position, margin, yPosition);
      yPosition += lineHeight;

      pdf.setFont("helvetica", "normal");
      pdf.text(
        `${exp.company} | ${exp.startDate} - ${exp.current ? "Present" : exp.endDate}`,
        margin,
        yPosition
      );
      yPosition += lineHeight;

      exp.responsibilities.forEach((resp) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        const lines = pdf.splitTextToSize(`• ${resp}`, pageWidth - 2 * margin);
        lines.forEach((line: string) => {
          pdf.text(line, margin + 5, yPosition);
          yPosition += lineHeight;
        });
      });
      yPosition += lineHeight * 0.5;
    });
  }

  // Education
  if (resume.education.length > 0) {
    if (yPosition > pageHeight - margin - 20) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.text("EDUCATION", margin, yPosition);
    yPosition += lineHeight;

    resume.education.forEach((edu) => {
      if (yPosition > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.setFontSize(fontSize);
      pdf.setFont("helvetica", "bold");
      pdf.text(`${edu.degree} in ${edu.field}`, margin, yPosition);
      yPosition += lineHeight;

      pdf.setFont("helvetica", "normal");
      pdf.text(
        `${edu.institution} | ${edu.startDate} - ${edu.endDate}`,
        margin,
        yPosition
      );
      yPosition += lineHeight * 1.5;
    });
  }

  // Skills
  if (resume.skills.length > 0) {
    if (yPosition > pageHeight - margin - 20) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.text("SKILLS", margin, yPosition);
    yPosition += lineHeight;

    pdf.setFontSize(fontSize);
    pdf.setFont("helvetica", "normal");
    const skillsText = resume.skills.map((s) => s.name).join(", ");
    const skillsLines = pdf.splitTextToSize(skillsText, pageWidth - 2 * margin);
    skillsLines.forEach((line: string) => {
      if (yPosition > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }
      pdf.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
  }

  const firstName = resume.personalInfo.firstName || "Resume";
  const lastName = resume.personalInfo.lastName || "";
  const filename = `${firstName}${lastName ? "_" + lastName : ""}_Resume.pdf`;
  pdf.save(filename);
}

