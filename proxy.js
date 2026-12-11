import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-session";

export function proxy(request) {
  const pathname = request.nextUrl.pathname;
  const isLogin = pathname === "/admin/login";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (
    isAdmin &&
    !isLogin &&
    !isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)
  ) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
