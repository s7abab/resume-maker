"use client";

import { useState } from "react";
import { useResumeStore } from "@/lib/store/resumeStore";
import { analyzeKeywords, extractSkillsFromJobDescription } from "@/lib/utils/keywordAnalyzer";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import { Search, CheckCircle2, XCircle, Lightbulb } from "lucide-react";

export default function KeywordSuggestions() {
  const { currentResume } = useResumeStore();
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<ReturnType<typeof analyzeKeywords> | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleAnalyze = () => {
    if (!currentResume || !jobDescription.trim()) {
      return;
    }

    // Build resume text
    const resumeText = [
      currentResume.summary,
      ...currentResume.workExperience.flatMap((exp) => [
        exp.position,
        exp.company,
        ...exp.responsibilities,
        ...(exp.achievements || []),
      ]),
      ...currentResume.education.map((edu) => `${edu.degree} ${edu.field}`),
      ...currentResume.skills.map((s) => s.name),
      ...currentResume.projects.map((p) => `${p.name} ${p.description}`),
    ].join(" ");

    const result = analyzeKeywords(resumeText, jobDescription);
    setAnalysis(result);
    setShowResults(true);
  };

  const extractedSkills = jobDescription
    ? extractSkillsFromJobDescription(jobDescription)
    : [];

  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Search size={20} />
        Keyword Analyzer
      </h3>

      <div className="mb-4">
        <Textarea
          label="Paste Job Description"
          value={jobDescription}
          onChange={(e) => {
            setJobDescription(e.target.value);
            setShowResults(false);
          }}
          placeholder="Paste the job description here to analyze keyword matching..."
          rows={6}
        />
      </div>

      <Button onClick={handleAnalyze} className="w-full mb-4" disabled={!jobDescription.trim()}>
        Analyze Keywords
      </Button>

      {extractedSkills.length > 0 && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Lightbulb size={16} />
            Detected Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {extractedSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {showResults && analysis && (
        <div className="space-y-4 border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Match Score</span>
            <div
              className={`text-2xl font-bold ${
                analysis.matchPercentage >= 70
                  ? "text-green-600"
                  : analysis.matchPercentage >= 50
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {analysis.matchPercentage}%
            </div>
          </div>

          {analysis.matchedKeywords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Matched Keywords ({analysis.matchedKeywords.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.matchedKeywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {analysis.missingKeywords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                <XCircle size={16} className="text-red-600" />
                Missing Keywords ({analysis.missingKeywords.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.missingKeywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {analysis.suggestions.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Lightbulb size={16} />
                Suggestions
              </h4>
              <ul className="space-y-1">
                {analysis.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

