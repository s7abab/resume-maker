"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import type { Template, TemplateId } from "@/lib/types/resume";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";

const templates: Template[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional single-column format, maximum ATS compatibility",
    preview: "Traditional layout with clear sections",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Clean two-column layout with sidebar",
    preview: "Modern design with organized sections",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Ultra-simple format, best for ATS parsing",
    preview: "Minimalist design, maximum compatibility",
  },
];

export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResumeStore();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Choose Template</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelectedTemplate(template.id)}
            className={`relative border-2 rounded-lg p-4 text-left transition-all ${
              selectedTemplate === template.id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            {selectedTemplate === template.id && (
              <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                <Check size={16} />
              </div>
            )}
            <h4 className="font-semibold mb-1">{template.name}</h4>
            <p className="text-xs text-gray-600 mb-2">{template.description}</p>
            <p className="text-xs text-gray-500">{template.preview}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

