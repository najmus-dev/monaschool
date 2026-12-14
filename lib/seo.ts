import type { Metadata } from "next";
import type { Course, FaqItem } from "@/content/site";
import { site } from "@/content/site";
import { heroImageForCourse } from "@/lib/course-media";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

/** Preview / local builds stay out of search indexes until production. */
export function shouldIndexSite() {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true") return true;
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false") return false;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return false;
  }
  if (process.env.NODE_ENV !== "production") return false;
  return true;
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: string;
}): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const ogImage = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : [{ url: site.home.heroImage, alt: site.home.heroImageAlt }];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: ogImage,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage[0].url],
    },
    robots: shouldIndexSite()
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteUrl}/#organization`,
    name: site.school.name,
    alternateName: site.school.shortName,
    url: siteUrl,
    description: site.school.description,
    slogan: site.school.tagline,
    ...(site.school.email ? { email: site.school.email } : {}),
    telephone: site.school.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.school.city,
      addressRegion: "FL",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Florida",
    },
    logo: absoluteUrl(site.school.logoSrc),
    image: absoluteUrl(site.home.heroImage),
    identifier: {
      "@type": "PropertyValue",
      name: "Florida DBPR Real Estate School License",
      value: site.school.dbprLicenseNumber,
    },
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.school.name,
    url: siteUrl,
    description: site.school.description,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
  };
}

function courseModeForFormat(format: Course["formats"][number]["format"]) {
  switch (format) {
    case "self-paced":
      return "online";
    case "livestream":
      return "online";
    case "classroom":
      return "onsite";
    case "correspondence":
      return "distance learning";
    default:
      return "online";
  }
}

export function courseJsonLd(course: Course) {
  const siteUrl = getSiteUrl();
  const url = absoluteUrl(`/courses/${course.slug}`);
  const image = absoluteUrl(heroImageForCourse(course));

  const offers = course.formats
    .filter(
      (format) =>
        format.enrollReady !== false &&
        format.priceCents > 0 &&
        /^https?:\/\//i.test(format.enrollUrl),
    )
    .map((format) => ({
      "@type": "Offer",
      category: format.formatLabel,
      price: (format.priceCents / 100).toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: format.enrollUrl,
    }));

  const instances = course.formats.map((format) => ({
    "@type": "CourseInstance",
    name: `${course.title}: ${format.formatLabel}`,
    courseMode: courseModeForFormat(format.format),
    ...(format.courseNumber ? { courseCode: format.courseNumber } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.benefit,
    url,
    image,
    provider: {
      "@id": `${siteUrl}/#organization`,
      "@type": "EducationalOrganization",
      name: site.school.name,
      url: siteUrl,
    },
    ...(course.hoursLabel ? { timeRequired: course.hoursLabel } : {}),
    ...(course.audience ? { audience: { "@type": "Audience", audienceType: course.audience } } : {}),
    ...(instances.length ? { hasCourseInstance: instances } : {}),
    ...(offers.length ? { offers } : {}),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
