export type ScoreBreakdown = {
  dimensions: Record<string, number>;
  notes: string[];
};

export type CalculatedScore = {
  totalScore: number;
  normalizedScore: number;
  profileCode: string;
};

export type InterpretationPayload = {
  testSlug: string;
  language?: string;
  userProfile: {
    id: string;
    name?: string | null;
    email?: string | null;
  };
  rawAnswers: Array<{
    questionId: string;
    answerValue: unknown;
    answerText?: string | null;
  }>;
  calculatedScore: CalculatedScore;
  resultProfile: {
    code: string;
    title: string;
    summary?: string | null;
  };
  scoringBreakdown: ScoreBreakdown;
};

export type InterpretationResult = {
  executiveSummary: string;
  personalityProfile: string;
  strengths: string[];
  weaknesses: string[];
  blindSpots: string[];
  leadershipInsight: string;
  teamworkInsight: string;
  growthRoadmap: string[];
  recommendedActionPlan: string[];
};

export type PdfResultPayload = {
  sessionId: string;
  generatedAt: string;
  executiveSummary?: string | null;
  scoreBreakdown: ScoreBreakdown;
  interpretation: InterpretationResult;
};
