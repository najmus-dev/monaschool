import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { SetPasswordForm } from "@/components/student/account-forms";
import { AccountPage } from "@/components/student/account-page";

export const metadata: Metadata = {
  title: "New Password",
  robots: { index: false },
  // Keeps the one-time link out of other sites' logs.
  referrer: "no-referrer",
};

export default function Page({ searchParams }: PageProps<"/student/set-password">) {
  return (
    <AccountPage title="New Password" lede="Choose a password for your student account.">
      <Suspense fallback={<p className="text-muted">Loading...</p>}>
        <Form searchParams={searchParams} />
      </Suspense>
    </AccountPage>
  );
}

async function Form({ searchParams }: Pick<PageProps<"/student/set-password">, "searchParams">) {
  await connection();
  const { token } = await searchParams;
  return <SetPasswordForm token={typeof token === "string" ? token : ""} />;
}
