import { NextResponse, type NextRequest } from "next/server";

import { ACCESS_COOKIE, verifyAccessCookie } from "./lib/app-access";

export default async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (path === "/access" || path === "/api/app-access") {
    return NextResponse.next();
  }

  const authorized = await verifyAccessCookie(
    request.cookies.get(ACCESS_COOKIE)?.value,
  );

  if (!authorized) {
    if (path.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Password required." },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    const response = NextResponse.redirect(new URL("/access", request.url));
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  // Preserve the existing refresh redirect for the legacy dashboard.
  if (path === "/dashboard" || path.startsWith("/dashboard/")) {
    if (!request.cookies.get("accessToken")) {
      const refreshingUrl = new URL("/refresh", request.url);
      refreshingUrl.searchParams.set("redirect", path);
      return NextResponse.redirect(refreshingUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.ico).*)"],
};

