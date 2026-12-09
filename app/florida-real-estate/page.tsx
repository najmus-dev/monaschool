import type { Metadata } from "next";
import Link from "next/link";
import { getCourse, getLearningCategory, site } from "@/content/site";
import type { Course } from "@/content/site";
import { CategoryCourseGroups } from "@/components/category-course-groups";
import { CategoryMediaHero } from "@/components/category-media-hero";
import { FloridaPathStrip } from "@/components/florida-path-strip";
import { HomeQuestions } from "@/components/home-questions";

const category = getLearningCategory("florida-real-estate");

/** Florida paths aligned with Master Brief career navigation (item 05). */
const floridaGroups = [
  {
    id: "get-licensed",
    section: "Start & Advance your Career",
    title: "Get My Real Estate License",
    slugs: ["sales-pre-license"],
  },
  {
    id: "first-renewal",
    section: "Start & Advance your Career",
    title: "Complete My First Renewal",
    slugs: ["sales-post-license"],
  },
  {
    id: "renew-ce",
    section: "Start & Advance your Career",
    title: "Renew My License (CE)",
    slugs: [
      "continuing-education",
      "core-law",
      "ethics-business-practices",
    ],
  },
  {
    id: "reactivate",
    section: "Start & Advance your Career",
    title: "Reactivate My License",
    slugs: ["reactivation"],
  },
  {
    id: "become-broker",
    section: "Take The Next Step",
    title: "Become a Real Estate Broker",
    slugs: ["broker-pre-license"],
  },
  {
    id: "broker-first-renewal",
    section: "Take The Next Step",
    title: "Complete My Broker First Renewal",
    slugs: [
      "broker-post-license-management",
      "broker-post-license-investment",
    ],
  },
  {
    id: "exam-prep",
    section: "Study Tools & Materials",
    title: "Prepare for My Exam",
    slugs: [
      "ultimate-real-estate-exam-prep",
      "smart-pill-real-estate-exam-prep",
      "real-estate-flashcards",
    ],
  },
  {
    id: "mutual-recognition",
    section: "Study Tools & Materials",
    title: "Mutual Recognition",
    slugs: ["mutual-recognition-exam-prep"],
  },
  {
    id: "bookstore",
    section: "Study Tools & Materials",
    title: "Bookstore",
    slugs: [
      "sales-associate-pre-license-textbook",
      "sales-associate-post-license-textbook",
      "continuing-education-textbook",
      "mutual-recognition-textbook",
      "reactivation-textbook",
      "sales-associate-exam-prep-manual",
    ],
  },
] as const;

export const metadata: Metadata = {
  title: category?.pageTitle ?? "Florida Real Estate",
  description: category?.pageLede,
  alternates: { canonical: "/florida-real-estate" },
  openGraph: {
    title: category?.pageTitle ?? "Florida Real Estate",
    description: category?.pageLede,
    url: "/florida-real-estate",
    images: [
      {
        url: "/images/florida-skyline.jpg",
        alt: "Florida skyline representing real estate careers",
      },
    ],
  },
};

function resolveGroupCourses(slugs: readonly string[]): Course[] {
  return slugs
    .map((slug) => getCourse(slug))
    .filter((course): course is Course => Boolean(course));
}

export default function FloridaRealEstatePage() {
  if (!category) {
    return null;
  }

  const groups = floridaGroups
    .map((group) => ({
      ...group,
      courses: resolveGroupCourses(group.slugs),
    }))
    .filter((group) => group.courses.length > 0);

  return (
    <>
      <CategoryMediaHero
        breadcrumb="Florida Real Estate Courses"
        label="Florida licensing"
        title={category.pageTitle}
        lede={category.pageLede}
        image="/images/florida-skyline.jpg"
        imageAlt="Miami skyline at dusk representing Florida real estate careers"
        imagePosition="center 62%"
        ctaHref="#courses"
        ctaLabel="Browse courses"
      />

      <FloridaPathStrip />

      <section id="courses" className="scroll-mt-28 bg-[#F4F7FA]">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#C08430]">
              Course catalog
            </p>
            <h2 className="mt-2 font-sans text-[1.75rem] font-bold tracking-[-0.02em] text-[#001830] sm:text-[2rem]">
              Florida Licensing Courses
            </h2>
            <p className="mt-3 text-[0.98rem] leading-7 text-[#5A6B7A]">
              Browse by path — licensing, renewal, broker education, exam prep,
              mutual recognition, and bookstore materials. Open an item for
              formats, tuition, and next steps. Exam prep is optional and does
              not replace required licensing education.
            </p>
          </div>

          <CategoryCourseGroups groups={groups} />
        </div>
      </section>

      <section
        id="help"
        className="scroll-mt-28 border-y border-[#d5dde6] bg-white"
      >
        <div className="mx-auto w-full max-w-[90rem] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#C08430]">
            We&apos;re Here to Help
          </p>
          <h2 className="mt-2 max-w-2xl font-sans text-[1.55rem] font-bold tracking-[-0.02em] text-[#001830] sm:text-[1.75rem]">
            Not Sure Which Course You Need? Talk to Us.
          </h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-7 text-[#5A6B7A]">
            Your education is more than a requirement. It&apos;s an investment
            in your future.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact?interest=registration&path=florida-real-estate"
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-black"
            >
              Talk to us
            </Link>
            <Link
              href="#courses"
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[#001830]/20 bg-white px-5 text-[0.9rem] font-bold text-[#001830] transition-colors hover:border-[#001830] hover:bg-[#F4F7FA]"
            >
              Browse all courses
            </Link>
            <a
              href={site.ui.studentLoginHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[#001830]/20 bg-white px-5 text-[0.9rem] font-bold text-[#001830] transition-colors hover:border-[#001830] hover:bg-[#F4F7FA]"
            >
              Student login
            </a>
          </div>
        </div>
      </section>

      <HomeQuestions />
    </>
  );
}
