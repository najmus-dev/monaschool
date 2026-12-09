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
  title: site.cookies.title,
  description: site.cookies.lede,
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <>
      <SimplePageHero
        breadcrumb="Cookie Policy"
        label="Policies"
        title={site.cookies.title}
        lede={site.cookies.lede}
      />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <article className="mx-auto max-w-[46rem]">
            {site.cookies.note ? (
              <p className="mb-8 text-[1rem] leading-7 text-[#5A6B7A]">
                {site.cookies.note}
              </p>
            ) : null}
            <PolicySections sections={site.cookies.sections} />
            <PolicyFooterLinks
              links={[
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms & Conditions" },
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
