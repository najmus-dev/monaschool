import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { addInquiry, addSubscriber } from "@/lib/inbox";
import { sendSchoolMail, type MailPayload } from "@/lib/mail";

type ContactBody = {
  type?: "contact" | "newsletter" | "instructor";
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  interest?: string;
  organization?: string;
  groupSize?: string;
  teachingFocus?: string;
  teachingExperience?: string;
  teachingCredentials?: string;
  teachingProfile?: string;
  message?: string;
  consent?: boolean;
  /** Honeypot: bots fill this; humans leave it empty. */
  companyWebsite?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Saves to admin and emails the school. Fails only if both do. */
async function deliver(save: () => Promise<void>, mail: MailPayload) {
  const [saved, sent] = await Promise.allSettled([save(), sendSchoolMail(mail)]);
  for (const result of [saved, sent]) {
    if (result.status === "rejected") console.error("[contact]", result.reason);
  }
  if (saved.status === "rejected" && sent.status === "rejected") throw sent.reason;
}

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.companyWebsite?.trim()) {
    return NextResponse.json({ ok: true });
  }

  if (!body.consent) {
    return NextResponse.json(
      { error: "Consent is required." },
      { status: 400 },
    );
  }

  const type = body.type || "contact";
  const email = (body.email || "").trim();
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 },
    );
  }

  try {
    if (type === "newsletter") {
      const firstName = (body.firstName || "").trim();
      const lastName = (body.lastName || "").trim();
      const interest = (body.interest || "").trim();
      if (!firstName || !lastName || !interest) {
        return NextResponse.json(
          { error: "Please complete all required fields." },
          { status: 400 },
        );
      }

      await deliver(() => addSubscriber({ firstName, lastName, email, interest }), {
        subject: `Newsletter signup: ${site.school.shortName}`,
        replyTo: email,
        text: [
          `First name: ${firstName}`,
          `Last name: ${lastName}`,
          `Email: ${email}`,
          `Sign up option: ${interest}`,
          "",
          "Please add this person to school updates.",
        ].join("\n"),
      });

      return NextResponse.json({ ok: true });
    }

    const name = (body.name || "").trim();
    const interest = (body.interest || "").trim();
    const message = (body.message || "").trim();
    const phone = (body.phone || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 },
      );
    }
    if (!interest) {
      return NextResponse.json(
        { error: "Please choose an interest." },
        { status: 400 },
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a short message." },
        { status: 400 },
      );
    }

    const isInstructor = type === "instructor" || interest === "instructors";
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      `Interest: ${interest}`,
      body.organization ? `Organization: ${body.organization.trim()}` : "",
      body.groupSize
        ? `Approximate group size: ${body.groupSize.trim()}`
        : "",
      body.teachingFocus ? `Teaching focus: ${body.teachingFocus.trim()}` : "",
      body.teachingExperience
        ? `Experience: ${body.teachingExperience.trim()}`
        : "",
      body.teachingCredentials
        ? `Credentials: ${body.teachingCredentials.trim()}`
        : "",
      body.teachingProfile ? `Profile: ${body.teachingProfile.trim()}` : "",
      "",
      message,
    ].filter((line) => line !== "");

    const extras = lines.slice(lines.findIndex((line) => line.startsWith("Interest:")) + 1);
    await deliver(() => addInquiry({ name, email, phone, interest, details: extras.join("\n") }), {
      subject: isInstructor
        ? `Faculty application: ${site.school.name}`
        : site.ui.form.subject,
      replyTo: email,
      text: lines.join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact]", error);
    return NextResponse.json(
      { error: site.ui.form.readyError },
      { status: 502 },
    );
  }
}
