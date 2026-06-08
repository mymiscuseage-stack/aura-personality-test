import type { Answer, ResultProfile, ScoringRule } from "@prisma/client";
import type { CalculatedScore, ScoreBreakdown } from "@/lib/types/domain";

export type ScoringContext = {
  testSlug: string;
  answers: Answer[];
  rules: ScoringRule[];
  resultProfiles: ResultProfile[];
};

type DimensionScore = {
  label: string;
  score: number;
  max: number;
  percentage: number;
};

export class ScoringEngine {
  static calculate(context: ScoringContext): {
    calculatedScore: CalculatedScore;
    scoringBreakdown: ScoreBreakdown;
    resultProfile: ResultProfile | null;
  } {
    const { testSlug, answers, resultProfiles } = context;

    let dimensions: Record<string, number>;
    let profileCode: string;

    switch (testSlug) {
      case "mbti":
        ({ dimensions, profileCode } = this.scoreMBTI(answers));
        break;
      case "big5":
        ({ dimensions, profileCode } = this.scoreBigFive(answers));
        break;
      case "enneagram":
        ({ dimensions, profileCode } = this.scoreEnneagram(answers));
        break;
      case "strengths":
        ({ dimensions, profileCode } = this.scoreStrengths(answers));
        break;
      case "ikigai_career_map":
        ({ dimensions, profileCode } = this.scoreIkigai(answers));
        break;
      default:
        ({ dimensions, profileCode } = this.scoreDefault(answers));
    }

    const totalScore = Object.values(dimensions).reduce((s, v) => s + v, 0);
    const maxPossible = answers.length * 5; // max 5 per question
    const normalizedScore = maxPossible > 0 ? Math.round((totalScore / maxPossible) * 100) : 0;

    const scoringBreakdown: ScoreBreakdown = {
      dimensions,
      notes: [
        `Scored ${answers.length} answers for ${testSlug}`,
        `Profile determined: ${profileCode}`,
      ],
    };

    const calculatedScore: CalculatedScore = {
      totalScore,
      normalizedScore,
      profileCode,
    };

    const resultProfile =
      resultProfiles.find((p) => p.code === profileCode) ??
      resultProfiles[0] ??
      null;

    return { calculatedScore, scoringBreakdown, resultProfile };
  }

  // ── MBTI ──────────────────────────────────────────────
  // 4 dimensions: EI, SN, TF, JP
  // Each question maps to a dimension with direction (positive/negative)
  private static scoreMBTI(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const sums: Record<string, { score: number; count: number }> = {
      EI: { score: 0, count: 0 },
      SN: { score: 0, count: 0 },
      TF: { score: 0, count: 0 },
      JP: { score: 0, count: 0 },
    };

    for (const a of answers) {
      // questionId format: "mbtn-EI-1" or metadata contains dimension
      const dim = this.extractDimension(a.questionId) ?? "EI";
      const val = typeof a.answerValue === "number" ? a.answerValue : 3;
      if (sums[dim]) {
        sums[dim].score += val;
        sums[dim].count += 1;
      }
    }

    const dimensions: Record<string, number> = {};
    for (const [key, val] of Object.entries(sums)) {
      dimensions[key] = val.count > 0 ? Math.round((val.score / (val.count * 5)) * 100) : 50;
    }

    // Determine MBTI code
    const e = dimensions["EI"] ?? 50;
    const s = dimensions["SN"] ?? 50;
    const t = dimensions["TF"] ?? 50;
    const j = dimensions["JP"] ?? 50;

    const code = `${e >= 50 ? "E" : "I"}${s >= 50 ? "S" : "N"}${t >= 50 ? "T" : "F"}${j >= 50 ? "J" : "P"}_MBTI`;

    return { dimensions, profileCode: code };
  }

  // ── Big Five ──────────────────────────────────────────
  // 5 dimensions: OCEAN
  private static scoreBigFive(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const sums: Record<string, { score: number; count: number }> = {
      Openness: { score: 0, count: 0 },
      Conscientiousness: { score: 0, count: 0 },
      Extraversion: { score: 0, count: 0 },
      Agreeableness: { score: 0, count: 0 },
      Neuroticism: { score: 0, count: 0 },
    };

    for (const a of answers) {
      const dim = this.extractDimension(a.questionId) ?? "Openness";
      const val = typeof a.answerValue === "number" ? a.answerValue : 3;
      if (sums[dim]) {
        sums[dim].score += val;
        sums[dim].count += 1;
      }
    }

    const dimensions: Record<string, number> = {};
    for (const [key, val] of Object.entries(sums)) {
      dimensions[key] = val.count > 0 ? Math.round((val.score / (val.count * 5)) * 100) : 50;
    }

    // Profile code based on highest dimension
    const sorted = Object.entries(dimensions).sort((a, b) => b[1] - a[1]);
    const topDim = sorted[0]?.[0] ?? "Balanced";
    const code = `${topDim.toUpperCase().replace(/\s+/g, "_")}_BIG5`;

    return { dimensions, profileCode: code };
  }

  // ── Enneagram ─────────────────────────────────────────
  // 9 types, each question maps to a type
  private static scoreEnneagram(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const sums: Record<string, { score: number; count: number }> = {};
    for (let i = 1; i <= 9; i++) {
      sums[`Type${i}`] = { score: 0, count: 0 };
    }

    for (const a of answers) {
      const dim = this.extractDimension(a.questionId);
      const val = typeof a.answerValue === "number" ? a.answerValue : 3;
      if (dim && sums[dim]) {
        sums[dim].score += val;
        sums[dim].count += 1;
      }
    }

    const dimensions: Record<string, number> = {};
    for (const [key, val] of Object.entries(sums)) {
      dimensions[key] = val.count > 0 ? Math.round((val.score / (val.count * 5)) * 100) : 0;
    }

    const sorted = Object.entries(dimensions).sort((a, b) => b[1] - a[1]);
    const topType = sorted[0]?.[0] ?? "Type1";
    const code = `${topType.toUpperCase()}_ENNEAGRAM`;

    return { dimensions, profileCode: code };
  }

  // ── Strengths Assessment ──────────────────────────────
  private static scoreStrengths(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const sums: Record<string, { score: number; count: number }> = {
      Strategic: { score: 0, count: 0 },
      Executing: { score: 0, count: 0 },
      Influencing: { score: 0, count: 0 },
      Relationship: { score: 0, count: 0 },
    };

    for (const a of answers) {
      const dim = this.extractDimension(a.questionId) ?? "Strategic";
      const val = typeof a.answerValue === "number" ? a.answerValue : 3;
      if (sums[dim]) {
        sums[dim].score += val;
        sums[dim].count += 1;
      }
    }

    const dimensions: Record<string, number> = {};
    for (const [key, val] of Object.entries(sums)) {
      dimensions[key] = val.count > 0 ? Math.round((val.score / (val.count * 5)) * 100) : 50;
    }

    const sorted = Object.entries(dimensions).sort((a, b) => b[1] - a[1]);
    const code = `STRENGTHS_${(sorted[0]?.[0] ?? "BALANCED").toUpperCase()}`;

    return { dimensions, profileCode: code };
  }

  // ── Ikigai ────────────────────────────────────────────
  private static scoreIkigai(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const sums: Record<string, { score: number; count: number }> = {
      Passion: { score: 0, count: 0 },
      Mission: { score: 0, count: 0 },
      Vocation: { score: 0, count: 0 },
      Profession: { score: 0, count: 0 },
    };

    for (const a of answers) {
      const dim = this.extractDimension(a.questionId) ?? "Passion";
      const val = typeof a.answerValue === "number" ? a.answerValue : 3;
      if (sums[dim]) {
        sums[dim].score += val;
        sums[dim].count += 1;
      }
    }

    const dimensions: Record<string, number> = {};
    for (const [key, val] of Object.entries(sums)) {
      dimensions[key] = val.count > 0 ? Math.round((val.score / (val.count * 5)) * 100) : 50;
    }

    const sorted = Object.entries(dimensions).sort((a, b) => b[1] - a[1]);
    const code = `IKIGAI_${(sorted[0]?.[0] ?? "BALANCED").toUpperCase()}`;

    return { dimensions, profileCode: code };
  }

  // ── Default fallback ──────────────────────────────────
  private static scoreDefault(answers: Answer[]): {
    dimensions: Record<string, number>;
    profileCode: string;
  } {
    const total = answers.reduce((s, a) => s + (typeof a.answerValue === "number" ? a.answerValue : 3), 0);
    const avg = answers.length > 0 ? Math.round((total / (answers.length * 5)) * 100) : 50;

    return {
      dimensions: { overall: avg },
      profileCode: "DEFAULT_PROFILE",
    };
  }

  // ── Helpers ───────────────────────────────────────────
  private static extractDimension(questionId: string): string | null {
    // Expected formats: "mbti-EI-1", "big5-Openness-5", "enneagram-Type3-12"
    const parts = questionId.split("-");
    if (parts.length >= 2) {
      return parts[1]; // e.g. "EI", "Openness", "Type3"
    }
    return null;
  }
}
