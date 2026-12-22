import type { Metadata } from "next";
import { SITE_URL } from "@/lib/business";
import {
  PILOT_SERVICES,
  ZEN_SPA_PILOTS_CONTACT,
  buildPilotsLanguageAlternates,
  getPilotLangPath,
  type LanguageCode,
} from "./config";
import { getTranslation } from "./i18n";

export function buildPilotsPageMetadata(lang: LanguageCode): Metadata {
  const t = getTranslation(lang);
  const path = getPilotLangPath(lang);
  const fullUrl = `${SITE_URL}${path}`;

  return {
    title: {
      absolute: t.meta.title,
    },
    description: t.meta.description,
    alternates: {
      canonical: path,
      languages: buildPilotsLanguageAlternates(),
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_CO" : lang.replace("-", "_"),
      url: fullUrl,
      siteName: "Zen Spa Bienestar — Fly & Recover",
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: `${SITE_URL}/pilots/images/portada.webp`,
          width: 1672,
          height: 941,
          alt: t.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [`${SITE_URL}/pilots/images/portada.webp`],
    },
  };
}

export function buildPilotsStructuredData(lang: LanguageCode) {
  const t = getTranslation(lang);
  const path = getPilotLangPath(lang);
  const fullUrl = `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Fly & Recover by Zen Spa Bienestar",
    description: t.meta.description,
    url: fullUrl,
    inLanguage: lang,
    image: [
      `${SITE_URL}/pilots/images/portada.webp`,
      `${SITE_URL}/pilots/images/09-masaje-espalda.webp`,
      `${SITE_URL}/pilots/images/10-terapeuta.webp`,
    ],
    telephone: ZEN_SPA_PILOTS_CONTACT.whatsappDisplay,
    priceRange: "COP 55,000 - COP 150,000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Carrera 15 B # 6-59, Urbanización San Esteban, Segundo piso",
      addressLocality: "Roldanillo",
      addressRegion: "Valle del Cauca",
      postalCode: "761550",
      addressCountry: "CO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ZEN_SPA_PILOTS_CONTACT.coordinates.latitude,
      longitude: ZEN_SPA_PILOTS_CONTACT.coordinates.longitude,
    },
    hasMap: ZEN_SPA_PILOTS_CONTACT.googleMapsUrl,
    sameAs: [
      ZEN_SPA_PILOTS_CONTACT.instagramUrl,
      ZEN_SPA_PILOTS_CONTACT.googleMapsCidUrl,
      `${SITE_URL}/`,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fly & Recover Post-Flight Experiences",
      itemListElement: PILOT_SERVICES.map((svc) => ({
        "@type": "Offer",
        name: t.servicesSection.items[svc.id].name,
        description: t.servicesSection.items[svc.id].description,
        price: svc.priceCop,
        priceCurrency: "COP",
        availability: "https://schema.org/InStock",
        url: fullUrl,
        itemOffered: {
          "@type": "Service",
          name: t.servicesSection.items[svc.id].name,
          provider: {
            "@id": `${SITE_URL}/#localbusiness`,
          },
          areaServed: {
            "@type": "City",
            name: "Roldanillo, Valle del Cauca, Colombia",
          },
        },
      })),
    },
  };
}
