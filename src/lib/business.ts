export const SITE_URL = "https://www.zenspa.com.co";

/**
 * Toggle to show or hide the seasonal Paragliding Pilots banner across the main site
 * without removing or affecting the permanent /pilots landing page.
 */
export const SEASONAL_PILOTS_BANNER_ENABLED = true;

export const ZEN_SPA_BUSINESS = {
  name: "Zen Spa Bienestar Roldanillo",
  shortName: "Zen Spa Bienestar",
  legalName: "ZEN SPA BIENESTAR",
  nit: "1193587025-5",
  url: `${SITE_URL}/`,
  canonicalOrigin: SITE_URL,
  email: "zenspa.wc@gmail.com",
  telephoneDisplay: "+57 315 688 1765",
  telephoneRaw: "573156881765",
  whatsappBaseUrl: "https://wa.me/573156881765",
  address: {
    streetAddress: "Carrera 15 B # 6-59, Urbanización San Esteban, Segundo piso",
    line1: "Carrera 15 B # 6-59",
    neighborhood: "Urbanización San Esteban",
    floor: "Segundo piso",
    locality: "Roldanillo",
    region: "Valle del Cauca",
    postalCode: "761550",
    country: "CO",
    countryName: "Colombia",
    full: "Carrera 15 B # 6-59, Urbanización San Esteban, Segundo piso, Roldanillo, Valle del Cauca, Colombia",
  },
  geo: {
    latitude: 4.405517,
    longitude: -76.156883,
  },
  maps: {
    officialShortUrl: "https://maps.app.goo.gl/VaHjNZgcaFQxd1Fq6",
    cidUrl: "https://www.google.com/maps?cid=11224457207972969845",
    embedUrl:
      "https://maps.google.com/maps?q=4.405517,-76.156883&z=17&output=embed",
  },
  social: {
    instagram: "https://www.instagram.com/zenspa.wc",
    instagramHandle: "@zenspa.wc",
    tiktok: "https://www.tiktok.com/@zenspa.wc",
    facebook: "https://www.facebook.com/zenspa.wc",
    linkedin: "https://www.linkedin.com/company/zenspa-roldanillo",
  },
  images: {
    defaultOg: `${SITE_URL}/pilots/images/02-cabina-doble.webp`,
    entrance: `${SITE_URL}/images/sede-san-esteban/entrada-zen-spa-roldanillo.webp`,
    facade: `${SITE_URL}/images/sede-san-esteban/fachada-zen-spa-san-esteban-roldanillo.webp`,
    stairs: `${SITE_URL}/images/sede-san-esteban/acceso-segundo-piso-zen-spa-roldanillo.webp`,
    pilotsOg: `${SITE_URL}/pilots/images/portada.webp`,
  },
} as const;

/**
 * Deterministic COP price formatter identical on Node SSR and any browser locale,
 * preventing React hydration mismatch (#418) from locale-dependent toLocaleString().
 */
export function formatCopPrice(amount: number): string {
  const rounded = Math.round(amount);
  const grouped = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `$${grouped} COP`;
}

/**
 * Server-side check for whether the app is running in real production vs Preview/dev.
 */
export function isServerProduction(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv) {
    return vercelEnv === "production";
  }
  return process.env.NODE_ENV === "production";
}

/**
 * Client-side check to protect production analytics and real payment checkouts in Previews.
 */
export function isClientProductionHost(): boolean {
  if (typeof window === "undefined") {
    return isServerProduction();
  }
  const host = window.location.hostname.toLowerCase();
  return host === "www.zenspa.com.co" || host === "zenspa.com.co";
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: ZEN_SPA_BUSINESS.name,
    inLanguage: ["es-CO", "en"],
    publisher: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}
