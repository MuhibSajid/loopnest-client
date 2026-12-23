import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const MAX_SIZE = 4 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

const fail = (message: string, status: number) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(req: Request) {
  // শুধু লগইন করা ব্যবহারকারী আপলোড করতে পারে
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return fail("Please sign in first", 401);

  const key = process.env.IMGBB_API_KEY;
  if (!key) return fail("Image upload is not configured", 503);

  const form = await req.formData().catch(() => null);
  const file = form?.get("image");
  if (!(file instanceof File)) return fail("No image received", 400);
  if (!TYPES.includes(file.type)) return fail("Only JPG, PNG or WEBP is allowed", 400);
  if (file.size > MAX_SIZE) return fail("Image must be 4 MB or smaller", 400);

  const body = new FormData();
  body.append("image", file);
  const reply = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const data = await reply.json().catch(() => null);
  if (!reply.ok || !data?.data?.url) return fail("Upload failed, please try again", 502);

  return NextResponse.json({ success: true, url: data.data.url as string });
}
