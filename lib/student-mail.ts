import "server-only";
import { site } from "@/content/site";
import { sendSchoolMail } from "./mail";
import { createPasswordLink } from "./student-auth";

export async function emailLoginLink(email: string, name = "") {
  const link = await createPasswordLink(email);
  await sendSchoolMail({
    to: email,
    replyTo: site.school.email,
    subject: `Your ${site.school.shortName} student login`,
    text: [
      name ? `Hello ${name},` : "Hello,",
      "",
      "Use this link to set the password for your student account. It works for 3 days and can be used once.",
      "",
      link,
      "",
      "If you did not ask for this, you can ignore this email.",
      "",
      site.school.name,
    ].join("\n"),
  });
}
