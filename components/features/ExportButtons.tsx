"use client";

import { useRef, useState } from "react";
import { useResumeStore } from "@/lib/store/resumeStore";
import { exportToPDF, exportToPDFText } from "@/lib/utils/pdfExporter";
import { exportToDOCX } from "@/lib/utils/docxExporter";
import Button from "@/components/ui/Button";
import { Download, FileText } from "lucide-react";
import toast from "react-hot-toast";
import TemplateRenderer from "@/components/templates/TemplateRenderer";

export default function ExportButtons() {
  const { currentResume, selectedTemplate } = useResumeStore();
  const [isExporting, setIsExporting] = useState(false);
  const templateRef = useRef<HTMLDivElement>(null);

  const handlePDFExport = async () => {
    if (!currentResume) {
      toast.error("No resume to export");
      return;
    }

    setIsExporting(true);
    try {
      // Try to use the preview element if available
      const previewElement = document.querySelector('[data-resume-preview]') as HTMLElement;
      
      if (previewElement) {
        try {
          await exportToPDF(currentResume, previewElement);
          toast.success("PDF exported successfully!");
          setIsExporting(false);
          return;
        } catch (error) {
          console.warn("Canvas export failed, falling back to text export:", error);
        }
      }
      
      // Fallback to text-based PDF (more ATS-friendly)
      exportToPDFText(currentResume);
      toast.success("PDF exported successfully!");
    } catch (error) {
      toast.error("Failed to export PDF. Please try again.");
      console.error("PDF export error:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDOCXExport = async () => {
    if (!currentResume) {
      toast.error("No resume to export");
      return;
    }

    try {
      await exportToDOCX(currentResume);
      toast.success("DOCX exported successfully!");
    } catch (error) {
      toast.error("Failed to export DOCX");
      console.error(error);
    }
  };

  if (!currentResume) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <Button 
          onClick={handlePDFExport} 
          className="flex-1" 
          variant="primary"
          disabled={isExporting}
        >
          <Download size={16} className="mr-2" />
          {isExporting ? "Exporting..." : "Export PDF"}
        </Button>
        <Button onClick={handleDOCXExport} className="flex-1" variant="secondary">
          <FileText size={16} className="mr-2" />
          Export DOCX
        </Button>
      </div>

      <p className="text-xs text-gray-500 text-center">
        PDF and DOCX formats are optimized for ATS systems
      </p>
    </div>
  );
}

