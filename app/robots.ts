import type { MetadataRoute } from "next";
import { shouldIndexSite } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  const indexable = shouldIndexSite();

  if (!indexable) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/reviews", "/admin", "/student"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
