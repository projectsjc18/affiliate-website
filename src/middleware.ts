import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow API login/logout, the login page and Next.js internals
  if (pathname.startsWith("/api/admin") || pathname === "/admin/login" || pathname.startsWith("/_next") || pathname.startsWith("/favicon.ico")) {
    return NextResponse.next();
  }

  const expected = process.env.ADMIN_TOKEN || "";
  if (!expected) {
    return new NextResponse("ADMIN_TOKEN not configured on server", { status: 500 });
  }

  const cookie = req.cookies.get("admin_token")?.value || "";
  const authHeader = req.headers.get("authorization") || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";

  if (cookie === expected || bearer === expected) {
    return NextResponse.next();
  }

  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.search = `redirectTo=${encodeURIComponent(req.nextUrl.pathname)}`;
  return NextResponse.redirect(loginUrl);
}
