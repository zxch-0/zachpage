import { NextResponse } from "next/server";
import {
  OAUTH_STATE_COOKIE,
  baseUrl,
  createSessionToken,
  discordConfigured,
  ownerId,
  sessionCookie,
} from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const root = baseUrl(req);
  const fail = (reason) => NextResponse.redirect(new URL(`/login?error=${reason}`, root));

  if (!discordConfigured()) return fail("config");

  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state") || "";
  const stored = req.cookies.get(OAUTH_STATE_COOKIE)?.value || "";
  const [expectedState, nextRaw] = stored.split(":");
  const next = nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//") ? nextRaw : "/";

  if (!code) return fail("denied");
  if (!state || !expectedState || state !== expectedState) return fail("state");

  // Échange du code contre un access token
  let token;
  try {
    const body = new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID,
      client_secret: process.env.DISCORD_CLIENT_SECRET,
      grant_type: "authorization_code",
      code,
      redirect_uri: `${root}/api/auth/discord/callback`,
    });
    const res = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    if (!res.ok) return fail("token");
    token = await res.json();
  } catch {
    return fail("network");
  }

  // Récupération de l'identité Discord
  let me;
  try {
    const res = await fetch("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${token.access_token}` },
      cache: "no-store",
    });
    if (!res.ok) return fail("user");
    me = await res.json();
  } catch {
    return fail("network");
  }

  const session = createSessionToken(String(me.id), me.global_name || me.username || "");
  const isOwner = Boolean(ownerId()) && String(me.id) === ownerId();
  const destination = isOwner ? (next === "/" ? "/admin" : next) : "/login?error=not_owner";

  const res = NextResponse.redirect(new URL(destination, root));
  res.cookies.set(sessionCookie(session));
  res.cookies.set({
    name: OAUTH_STATE_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
