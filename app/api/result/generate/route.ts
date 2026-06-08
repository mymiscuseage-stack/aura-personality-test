import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { resultService } from "@/lib/services/result-service";
import { generateResultSchema } from "@/lib/validation/result";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, generateResultSchema);
    const result = await resultService.generateResult(body.sessionId);
    return ok(result);
  } catch (error) {
    return fail(error);
  }
}
