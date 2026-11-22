import { NextResponse } from "next/server";
import { baseUrl, discordConfigured, randomState, OAUTH_STATE_COOKIE } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next");
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";

  if (!discordConfigured()) {
    return NextResponse.redirect(new URL("/login?error=config", baseUrl(req)));
  }

  const state = randomState();
  const authorize = new URL("https://discord.com/oauth2/authorize");
  authorize.searchParams.set("client_id", process.env.DISCORD_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", `${baseUrl(req)}/api/auth/discord/callback`);
  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("scope", "identify");
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("prompt", "consent");

  const res = NextResponse.redirect(authorize.toString());
  res.cookies.set({
    name: OAUTH_STATE_COOKIE,
    value: `${state}:${safeNext}`,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  });
  return res;
}
