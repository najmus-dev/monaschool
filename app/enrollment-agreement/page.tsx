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
  title: site.enrollmentAgreement.title,
  description: site.enrollmentAgreement.lede,
  path: "/enrollment-agreement",
});

export default function EnrollmentAgreementPage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Enrollment Agreement"
        label="Policies"
        title={site.enrollmentAgreement.title}
        lede={site.enrollmentAgreement.lede}
      />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <article className="mx-auto max-w-[46rem]">
            {site.enrollmentAgreement.note ? (
              <p className="mb-8 text-[1rem] leading-7 text-[#5A6B7A]">
                {site.enrollmentAgreement.note}
              </p>
            ) : null}
            <PolicySections sections={site.enrollmentAgreement.sections} />
            <PolicyFooterLinks
              links={[
                { href: "/terms", label: "Terms & Conditions" },
                { href: "/refund", label: "Refund Policy" },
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
