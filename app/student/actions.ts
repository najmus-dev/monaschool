"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { tooMany } from "@/lib/rate-limit";
import { listRegistrations, updateContact } from "@/lib/registrations";
import {
  checkStudent,
  endStudentSession,
  requireStudent,
  savePassword,
  setPasswordWithToken,
  startStudentSession,
} from "@/lib/student-auth";
import { emailLoginLink } from "@/lib/student-mail";

export type AccountState = { error?: string; ok?: string };

const read = (form: FormData, name: string, max = 200) =>
  String(form.get(name) ?? "").trim().slice(0, max);
const unavailable = "Something went wrong. Please try again in a moment.";

export async function studentLogin(_state: AccountState, form: FormData): Promise<AccountState> {
  if (await tooMany("student-login", 10)) return { error: "Too many tries. Please wait a few minutes." };
  const email = read(form, "email").toLowerCase();
  try {
    const student = await checkStudent(email, String(form.get("password") ?? ""));
    if (!student) return { error: "Wrong email or password." };
    await startStudentSession(email, student.version, form.get("remember") === "on");
  } catch (error) {
    console.error("[student login]", error);
    return { error: unavailable };
  }
  redirect("/student");
}

export async function forgotPassword(_state: AccountState, form: FormData): Promise<AccountState> {
  if (await tooMany("forgot", 5)) return { error: "Too many tries. Please wait a few minutes." };
  const email = read(form, "email").toLowerCase();
  try {
    const [latest] = await listRegistrations({ email });
    if (latest) await emailLoginLink(email, latest.name);
  } catch (error) {
    console.error("[forgot password]", error);
  }
  // The same answer either way, so nobody can check who is a student.
  return { ok: "If that email has a signup with us, a link is on its way. Check your spam folder too." };
}

function passwordProblem(form: FormData) {
  const password = String(form.get("password") ?? "");
  if (password.length < 8) return "Use at least 8 characters.";
  if (password.length > 200) return "That password is too long.";
  if (password !== String(form.get("confirm") ?? "")) return "The two passwords do not match.";
  return null;
}

export async function setPassword(_state: AccountState, form: FormData): Promise<AccountState> {
  const problem = passwordProblem(form);
  if (problem) return { error: problem };
  if (await tooMany("set-password", 10)) return { error: "Too many tries. Please wait a few minutes." };
  try {
    const done = await setPasswordWithToken(read(form, "token"), String(form.get("password")));
    if (!done) return { error: "This link has expired or was already used. Ask for a new one." };
    await startStudentSession(done.email, done.version, false);
  } catch (error) {
    console.error("[set password]", error);
    return { error: unavailable };
  }
  redirect("/student");
}

export async function changePassword(_state: AccountState, form: FormData): Promise<AccountState> {
  const email = await requireStudent();
  if (await tooMany("change-password", 10)) return { error: "Too many tries. Please wait a few minutes." };
  if (!(await checkStudent(email, String(form.get("current") ?? "")))) return { error: "Your current password is wrong." };
  const problem = passwordProblem(form);
  if (problem) return { error: problem };
  const version = await savePassword(email, String(form.get("password")));
  await startStudentSession(email, version, false);
  return { ok: "Password changed." };
}

export async function saveProfile(_state: AccountState, form: FormData): Promise<AccountState> {
  const email = await requireStudent();
  const name = read(form, "name", 80);
  const phone = read(form, "phone", 30);
  if (name.length < 2) return { error: "Please enter your name." };
  await updateContact(email, name, phone);
  revalidatePath("/student");
  return { ok: "Saved." };
}

export async function studentLogout() {
  await endStudentSession();
  redirect("/student/login");
}
