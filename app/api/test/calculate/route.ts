import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { testService } from "@/lib/services/test-service";
import { calculateResultSchema } from "@/lib/validation/test";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, calculateResultSchema);
    const result = await testService.calculateSession(body);
    return ok(result);
  } catch (error) {
    return fail(error);
  }
}
