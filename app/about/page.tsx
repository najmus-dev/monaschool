import type { Metadata } from "next";
import { AboutFounder } from "@/components/about-founder";
import { AboutHero } from "@/components/about-hero";
import { AboutIntro } from "@/components/about-intro";
import { AboutValues } from "@/components/about-values";
import { HomeConnect } from "@/components/home-connect";
import { HomeQuestions } from "@/components/home-questions";
import { site } from "@/content/site";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: site.about.title,
  description: site.about.lede,
  path: "/about",
  image: site.about.heroImage,
  imageAlt: site.about.heroImageAlt,
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutFounder />
      <AboutValues />
      <HomeConnect />
      <HomeQuestions />
    </>
  );
}
