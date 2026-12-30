"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { findClass } from "@/lib/classes";
import { bookStatuses, paymentMethods, statuses, type Status } from "@/lib/crm-options";
import {
  addRegistration,
  deleteRegistration,
  findRegistration,
  hasRegistered,
  updateRegistration,
} from "@/lib/registrations";
import { emailLoginLink } from "@/lib/student-mail";

export type StudentState = { error?: string; ok?: string };

const read = (form: FormData, name: string, max = 200) =>
  String(form.get(name) ?? "").trim().slice(0, max);

export async function updateStudent(_state: StudentState, form: FormData): Promise<StudentState> {
  await requireAdmin();
  const status = read(form, "status") as Status;
  const paymentMethod = read(form, "paymentMethod");
  const bookStatus = read(form, "bookStatus");
  const amountPaid = Number(read(form, "amountPaid") || 0);
  const paidOn = read(form, "paidOn");
  const name = read(form, "name", 80);
  const phone = read(form, "phone", 30);

  if (!statuses.includes(status)) return { error: "Choose a status." };
  if (name.length < 2) return { error: "Enter the student's name." };
  if (paymentMethod && !(paymentMethods as readonly string[]).includes(paymentMethod)) return { error: "Choose a payment method." };
  if (!(bookStatuses as readonly string[]).includes(bookStatus)) return { error: "Choose a book status." };
  if (!Number.isFinite(amountPaid) || amountPaid < 0) return { error: "Check the amount paid." };
  if (paidOn && !/^\d{4}-\d{2}-\d{2}$/.test(paidOn)) return { error: "Check the payment date." };

  await updateRegistration(read(form, "id"), {
    status, name, phone, paymentMethod, amountPaid, paidOn, bookStatus,
    adminNotes: read(form, "adminNotes", 2000),
  });
  revalidatePath("/admin/students");
  return { ok: "Saved." };
}

export async function addStudent(_state: StudentState, form: FormData): Promise<StudentState> {
  await requireAdmin();
  const item = await findClass(read(form, "classId"));
  if (!item) return { error: "Choose a class." };
  const name = read(form, "name", 80);
  const email = read(form, "email", 120).toLowerCase();
  if (name.length < 2) return { error: "Enter the student's name." };
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)) return { error: "Enter a valid email." };
  if (await hasRegistered(item.id, email)) return { error: "This email is already in that class." };

  const id = await addRegistration({
    classId: item.id,
    courseSlug: item.courseSlug,
    format: item.format,
    startDate: item.startDate,
    name,
    email,
    phone: read(form, "phone", 30),
    message: "",
    price: item.price,
    status: "new",
    source: "admin",
    paymentMethod: "",
    amountPaid: 0,
    paidOn: "",
    bookStatus: "Not needed",
    adminNotes: "",
    acknowledgedPolicyAt: null,
    createdAt: new Date(),
  });
  revalidatePath("/admin/students");
  redirect(`/admin/students/view?id=${id}`);
}

export async function sendLoginLink(id: string): Promise<StudentState> {
  await requireAdmin();
  const student = await findRegistration(String(id));
  if (!student) return { error: "Student not found." };
  try {
    await emailLoginLink(student.email, student.name);
  } catch (error) {
    console.error("[login link]", error);
    return { error: "The email could not be sent. Check the mail settings." };
  }
  return { ok: `Login link sent to ${student.email}.` };
}

export async function removeStudent(id: string) {
  await requireAdmin();
  await deleteRegistration(String(id));
  revalidatePath("/admin/students");
  redirect("/admin/students");
}
