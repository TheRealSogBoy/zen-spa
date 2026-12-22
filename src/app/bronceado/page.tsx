import type { Metadata } from "next";
import { CatalogHero } from "@/components/CatalogHero";
import { CustomCursor } from "@/components/CustomCursor";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { BronceoIntroSection } from "./_components/BronceoIntroSection";
import { BronceoPricingSection } from "./_components/BronceoPricingSection";

export const metadata: Metadata = {
  title: "Bronceo Brasilero con Sol en Roldanillo",
  description:
    "Consigue tu marquinha perfecta de forma segura antes de las 11:00 AM con DHA orgánica de caña en nuestro solárium privado de Roldanillo, Valle del Cauca.",
  alternates: {
    canonical: "/bronceado",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/bronceado`,
    title: "Bronceo Brasilero con Sol | Zen Spa Roldanillo",
    description:
      "Bronceo brasilero con sol, sin sol e híbrido en solárium privado en Roldanillo.",
    images: [
      {
        url: "/images/bronceado/portada-bronceo.webp",
        alt: "Bronceo brasilero con sol en Zen Spa Roldanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bronceo Brasilero en Roldanillo | Zen Spa Bienestar",
    description: "Marquinha perfecta y segura antes de las 11:00 AM en Roldanillo.",
    images: ["/images/bronceado/portada-bronceo.webp"],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Bronceado", path: "/bronceado" },
]);

export default function BronceadoPage() {
  return (
    <main className="relative min-h-screen bg-zen-beige pb-8 selection:bg-zen-pink selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <CustomCursor />
      <CatalogHero
        title="Bronceado"
        subtitle="Catálogo de"
        backgroundImage="/images/bronceado/portada-bronceo.webp"
        imageAlt="Bronceo brasilero con sol en Roldanillo para fijar marquinha de forma segura y duradera"
      />
      <BronceoIntroSection />
      <BronceoPricingSection />
    </main>
  );
}
