import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "zach_session";
export const OAUTH_STATE_COOKIE = "zach_oauth_state";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 jours

function secret() {
  return (
    process.env.AUTH_SECRET ||
    process.env.DISCORD_CLIENT_SECRET ||
    "dev-only-insecure-secret-change-me"
  );
}

function sign(payload, exp) {
  return crypto
    .createHmac("sha256", secret())
    .update(`${payload}.${exp}`)
    .digest("base64url");
}

export function createSessionToken(discordId, name = "") {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = Buffer.from(
    JSON.stringify({ sub: discordId, name, iat: Date.now() }),
  ).toString("base64url");
  return `${payload}.${exp}.${sign(payload, exp)}`;
}

export function verifySessionToken(token) {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [payload, expRaw, sig] = parts;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  const expected = sign(payload, exp);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export function ownerId() {
  return (process.env.OWNER_DISCORD_ID || "").trim();
}

/** Session courante + droit d'administration. */
export function getSession() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = verifySessionToken(token);
  if (!session) return { user: null, isOwner: false };
  const owner = ownerId();
  const isOwner = Boolean(owner) && session.sub === owner;
  return { user: session, isOwner };
}

export function sessionCookie(token) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  };
}

export function clearSessionCookie() {
  return { ...sessionCookie(""), maxAge: 0 };
}

export function randomState() {
  return crypto.randomBytes(24).toString("base64url");
}

/** Base URL publique du site (derrière le proxy Render). */
export function baseUrl(req) {
  const configured = (process.env.APP_URL || "").trim().replace(/\/$/, "");
  if (configured) return configured;
  const h = req.headers;
  const proto = h.get("x-forwarded-proto") || "https";
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  return `${proto}://${host}`;
}

export function discordConfigured() {
  return Boolean(process.env.DISCORD_CLIENT_ID && process.env.DISCORD_CLIENT_SECRET);
}
