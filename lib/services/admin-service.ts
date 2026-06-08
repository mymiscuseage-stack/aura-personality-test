import { VoucherStatus } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import type { CreateVoucherInput } from "@/lib/types/schemas";

export class AdminService {
  getUsers() {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  getResults() {
    return prisma.testResult.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        session: { include: { user: true, test: true } },
        resultProfile: true,
      },
    });
  }

  getPayments() {
    return prisma.payment.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: true,
        accessPasses: true,
      },
    });
  }

  getLogs() {
    return prisma.aiLog.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: true, session: true },
    });
  }

  createVoucher(input: CreateVoucherInput) {
    return prisma.voucher.create({
      data: {
        code: input.code,
        accessType: input.accessType,
        maxUsage: input.maxUsage,
        validFrom: new Date(input.validFrom),
        validUntil: new Date(input.validUntil),
        status: input.isActive ? VoucherStatus.ACTIVE : VoucherStatus.INACTIVE,
      },
    });
  }
}

export const adminService = new AdminService();
