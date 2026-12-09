import type { Metadata } from "next";
import { HomeQuestions } from "@/components/home-questions";
import { PolicyFooterLinks } from "@/components/policy-sections";
import { SimplePageHero } from "@/components/simple-page-hero";
import { site } from "@/content/site";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: site.studentPolicies.title,
  description: site.studentPolicies.lede,
  path: "/student-policies",
});

function sectionId(heading: string) {
  if (/accessibility/i.test(heading)) return "accessibility";
  return heading
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function StudentPoliciesPage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Student Policies"
        label="Student Resources"
        title={site.studentPolicies.title}
        lede={site.studentPolicies.lede}
      />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <article className="mx-auto max-w-[46rem]">
            <div className="divide-y divide-[#e4ddd3] overflow-hidden rounded-[var(--radius-panel)] border border-[#e4ddd3]">
              {site.studentPolicies.sections.map((section) => {
                const id = sectionId(section.heading);
                return (
                  <details
                    key={section.heading}
                    id={id}
                    className="group scroll-mt-28 bg-white open:bg-[#FBF8F3]"
                  >
                    <summary className="cursor-pointer list-none px-5 py-4 font-sans text-[1.05rem] font-bold tracking-[-0.015em] text-[#001830] marker:content-none [&::-webkit-details-marker]:hidden">
                      <span className="flex items-center justify-between gap-4">
                        {section.heading}
                        <span
                          className="text-[1.25rem] font-normal text-[#C08430] transition-transform group-open:rotate-45"
                          aria-hidden
                        >
                          +
                        </span>
                      </span>
                    </summary>
                    <div className="space-y-3 px-5 pb-5 text-[0.98rem] leading-7 text-[#5A6B7A]">
                      <p>{section.body}</p>
                    </div>
                  </details>
                );
              })}
            </div>

            <PolicyFooterLinks
              links={[
                { href: "/terms", label: "Terms & Conditions" },
                { href: "/refund", label: "Refund Policy" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/contact", label: "Contact Us" },
              ]}
            />
          </article>
        </div>
      </section>

      <HomeQuestions />
    </>
  );
}
