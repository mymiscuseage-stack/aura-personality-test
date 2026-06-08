import { hash } from "bcryptjs";

import { prisma } from "@/lib/db/prisma";
import { fail, ok, parseJson } from "@/lib/http";
import { registerSchema } from "@/lib/validation/auth";

export async function POST(request: Request) {
  try {
    const body = await parseJson(request, registerSchema);

    const existingUser = await prisma.user.findUnique({
      where: { email: body.email }
    });

    if (existingUser) {
      return fail("Email already registered.", 409);
    }

    const passwordHash = await hash(body.password, 12);
    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        passwordHash
      }
    });

    return ok(
      {
        id: user.id,
        name: user.name,
        email: user.email
      },
      { status: 201 }
    );
  } catch (error) {
    return fail(error);
  }
}
