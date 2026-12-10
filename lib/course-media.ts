import type { Course } from "@/content/site";

const pdImages: Record<string, string> = {
  "the-voice-that-sells": "/images/pd-voice-sells.jpg",
  "the-5-ws-of-selling": "/images/pd-5ws-selling.jpg",
  "leading-diverse-teams": "/images/pd-leading-teams.jpg",
  "presenting-across-cultures": "/images/pd-presenting-cultures.jpg",
  "negotiating-across-cultures": "/images/pd-negotiating-cultures.jpg",
  "introduction-to-commercial-real-estate": "/images/pd-commercial-re.jpg",
  "introduction-to-business-brokerage": "/images/pd-business-brokerage.jpg",
  "from-trade-mission-to-real-estate-opportunity":
    "/images/pd-trade-mission.jpg",
  "geopolitics-and-real-estate-investment": "/images/pd-geopolitics-invest.jpg",
  "global-clients-local-business": "/images/pd-global-clients.jpg",
  "when-businesses-cross-borders": "/images/pd-cross-borders-map.jpg",
  "short-sales-distressed-properties": "/images/pd-short-sales.jpg",
  "reo-default-real-estate": "/images/pd-reo-default.jpg",
};

/** Unique Florida / product card imagery — one image per slug. */
const floridaImages: Record<string, string> = {
  "sales-pre-license": "/images/contact-home.jpg",
  "broker-pre-license": "/images/fl-card-broker.jpg",
  "sales-post-license": "/images/fl-card-coastal.jpg",
  "continuing-education": "/images/hero-banner.jpg",
  "core-law": "/images/fl-card-law.jpg",
  "ethics-business-practices": "/images/fl-card-ethics.jpg",
  "reactivation": "/images/fl-card-reactivation.jpg",
  "broker-post-license-management": "/images/classroom.jpg",
  "broker-post-license-investment": "/images/pd-geopolitics-invest.jpg",
  "ultimate-real-estate-exam-prep": "/images/hero-study.jpg",
  "smart-pill-real-estate-exam-prep": "/images/path-renew-study.jpg",
  "real-estate-flashcards": "/images/books.jpg",
  "mutual-recognition-exam-prep": "/images/florida-skyline.jpg",
  "sales-associate-pre-license-textbook": "/images/fl-card-license.jpg",
  "sales-associate-post-license-textbook":
    "/images/bookstore/post-license-textbook.jpg",
  "continuing-education-textbook": "/images/bookstore/ce-textbook.jpg",
  "mutual-recognition-textbook": "/images/keys-home.jpg",
  "reactivation-textbook": "/images/hero-open-home.jpg",
  "sales-associate-exam-prep-manual":
    "/images/bookstore/exam-prep-manual.jpg",
};

function imageForSlug(course: Course) {
  return pdImages[course.slug] ?? floridaImages[course.slug] ?? null;
}

/** Prefer real-estate relevant photography by topic / slug. */
export function heroImageForCourse(course: Course) {
  const mapped = imageForSlug(course);
  if (mapped) return mapped;

  const topic = course.floridaTopic;
  if (topic === "get-license") return "/images/contact-home.jpg";
  if (topic === "become-broker") return "/images/fl-card-broker.jpg";
  if (topic === "sales-post-license") return "/images/fl-card-coastal.jpg";
  if (topic === "broker-post-license") return "/images/fl-card-office.jpg";
  if (topic === "continuing-education") return "/images/hero-banner.jpg";
  if (topic === "reactivation") return "/images/fl-card-reactivation.jpg";
  if (topic === "exam-prep") return "/images/hero-study.jpg";
  if (topic === "mutual-recognition") return "/images/florida-skyline.jpg";
  if (topic === "bookstore") return "/images/books.jpg";
  if (course.categoryIds.includes("professional-development")) {
    return "/images/pd-category-hero.jpg";
  }
  if (course.categoryIds.includes("international-business")) {
    return "/images/florida-skyline.jpg";
  }
  return "/images/hero-open-home.jpg";
}

export function sideImageForCourse(course: Course) {
  const mapped = imageForSlug(course);
  if (mapped) return mapped;

  const topic = course.floridaTopic;
  if (topic === "get-license") return "/images/contact-home.jpg";
  if (topic === "become-broker") return "/images/fl-card-broker.jpg";
  if (topic === "continuing-education") return "/images/hero-banner.jpg";
  if (topic === "sales-post-license") return "/images/fl-card-coastal.jpg";
  if (topic === "broker-post-license") return "/images/fl-card-office.jpg";
  if (topic === "reactivation") return "/images/fl-card-reactivation.jpg";
  if (topic === "exam-prep") return "/images/hero-study.jpg";
  if (topic === "mutual-recognition") return "/images/florida-skyline.jpg";
  if (topic === "bookstore") return "/images/notebook.jpg";
  if (course.categoryIds.includes("professional-development")) {
    return "/images/pd-category-hero.jpg";
  }
  return "/images/florida-skyline.jpg";
}

export function cardImageForCourse(course: Course) {
  return sideImageForCourse(course);
}
