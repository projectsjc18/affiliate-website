import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const expected = process.env.ADMIN_TOKEN || "";
  if (!expected) return NextResponse.json({ error: "ADMIN_TOKEN not configured" }, { status: 500 });

  let token = "";
  try {
    const body = await req.json();
    token = body.token || "";
  } catch {
    const form = await req.formData();
    const f = form.get("token");
    token = typeof f === "string" ? f : "";
  }

  if (token !== expected) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const res = NextResponse.redirect(new URL("/admin", req.url));
  res.cookies.set("admin_token", token, { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 });
  return res;
}
