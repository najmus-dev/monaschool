import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

const COOKIE = "reib_admin";
const SHORT_SESSION = 60 * 60 * 12;
const LONG_SESSION = 60 * 60 * 24 * 30;

function secret() {
  const value = process.env.ADMIN_SECRET;
  if (!value || value.length < 16) {
    throw new Error("ADMIN_SECRET is not configured");
  }
  return value;
}

function sign(payload: string) {
  // The password is part of the key, so changing it signs everyone out.
  return createHmac("sha256", `${secret()}:${process.env.ADMIN_PASSWORD}`)
    .update(payload)
    .digest("base64url");
}

function safeEqual(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

export function checkCredentials(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) throw new Error("ADMIN_PASSWORD is not configured");

  const userOk = safeEqual(username, expectedUser);
  const passwordOk = safeEqual(password, expectedPassword);
  return userOk && passwordOk;
}

export async function startAdminSession(remember: boolean) {
  const seconds = remember ? LONG_SESSION : SHORT_SESSION;
  const expires = String(Date.now() + seconds * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // Without "remember me" the cookie ends when the browser closes.
    ...(remember ? { maxAge: seconds } : {}),
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  // Session expiry depends on the current time, so never prerender this.
  await connection();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || !safeEqual(signature, sign(expires))) {
    return false;
  }
  return Number(expires) > Date.now();
}

/** Call at the top of every admin page and admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
