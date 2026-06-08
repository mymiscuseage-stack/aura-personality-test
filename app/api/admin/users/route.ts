import { requireAdminSession } from "@/lib/auth/guards";
import { fail, ok } from "@/lib/http";
import { adminService } from "@/lib/services/admin-service";

export async function GET() {
  try {
    await requireAdminSession();
    const users = await adminService.getUsers();
    return ok(users);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 400;
    return fail(error, status);
  }
}
