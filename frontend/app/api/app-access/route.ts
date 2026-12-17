import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

import {
  ACCESS_COOKIE,
  ACCESS_DURATION_SECONDS,
  createAccessCookie,
} from "@/lib/app-access";

export async function POST(request: NextRequest) {
  const password = process.env.APP_ACCESS_PASSWORD;
  const secret = process.env.APP_ACCESS_SECRET;

  if (!password || !secret) {
    return NextResponse.json(
      { error: "App access is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const submitted = (await request.formData()).get("password");
  const candidate =
    typeof submitted === "string" && submitted.length <= 1024
      ? submitted
      : "";
  const suppliedHash = createHash("sha256").update(candidate).digest();
  const expectedHash = createHash("sha256").update(password).digest();

  if (!candidate || !timingSafeEqual(suppliedHash, expectedHash)) {
    const response = NextResponse.redirect(
      new URL("/access?error=1", request.url),
      303,
    );
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  const response = NextResponse.redirect(
    new URL("/products", request.url),
    303,
  );
  response.cookies.set(ACCESS_COOKIE, await createAccessCookie(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_DURATION_SECONDS,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
