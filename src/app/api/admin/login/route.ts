import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions, isAdminConfigured } from "@/lib/admin";

export async function POST(request: Request) {
  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = (body.email ?? "").trim();
  const password = body.password ?? "";

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: "Email and password are required." },
      { status: 400 },
    );
  }

  if (isAdminConfigured()) {
    const expectedEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
    if (email.toLowerCase() !== expectedEmail || password !== expectedPassword) {
      return NextResponse.json(
        { ok: false, error: "Incorrect email or password." },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ ok: true, demo: false });
    response.cookies.set(ADMIN_COOKIE, `session-${randomUUID()}`, adminCookieOptions());
    return response;
  }

  const response = NextResponse.json({ ok: true, demo: true });
  response.cookies.set(ADMIN_COOKIE, "demo-session", adminCookieOptions());
  return response;
}
