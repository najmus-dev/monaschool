import type { Metadata } from "next";
import { LoginForm } from "@/components/student/account-forms";
import { AccountPage } from "@/components/student/account-page";

export const metadata: Metadata = { title: "Student Sign In", robots: { index: false } };

export default function Page() {
  return (
    <AccountPage title="Student Sign In" lede="For classroom and livestream classes.">
      <LoginForm />
    </AccountPage>
  );
}
