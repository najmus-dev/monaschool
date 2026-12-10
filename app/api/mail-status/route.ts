import { NextResponse } from "next/server";
import { getMailTo } from "@/lib/mail";

/**
 * Safe diagnostics for SiteGround / hosting SMTP setup.
 * Does not expose secrets — only whether required env vars are present.
 */
export async function GET() {
  const host = Boolean(process.env.SMTP_HOST?.trim());
  const user = Boolean(process.env.SMTP_USER?.trim());
  const pass = Boolean(process.env.SMTP_PASS?.trim());
  const to = Boolean(getMailTo());

  return NextResponse.json({
    ok: host && user && pass && to,
    smtpHostSet: host,
    smtpUserSet: user,
    smtpPassSet: pass,
    contactToSet: to,
    smtpPort: process.env.SMTP_PORT || "465",
    smtpSecure: process.env.SMTP_SECURE || "(default from port)",
  });
}
