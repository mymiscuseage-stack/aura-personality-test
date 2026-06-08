import { UserRole } from "@prisma/client";

import { auth } from "@/lib/auth";

export async function requireUserSession() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function requireAdminSession() {
  const session = await requireUserSession();
  if (session.user?.role === UserRole.USER) {
    throw new Error("Forbidden");
  }
  return session;
}
