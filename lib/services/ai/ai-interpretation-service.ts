import type { AiLog, Prisma } from "@prisma/client";
import type {
  InterpretationPayload,
  InterpretationResult,
} from "@/lib/types/domain";

type AiClientResponse = {
  model: string;
  provider: string;
  content: InterpretationResult;
  raw: unknown;
};

export interface AiProviderClient {
  generateInterpretation(payload: InterpretationPayload): Promise<AiClientResponse>;
  answerFollowUp(input: {
    sessionId: string;
    question: string;
    contextSummary: string;
  }): Promise<{ answer: string; model: string; provider: string; raw: unknown }>;
}

// ── OpenRouter AI Adapter ────────────────────────────────────────
export class OpenRouterAiClient implements AiProviderClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY ?? "";
    this.baseUrl = "https://openrouter.ai/api/v1";
    this.model =
      process.env.OPENROUTER_MODEL ?? "openrouter/owl-alpha";
  }

  async generateInterpretation(
    payload: InterpretationPayload
  ): Promise<AiClientResponse> {
    if (!this.apiKey) {
      return this.stubInterpretation(payload);
    }

    const systemPrompt = `You are a professional personality assessment interpreter. Based on the assessment results below, provide a comprehensive interpretation in the requested language.

Assessment: ${payload.testSlug}
Profile: ${payload.resultProfile.title}
Score: ${payload.calculatedScore.totalScore}
Breakdown: ${JSON.stringify(payload.scoringBreakdown)}

Respond in this exact JSON format (no markdown, no code blocks):
{
  "executiveSummary": "One paragraph summary of the personality profile",
  "personalityProfile": "Detailed personality description (3-4 paragraphs)",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "blindSpots": ["blind spot 1", "blind spot 2"],
  "leadershipInsight": "Leadership style and recommendations",
  "teamworkInsight": "Team collaboration style",
  "growthRoadmap": ["step 1", "step 2", "step 3"],
  "recommendedActionPlan": ["action 1", "action 2", "action 3"]
}`;

    const userPrompt = `Please interpret this assessment result. User requested language: ${payload.language ?? "en"}`;

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
          "X-Title": "Aura Personality Test",
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(`OpenRouter error: ${JSON.stringify(data)}`);
      }

      const content = data.choices?.[0]?.message?.content ?? "";
      const parsed = this.safeParseInterpretation(content);

      return {
        model: data.model ?? this.model,
        provider: "openrouter",
        content: parsed,
        raw: data,
      };
    } catch (error) {
      console.error("OpenRouter AI error:", error);
      return this.stubInterpretation(payload);
    }
  }

  async answerFollowUp(input: {
    sessionId: string;
    question: string;
    contextSummary: string;
  }) {
    if (!this.apiKey) {
      return this.stubFollowUp(input);
    }

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
          "X-Title": "Aura Personality Test",
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: "system",
              content: `You are a personality assessment advisor. Based on the following assessment summary, answer the user's question insightfully.\n\nAssessment Summary: ${input.contextSummary}`,
            },
            { role: "user", content: input.question },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(`OpenRouter error: ${JSON.stringify(data)}`);
      }

      return {
        answer: data.choices?.[0]?.message?.content ?? "Unable to generate response.",
        model: data.model ?? this.model,
        provider: "openrouter",
        raw: data,
      };
    } catch (error) {
      console.error("OpenRouter follow-up error:", error);
      return this.stubFollowUp(input);
    }
  }

  private safeParseInterpretation(content: string): InterpretationResult {
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]) as InterpretationResult;
      }
    } catch {
      // If parsing fails, build from content
    }

    // Fallback: build interpretation from raw text
    return {
      executiveSummary: content.slice(0, 300),
      personalityProfile: content,
      strengths: ["Analysis based on assessment data"],
      weaknesses: ["Further assessment recommended"],
      blindSpots: ["Requires professional interpretation"],
      leadershipInsight: "Leadership insights available after full interpretation.",
      teamworkInsight: "Teamwork dynamics based on personality profile.",
      growthRoadmap: ["Complete assessment", "Review results", "Plan development"],
      recommendedActionPlan: ["Consult with advisor", "Take follow-up assessment"],
    };
  }

  private stubInterpretation(payload: InterpretationPayload): AiClientResponse {
    return {
      model: "stub-model",
      provider: "stub",
      content: {
        executiveSummary: `Profile ${payload.resultProfile.title} with baseline score ${payload.calculatedScore.totalScore}.`,
        personalityProfile:
          "Interpretation placeholder. Configure OPENROUTER_API_KEY to enable AI interpretation.",
        strengths: ["Structured thinking", "Consistency"],
        weaknesses: ["Over-analysis"],
        blindSpots: ["May miss context outside current scoring model"],
        leadershipInsight: "Leadership insight placeholder.",
        teamworkInsight: "Teamwork insight placeholder.",
        growthRoadmap: ["Connect OpenRouter API", "Review tone with product owner"],
        recommendedActionPlan: ["Configure AI provider", "Test interpretation quality"],
      },
      raw: { stub: true, payload },
    };
  }

  private stubFollowUp(input: {
    sessionId: string;
    question: string;
    contextSummary: string;
  }) {
    return {
      answer: `Follow-up placeholder for session ${input.sessionId}: ${input.question}. Configure OPENROUTER_API_KEY to enable AI responses.`,
      model: "stub-model",
      provider: "stub",
      raw: input,
    };
  }
}

// ── Stub Adapter (fallback) ──────────────────────────────────────
export class StubAiProviderClient implements AiProviderClient {
  async generateInterpretation(
    payload: InterpretationPayload
  ): Promise<AiClientResponse> {
    return {
      model: "stub-model",
      provider: "stub",
      content: {
        executiveSummary: `Profile ${payload.resultProfile.title} with score ${payload.calculatedScore.totalScore}.`,
        personalityProfile: "Stub interpretation. Configure OPENROUTER_API_KEY.",
        strengths: ["Stub strength"],
        weaknesses: ["Stub weakness"],
        blindSpots: ["Stub blind spot"],
        leadershipInsight: "Stub leadership insight.",
        teamworkInsight: "Stub teamwork insight.",
        growthRoadmap: ["Configure AI"],
        recommendedActionPlan: ["Add API key"],
      },
      raw: { stub: true, payload },
    };
  }

  async answerFollowUp(input: {
    sessionId: string;
    question: string;
    contextSummary: string;
  }) {
    return {
      answer: `Stub follow-up for: ${input.question}`,
      model: "stub-model",
      provider: "stub",
      raw: input,
    };
  }
}

// ── AI Interpretation Service ────────────────────────────────────
export class AiInterpretationService {
  constructor(private readonly client: AiProviderClient) {}

  async interpret(payload: InterpretationPayload) {
    return this.client.generateInterpretation(payload);
  }

  async followUp(input: {
    sessionId: string;
    question: string;
    contextSummary: string;
  }) {
    return this.client.answerFollowUp(input);
  }

  createAiLogData(input: {
    userId: string;
    sessionId: string;
    type: AiLog["type"];
    requestPayload: Prisma.InputJsonValue;
    responsePayload?: Prisma.InputJsonValue;
    model: string;
    provider: string;
    status: string;
  }) {
    return input;
  }
}

// Default: use OpenRouter (falls back to stub if not configured)
export const aiInterpretationService = new AiInterpretationService(
  new OpenRouterAiClient()
);
