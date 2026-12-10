import nodemailer from "nodemailer";
import { site } from "@/content/site";

export type MailPayload = {
  subject: string;
  text: string;
  replyTo?: string;
};

function smtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim(),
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

  const host = process.env.SMTP_HOST!.trim();
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 30_000,
    tls: {
      // SiteGround shared hosts sometimes present a hostname mismatch on local SMTP.
      servername: host === "localhost" || host === "127.0.0.1" ? undefined : host,
      rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "false",
    },
  });

  try {
    await transporter.sendMail({
      from: `"${site.school.shortName}" <${user}>`,
      to,
      replyTo: payload.replyTo || undefined,
      subject: payload.subject,
      text: payload.text,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[mail] send failed", {
      host,
      port,
      secure,
      user,
      to,
      message,
    });
    throw new Error(`SMTP send failed: ${message}`);
  }
}
