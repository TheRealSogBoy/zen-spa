import type { Metadata } from "next";
import { CatalogHero } from "@/components/CatalogHero";
import { CustomCursor } from "@/components/CustomCursor";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { EXPERIENCIAS_HERO_IMAGE } from "./_components/constants";
import { ExperienciasPackagesSection } from "./_components/ExperienciasPackagesSection";
import { ExperienciasRitualsSection } from "./_components/ExperienciasRitualsSection";
import { ExperienciasGallery } from "./_components/ExperienciasGallery";

export const metadata: Metadata = {
  title: "Experiencias de Spa en Pareja y Amigas en Roldanillo",
  description:
    "Disfruta de absoluta privacidad acústica y confort premium en nuestro santuario de Roldanillo. Rituales con baño de vapor, masajes sincronizados y experiencias para dos.",
  alternates: {
    canonical: "/experiencias",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/experiencias`,
    title: "Experiencias de Spa en Pareja y Amigas | Zen Spa Roldanillo",
    description:
      "Santuario privado para parejas y amigas en Roldanillo, Valle del Cauca.",
    images: [
      {
        url: EXPERIENCIAS_HERO_IMAGE,
        alt: "Ritual de spa en pareja en Zen Spa Roldanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spa en Pareja en Roldanillo | Zen Spa Bienestar",
    description: "Rituales exclusivos de bienestar para parejas y amigas en Roldanillo.",
    images: [EXPERIENCIAS_HERO_IMAGE],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Experiencias", path: "/experiencias" },
]);

export default function ExperienciasPage() {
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
        title="Experiencias"
        subtitle="Catálogo de Bienestar"
        backgroundImage={EXPERIENCIAS_HERO_IMAGE}
        imageAlt="Ritual de spa en pareja en Roldanillo con copas de vino y masajes relajantes de cuerpo completo"
      />

      <ExperienciasPackagesSection />
      <ExperienciasRitualsSection />
      <ExperienciasGallery />
    </main>
  );
}
