import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "tp_admin";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8;

export function createAdminSession() {
  const expiresAt = String(Date.now() + ADMIN_SESSION_MAX_AGE * 1000);
  const signature = createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(expiresAt)
    .digest("base64url");

  return `${expiresAt}.${signature}`;
}

export function isValidAdminSession(value) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || typeof value !== "string") return false;

  const [expiresAt, signature, extra] = value.split(".");
  if (
    extra !== undefined ||
    !/^\d+$/.test(expiresAt || "") ||
    !/^[A-Za-z0-9_-]{43}$/.test(signature || "") ||
    Number(expiresAt) <= Date.now()
  ) {
    return false;
  }

  const expected = createHmac("sha256", secret).update(expiresAt).digest();
  const actual = Buffer.from(signature, "base64url");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
