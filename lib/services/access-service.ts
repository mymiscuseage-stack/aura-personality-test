import { AccessStatus, AccessType } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";

export class AccessService {
  async getActivePass(userId: string) {
    const now = new Date();

    return prisma.accessPass.findFirst({
      where: {
        userId,
        status: AccessStatus.ACTIVE,
        startsAt: { lte: now },
        AND: [
          {
            OR: [{ expiresAt: null }, { expiresAt: { gte: now } }]
          },
          {
            OR: [{ remainingUses: null }, { remainingUses: { gt: 0 } }]
          }
        ],
      },
      orderBy: [{ expiresAt: "asc" }, { createdAt: "asc" }]
    });
  }

  async ensureUserHasAccess(userId: string) {
    const pass = await this.getActivePass(userId);
    if (!pass) {
      throw new Error("Active access pass is required to start a test.");
    }
    return pass;
  }

  buildVoucherAccess(input: {
    userId: string;
    sourceLabel: string;
    type: AccessType;
  }) {
    const now = new Date();
    return {
      userId: input.userId,
      sourceLabel: input.sourceLabel,
      type: input.type,
      status: AccessStatus.ACTIVE,
      startsAt: now,
      expiresAt: input.type === AccessType.MONTHLY ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000) : null,
      remainingUses: input.type === AccessType.SINGLE_TEST ? 1 : null
    };
  }
}

export const accessService = new AccessService();
