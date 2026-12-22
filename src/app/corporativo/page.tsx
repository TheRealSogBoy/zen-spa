import type { Metadata } from "next";
import { CustomCursor } from "@/components/CustomCursor";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/business";
import { CorporativoHero } from "./_components/CorporativoHero";
import { CorporativoPropuesta } from "./_components/CorporativoPropuesta";
import { CorporativoSoluciones } from "./_components/CorporativoSoluciones";
import { CorporativoSocialProof } from "./_components/CorporativoSocialProof";

export const metadata: Metadata = {
  title: "Bienestar Corporativo B2B | Salud Laboral en el Valle",
  description:
    "Soluciones estratégicas de bienestar para empresas en Roldanillo y el Valle del Cauca. Jornadas de masajes in-house, bonos corporativos y alianzas institucionales.",
  alternates: {
    canonical: "/corporativo",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/corporativo`,
    title: "Bienestar Corporativo B2B | Zen Spa Roldanillo",
    description:
      "Jornadas de bienestar in-house y programas corporativos en el Valle del Cauca.",
    images: [
      {
        url: "/images/corporativo/hero-corporativo.webp",
        alt: "Jornadas de bienestar corporativo de Zen Spa en el Valle del Cauca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bienestar Corporativo B2B | Zen Spa Roldanillo",
    description: "Programas de bienestar y salud laboral para empresas en el Valle.",
    images: ["/images/corporativo/hero-corporativo.webp"],
  },
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Bienestar Corporativo", path: "/corporativo" },
]);

export default function CorporativoPage() {
  return (
    <main
      id="corporativo-page"
      className="relative min-h-screen bg-zen-beige pb-0 selection:bg-zen-pink selection:text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <CustomCursor />
      <CorporativoHero />
      <CorporativoPropuesta />
      <CorporativoSoluciones />
      <CorporativoSocialProof />
    </main>
  );
}
