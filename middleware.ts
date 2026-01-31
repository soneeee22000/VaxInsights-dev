import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the path starts with /app (protected routes)
  if (pathname.startsWith("/app")) {
    const authCookie = request.cookies.get("vaxinsight_auth");

    // If no auth cookie or invalid, redirect to login
    if (!authCookie || authCookie.value !== "authenticated") {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // If user is logged in and tries to access login page, redirect to app
  if (pathname === "/login") {
    const authCookie = request.cookies.get("vaxinsight_auth");
    if (authCookie && authCookie.value === "authenticated") {
      return NextResponse.redirect(new URL("/app", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/login"],
};
