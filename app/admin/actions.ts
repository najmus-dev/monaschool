"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkCredentials,
  endAdminSession,
  requireAdmin,
  startAdminSession,
} from "@/lib/admin-auth";
import { blockedReason, courseTitle, liveCourseOptions } from "@/lib/class-options";
import {
  deleteClass,
  findClass,
  markCancelled,
  saveClass,
  setPublished as updatePublished,
  type ClassInput,
} from "@/lib/classes";
import { classDates } from "@/lib/format-date";
import { sendSchoolMail } from "@/lib/mail";
import { listRegistrations } from "@/lib/registrations";
import { site } from "@/content/site";

export type FormState = {
  error?: string;
  values?: Record<string, string>;
};

// Slows down password guessing. Resets when the server restarts.
const failures = { count: 0, until: 0 };

export async function login(
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (Date.now() < failures.until) {
    return { error: "Too many attempts. Wait a few minutes and try again." };
  }

  let ok = false;
  try {
    ok = checkCredentials(username, password);
  } catch (error) {
    console.error("[admin login]", error);
    return { error: "Admin login is not set up on this server yet." };
  }

  if (!ok) {
    failures.count += 1;
    if (failures.count >= 8) {
      failures.count = 0;
      failures.until = Date.now() + 5 * 60 * 1000;
    }
    return { error: "Wrong username or password.", values: { username } };
  }

  failures.count = 0;
  await startAdminSession(form.get("remember") === "on");
  redirect("/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin/login");
}

export async function submitClass(
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();

  const values: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string" && !key.startsWith("$")) {
      values[key] = value.trim();
    }
  }
  const fail = (error: string) => ({ error, values });

  const { courseSlug, format } = values;
  const course = liveCourseOptions().find((item) => item.slug === courseSlug);
  const chosen = course?.formats.find((item) => item.format === format);
  if (!course || !chosen) return fail("Choose a course and class type.");

  const startDate = values.startDate ?? "";
  const endDate = values.endDate || startDate;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    return fail("Choose a start date.");
  }
  if (endDate < startDate) {
    return fail("The end date is before the start date.");
  }

  const pauseAfter = values.pauseAfter ?? "";
  const resumeOn = values.resumeOn ?? "";
  if (Boolean(pauseAfter) !== Boolean(resumeOn)) {
    return fail("For a break, fill both the last day before it and the day classes resume.");
  }
  if (pauseAfter && !(startDate <= pauseAfter && pauseAfter < resumeOn && resumeOn <= endDate)) {
    return fail("The break must fall between the start and end dates.");
  }

  const startTime = values.startTime ?? "";
  const endTime = values.endTime ?? "";
  if (!startTime || !endTime) return fail("Enter the start and end time.");
  if (endTime <= startTime) return fail("The end time must be after the start.");

  const price = values.price ? Number(values.price) : chosen.price;
  if (!Number.isFinite(price) || price < 0) return fail("Check the price.");

  const zoomLink = values.zoomLink ?? "";
  if (zoomLink && !/^https:\/\//i.test(zoomLink)) {
    return fail("The Zoom link must start with https://");
  }

  const blocked = blockedReason(startDate, endDate, chosen.format, endTime);
  if (blocked) return fail(blocked);

  const input: ClassInput = {
    courseSlug,
    format: chosen.format,
    startDate,
    endDate,
    pauseAfter,
    resumeOn,
    startTime,
    endTime,
    location: values.location ?? "",
    zoomLink,
    price,
    published: values.published === "on",
    cancelled: false,
    notes: values.notes ?? "",
  };

  try {
    await saveClass(input, values.id || undefined);
  } catch (error) {
    console.error("[save class]", error);
    return fail("Could not save. Check the database connection.");
  }

  revalidatePath("/admin");
  redirect("/admin?saved=1");
}

export async function removeClass(id: string) {
  await requireAdmin();
  await deleteClass(String(id));
  revalidatePath("/admin");
}

export async function setPublished(id: string, published: boolean) {
  await requireAdmin();
  await updatePublished(String(id), published === true);
  revalidatePath("/admin");
}

/** Hides the class and emails everyone signed up for it. */
export async function cancelClass(id: string) {
  await requireAdmin();
  const item = await findClass(String(id));
  if (!item || item.cancelled) return;
  await markCancelled(item.id);

  const signups = (await listRegistrations()).filter(
    (r) => r.classId === item.id && r.status !== "cancelled",
  );
  const results = await Promise.allSettled(
    signups.map((r) =>
      sendSchoolMail({
        to: r.email,
        replyTo: site.school.email,
        subject: `Class cancelled: ${courseTitle(item.courseSlug)}`,
        text: [
          `Hello ${r.name},`,
          "",
          `Your ${courseTitle(item.courseSlug)} class (${classDates(item)}) has been cancelled.`,
          `Please call ${site.school.phoneDisplay} or reply to this email to arrange another date or discuss your payment.`,
          "",
          site.school.name,
        ].join("\n"),
      }),
    ),
  );
  for (const result of results) {
    if (result.status === "rejected") console.error("[cancel mail]", result.reason);
  }
  revalidatePath("/admin");
}
