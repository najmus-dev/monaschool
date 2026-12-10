import { NextResponse } from "next/server";
import { getMailTo, getSmtpSettings, probeSmtp } from "@/lib/mail";

/**
 * Safe diagnostics for SiteGround / hosting SMTP setup.
 * Does not expose the password. With ?probe=1, tests the SMTP connection.
 */
export async function GET(request: Request) {
  const { host, user, port, secure } = getSmtpSettings();
  const hostSet = Boolean(host);
  const userSet = Boolean(user);
  const passSet = Boolean(process.env.SMTP_PASS?.trim());
  const to = getMailTo();
  const toSet = Boolean(to);

  const base = {
    envOk: hostSet && userSet && passSet && toSet,
    smtpHostSet: hostSet,
    smtpHost: host || null,
    smtpUserSet: userSet,
    smtpUser: user || null,
    smtpPassSet: passSet,
    contactToSet: toSet,
    contactTo: to || null,
    smtpPort: String(port),
    smtpSecure: String(secure),
  };

  const url = new URL(request.url);
  if (url.searchParams.get("probe") !== "1") {
    return NextResponse.json({
      ...base,
      ok: base.envOk,
      hint: "Add ?probe=1 to test the live SMTP connection.",
    });
  }

  const probe = await probeSmtp();
  return NextResponse.json({
    ...base,
    ok: probe.ok,
    probe,
  });
}
