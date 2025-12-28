"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { calculateATSScore } from "@/lib/utils/atsScorer";
import { useEffect, useState } from "react";
import type { ATSScore } from "@/lib/types/resume";
import Card from "@/components/ui/Card";
import { AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";

export default function ATSScoreCard() {
  const { currentResume } = useResumeStore();
  const [score, setScore] = useState<ATSScore | null>(null);

  useEffect(() => {
    if (currentResume) {
      setScore(calculateATSScore(currentResume));
    }
  }, [currentResume]);

  if (!currentResume || !score) {
    return null;
  }

  const getScoreColor = (value: number, max: number) => {
    const percentage = (value / max) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getOverallColor = () => {
    if (score.total >= 80) return "text-green-600";
    if (score.total >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card className="mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp size={20} />
          ATS Compatibility Score
        </h3>
        <div className={`text-3xl font-bold ${getOverallColor()}`}>
          {score.total}/100
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm">Formatting</span>
          <span className={`text-sm font-semibold ${getScoreColor(score.formatting, 20)}`}>
            {score.formatting}/20
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Section Completeness</span>
          <span className={`text-sm font-semibold ${getScoreColor(score.sectionCompleteness, 25)}`}>
            {score.sectionCompleteness}/25
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Keyword Density</span>
          <span className={`text-sm font-semibold ${getScoreColor(score.keywordDensity, 20)}`}>
            {score.keywordDensity}/20
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Contact Information</span>
          <span className={`text-sm font-semibold ${getScoreColor(score.contactInfo, 10)}`}>
            {score.contactInfo}/10
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Date Formats</span>
          <span className={`text-sm font-semibold ${getScoreColor(score.dateFormats, 10)}`}>
            {score.dateFormats}/10
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">File Format</span>
          <span className="text-sm font-semibold text-green-600">
            {score.fileFormat}/15
          </span>
        </div>
      </div>

      {score.suggestions.length > 0 && (
        <div className="border-t border-gray-200 pt-4 mt-4">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <AlertCircle size={16} />
            Improvement Suggestions
          </h4>
          <ul className="space-y-1">
            {score.suggestions.map((suggestion, idx) => (
              <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {score.total >= 80 && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-2">
          <CheckCircle2 size={16} className="text-green-600" />
          <span className="text-sm text-green-800">
            Excellent! Your resume is highly ATS-friendly.
          </span>
        </div>
      )}
    </Card>
  );
}

