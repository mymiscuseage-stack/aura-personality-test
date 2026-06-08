import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { testService } from "@/lib/services/test-service";
import { submitAnswerSchema } from "@/lib/validation/test";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, submitAnswerSchema);
    const answer = await testService.submitAnswer(body);
    return ok(answer);
  } catch (error) {
    return fail(error);
  }
}
