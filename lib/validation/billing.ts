import { z } from "zod";

export const redeemVoucherSchema = z.object({
  code: z.string().min(3),
});

export const createPaymentSchema = z.object({
  productType: z.enum(["SINGLE_TEST", "MONTHLY_SUBSCRIPTION"]),
});

export const paymentWebhookSchema = z.object({
  externalReference: z.string().min(1),
  status: z.enum(["PENDING", "PAID", "FAILED", "EXPIRED", "REFUNDED"]),
  payload: z.record(z.string(), z.unknown()),
});
