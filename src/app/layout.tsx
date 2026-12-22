import zenSpaSchema from "@/lib/zen-spa-schema.json";
import {
  SITE_URL,
  ZEN_SPA_BUSINESS,
  buildWebSiteJsonLd,
  isServerProduction,
} from "@/lib/business";
import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { AnalyticsRouteTracker } from "@/components/AnalyticsRouteTracker";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const isProd = isServerProduction();
const webSiteSchema = buildWebSiteJsonLd();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${zenSpaSchema.name} | Spa y Estética`,
    template: "%s | Zen Spa Bienestar Roldanillo",
  },
  description:
    "Santuario de desconexión y cuidado dermoestético avanzado en Roldanillo, Valle del Cauca. Masajes relajantes, deportivos y terapéuticos, limpieza facial profunda, bronceo brasilero, experiencias en pareja y spa de niñas Mini Divas.",
  keywords: [
    "spa roldanillo",
    "masajes roldanillo",
    "limpieza facial roldanillo",
    "bronceo brasilero valle",
    "spa de niñas",
    "bienestar roldanillo",
    "estética avanzada roldanillo",
  ],
  authors: [{ name: zenSpaSchema.name }],
  creator: zenSpaSchema.name,
  publisher: zenSpaSchema.name,
  robots: isProd ? "index, follow" : "noindex, nofollow",
  icons: {
    icon: "/favicon-zen-spa.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${SITE_URL}/`,
    title: `${zenSpaSchema.name} | Spa y Estética`,
    description:
      "Santuario de desconexión y cuidado dermoestético avanzado en Roldanillo, Valle del Cauca. Masajes relajantes, deportivos y terapéuticos, limpieza facial profunda, bronceo brasilero y experiencias de bienestar.",
    siteName: zenSpaSchema.name,
    images: [
      {
        url: ZEN_SPA_BUSINESS.images.defaultOg,
        width: 1200,
        height: 800,
        alt: "Interior del Santuario Zen Spa Bienestar en Roldanillo, Valle del Cauca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${zenSpaSchema.name} | Spa y Estética`,
    description:
      "Santuario de desconexión y cuidado dermoestético avanzado en Roldanillo, Valle del Cauca.",
    images: [ZEN_SPA_BUSINESS.images.defaultOg],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CO"
      className={`relative min-h-full antialiased ${montserrat.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Search Console */}
        <meta
          name="google-site-verification"
          content="A2kp0tKvRD0vFRzvhYTdyj449dwzFc4KagU1PxUFxGU"
        />

        <script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(zenSpaSchema).replace(/</g, "\\u003c"),
          }}
        />
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema).replace(/</g, "\\u003c"),
          }}
        />

        {/* Meta Pixel de Facebook — only loaded on production to avoid polluting prod data from Previews */}
        {isProd && (
          <>
            <Script id="fb-pixel" strategy="afterInteractive">
              {`
                if (location.hostname === 'www.zenspa.com.co' || location.hostname === 'zenspa.com.co') {
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}
                  (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '1765954530751258');
                  fbq('track', 'PageView');
                }
              `}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1765954530751258&ev=PageView&noscript=1"
                alt=""
              />
            </noscript>
          </>
        )}
      </head>
      <body
        className="relative flex min-h-dvh flex-col font-sans"
        suppressHydrationWarning
      >
        <AnalyticsRouteTracker />
        <SiteChrome>{children}</SiteChrome>

        {/* Google Analytics 4 — only loaded in production */}
        {isProd && <GoogleAnalytics gaId="G-XZVNVZ1FLC" />}
      </body>
    </html>
  );
}
