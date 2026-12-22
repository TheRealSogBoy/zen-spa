import type { Metadata } from "next";
import { CatalogHero } from "@/components/CatalogHero";
import { CustomCursor } from "@/components/CustomCursor";
import { SeasonalPilotsBanner } from "@/components/SeasonalPilotsBanner";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { MasajesIntroSection } from "./_components/MasajesIntroSection";
import { MasajesCatalogSection } from "./_components/MasajesCatalogSection";

export const metadata: Metadata = {
  title: "Masajes Relajantes, Deportivos y Terapéuticos en Roldanillo",
  description:
    "Masajes relajantes, deportivos y terapéuticos en Roldanillo, Valle del Cauca. Piedras volcánicas, bambuterapia y cabinas privadas en Urbanización San Esteban.",
  alternates: {
    canonical: "/masajes",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/masajes`,
    title: "Masajes Relajantes, Deportivos y Terapéuticos | Zen Spa Roldanillo",
    description:
      "Terapia corporal profunda, masaje deportivo para atletas y parapentistas, piedras volcánicas y bambuterapia en Roldanillo.",
    images: [
      {
        url: "/images/masajes/portada-masajes.webp",
        alt: "Masaje relajante con piedras volcánicas en Zen Spa Roldanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masajes en Roldanillo | Zen Spa Bienestar",
    description:
      "Masajes relajantes, deportivos y terapéuticos en cabinas privadas en Roldanillo.",
    images: ["/images/masajes/portada-masajes.webp"],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Masajes", path: "/masajes" },
]);

export default function MasajesPage() {
  return (
    <main className="relative min-h-screen bg-zen-beige pb-0 selection:bg-zen-pink selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <CustomCursor />

      <CatalogHero
        title="Masajes"
        subtitle="Catálogo de Bienestar"
        backgroundImage="/images/masajes/portada-masajes.webp"
        imageAlt="Masaje relajante con piedras volcánicas y bambuterapia en cabina insonorizada en el norte del Valle"
      />

      <SeasonalPilotsBanner variant="masajes" />

      <MasajesIntroSection />
      <MasajesCatalogSection />
    </main>
  );
}
