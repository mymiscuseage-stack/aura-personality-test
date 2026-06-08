import { AccessStatus } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { fail, ok, parseJson } from "@/lib/http";
import { paymentService } from "@/lib/services/payment/payment-service";
import { paymentWebhookSchema } from "@/lib/validation/billing";

export async function POST(request: Request) {
  try {
    const body = await parseJson(request, paymentWebhookSchema);
    const webhook = await paymentService.handleWebhook(body);

    const payment = await prisma.payment.update({
      where: { externalReference: webhook.externalReference },
      data: {
        status: webhook.status,
        rawWebhook: webhook.rawWebhook as never,
        paidAt: webhook.status === "PAID" ? new Date() : undefined
      }
    });

    if (webhook.status === "PAID") {
      const catalog = paymentService.getCatalog(payment.productType);

      await prisma.accessPass.create({
        data: {
          userId: payment.userId,
          paymentId: payment.id,
          type: catalog.accessType,
          status: AccessStatus.ACTIVE,
          sourceLabel: `Payment:${payment.externalReference}`,
          startsAt: new Date(),
          expiresAt: catalog.durationDays
            ? new Date(Date.now() + catalog.durationDays * 24 * 60 * 60 * 1000)
            : null,
          remainingUses: catalog.remainingUses ?? null
        }
      });
    }

    return ok({ payment });
  } catch (error) {
    return fail(error);
  }
}
