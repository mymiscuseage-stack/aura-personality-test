import { auth } from "@/lib/auth";
import { fail, ok } from "@/lib/http";
import { resultService } from "@/lib/services/result-service";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }
    const results = await resultService.listResults(session.user.id);
    return ok(results);
  } catch (error) {
    return fail(error);
  }
}
