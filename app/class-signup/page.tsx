import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { SignupForm } from "@/components/signup/signup-form";
import { SimplePageHero } from "@/components/simple-page-hero";
import { courseTitle, formatNames } from "@/lib/class-options";
import { formatMoney, formatRange, formatTime } from "@/lib/format-date";
import { findOpenClass } from "@/lib/registrations";

export const metadata: Metadata = {
  title: "Class Signup",
  robots: { index: false, follow: false },
};

export default function SignupPage({ searchParams }: PageProps<"/class-signup">) {
  return (
    <>
      <SimplePageHero
        breadcrumb="Class Signup"
        label="Live classes"
        title="Reserve your seat"
        lede="Send your details and our team will contact you to arrange payment."
      />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[60rem] px-4 py-14 sm:px-6 md:py-20">
          <Suspense fallback={<p className="text-muted">Loading...</p>}>
            <Signup searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function Signup({
  searchParams,
}: Pick<PageProps<"/class-signup">, "searchParams">) {
  await connection();
  const { id } = await searchParams;
  const item =
    typeof id === "string" ? await findOpenClass(id).catch(() => null) : null;

  if (!item || item.seatsLeft < 1) {
    return (
      <p className="text-ink">
        This class is not open for signup.{" "}
        <Link href="/florida-real-estate" className="font-semibold underline underline-offset-2">
          See our courses
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="grid items-start gap-10 md:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="rounded-[var(--radius-panel)] border border-line bg-band p-6">
        <p className="text-[0.75rem] font-bold uppercase tracking-[0.1em] text-accent">
          {formatNames[item.format]}
        </p>
        <h2 className="mt-1 font-sans text-lg font-bold text-ink">
          {courseTitle(item.courseSlug)}
        </h2>
        <p className="mt-3 font-semibold text-ink">
          {formatRange(item.startDate, item.endDate)}
        </p>
        <p className="text-muted">
          {formatTime(item.startTime)} to {formatTime(item.endTime)} Eastern Time
        </p>
        {item.format === "classroom" && item.location ? (
          <p className="text-muted">{item.location}</p>
        ) : null}
        {item.price > 0 ? (
          <p className="mt-4 border-t border-line pt-4 text-xl font-bold text-price">
            {formatMoney(item.price)}
          </p>
        ) : null}
      </aside>
      <SignupForm classId={item.id} courseHref={`/courses/${item.courseSlug}`} />
    </div>
  );
}
