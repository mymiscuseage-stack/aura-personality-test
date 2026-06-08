import { auth } from "@/lib/auth";
import { fail, ok, parseJson } from "@/lib/http";
import { voucherService } from "@/lib/services/voucher-service";
import { redeemVoucherSchema } from "@/lib/validation/billing";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, redeemVoucherSchema);
    const redeemed = await voucherService.redeem(session.user.id, body.code);
    return ok(redeemed, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
