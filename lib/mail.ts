import nodemailer from "nodemailer";
import { site } from "@/content/site";

export type MailPayload = {
  subject: string;
  text: string;
  replyTo?: string;
};

function smtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS,
  );
}

export function getMailTo() {
  return process.env.CONTACT_TO?.trim() || site.school.email;
}

export async function sendSchoolMail(payload: MailPayload) {
  const to = getMailTo();
  if (!to) {
    throw new Error("No school inbox configured.");
  }

  if (!smtpConfigured()) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.",
    );
  }

  const port = Number(process.env.SMTP_PORT || "465");
  const secure =
    process.env.SMTP_SECURE === "true" ||
    process.env.SMTP_SECURE === "1" ||
    port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"${site.school.shortName}" <${process.env.SMTP_USER}>`,
    to,
    replyTo: payload.replyTo || undefined,
    subject: payload.subject,
    text: payload.text,
  });
}
