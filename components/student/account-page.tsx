import type { ReactNode } from "react";
import { SimplePageHero } from "@/components/simple-page-hero";

/** Page shell shared by the student sign-in screens. */
export function AccountPage({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <>
      <SimplePageHero breadcrumb={title} label="Students" title={title} lede={lede} />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[28rem] px-4 py-14 md:py-20">
          <div className="rounded-[var(--radius-panel)] border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.05)] sm:p-8">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
