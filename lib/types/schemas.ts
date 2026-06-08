/**
 * Generated types from Zod schemas.
 * Always derive service params from these types to ensure type safety.
 */
import { z } from "zod";

// ===== Auth =====
export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

// ===== Test =====
export const startTestSchema = z.object({
  testSlug: z.string().min(1),
});

export const submitAnswerSchema = z.object({
  sessionId: z.string().min(1),
  questionId: z.string().min(1),
  answerValue: z.union([z.string(), z.number(), z.boolean()]),
  answerText: z.string().optional(),
});

export const calculateResultSchema = z.object({
  sessionId: z.string().min(1),
});

// ===== Admin =====
export const createVoucherSchema = z.object({
  code: z.string().min(4),
  accessType: z.enum(["SINGLE_TEST", "MONTHLY", "VOUCHER", "ADMIN_GRANT"]),
  maxUsage: z.number().int().positive(),
  validFrom: z.string().datetime(),
  validUntil: z.string().datetime(),
  isActive: z.boolean().default(true),
});

// ===== Billing =====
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

// ===== Result =====
export const generateResultSchema = z.object({
  sessionId: z.string().min(1),
});

export const resultPdfSchema = z.object({
  sessionId: z.string().min(1),
});

export const followUpSchema = z.object({
  sessionId: z.string().min(1),
  question: z.string().min(2),
});

// ===== Derived types for service consumption =====
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type StartTestInput = z.infer<typeof startTestSchema>;
export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>;
export type CalculateResultInput = z.infer<typeof calculateResultSchema>;
export type CreateVoucherInput = z.infer<typeof createVoucherSchema>;
export type RedeemVoucherInput = z.infer<typeof redeemVoucherSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type PaymentWebhookInput = z.infer<typeof paymentWebhookSchema>;
export type GenerateResultInput = z.infer<typeof generateResultSchema>;
export type ResultPdfInput = z.infer<typeof resultPdfSchema>;
export type FollowUpInput = z.infer<typeof followUpSchema>;
