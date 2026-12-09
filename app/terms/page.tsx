import type { Metadata } from "next";
import { HomeQuestions } from "@/components/home-questions";
import {
  PolicyFooterLinks,
  PolicySections,
} from "@/components/policy-sections";
import { SimplePageHero } from "@/components/simple-page-hero";
import { site } from "@/content/site";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: site.terms.title,
  description: site.terms.lede,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Terms"
        label="Policies"
        title={site.terms.title}
        lede={site.terms.lede}
      />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <article className="mx-auto max-w-[46rem]">
            {site.terms.note ? (
              <p className="mb-8 text-[1rem] leading-7 text-[#5A6B7A]">
                {site.terms.note}
              </p>
            ) : null}
            <PolicySections sections={site.terms.sections} />
            <PolicyFooterLinks
              links={[
                { href: "/refund", label: "Refund & Cancellation" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/student-policies", label: "Student Policies" },
                {
                  href: "/enrollment-agreement",
                  label: "Enrollment Agreement",
                },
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
