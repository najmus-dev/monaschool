"use client";

import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import type { Course } from "@/content/site";
import {
  coursePriceLabel,
  courses,
  getLearningCategory,
  site,
} from "@/content/site";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  heroImageForCourse,
  sideImageForCourse,
} from "@/lib/course-media";
import { CourseFormatCards } from "./course-format-cards";
import { HomeQuestions } from "./home-questions";

function SectionMark() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M0 0H12L0 12V0Z" fill="#C08430" />
    </svg>
  );
}

function carriesFloridaRealEstateCredit(course: Course) {
  const label = course.creditLabel?.toLowerCase() ?? "";
  return (
    course.categoryIds.includes("florida-real-estate") ||
    label.includes("florida") ||
    label.includes("frec") ||
    label.includes("broker post-license") ||
    label.includes("sales associate") ||
    label.includes("reactivation")
  );
}

function approvalNumbers(course: Course) {
  const numbers = course.formats
    .map((item) => item.courseNumber)
    .filter((value): value is string => Boolean(value));
  return [...new Set(numbers)];
}

export function CourseLanding({
  course,
  formatCards,
}: {
  course: Course;
  /** Format cards with live class dates, rendered by the page. */
  formatCards?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  const category = getLearningCategory(course.categoryIds[0] ?? "");
  const categoryHref = category ? `/${category.slug}` : "/florida-real-estate";
  const heroImage = heroImageForCourse(course);
  const formatLabels = course.formats.map((item) => item.formatLabel).join(" · ");
  const lowest = coursePriceLabel(course);
  const outcomes = course.outcomes.filter((item) => item.trim().length > 0);
  const included = course.included.filter((item) => item.trim().length > 0);
  const approvals = approvalNumbers(course);
  const isSpecialtyPath =
    course.categoryIds.includes("professional-development") ||
    course.categoryIds.includes("international-business");
  const isBookstore = course.floridaTopic === "bookstore";
  const showNonFloridaCeNote =
    isSpecialtyPath && !carriesFloridaRealEstateCredit(course);

  const related = courses
    .filter(
      (item) =>
        item.published &&
        item.slug !== course.slug &&
        item.categoryIds.some((id) => course.categoryIds.includes(id)),
    )
    .slice(0, 3);

  const infoRows: { label: string; value: string }[] = isBookstore
    ? [
        { label: "Book title", value: course.seoTitle },
        { label: "Description", value: course.benefit },
        {
          label: "Who it is for",
          value:
            course.audience ||
            "Confirm with the school that this book matches your course or exam path.",
        },
        { label: "Format", value: formatLabels || "Print book" },
        {
          label: "Shipping",
          value:
            "Shipping cost, tax, and delivery timing are confirmed at book checkout.",
        },
        {
          label: "Price",
          value: `${lowest}. ${course.priceNote}`,
        },
        {
          label: "Important note",
          value:
            course.certificateNote ||
            "Textbook purchase only. This does not enroll you in a licensing course.",
        },
        {
          label: "Refund policy",
          value:
            "All sales are final. Book purchases are non-refundable except where required by applicable law. See the Refund Policy linked under each order button.",
        },
      ]
    : [
        { label: "Course title", value: course.seoTitle },
        { label: "Course description", value: course.benefit },
        {
          label: "Learning objectives",
          value:
            outcomes.length > 0
              ? outcomes.join(" ")
              : "Learning objectives are listed with the course materials at enrollment.",
        },
        {
          label: "Intended audience",
          value:
            course.audience ||
            "Review eligibility with the school before you enroll.",
        },
        { label: "Course duration", value: course.hoursLabel },
        {
          label: "Delivery format",
          value: formatLabels || "Confirm available formats below.",
        },
        {
          label: "Course access",
          value:
            "Access period is confirmed at enrollment on the partner platform. Complete the course before access expires.",
        },
        {
          label: "Prerequisites",
          value:
            course.prerequisites ||
            "No additional prerequisites are listed. Confirm eligibility against the intended audience before enrolling.",
        },
        {
          label: "Tuition",
          value: `${lowest}. ${course.priceNote}`,
        },
        {
          label: "Regulatory approval",
          value:
            approvals.length > 0
              ? `Course approval number(s): ${approvals.join(", ")}. Confirm the number for your selected format at checkout.`
              : carriesFloridaRealEstateCredit(course)
                ? "Florida hour course. Confirm the current DBPR/FREC approval number for your selected format with the school or at checkout."
                : "No Florida real estate regulatory approval number is listed for this course.",
        },
        {
          label: "Completion requirements",
          value:
            outcomes.length > 0
              ? `Complete the disclosed requirements for your format, including: ${outcomes.join("; ")}.`
              : "Complete required lessons, assessments, and any end-of-course examination disclosed for your selected format.",
        },
        {
          label: "Certificate / credit",
          value: [
            course.creditLabel,
            course.certificateNote,
            showNonFloridaCeNote
              ? "This course does not award Florida real estate continuing education (CE) credit unless expressly stated on this page."
              : null,
          ]
            .filter(Boolean)
            .join(" "),
        },
        {
          label: "Refund policy",
          value:
            "All sales are final. Course purchases are non-refundable except where required by applicable law or expressly stated in the enrollment agreement. See the Refund Policy linked under each enrollment button.",
        },
      ];

  return (
    <div ref={rootRef}>
      {/* 1. Hero */}
      <section data-reveal-section className="relative isolate overflow-hidden">
        <div className="relative min-h-[20rem] sm:min-h-[22rem] md:min-h-[24rem] lg:min-h-[26rem]">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_28%]"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,24,48,0.94)_0%,rgba(0,36,72,0.8)_40%,rgba(0,36,72,0.32)_72%,rgba(0,24,48,0.18)_100%)]"
            aria-hidden
          />

          <div className="relative mx-auto flex min-h-[25rem] w-full max-w-[90rem] items-end px-4 pb-12 pt-[calc(5.5rem+4.25rem)] sm:min-h-[27rem] sm:px-6 sm:pb-14 sm:pt-[calc(6.25rem+4.75rem)] md:min-h-[30rem] lg:min-h-[33rem] lg:px-8 lg:pb-16">
            <div className="max-w-[42rem]">
              <nav
                data-reveal
                aria-label={site.ui.breadcrumb}
                className="text-[0.78rem] text-white/75"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-white">
                      {site.ui.homeLink}
                    </Link>
                  </li>
                  <li aria-hidden className="text-white/40">
                    /
                  </li>
                  <li>
                    <Link href={categoryHref} className="hover:text-white">
                      {category?.shortLabel ?? "Courses"}
                    </Link>
                  </li>
                </ol>
              </nav>

              <div data-reveal className="mt-5 flex items-center gap-2.5">
                <SectionMark />
                <p className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white">
                  {category?.label ?? "Course"}
                </p>
              </div>

              <h1
                data-reveal
                className="mt-4 font-sans text-[1.85rem] font-bold uppercase leading-[1.08] tracking-[-0.025em] text-white sm:text-[2.35rem] md:text-[2.75rem]"
              >
                {course.seoTitle}
              </h1>
              <p
                data-reveal
                className="mt-4 max-w-[36rem] text-[0.98rem] leading-7 text-white/88 sm:text-[1.05rem]"
              >
                {course.benefit}
              </p>
              {showNonFloridaCeNote ? (
                <p
                  data-reveal
                  className="mt-4 max-w-[36rem] rounded-[var(--radius-control)] border border-white/25 bg-black/20 px-3.5 py-3 text-[0.88rem] leading-6 text-white/90"
                >
                  This course does not award Florida real estate continuing
                  education (CE) credit unless expressly stated below.
                </p>
              ) : null}
              <a
                data-reveal
                href="#formats"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-white px-5 text-[0.9rem] font-bold text-[#002448] transition-colors hover:bg-[#C08430] hover:text-[#001830]"
              >
                {isBookstore ? site.ui.seeBookOrder : site.ui.chooseFormat}
                <ArrowRightIcon size={16} weight="bold" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Standard course information: before purchase */}
      <section
        data-reveal-section
        id="course-information"
        className="scroll-mt-28 border-b border-black/8 bg-white"
      >
        <div className="mx-auto w-full max-w-[90rem] px-4 py-12 sm:px-6 md:py-14 lg:px-8">
          <div data-reveal className="flex items-center gap-2.5">
            <SectionMark />
            <p className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[#001830]">
              {isBookstore ? "Before you order" : "Before you enroll"}
            </p>
          </div>
          <h2
            data-reveal
            className="mt-3 font-sans text-[1.65rem] font-bold tracking-[-0.02em] text-[#001830] sm:text-[1.85rem]"
          >
            {isBookstore ? "Book information" : "Course information"}
          </h2>
          <p
            data-reveal
            className="mt-3 max-w-[42rem] text-[0.98rem] leading-7 text-[#5A6B7A]"
          >
            {isBookstore
              ? "Review these details before you order. Print checkout opens below."
              : "Review these details before you purchase. Enrollment opens by format below."}
          </p>

          <dl
            data-reveal
            className="mt-8 overflow-hidden rounded-[var(--radius-panel)] border border-[#d5dde6]"
          >
            {infoRows.map((row, index) => (
              <div
                key={row.label}
                className={`grid gap-2 px-5 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6 sm:px-6 ${
                  index > 0 ? "border-t border-[#d5dde6]" : ""
                }`}
              >
                <dt className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#5A6B7A]">
                  {row.label}
                </dt>
                <dd className="text-[0.98rem] leading-7 text-[#001830]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {outcomes.length > 1 ? (
            <div data-reveal className="mt-10">
              <h3 className="font-sans text-[1.2rem] font-bold tracking-[-0.015em] text-[#001830]">
                Learning objectives
              </h3>
              <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {outcomes.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-[var(--radius-panel)] border border-[#d5dde6] bg-[#F7FAFC] px-4 py-4"
                  >
                    <span className="font-sans text-[0.75rem] font-bold tabular-nums text-[#C08430]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] leading-7 text-[#001830]">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. Formats & enrollment */}
      <section
        data-reveal-section
        id="formats"
        className="scroll-mt-28 bg-[#F7F3EE]"
      >
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div data-reveal className="flex items-center gap-2.5">
            <SectionMark />
            <p className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-black">
              {isBookstore ? "Order options" : "Formats & tuition"}
            </p>
          </div>
          <h2
            data-reveal
            className="mt-4 font-sans text-[2rem] font-bold tracking-[-0.02em] text-black sm:text-[2.35rem]"
          >
            {isBookstore ? "Order this book" : "Enroll by format"}
          </h2>
          <p
            data-reveal
            className="mt-3 max-w-[40rem] text-[1rem] leading-7 text-[#746C66]"
          >
            {isBookstore ? (
              <>
                Use{" "}
                <strong className="font-semibold text-[#2A3340]">
                  Order Book
                </strong>{" "}
                to open print checkout, or{" "}
                <strong className="font-semibold text-[#2A3340]">
                  Ask About This Book
                </strong>{" "}
                if a buy link is not live yet. Each button includes the refund
                disclosure.
              </>
            ) : (
              <>
                Use{" "}
                <strong className="font-semibold text-[#2A3340]">
                  Enroll Now
                </strong>{" "}
                for self-paced options,{" "}
                <strong className="font-semibold text-[#2A3340]">
                  View Dates &amp; Enroll
                </strong>{" "}
                for livestream or in person, and{" "}
                <strong className="font-semibold text-[#2A3340]">
                  Get Notified
                </strong>{" "}
                when a format is not open yet. Each button includes the required
                refund disclosure.
              </>
            )}
          </p>

          <div data-reveal className="mt-10">
            {formatCards ?? <CourseFormatCards course={course} />}
          </div>

          {included.length > 0 ? (
            <div data-reveal className="mt-12">
              <div className="flex items-center gap-2.5">
                <SectionMark />
                <p className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-black">
                  Included
                </p>
              </div>
              <h3 className="mt-3 font-sans text-[1.45rem] font-bold tracking-[-0.02em] text-black sm:text-[1.6rem]">
                {site.ui.includedTitle}
              </h3>

              <ul
                className={`mt-6 grid grid-cols-1 gap-3 ${
                  included.length === 1 ? "max-w-2xl" : "sm:grid-cols-2"
                }`}
              >
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 rounded-[var(--radius-panel)] border border-[#e0d8ce] bg-white px-5 py-5 sm:px-6"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#F7F3EE] text-[#C08430]">
                      <CheckIcon size={14} weight="bold" aria-hidden />
                    </span>
                    <span className="text-[0.98rem] font-medium leading-7 text-[#2A3340]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. Related */}
      {related.length > 0 ? (
        <section data-reveal-section className="bg-white">
          <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
            <h2
              data-reveal
              className="font-sans text-[1.75rem] font-bold tracking-[-0.02em] text-black sm:text-[2rem]"
            >
              {site.ui.otherCourses}
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} data-reveal>
                  <Link
                    href={`/courses/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-[#d5dde6] bg-white transition-shadow hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#E8E2DA]">
                      <Image
                        src={sideImageForCourse(item)}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 28vw, 90vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-6 pb-5 pt-5">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#746C66]">
                        {item.hoursLabel}
                      </p>
                      <h3 className="mt-2.5 font-sans text-[1.12rem] font-bold leading-snug text-black">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[0.9rem] leading-6 text-[#746C66] line-clamp-2">
                        {item.benefit}
                      </p>
                    </div>
                    <div className="flex items-center justify-between bg-[#002448] px-5 py-3.5 text-[0.88rem] font-bold text-white transition-colors group-hover:bg-[#003054]">
                      <span>{site.ui.viewDetails}</span>
                      <ArrowRightIcon size={16} weight="bold" aria-hidden />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <HomeQuestions />
    </div>
  );
}
