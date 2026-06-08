import { auth } from "@/lib/auth";
import { fail, ok } from "@/lib/http";
import { resultService } from "@/lib/services/result-service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }
    const { id } = await params;
    const result = await resultService.getResultById(id);
    if (!result) {
      return fail("Result not found", 404);
    }
    return ok(result);
  } catch (error) {
    return fail(error);
  }
}
