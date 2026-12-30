import { ArrowRightIcon, ArrowSquareOutIcon, ChalkboardTeacherIcon, LaptopIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-styles";
import { SimplePageHero } from "@/components/simple-page-hero";
import { site } from "@/content/site";
import { partnerAccount } from "@/content/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Student Login",
  description: `Sign in to your ${site.school.shortName} online course or classroom and livestream account.`,
  path: "/login",
});

const card =
  "flex flex-col items-center rounded-[var(--radius-panel)] border border-line bg-white p-8 text-center shadow-[0_8px_24px_rgba(0,0,0,0.05)]";
const icon = "flex size-14 items-center justify-center rounded-full bg-band text-brand";

export default function LoginChoicePage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Student Login"
        label="Students"
        title="Student Login"
        lede="Choose the kind of course you signed up for."
      />
      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[52rem] gap-5 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className={card}>
            <span className={icon}><ChalkboardTeacherIcon size={28} aria-hidden /></span>
            <h2 className="mt-5 font-sans text-xl font-bold text-ink">Classroom and Livestream</h2>
            <p className="mt-2 flex-1 text-muted">Your class dates, location, Zoom link and signup status.</p>
            <Link href="/student/login" className={`${buttonClass.base} ${buttonClass.primary} mt-6 w-full`}>
              Sign in
              <ArrowRightIcon size={16} weight="bold" aria-hidden />
            </Link>
          </div>
          <div className={card}>
            <span className={icon}><LaptopIcon size={28} aria-hidden /></span>
            <h2 className="mt-5 font-sans text-xl font-bold text-ink">Online Courses</h2>
            <p className="mt-2 flex-1 text-muted">Self-paced video courses and exams, on Class Made Easy.</p>
            <a href={partnerAccount} target="_blank" rel="noopener noreferrer" className={`${buttonClass.base} ${buttonClass.secondary} mt-6 w-full`}>
              Sign in on Class Made Easy
              <ArrowSquareOutIcon size={16} weight="bold" aria-hidden />
              <span className="sr-only"> (opens partner site)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
