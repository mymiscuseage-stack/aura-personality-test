import { AiLogType, TestSessionStatus } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { aiInterpretationService } from "@/lib/services/ai/ai-interpretation-service";
import { pdfService } from "@/lib/services/pdf/pdf-service";

export class ResultService {
  async generateResult(sessionId: string) {
    const session = await prisma.testSession.findUnique({
      where: { id: sessionId },
      include: {
        user: true,
        answers: true,
        resultProfile: true
      }
    });

    if (!session || !session.rawScore || !session.scoringBreakdown || !session.resultProfile) {
      throw new Error("Session is not ready for result generation.");
    }

    const interpretation = await aiInterpretationService.interpret({
      testSlug: "assessment",
      language: "en",
      userProfile: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email
      },
      rawAnswers: session.answers.map((answer) => ({
        questionId: answer.questionId,
        answerValue: answer.answerValue,
        answerText: answer.answerText
      })),
      calculatedScore: session.rawScore as never,
      resultProfile: {
        code: session.resultProfile.code,
        title: session.resultProfile.title,
        summary: session.resultProfile.summary
      },
      scoringBreakdown: session.scoringBreakdown as never
    });

    const result = await prisma.testResult.upsert({
      where: { sessionId },
      update: {
        calculatedScore: session.rawScore,
        scoringBreakdown: session.scoringBreakdown,
        executiveSummary: interpretation.content.executiveSummary,
        personalityProfile: interpretation.content.personalityProfile,
        strengths: interpretation.content.strengths,
        weaknesses: interpretation.content.weaknesses,
        blindSpots: interpretation.content.blindSpots,
        leadershipInsight: interpretation.content.leadershipInsight,
        teamworkInsight: interpretation.content.teamworkInsight,
        growthRoadmap: interpretation.content.growthRoadmap,
        actionPlan: interpretation.content.recommendedActionPlan
      },
      create: {
        sessionId,
        resultProfileId: session.resultProfile.id,
        calculatedScore: session.rawScore,
        scoringBreakdown: session.scoringBreakdown,
        executiveSummary: interpretation.content.executiveSummary,
        personalityProfile: interpretation.content.personalityProfile,
        strengths: interpretation.content.strengths,
        weaknesses: interpretation.content.weaknesses,
        blindSpots: interpretation.content.blindSpots,
        leadershipInsight: interpretation.content.leadershipInsight,
        teamworkInsight: interpretation.content.teamworkInsight,
        growthRoadmap: interpretation.content.growthRoadmap,
        actionPlan: interpretation.content.recommendedActionPlan
      }
    });

    await prisma.aiLog.create({
      data: aiInterpretationService.createAiLogData({
        userId: session.userId,
        sessionId,
        type: AiLogType.RESULT_INTERPRETATION,
        requestPayload: {
          sessionId,
          rawScore: session.rawScore,
          scoringBreakdown: session.scoringBreakdown
        },
        responsePayload: interpretation.raw as never,
        model: interpretation.model,
        provider: interpretation.provider,
        status: "SUCCESS"
      })
    });

    await prisma.testSession.update({
      where: { id: sessionId },
      data: {
        status: TestSessionStatus.RESULT_GENERATED,
        resultGeneratedAt: new Date()
      }
    });

    return result;
  }

  async getResult(sessionId: string) {
    return prisma.testResult.findUnique({
      where: { sessionId },
      include: {
        session: {
          include: {
            resultProfile: true
          }
        },
        resultProfile: true
      }
    });
  }

  async listResults(userId: string) {
    return prisma.testResult.findMany({
      where: { session: { userId } },
      orderBy: { createdAt: "desc" },
      include: {
        resultProfile: true,
        session: { include: { test: true } },
      },
    });
  }

  async getResultById(id: string) {
    return prisma.testResult.findUnique({
      where: { id },
      include: {
        resultProfile: true,
        session: { include: { test: true } },
      },
    });
  }

  async generatePdf(sessionId: string) {
    const result = await this.getResult(sessionId);

    if (!result) {
      throw new Error("Result not found.");
    }

    const pdf = await pdfService.generateResultPdf({
      sessionId,
      generatedAt: new Date().toISOString(),
      executiveSummary: result.executiveSummary,
      scoreBreakdown: result.scoringBreakdown as never,
      interpretation: {
        executiveSummary: result.executiveSummary ?? "",
        personalityProfile: result.personalityProfile ?? "",
        strengths: (result.strengths as string[] | null) ?? [],
        weaknesses: (result.weaknesses as string[] | null) ?? [],
        blindSpots: (result.blindSpots as string[] | null) ?? [],
        leadershipInsight: result.leadershipInsight ?? "",
        teamworkInsight: result.teamworkInsight ?? "",
        growthRoadmap: (result.growthRoadmap as string[] | null) ?? [],
        recommendedActionPlan: (result.actionPlan as string[] | null) ?? []
      }
    });

    await prisma.pdfExport.create({
      data: {
        userId: result.session.userId,
        sessionId,
        status: "GENERATED",
        storagePath: pdf.storagePath,
        payload: pdf,
        generatedAt: new Date()
      }
    });

    return pdf;
  }
}

export const resultService = new ResultService();
