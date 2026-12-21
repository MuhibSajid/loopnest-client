import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const createOperatorSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone: z.string().trim().min(6, "Phone number is too short").max(20),
  password: z.string().min(8, "Temporary password must be at least 8 characters").max(128),
});

export async function POST(req: Request) {
  // Only a logged-in admin may create operators
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ success: false, message: "Authentication required" }, { status: 401 });

  const caller = await db
    .collection("user")
    .findOne({ email: session.user.email }, { projection: { role: 1, isActive: 1 } });
  if (caller?.role !== "admin" || caller.isActive === false) {
    return NextResponse.json({ success: false, message: "Admin access required" }, { status: 403 });
  }

  const json = await req.json().catch(() => null);
  const parsed = createOperatorSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Validation failed",
        details: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 }
    );
  }
  const { name, email, phone, password } = parsed.data;

  if (await db.collection("user").findOne({ email })) {
    return NextResponse.json({ success: false, message: "This email is already registered" }, { status: 409 });
  }

  // Create user + credential account directly, so no session or cookie is created for the operator
  const ctx = await auth.$context;
  const hash = await ctx.password.hash(password);
  const user = await ctx.internalAdapter.createUser(
    {
      name,
      email,
      emailVerified: true,
      role: "operator",
      phone,
      isActive: true,
    },
    { method: "admin" }
  );
  await ctx.internalAdapter.linkAccount({
    userId: user.id,
    providerId: "credential",
    accountId: user.id,
    password: hash,
  });

  return NextResponse.json(
    {
      success: true,
      message: "Operator created",
      data: { id: user.id, name, email, phone, role: "operator", isActive: true },
    },
    { status: 201 }
  );
}