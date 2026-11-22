import { NextResponse } from "next/server";
import { baseUrl, clearSessionCookie } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const res = NextResponse.redirect(new URL("/", baseUrl(req)), { status: 303 });
  res.cookies.set(clearSessionCookie());
  return res;
}

export async function GET(req) {
  return POST(req);
}
