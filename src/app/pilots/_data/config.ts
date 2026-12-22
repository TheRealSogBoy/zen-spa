export type PilotServiceId = "relaxing" | "sports" | "therapeutic" | "facial" | "combo";

export type LanguageCode =
  | "en"
  | "es"
  | "fr"
  | "de"
  | "it"
  | "pt"
  | "pl"
  | "nl"
  | "cs"
  | "ko"
  | "ja"
  | "zh-CN"
  | "tr"
  | "sv"
  | "no"
  | "ru"
  | "da"
  | "fi"
  | "el"
  | "ro";

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  flag: string;
  intlLocale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", nativeName: "English", englishName: "English", flag: "/pilots/flags/gb.svg", intlLocale: "en-US" },
  { code: "es", nativeName: "Español", englishName: "Spanish", flag: "/pilots/flags/es.svg", intlLocale: "es-CO" },
  { code: "fr", nativeName: "Français", englishName: "French", flag: "/pilots/flags/fr.svg", intlLocale: "fr-FR" },
  { code: "de", nativeName: "Deutsch", englishName: "German", flag: "/pilots/flags/de.svg", intlLocale: "de-DE" },
  { code: "it", nativeName: "Italiano", englishName: "Italian", flag: "/pilots/flags/it.svg", intlLocale: "it-IT" },
  { code: "pt", nativeName: "Português", englishName: "Portuguese", flag: "/pilots/flags/br.svg", intlLocale: "pt-BR" },
  { code: "pl", nativeName: "Polski", englishName: "Polish", flag: "/pilots/flags/pl.svg", intlLocale: "pl-PL" },
  { code: "nl", nativeName: "Nederlands", englishName: "Dutch", flag: "/pilots/flags/nl.svg", intlLocale: "nl-NL" },
  { code: "cs", nativeName: "Čeština", englishName: "Czech", flag: "/pilots/flags/cz.svg", intlLocale: "cs-CZ" },
  { code: "ko", nativeName: "한국어", englishName: "Korean", flag: "/pilots/flags/kr.svg", intlLocale: "ko-KR" },
  { code: "ja", nativeName: "日本語", englishName: "Japanese", flag: "/pilots/flags/jp.svg", intlLocale: "ja-JP" },
  { code: "zh-CN", nativeName: "简体中文", englishName: "Simplified Chinese", flag: "/pilots/flags/cn.svg", intlLocale: "zh-CN" },
  { code: "tr", nativeName: "Türkçe", englishName: "Turkish", flag: "/pilots/flags/tr.svg", intlLocale: "tr-TR" },
  { code: "sv", nativeName: "Svenska", englishName: "Swedish", flag: "/pilots/flags/se.svg", intlLocale: "sv-SE" },
  { code: "no", nativeName: "Norsk", englishName: "Norwegian", flag: "/pilots/flags/no.svg", intlLocale: "nb-NO" },
  { code: "ru", nativeName: "Русский", englishName: "Russian", flag: "/pilots/flags/ru.svg", intlLocale: "ru-RU" },
  { code: "da", nativeName: "Dansk", englishName: "Danish", flag: "/pilots/flags/dk.svg", intlLocale: "da-DK" },
  { code: "fi", nativeName: "Suomi", englishName: "Finnish", flag: "/pilots/flags/fi.svg", intlLocale: "fi-FI" },
  { code: "el", nativeName: "Ελληνικά", englishName: "Greek", flag: "/pilots/flags/gr.svg", intlLocale: "el-GR" },
  { code: "ro", nativeName: "Română", englishName: "Romanian", flag: "/pilots/flags/ro.svg", intlLocale: "ro-RO" },
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const LANGUAGE_STORAGE_KEY = "zenspa_pilots_lang";

export interface PilotServiceConfig {
  id: PilotServiceId;
  order: string;
  priceCop: number;
  separatePriceCop?: number;
  savingsCop?: number;
  requiresAssessment: boolean;
  featured?: boolean;
  boldCheckoutUrl: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  secondaryImage?: string;
  secondaryImageWidth?: number;
  secondaryImageHeight?: number;
}

export const PILOT_SERVICES: PilotServiceConfig[] = [
  {
    id: "relaxing",
    order: "01",
    priceCop: 100000,
    requiresAssessment: false,
    boldCheckoutUrl: "https://checkout.bold.co/payment/LNK_MU2H6RSZEF",
    image: "/pilots/images/01-piedras.webp",
    imageWidth: 960,
    imageHeight: 1280,
  },
  {
    id: "sports",
    order: "02",
    priceCop: 130000,
    requiresAssessment: false,
    boldCheckoutUrl: "https://checkout.bold.co/payment/LNK_5LIDIRHES1",
    image: "/pilots/images/04-masaje-manual.webp",
    imageWidth: 1080,
    imageHeight: 1440,
  },
  {
    id: "therapeutic",
    order: "03",
    priceCop: 150000,
    requiresAssessment: true,
    boldCheckoutUrl: "https://checkout.bold.co/payment/LNK_Q6SZ28IZHI",
    image: "/pilots/images/10-terapeuta.webp",
    imageWidth: 960,
    imageHeight: 1280,
  },
  {
    id: "facial",
    order: "04",
    priceCop: 55000,
    requiresAssessment: false,
    boldCheckoutUrl: "https://checkout.bold.co/payment/LNK_SIWHRUEGL8",
    image: "/pilots/images/03-facial.webp",
    imageWidth: 1080,
    imageHeight: 1080,
  },
  {
    id: "combo",
    order: "05",
    priceCop: 150000,
    separatePriceCop: 155000,
    savingsCop: 5000,
    requiresAssessment: false,
    featured: true,
    boldCheckoutUrl: "https://checkout.bold.co/payment/LNK_V29W5QG0TG",
    image: "/pilots/images/09-masaje-espalda.webp",
    imageWidth: 960,
    imageHeight: 1280,
    secondaryImage: "/pilots/images/03-facial.webp",
    secondaryImageWidth: 1080,
    secondaryImageHeight: 1080,
  },
];

export interface GalleryPhotoConfig {
  id: string;
  src: string;
  width: number;
  height: number;
  spanClass: string;
}

export const GALLERY_PHOTOS: GalleryPhotoConfig[] = [
  {
    id: "terapeuta",
    src: "/pilots/images/10-terapeuta.webp",
    width: 960,
    height: 1280,
    spanClass: "md:col-span-5 md:row-span-2",
  },
  {
    id: "espalda",
    src: "/pilots/images/09-masaje-espalda.webp",
    width: 960,
    height: 1280,
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "cabina-individual",
    src: "/pilots/images/07-cabina-individual.webp",
    width: 960,
    height: 1280,
    spanClass: "md:col-span-3 md:row-span-1",
  },
  {
    id: "cabina-doble",
    src: "/pilots/images/02-cabina-doble.webp",
    width: 1080,
    height: 1440,
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "piedras",
    src: "/pilots/images/01-piedras.webp",
    width: 960,
    height: 1280,
    spanClass: "md:col-span-3 md:row-span-1",
  },
  {
    id: "capilar",
    src: "/pilots/images/05-masaje-capilar.webp",
    width: 960,
    height: 1280,
    spanClass: "md:col-span-12 md:row-span-1 lg:col-span-5",
  },
];

export const ZEN_SPA_PILOTS_CONTACT = {
  brandName: "Zen Spa Bienestar",
  experienceName: "FLY & RECOVER",
  tagline: "Fly higher. Recover better.",
  whatsappNumber: "573156881765",
  whatsappDisplay: "+57 315 688 1765",
  whatsappBaseUrl: "https://wa.me/573156881765",
  instagramUrl: "https://www.instagram.com/zenspa.wc",
  instagramHandle: "@zenspa.wc",
  googleMapsUrl: "https://maps.app.goo.gl/VaHjNZgcaFQxd1Fq6",
  googleMapsCidUrl: "https://www.google.com/maps?cid=11224457207972969845",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=4.405517,-76.156883&z=17&output=embed",
  coordinates: {
    latitude: 4.405517,
    longitude: -76.156883,
  },
  address: {
    line1: "Carrera 15 B # 6-59",
    line2: "Urbanización San Esteban",
    floor: "Segundo piso",
    cityRegion: "Roldanillo, Valle del Cauca",
    country: "Colombia",
    full: "Carrera 15 B # 6-59, Urbanización San Esteban, Segundo piso, Roldanillo, Valle del Cauca, Colombia",
  },
} as const;

export function getPilotLangPath(code: LanguageCode): string {
  return code === DEFAULT_LANGUAGE ? "/pilots" : `/pilots/${code}`;
}

export function isValidLanguageCode(value: string): value is LanguageCode {
  return LANGUAGES.some((l) => l.code === value);
}

export function buildPilotsLanguageAlternates(): Record<string, string> {
  const alternates: Record<string, string> = {
    "x-default": "/pilots",
    en: "/pilots",
  };
  for (const l of LANGUAGES) {
    if (l.code !== "en") {
      alternates[l.code] = `/pilots/${l.code}`;
    }
  }
  return alternates;
}

export function buildWhatsAppUrl(message: string): string {
  return `${ZEN_SPA_PILOTS_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === "undefined") return DEFAULT_LANGUAGE;
  const candidates = navigator.languages && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];

  const supported = new Set<string>(LANGUAGES.map((l) => l.code));

  for (const raw of candidates) {
    if (!raw) continue;
    const normalized = raw.trim();
    if (supported.has(normalized)) return normalized as LanguageCode;
    const lower = normalized.toLowerCase();
    if (lower.startsWith("zh")) return "zh-CN";
    if (lower.startsWith("nb") || lower.startsWith("nn") || lower.startsWith("no")) return "no";
    const base = lower.split("-")[0];
    if (supported.has(base)) return base as LanguageCode;
  }

  return DEFAULT_LANGUAGE;
}
