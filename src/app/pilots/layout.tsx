import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import { isServerProduction } from "@/lib/business";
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

const isProd = isServerProduction();

export const metadata: Metadata = {
  robots: isProd ? "index, follow" : "noindex, nofollow",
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
