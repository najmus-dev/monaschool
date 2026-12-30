import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeAdvantages } from "@/components/home-advantages";
import { HomeConnect } from "@/components/home-connect";
import { HomeHero } from "@/components/home-hero";
import { HomeQuestions } from "@/components/home-questions";
import { LiveUpcoming } from "@/components/live-upcoming";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: site.home.metaTitle,
  absoluteTitle: `${site.home.metaTitle} | ${site.school.name}`,
  description: site.school.description,
  path: "/",
  image: site.home.heroImage,
  imageAlt: site.home.heroImageAlt,
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAdvantages />
      <Suspense fallback={null}>
        <LiveUpcoming />
      </Suspense>
      <HomeConnect />
      <HomeQuestions />
    </>
  );
}
