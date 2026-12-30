"use server";

import { site } from "@/content/site";
import { courseTitle, formatNames } from "@/lib/class-options";
import { formatMoney, formatRange, formatTime } from "@/lib/format-date";
import { sendSchoolMail } from "@/lib/mail";
import { tooMany } from "@/lib/rate-limit";
import { appUrl, createPasswordLink, hasPassword } from "@/lib/student-auth";
import { addRegistration, findOpenClass, hasRegistered } from "@/lib/registrations";

export type SignupState = {
  error?: string;
  done?: { emailed: boolean; email: string };
};

export async function signUp(
  _previous: SignupState,
  form: FormData,
): Promise<SignupState> {
  const text = (name: string, max: number) =>
    String(form.get(name) ?? "").trim().slice(0, max);

  const classId = text("classId", 40);
  const name = text("name", 80);
  const email = text("email", 120).toLowerCase();
  const phone = text("phone", 30);
  const message = text("message", 600);

  // Hidden field that only bots fill in.
  // Only bots tick the hidden box. Say so, rather than pretend it was saved.
  if (form.get("hp_check")) {
    console.warn("[signup] rejected: the hidden anti-spam box was ticked");
    return { error: `We could not save your signup. Please call ${site.school.phoneDisplay}.` };
  }

  if (name.length < 2 || /https?:|www\./i.test(name)) {
    return { error: "Please enter your full name." };
  }
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)) {
    return { error: "Enter an email address like name@example.com." };
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return { error: "Please enter a phone number." };
  }
  if (form.get("acknowledged") !== "on") {
    return { error: "Please accept the refund policy and terms to continue." };
  }

  if (await tooMany("signup", 8)) {
    return { error: "Too many tries. Please wait a few minutes, or call us." };
  }

  const unavailable = `We could not save your signup. Please call ${site.school.phoneDisplay}.`;
  let item;
  try {
    item = await findOpenClass(classId);
    if (!item) return { error: "This class is no longer open for signup." };
    if (await hasRegistered(classId, email)) {
      return { error: "This email is already signed up for this class." };
    }
    if (item.seatsLeft < 1) return { error: "Sorry, this class is now full." };

    const now = new Date();
    await addRegistration({
      classId,
      courseSlug: item.courseSlug,
      format: item.format,
      startDate: item.startDate,
      name,
      email,
      phone,
      message,
      price: item.price,
      status: "new",
      source: "website",
      paymentMethod: "",
      amountPaid: 0,
      paidOn: "",
      bookStatus: "Not needed",
      adminNotes: "",
      acknowledgedPolicyAt: now,
      createdAt: now,
    });
  } catch (error) {
    console.error("[signup]", error);
    return { error: unavailable };
  }

  const details = [
    `Class: ${courseTitle(item.courseSlug)} (${formatNames[item.format]})`,
    `Dates: ${formatRange(item.startDate, item.endDate)}`,
    `Time: ${formatTime(item.startTime)} to ${formatTime(item.endTime)} Eastern Time`,
    ...(item.format === "classroom" && item.location ? [`Location: ${item.location}`] : []),
    ...(item.price > 0 ? [`Price: ${formatMoney(item.price)}`] : []),
  ];

  let account: string[] = [];
  try {
    account = (await hasPassword(email))
      ? ["", `See your classes: ${appUrl()}/student/login`]
      : ["", "Set a password to see your classes (link works for 3 days):", await createPasswordLink(email)];
  } catch (error) {
    console.error("[signup account]", error);
  }

  // The signup is already saved, so a mail problem must not fail it.
  const [student, school] = await Promise.allSettled([
    sendSchoolMail({
      to: email,
      replyTo: site.school.email,
      subject: `We received your signup: ${courseTitle(item.courseSlug)}`,
      text: [
        `Hello ${name},`,
        "",
        `Thank you for signing up with ${site.school.shortName}.`,
        "",
        ...details,
        "",
        "Next step: our team will contact you to arrange payment. Your seat is confirmed once payment is received.",
        ...(item.format === "livestream" ? ["Your Zoom link appears in your student account after payment."] : []),
        ...account,
        "",
        `Questions? Reply to this email or call ${site.school.phoneDisplay}.`,
        "",
        site.school.name,
      ].join("\n"),
    }),
    sendSchoolMail({
      replyTo: email,
      subject: `New class signup: ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        ...details,
        ...(message ? ["", `Message: ${message}`] : []),
        "",
        "Accepted the refund policy and terms: Yes",
      ].join("\n"),
    }),
  ]);
  for (const result of [student, school]) {
    if (result.status === "rejected") console.error("[signup mail]", result.reason);
  }

  return { done: { emailed: student.status === "fulfilled", email } };
}
