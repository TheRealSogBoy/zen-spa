import type { Metadata } from "next";
import { CatalogHero } from "@/components/CatalogHero";
import { CustomCursor } from "@/components/CustomCursor";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { FACIALES_HERO_IMAGE_SRC } from "./_components/faciales-constants";
import { FacialesIntroSection } from "./_components/FacialesIntroSection";
import { FacialesTreatmentsSection } from "./_components/FacialesTreatmentsSection";

export const metadata: Metadata = {
  title: "Limpieza Facial Profunda y Dermoestética en Roldanillo",
  description:
    "Desintoxica tu piel del calor y la pavesa agrícola del Valle. Tratamientos faciales dermoestéticos con pala ultrasónica y microdermoabrasión en Roldanillo.",
  alternates: {
    canonical: "/faciales",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/faciales`,
    title: "Limpieza Facial Profunda y Dermoestética | Zen Spa Roldanillo",
    description:
      "Tratamientos faciales con pala ultrasónica, punta de diamante e hidratación profunda en Roldanillo, Valle del Cauca.",
    images: [
      {
        url: FACIALES_HERO_IMAGE_SRC,
        alt: "Tratamientos faciales dermoestéticos en Zen Spa Roldanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Limpieza Facial en Roldanillo | Zen Spa Bienestar",
    description:
      "Tratamientos faciales dermoestéticos avanzados en Roldanillo, Valle del Cauca.",
    images: [FACIALES_HERO_IMAGE_SRC],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Tratamientos Faciales", path: "/faciales" },
]);

export default function FacialesPage() {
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
        title="Faciales"
        subtitle="Catálogo de Tratamientos"
        backgroundImage={FACIALES_HERO_IMAGE_SRC}
        imageAlt="Tratamientos Faciales Zen Spa Roldanillo — imagen de portada dermoestética"
      />
      <FacialesIntroSection />
      <FacialesTreatmentsSection />
    </main>
  );
}
