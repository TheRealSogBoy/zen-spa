import type { MetadataRoute } from "next";
import { SITE_URL, isServerProduction } from "@/lib/business";

export default function robots(): MetadataRoute.Robots {
  if (!isServerProduction()) {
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
      allow: ["/", "/data/meta_catalog.csv"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
