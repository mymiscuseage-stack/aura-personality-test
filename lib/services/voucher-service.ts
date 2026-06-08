import { VoucherStatus } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { accessService } from "@/lib/services/access-service";

export class VoucherService {
  async redeem(userId: string, code: string) {
    const now = new Date();
    const voucher = await prisma.voucher.findUnique({
      where: { code }
    });

    if (!voucher) {
      throw new Error("Voucher not found.");
    }

    if (voucher.status !== VoucherStatus.ACTIVE) {
      throw new Error("Voucher is not active.");
    }

    if (voucher.validFrom > now || voucher.validUntil < now) {
      throw new Error("Voucher is outside its validity window.");
    }

    if (voucher.usedCount >= voucher.maxUsage) {
      throw new Error("Voucher usage quota has been exhausted.");
    }

    const accessPassData = accessService.buildVoucherAccess({
      userId,
      sourceLabel: `Voucher:${voucher.code}`,
      type: voucher.accessType
    });

    return prisma.$transaction(async (tx) => {
      const accessPass = await tx.accessPass.create({
        data: accessPassData
      });

      const redemption = await tx.voucherRedemption.create({
        data: {
          voucherId: voucher.id,
          userId,
          accessPassId: accessPass.id
        }
      });

      await tx.voucher.update({
        where: { id: voucher.id },
        data: {
          usedCount: { increment: 1 }
        }
      });

      return { accessPass, redemption };
    });
  }
}

export const voucherService = new VoucherService();
