import { auth } from "@/lib/auth";
import { fail, ok } from "@/lib/http";
import { resultService } from "@/lib/services/result-service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const { sessionId } = await params;
    const result = await resultService.getResult(sessionId);
    return ok(result);
  } catch (error) {
    return fail(error);
  }
}
