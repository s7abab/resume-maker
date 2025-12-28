"use client";

import { useState } from "react";
import ResumeEditor from "@/components/editor/ResumeEditor";
import TemplateSelector from "@/components/templates/TemplateSelector";
import ATSScoreCard from "@/components/features/ATSScoreCard";
import KeywordSuggestions from "@/components/features/KeywordSuggestions";
import ExportButtons from "@/components/features/ExportButtons";
import ImportDialog from "@/components/features/ImportDialog";
import Button from "@/components/ui/Button";
import { useResumeStore } from "@/lib/store/resumeStore";
import { FileText, Upload, Download, Settings } from "lucide-react";

export default function Home() {
  const { currentResume, createNewResume } = useResumeStore();
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-600 flex items-center gap-2">
            <FileText size={24} className="sm:w-7 sm:h-7" />
            <span className="hidden sm:inline">ATS Resume Maker</span>
            <span className="sm:hidden">ATS Resume</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowImportDialog(true)}
            className="flex-1 sm:flex-initial"
          >
            <Upload size={16} className="mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Import</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSidebar(!showSidebar)}
            className="flex-1 sm:flex-initial"
          >
            <Settings size={16} className="mr-1 sm:mr-2" />
            <span className="hidden sm:inline">{showSidebar ? "Hide Tools" : "Show Tools"}</span>
            <span className="sm:hidden">Tools</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Editor */}
        <div className="flex-1 min-w-0">
          <ResumeEditor />
        </div>

        {/* Sidebar with Tools */}
        {showSidebar && (
          <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white overflow-y-auto p-4 space-y-4">
            <TemplateSelector />
            
            <ATSScoreCard />
            
            <KeywordSuggestions />
            
            <div className="border-t border-gray-200 pt-4">
              <ExportButtons />
            </div>
          </div>
        )}
      </div>

      {/* Import Dialog */}
      <ImportDialog
        isOpen={showImportDialog}
        onClose={() => setShowImportDialog(false)}
      />
    </div>
  );
}

