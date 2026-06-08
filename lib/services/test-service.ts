import { TestSessionStatus } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { accessService } from "@/lib/services/access-service";
import { ScoringEngine } from "@/lib/services/scoring/scoring-engine";
import type { StartTestInput, SubmitAnswerInput, CalculateResultInput } from "@/lib/types/schemas";

export class TestService {
  async startSession(userId: string, input: StartTestInput) {
    const test = await prisma.test.findFirst({
      where: { slug: input.testSlug, isActive: true },
    });

    if (!test) {
      throw new Error("Test not found or inactive.");
    }

    const accessPass = await accessService.ensureUserHasAccess(userId);

    return prisma.testSession.create({
      data: {
        userId,
        testId: test.id,
        accessPassId: accessPass.id,
        status: TestSessionStatus.IN_PROGRESS,
      },
    });
  }

  async submitAnswer(input: SubmitAnswerInput) {
    return prisma.answer.upsert({
      where: {
        sessionId_questionId: {
          sessionId: input.sessionId,
          questionId: input.questionId,
        },
      },
      update: {
        answerValue: input.answerValue,
        answerText: input.answerText,
      },
      create: {
        sessionId: input.sessionId,
        questionId: input.questionId,
        answerValue: input.answerValue,
        answerText: input.answerText,
      },
    });
  }

  async calculateSession(input: CalculateResultInput) {
    const session = await prisma.testSession.findUnique({
      where: { id: input.sessionId },
      include: {
        answers: true,
        test: {
          include: {
            scoringRules: { where: { isActive: true } },
            resultProfiles: true,
          },
        },
      },
    });

    if (!session) {
      throw new Error("Session not found.");
    }

    const { calculatedScore, scoringBreakdown, resultProfile } =
      ScoringEngine.calculate({
        testSlug: session.test.slug,
        answers: session.answers,
        rules: session.test.scoringRules,
        resultProfiles: session.test.resultProfiles,
      });

    return prisma.testSession.update({
      where: { id: input.sessionId },
      data: {
        status: TestSessionStatus.SCORED,
        rawScore: calculatedScore,
        scoringBreakdown,
        resultProfileId: resultProfile?.id,
      },
      include: {
        user: true,
        answers: true,
        resultProfile: true,
      },
    });
  }
}

export const testService = new TestService();
