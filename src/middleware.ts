import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isAdminConfigured } from "@/lib/admin";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const configured = isAdminConfigured();
  const valid = Boolean(token) && !(configured && token === "demo-session");

  if (!valid) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
