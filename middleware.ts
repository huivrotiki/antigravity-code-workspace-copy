import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Admin route protection middleware.
 *
 * Auth strategy: session cookie `admin_session` set after password entry.
 * This is NOT Supabase auth — it's a simple shared password for the artist.
 * The password is only checked server-side via the /api/admin/auth endpoint.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin routes (not /api/admin/auth which handles login)
  if (pathname.startsWith("/admin") && !pathname.startsWith("/api/admin/auth")) {
    const session = request.cookies.get("admin_session");

    if (!session || session.value !== "authenticated") {
      // Redirect to login page
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
