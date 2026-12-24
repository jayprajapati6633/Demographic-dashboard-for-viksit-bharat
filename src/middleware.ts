import { NextResponse, type NextRequest } from "next/server";

const AUTH_COOKIE_NAME = "auth_session_active";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /dashboard and all /dashboard/* subroutes
  if (pathname.startsWith("/dashboard")) {
    const authCookie = request.cookies.get(AUTH_COOKIE_NAME);
    const sbAccessToken = request.cookies.get("sb-access-token");
    const insforgeToken = request.cookies.get("insforge-auth-token");

    // If no active auth cookie is present, user is logged out -> block and redirect to /login
    if (!authCookie && !sbAccessToken && !insforgeToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
