import type { Metadata } from "next";
import { CatalogHero } from "@/components/CatalogHero";
import { CustomCursor } from "@/components/CustomCursor";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { MINIDIVAS_HERO_IMAGE } from "./_components/constants";
import { MiniDivasPackages } from "./_components/MiniDivasPackages";
import { MiniDivasHomeSpa } from "./_components/MiniDivasHomeSpa";
import { MiniDivasGallery } from "./_components/MiniDivasGallery";

export const metadata: Metadata = {
  title: "Spa de Niñas Mini Divas | Fiestas Infantiles en Roldanillo",
  description:
    "Iniciación lúdica al amor propio y celebraciones de cumpleaños de niñas en Roldanillo. Planes compartidos madre-hija libres de estrés logístico.",
  alternates: {
    canonical: "/minidivas",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/minidivas`,
    title: "Spa de Niñas Mini Divas | Zen Spa Roldanillo",
    description:
      "Fiestas infantiles de spa y planes madre e hija en Roldanillo, Valle del Cauca.",
    images: [
      {
        url: MINIDIVAS_HERO_IMAGE,
        alt: "Mini Divas Spa infantil en Zen Spa Roldanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spa de Niñas Mini Divas | Zen Spa Roldanillo",
    description: "Celebraciones infantiles de bienestar en Roldanillo.",
    images: [MINIDIVAS_HERO_IMAGE],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Mini Divas", path: "/minidivas" },
]);

export default function MiniDivasPage() {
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
        title="Mini Divas"
        subtitle="Su Momento de Brillar"
        backgroundImage={MINIDIVAS_HERO_IMAGE}
        imageAlt="Mini Divas Spa infantil en Roldanillo - tarde de mascarillas de pepino, peinado fantasía y helado"
        overlayDepth="deep"
      />

      <MiniDivasPackages />
      <MiniDivasHomeSpa />
      <MiniDivasGallery />
    </main>
  );
}
