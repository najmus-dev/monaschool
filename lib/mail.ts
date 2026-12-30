import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { site } from "@/content/site";

export type MailPayload = {
  subject: string;
  text: string;
  replyTo?: string;
  /** Defaults to the school inbox. */
  to?: string;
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

export function getSmtpSettings() {
  const host = process.env.SMTP_HOST?.trim() || "";
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const port = Number(process.env.SMTP_PORT || "465");
  const secure =
    process.env.SMTP_SECURE === "true" ||
    process.env.SMTP_SECURE === "1" ||
    port === 465;

  return { host, user, pass, port, secure };
}

function resolveTlsServername(host: string) {
  const override = process.env.SMTP_TLS_SERVERNAME?.trim();
  if (override) return override;
  if (host === "localhost" || host === "127.0.0.1") return undefined;
  // SiteGround often serves the apex cert (reibinstitute.com) on mail.*
  if (host.startsWith("mail.")) return host.slice("mail.".length);
  return host;
}

function createTransporter() {
  const { host, user, pass, port, secure } = getSmtpSettings();
  const servername = resolveTlsServername(host);

  const options: SMTPTransport.Options = {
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
      ...(servername ? { servername } : {}),
      rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "false",
    },
  };

  return nodemailer.createTransport(options);
}

/** Probe SMTP login/connection without sending a message. */
export async function probeSmtp() {
  if (!smtpConfigured()) {
    return {
      ok: false as const,
      error: "SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.",
    };
  }

  const { host, user, port, secure } = getSmtpSettings();
  const transporter = createTransporter();

  try {
    await transporter.verify();
    return {
      ok: true as const,
      host,
      port,
      secure,
      user,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[mail] verify failed", { host, port, secure, user, message });
    return {
      ok: false as const,
      host,
      port,
      secure,
      user,
      error: message,
    };
  }
}

export async function sendSchoolMail(payload: MailPayload) {
  const to = payload.to || getMailTo();
  if (!to) {
    throw new Error("No school inbox configured.");
  }

  if (!smtpConfigured()) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.",
    );
  }

  const { host, user, port, secure } = getSmtpSettings();
  const transporter = createTransporter();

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
