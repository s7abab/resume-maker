"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import TemplateRenderer from "@/components/templates/TemplateRenderer";

export default function PreviewPanel() {
  const { currentResume, selectedTemplate } = useResumeStore();

  if (!currentResume) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No resume loaded. Create a new resume to see preview.</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto bg-gray-100 p-4">
      <div className="bg-white shadow-lg min-h-full" data-resume-preview>
        <TemplateRenderer resume={currentResume} templateId={selectedTemplate} />
      </div>
    </div>
  );
}

