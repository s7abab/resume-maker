"use client";

import type { Resume, TemplateId } from "@/lib/types/resume";
import ClassicTemplate from "./ClassicTemplate";
import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "./MinimalTemplate";

interface TemplateRendererProps {
  resume: Resume;
  templateId: TemplateId;
}

export default function TemplateRenderer({ resume, templateId }: TemplateRendererProps) {
  switch (templateId) {
    case "classic":
      return <ClassicTemplate resume={resume} />;
    case "modern":
      return <ModernTemplate resume={resume} />;
    case "minimal":
      return <MinimalTemplate resume={resume} />;
    case "chronological":
      return <ClassicTemplate resume={resume} />;
    case "functional":
      return <ModernTemplate resume={resume} />;
    default:
      return <ClassicTemplate resume={resume} />;
  }
}

