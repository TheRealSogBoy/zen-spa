import React from "react";
import { PilotsLanding } from "./_components/PilotsLanding";
import { PILOT_SERVICES, ZEN_SPA_PILOTS_CONTACT } from "./_data/config";
import { getTranslation } from "./_data/i18n";

const en = getTranslation("en");

const pilotsStructuredData = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "@id": "https://zenspa.com.co/pilots#dayspa",
  name: "Fly & Recover by Zen Spa Bienestar",
  description: en.meta.description,
  url: "https://zenspa.com.co/pilots",
  image: [
    "https://zenspa.com.co/pilots/images/portada.webp",
    "https://zenspa.com.co/pilots/images/09-masaje-espalda.webp",
    "https://zenspa.com.co/pilots/images/10-terapeuta.webp",
  ],
  telephone: "+57 315 688 1765",
  priceRange: "COP 55,000 - COP 150,000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Carrera 15 B # 6-59, Urbanización San Esteban, Segundo piso",
    addressLocality: "Roldanillo",
    addressRegion: "Valle del Cauca",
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
    ZEN_SPA_PILOTS_CONTACT.googleMapsUrl,
  ],
  paymentAccepted: "Cash (COP), Visa, Mastercard, American Express, Diners Club, Bold, Nequi, Bancolombia",
  currenciesAccepted: "COP",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fly & Recover — Post-Flight Massages for Paragliding Pilots",
    itemListElement: PILOT_SERVICES.map((svc) => ({
      "@type": "Offer",
      priceCurrency: "COP",
      price: String(svc.priceCop),
      url: "https://zenspa.com.co/pilots#services",
      itemOffered: {
        "@type": "Service",
        name: en.servicesSection.items[svc.id].name,
        description: en.servicesSection.items[svc.id].description,
      },
    })),
  },
};

export default function PilotsPage() {
  return (
    <>
      <script
        id="pilots-dayspa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pilotsStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PilotsLanding />
    </>
  );
}
