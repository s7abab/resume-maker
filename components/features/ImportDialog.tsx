"use client";

import { useState, useRef } from "react";
import { useResumeStore } from "@/lib/store/resumeStore";
import { importFromPDF, importFromDOCX } from "@/lib/utils/resumeImporter";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Upload, FileText, X } from "lucide-react";
import toast from "react-hot-toast";

interface ImportDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ImportDialog({ isOpen, onClose }: ImportDialogProps) {
  const { setCurrentResume, saveResume } = useResumeStore();
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);

    try {
      let result;
      
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        result = await importFromPDF(file);
      } else if (
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        file.name.endsWith(".docx")
      ) {
        result = await importFromDOCX(file);
      } else {
        toast.error("Unsupported file format. Please use PDF or DOCX.");
        setIsLoading(false);
        return;
      }

      if (result.success && result.resume) {
        setCurrentResume(result.resume);
        saveResume();
        toast.success("Resume imported successfully! Please review and edit as needed.");
        onClose();
      } else {
        toast.error(result.error || "Failed to import resume");
      }
    } catch (error) {
      console.error("Import error:", error);
      toast.error("An error occurred while importing the resume");
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Import Resume</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Import your existing resume from a PDF or DOCX file. The import will attempt to extract
            your information, but you may need to review and edit it.
          </p>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload size={32} className="mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600 mb-2">
              Drag and drop a file here, or click to select
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
              disabled={isLoading}
            />
            <label htmlFor="file-upload">
              <Button
                as="span"
                variant="outline"
                disabled={isLoading}
                className="cursor-pointer"
              >
                {isLoading ? "Importing..." : "Select File"}
              </Button>
            </label>
          </div>

          <div className="text-xs text-gray-500 space-y-1">
            <p className="flex items-center gap-2">
              <FileText size={14} />
              Supported formats: PDF, DOCX
            </p>
            <p className="text-yellow-600">
              Note: Import accuracy may vary. Please review imported data carefully.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

