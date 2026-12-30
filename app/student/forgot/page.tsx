import type { Metadata } from "next";
import { ForgotForm } from "@/components/student/account-forms";
import { AccountPage } from "@/components/student/account-page";

export const metadata: Metadata = { title: "Set Your Password", robots: { index: false } };

export default function Page() {
  return (
    <AccountPage title="Set Your Password" lede="We will email you a link to set a new password.">
      <ForgotForm />
    </AccountPage>
  );
}
