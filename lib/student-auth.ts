import "server-only";
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getCollection } from "./db";
import { getSiteUrl } from "./site-url";

const COOKIE = "reib_student";
const derive = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

type Student = {
  email: string;
  passwordHash?: string;
  salt?: string;
  /** Goes up on every password change, which signs out older sessions. */
  version: number;
  tokenHash?: string;
  tokenExpires?: Date;
};

const students = () => getCollection<Student>("students");
const sha = (value: string) => createHash("sha256").update(value).digest("hex");

// Built from settings, never from the request, so links cannot be redirected.
export const appUrl = () =>
  process.env.NODE_ENV === "production"
    ? getSiteUrl()
    : process.env.NEXT_PUBLIC_SITE_URL || `http://localhost:${process.env.PORT || 3000}`;

export async function hasPassword(email: string) {
  return Boolean((await (await students()).findOne({ email }))?.passwordHash);
}

/** A one-time link to set or reset the password. Works for 3 days. */
export async function createPasswordLink(email: string) {
  const token = randomBytes(32).toString("base64url");
  await (await students()).updateOne(
    { email },
    {
      $set: { tokenHash: sha(token), tokenExpires: new Date(Date.now() + 3 * 86_400_000) },
      $setOnInsert: { email, version: 0 },
    },
    { upsert: true },
  );
  return `${appUrl()}/student/set-password?token=${token}`;
}

export async function setPasswordWithToken(token: string, password: string) {
  const collection = await students();
  const student = await collection.findOne({ tokenHash: sha(token), tokenExpires: { $gt: new Date() } });
  if (!student) return null;
  const version = await savePassword(student.email, password);
  return { email: student.email, version };
}

export async function savePassword(email: string, password: string) {
  const salt = randomBytes(16).toString("hex");
  const passwordHash = (await derive(password, salt, 64)).toString("hex");
  const result = await (await students()).findOneAndUpdate(
    { email },
    { $set: { passwordHash, salt }, $inc: { version: 1 }, $unset: { tokenHash: "", tokenExpires: "" } },
    { returnDocument: "after" },
  );
  return result?.version ?? 1;
}

export async function checkStudent(email: string, password: string) {
  const student = await (await students()).findOne({ email });
  // Always hash, so a wrong email takes as long as a wrong password.
  const actual = await derive(password, student?.salt ?? "none", 64);
  if (!student?.passwordHash) return null;
  return timingSafeEqual(actual, Buffer.from(student.passwordHash, "hex")) ? student : null;
}

function sign(payload: string) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret || secret.length < 16) throw new Error("ADMIN_SECRET is not configured");
  return createHmac("sha256", `student:${secret}`).update(payload).digest("base64url");
}

export async function startStudentSession(email: string, version: number, remember: boolean) {
  const seconds = remember ? 30 * 86_400 : 12 * 3600;
  const payload = `${Buffer.from(email).toString("base64url")}.${version}.${Date.now() + seconds * 1000}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: seconds } : {}),
  });
}

export async function endStudentSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in student's email, or a redirect to the login page. */
export async function requireStudent() {
  await connection();
  const token = (await cookies()).get(COOKIE)?.value ?? "";
  const [encoded, version, expires, signature] = token.split(".");
  if (signature) {
    const expected = sign(`${encoded}.${version}.${expires}`);
    if (signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected)) && Number(expires) > Date.now()) {
      const email = Buffer.from(encoded, "base64url").toString();
      const student = await (await students()).findOne({ email });
      if (student && String(student.version) === version) return email;
    }
  }
  redirect("/student/login");
}
