import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { resultService } from "@/lib/services/result-service";
import { resultPdfSchema } from "@/lib/validation/result";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, resultPdfSchema);
    const pdf = await resultService.generatePdf(body.sessionId);
    return ok(pdf);
  } catch (error) {
    return fail(error);
  }
}
