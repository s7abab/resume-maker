export interface KeywordAnalysis {
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  matchPercentage: number;
}

export function analyzeKeywords(
  resumeText: string,
  jobDescription: string
): KeywordAnalysis {
  // Normalize text
  const normalize = (text: string): string[] => {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length > 3); // Filter out short words
  };

  const resumeWords = normalize(resumeText);
  const jobWords = normalize(jobDescription);

  // Extract keywords from job description (words that appear multiple times or are important)
  const jobWordCounts = new Map<string, number>();
  jobWords.forEach((word) => {
    jobWordCounts.set(word, (jobWordCounts.get(word) || 0) + 1);
  });

  // Get important keywords (appear 2+ times or are technical terms)
  const importantKeywords = Array.from(jobWordCounts.entries())
    .filter(([word, count]) => count >= 2 || isTechnicalTerm(word))
    .map(([word]) => word)
    .filter((word) => word.length > 4); // Focus on meaningful words

  // Create sets for comparison
  const resumeWordSet = new Set(resumeWords);
  const importantKeywordSet = new Set(importantKeywords);

  // Find matched and missing keywords
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  importantKeywordSet.forEach((keyword) => {
    // Check for exact match or partial match
    const isMatched = resumeWordSet.has(keyword) ||
      Array.from(resumeWordSet).some((resumeWord) =>
        resumeWord.includes(keyword) || keyword.includes(resumeWord)
      );

    if (isMatched) {
      matchedKeywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  // Calculate match percentage
  const matchPercentage =
    importantKeywords.length > 0
      ? Math.round((matchedKeywords.length / importantKeywords.length) * 100)
      : 0;

  // Generate suggestions
  const suggestions: string[] = [];
  
  if (missingKeywords.length > 0) {
    const topMissing = missingKeywords.slice(0, 10);
    suggestions.push(
      `Consider adding these keywords: ${topMissing.join(", ")}`
    );
  }

  if (matchPercentage < 50) {
    suggestions.push(
      "Your resume has low keyword match. Review the job description and incorporate relevant terms naturally."
    );
  } else if (matchPercentage < 70) {
    suggestions.push(
      "Good keyword match. Consider adding a few more relevant terms to improve your score."
    );
  } else {
    suggestions.push(
      "Excellent keyword match! Your resume aligns well with the job description."
    );
  }

  // Check for action verbs
  const actionVerbs = [
    "developed",
    "implemented",
    "managed",
    "led",
    "created",
    "designed",
    "improved",
    "optimized",
    "achieved",
    "collaborated",
    "analyzed",
    "executed",
  ];

  const hasActionVerbs = actionVerbs.some((verb) =>
    resumeWordSet.has(verb)
  );

  if (!hasActionVerbs) {
    suggestions.push(
      "Use more action verbs (e.g., developed, implemented, managed, led) to make your resume more impactful."
    );
  }

  return {
    matchedKeywords: matchedKeywords.slice(0, 20), // Limit to top 20
    missingKeywords: missingKeywords.slice(0, 20), // Limit to top 20
    suggestions,
    matchPercentage,
  };
}

function isTechnicalTerm(word: string): boolean {
  const technicalTerms = [
    "javascript",
    "python",
    "java",
    "react",
    "node",
    "sql",
    "api",
    "aws",
    "docker",
    "kubernetes",
    "agile",
    "scrum",
    "devops",
    "ci/cd",
    "machine learning",
    "data science",
    "cloud",
    "database",
    "framework",
    "architecture",
  ];

  return technicalTerms.some((term) =>
    word.includes(term) || term.includes(word)
  );
}

export function extractSkillsFromJobDescription(jobDescription: string): string[] {
  const skillPatterns = [
    /\b(javascript|js|typescript|ts|python|java|c\+\+|c#|php|ruby|go|rust|swift|kotlin)\b/gi,
    /\b(react|vue|angular|svelte|next\.js|nuxt)\b/gi,
    /\b(node\.js|express|django|flask|spring|laravel|rails)\b/gi,
    /\b(sql|mysql|postgresql|mongodb|redis|elasticsearch)\b/gi,
    /\b(aws|azure|gcp|docker|kubernetes|terraform)\b/gi,
    /\b(agile|scrum|kanban|devops|ci\/cd)\b/gi,
    /\b(html|css|sass|less|tailwind|bootstrap)\b/gi,
    /\b(git|github|gitlab|jenkins|circleci)\b/gi,
  ];

  const skills = new Set<string>();

  skillPatterns.forEach((pattern) => {
    const matches = jobDescription.match(pattern);
    if (matches) {
      matches.forEach((match) => skills.add(match.toLowerCase()));
    }
  });

  return Array.from(skills);
}

