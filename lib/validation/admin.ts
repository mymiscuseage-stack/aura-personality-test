import { z } from "zod";

export const createVoucherSchema = z.object({
  code: z.string().min(4),
  accessType: z.enum(["SINGLE_TEST", "MONTHLY", "VOUCHER", "ADMIN_GRANT"]),
  maxUsage: z.number().int().positive(),
  validFrom: z.string().datetime(),
  validUntil: z.string().datetime(),
  isActive: z.boolean().default(true),
});
