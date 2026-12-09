import type { MetadataRoute } from "next";
import { courses } from "@/content/site";
import { shouldIndexSite } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!shouldIndexSite()) {
    return [];
  }

  const base = getSiteUrl();
  const now = new Date();

  const primary = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    {
      path: "/florida-real-estate",
      priority: 0.95,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/professional-development",
      priority: 0.85,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/international-business",
      priority: 0.85,
      changeFrequency: "weekly" as const,
    },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/license", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const secondary = [
    "/instructors/apply",
    "/privacy",
    "/terms",
    "/refund",
    "/student-policies",
    "/enrollment-agreement",
    "/cookies",
  ].map((path) => ({
    path,
    priority: 0.4,
    changeFrequency: "yearly" as const,
  }));

  const staticRoutes = [...primary, ...secondary].map((route) => ({
    url: `${base}${route.path || "/"}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const courseRoutes = courses
    .filter((course) => course.published)
    .map((course) => ({
      url: `${base}/courses/${course.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...courseRoutes];
}
