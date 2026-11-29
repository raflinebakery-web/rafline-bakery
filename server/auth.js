import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "rafline_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export const isAuthConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

function hmac(value) {
  return createHmac("sha256", `rafline-admin:${process.env.ADMIN_PASSWORD}`).update(value).digest();
}

function safeEqual(a, b) {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function checkPassword(input) {
  if (!isAuthConfigured() || typeof input !== "string") return false;
  return safeEqual(hmac(`pw:${input}`), hmac(`pw:${process.env.ADMIN_PASSWORD}`));
}

// SameSite=None keeps the session working inside the v0 preview iframe.
const cookieAttributes = "Path=/; HttpOnly; Secure; SameSite=None";

export function createSessionCookie() {
  const expires = String(Date.now() + MAX_AGE_SECONDS * 1000);
  const token = `${expires}.${hmac(`session:${expires}`).toString("base64url")}`;
  return `${COOKIE_NAME}=${token}; ${cookieAttributes}; Max-Age=${MAX_AGE_SECONDS}`;
}

export const clearSessionCookie = () => `${COOKIE_NAME}=; ${cookieAttributes}; Max-Age=0`;

export function isAuthenticated(request) {
  if (!isAuthConfigured()) return false;
  const cookies = request.headers.get("cookie") || "";
  const match = cookies.split(/;\s*/).find((part) => part.startsWith(`${COOKIE_NAME}=`));
  if (!match) return false;

  const [expires, signature] = match.slice(COOKIE_NAME.length + 1).split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;

  const expected = hmac(`session:${expires}`);
  const provided = Buffer.from(signature, "base64url");
  return safeEqual(provided, expected);
}
