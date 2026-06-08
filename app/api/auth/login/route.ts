import { compare } from "bcryptjs";
import { prisma } from "@/lib/db/prisma";
import { fail, ok, parseJson } from "@/lib/http";
import { loginSchema } from "@/lib/validation/auth";
import { signSession, setSessionCookie } from "@/lib/auth/session";

export async function POST(request: Request) {
  try {
    const body = await parseJson(request, loginSchema);

    const user = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (!user || !user.passwordHash) {
      return fail("Invalid email or password.", 401);
    }

    const valid = await compare(body.password, user.passwordHash);
    if (!valid) {
      return fail("Invalid email or password.", 401);
    }

    const token = await signSession({ userId: user.id });
    const res = ok({ id: user.id, name: user.name, email: user.email });
    setSessionCookie(res, token);

    return res;
  } catch (error) {
    return fail(error);
  }
}
