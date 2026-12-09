import type { Metadata } from "next";
import { HomeAdvantages } from "@/components/home-advantages";
import { HomeConnect } from "@/components/home-connect";
import { HomeHero } from "@/components/home-hero";
import { HomeQuestions } from "@/components/home-questions";
import { HomeUpcoming } from "@/components/home-upcoming";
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
      <HomeUpcoming />
      <HomeConnect />
      <HomeQuestions />
    </>
  );
}
