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
  title: site.refund.title,
  description: site.refund.lede,
  path: "/refund",
});

export default function RefundPage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Refund & Cancellation"
        label="Policies"
        title={site.refund.title}
        lede={site.refund.lede}
      />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <article className="mx-auto max-w-[46rem]">
            {site.refund.note ? (
              <p className="mb-8 text-[1rem] leading-7 text-[#5A6B7A]">
                {site.refund.note}
              </p>
            ) : null}
            <PolicySections sections={site.refund.sections} />
            <PolicyFooterLinks
              links={[
                { href: "/terms", label: "Terms & Conditions" },
                { href: "/student-policies", label: "Student Policies" },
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
