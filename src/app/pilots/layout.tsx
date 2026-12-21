import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./pilots.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic", "greek"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-pilots-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-pilots-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "Massage for Paragliding Pilots in Roldanillo | Zen Spa",
  },
  description:
    "Relaxing, sports and therapeutic massages for paragliding pilots in Roldanillo, Colombia. Book on WhatsApp and pay online or at the spa.",
  keywords: [
    "Paragliding massage Roldanillo",
    "Massage for pilots Roldanillo",
    "Sports massage Roldanillo",
    "Paragliding recovery Colombia",
    "Massage Roldanillo Colombia",
    "Spa Roldanillo",
    "Masajes para parapentistas",
    "Masaje deportivo Roldanillo",
    "Masajes relajantes Roldanillo",
  ],
  robots: "index, follow",
  alternates: {
    canonical: "/pilots",
    languages: {
      "x-default": "/pilots",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_CO"],
    url: "https://zenspa.com.co/pilots",
    siteName: "Zen Spa Bienestar — Fly & Recover",
    title: "Massage for Paragliding Pilots in Roldanillo | Zen Spa",
    description:
      "Relaxing, sports and therapeutic massages for paragliding pilots in Roldanillo, Colombia. Book on WhatsApp and pay online or at the spa.",
    images: [
      {
        url: "/pilots/images/portada.webp",
        width: 1672,
        height: 941,
        alt: "Fly & Recover by Zen Spa — Paragliding pilot at sunset over Roldanillo, Colombia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massage for Paragliding Pilots in Roldanillo | Zen Spa",
    description:
      "Relaxing, sports and therapeutic massages for paragliding pilots in Roldanillo, Colombia. Book on WhatsApp and pay online or at the spa.",
    images: ["/pilots/images/portada.webp"],
  },
};

export default function PilotsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${manrope.variable} ${cormorant.variable}`}>
      {children}
    </div>
  );
}
