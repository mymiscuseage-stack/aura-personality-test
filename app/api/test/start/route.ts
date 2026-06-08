import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { testService } from "@/lib/services/test-service";
import { startTestSchema } from "@/lib/validation/test";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, startTestSchema);
    const testSession = await testService.startSession(session.user.id, body);
    return ok(testSession, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
