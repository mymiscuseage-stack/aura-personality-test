import { AiLogType } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { fail, ok, parseJson } from "@/lib/http";
import { aiInterpretationService } from "@/lib/services/ai/ai-interpretation-service";
import { followUpSchema } from "@/lib/validation/result";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, followUpSchema);
    const result = await prisma.testResult.findUnique({
      where: { sessionId: body.sessionId },
      include: { session: { include: { resultProfile: true } } },
    });

    if (!result) {
      return fail("Result not found.", 404);
    }

    const followUp = await aiInterpretationService.followUp({
      sessionId: body.sessionId,
      question: body.question,
      contextSummary:
        result.executiveSummary ?? result.personalityProfile ?? "No summary available.",
    });

    await prisma.aiLog.create({
      data: aiInterpretationService.createAiLogData({
        userId: session.user.id,
        sessionId: body.sessionId,
        type: AiLogType.FOLLOW_UP,
        requestPayload: body as never,
        responsePayload: followUp.raw as never,
        model: followUp.model,
        provider: followUp.provider,
        status: "SUCCESS",
      }),
    });

    return ok(followUp);
  } catch (error) {
    return fail(error);
  }
}
