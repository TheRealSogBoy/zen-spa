import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd } from "@/lib/business";
import { PilotsLanding } from "./_components/PilotsLanding";
import { getTranslation } from "./_data/i18n";
import {
  buildPilotsPageMetadata,
  buildPilotsStructuredData,
} from "./_data/seo";

export const metadata: Metadata = buildPilotsPageMetadata("en");

const enTranslation = getTranslation("en");
const structuredData = buildPilotsStructuredData("en");
const breadcrumbData = buildBreadcrumbJsonLd([
  { name: "Zen Spa Bienestar", path: "/" },
  { name: "Fly & Recover (Pilots)", path: "/pilots" },
]);

export default function PilotsPage() {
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
      <PilotsLanding initialLang="en" translation={enTranslation} />
    </>
  );
}
