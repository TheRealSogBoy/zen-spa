import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildBreadcrumbJsonLd } from "@/lib/business";
import { PilotsLanding } from "../_components/PilotsLanding";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  isValidLanguageCode,
} from "../_data/config";
import { getTranslation } from "../_data/i18n";
import {
  buildPilotsPageMetadata,
  buildPilotsStructuredData,
} from "../_data/seo";

interface LocalizedPilotsPageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LANGUAGES.filter((l) => l.code !== DEFAULT_LANGUAGE).map((l) => ({
    lang: l.code,
  }));
}

export async function generateMetadata({
  params,
}: LocalizedPilotsPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLanguageCode(lang) || lang === DEFAULT_LANGUAGE) {
    return {};
  }
  return buildPilotsPageMetadata(lang);
}

export default async function LocalizedPilotsPage({
  params,
}: LocalizedPilotsPageProps) {
  const { lang } = await params;
  if (!isValidLanguageCode(lang) || lang === DEFAULT_LANGUAGE) {
    notFound();
  }

  const translation = getTranslation(lang);
  const structuredData = buildPilotsStructuredData(lang);
  const breadcrumbData = buildBreadcrumbJsonLd([
    { name: "Zen Spa Bienestar", path: "/" },
    { name: "Fly & Recover", path: "/pilots" },
    { name: lang.toUpperCase(), path: `/pilots/${lang}` },
  ]);

  return (
    <>
      <script
        id="pilots-dayspa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        id="pilots-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />
      <PilotsLanding
        initialLang={lang}
        translation={translation}
        isLocalizedRoute
      />
    </>
  );
}
