import type { MetadataRoute } from "next";
import { SITE_URL, isServerProduction } from "@/lib/business";
import { getAllPosts } from "@/lib/posts";
import { LANGUAGES } from "@/app/pilots/_data/config";

function buildPilotsAlternates(): Record<string, string> {
  const map: Record<string, string> = {
    "x-default": `${SITE_URL}/pilots`,
    en: `${SITE_URL}/pilots`,
  };
  for (const lang of LANGUAGES) {
    if (lang.code !== "en") {
      map[lang.code] = `${SITE_URL}/pilots/${lang.code}`;
    }
  }
  return map;
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isServerProduction()) {
    return [];
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/masajes`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/faciales`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/experiencias`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/bronceado`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/minidivas`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/corporativo`,
      lastModified: "2026-12-21",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/nosotros`,
      lastModified: "2026-12-21",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/politicas-de-privacidad`,
      lastModified: "2026-12-21",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const pilotsAlternates = buildPilotsAlternates();

  const pilotsRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/pilots`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: pilotsAlternates,
      },
    },
    ...LANGUAGES.filter((l) => l.code !== "en").map((lang) => ({
      url: `${SITE_URL}/pilots/${lang.code}`,
      lastModified: "2026-12-21",
      changeFrequency: "weekly" as const,
      priority: lang.code === "es" ? 0.9 : 0.8,
      alternates: {
        languages: pilotsAlternates,
      },
    })),
  ];

  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedISO ?? post.dateISO,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...pilotsRoutes, ...blogRoutes];
}
