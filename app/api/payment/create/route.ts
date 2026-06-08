import { PaymentProductType } from "@prisma/client";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { fail, ok, parseJson } from "@/lib/http";
import { paymentService } from "@/lib/services/payment/payment-service";
import { createPaymentSchema } from "@/lib/validation/billing";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return fail("Unauthorized", 401);
    }

    const body = await parseJson(request, createPaymentSchema);
    const paymentIntent = await paymentService.createPayment({
      userId: session.user.id,
      productType: body.productType as PaymentProductType
    });

    const payment = await prisma.payment.create({
      data: {
        userId: session.user.id,
        provider: paymentIntent.provider,
        externalReference: paymentIntent.externalReference,
        amount: paymentService.getCatalog(body.productType as PaymentProductType).amount,
        productType: body.productType as PaymentProductType,
        status: paymentIntent.status,
        expiresAt: paymentIntent.expiresAt,
        rawResponse: paymentIntent.rawResponse as never
      }
    });

    return ok({ payment, paymentIntent }, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
