"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin } from "lucide-react";
import {
  LANGUAGES,
  ZEN_SPA_PILOTS_CONTACT,
  buildWhatsAppUrl,
  getPilotLangPath,
  type LanguageCode,
} from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { LanguageSelector } from "./LanguageSelector";
import { ParagliderMark, WhatsAppIcon } from "./Icons";

interface ClosingAndFooterProps {
  lang: LanguageCode;
  t: PilotTranslation;
  onLanguageChange: (lang: LanguageCode) => void;
  onWhatsAppClick: (location: string) => void;
}

export function ClosingAndFooter({
  lang,
  t,
  onLanguageChange,
  onWhatsAppClick,
}: ClosingAndFooterProps) {
  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappGeneralMessage);

  return (
    <>
      {/* Closing High-Impact Conversion Band */}
      <section className="relative overflow-hidden bg-[#211A18] py-20 text-white sm:py-28 lg:py-32">
        <div className="absolute inset-0">
          <Image
            src="/pilots/images/portada.webp"
            alt={t.closing.imageAlt}
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-[70%_45%] opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#211A18] via-[#211A18]/75 to-[#3F0C08]/60"
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.26em] text-[#EFDBD5] uppercase">
            <ParagliderMark className="h-3.5 w-5 text-[#EFDBD5]" />
            <span>{t.closing.eyebrow}</span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            {t.closing.title}
          </h2>
          <p
            className="mt-3 text-xl italic text-[#EFDBD5] sm:text-2xl"
            style={{ fontFamily: "var(--font-pilots-serif)" }}
          >
            {t.closing.subheadline}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppClick("closing_cta")}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#EFDBD5] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#3F0C08] uppercase transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.closing.primaryCta}</span>
            </a>

            <a
              href="#payments"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-white/35 bg-[#211A18]/40 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              {t.closing.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* Dedicated Fly & Recover Footer (extra bottom padding on mobile so sticky bar never overlaps) */}
      <footer className="border-t border-white/10 bg-[#211A18] pb-28 pt-14 text-[#FAF7F5] md:pb-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/pilots/logos/zen-spa-logo-blanco.png"
                  alt="Zen Spa Bienestar"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <p className="text-sm font-bold tracking-[0.2em] text-white uppercase">
                    FLY &amp; RECOVER
                  </p>
                  <p className="mt-0.5 text-xs text-[#EFDBD5]/85">
                    {ZEN_SPA_PILOTS_CONTACT.brandName}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs tracking-[0.14em] text-[#EFDBD5]/75 uppercase">
                {t.footer.locationLine}
              </p>
              <p
                className="mt-2 text-base italic text-[#EFDBD5]/90"
                style={{ fontFamily: "var(--font-pilots-serif)" }}
              >
                {ZEN_SPA_PILOTS_CONTACT.tagline}
              </p>
            </div>

            {/* Address & Contact */}
            <div className="space-y-3.5 text-sm text-[#FAF7F5]/80 md:col-span-4">
              <a
                href={ZEN_SPA_PILOTS_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-[#EFDBD5]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EFDBD5]" aria-hidden="true" />
                <span>
                  {ZEN_SPA_PILOTS_CONTACT.address.line1}, {ZEN_SPA_PILOTS_CONTACT.address.line2},{" "}
                  {ZEN_SPA_PILOTS_CONTACT.address.floor}, {ZEN_SPA_PILOTS_CONTACT.address.cityRegion}
                </span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onWhatsAppClick("footer")}
                className="flex items-center gap-2.5 transition-colors hover:text-[#EFDBD5]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#EFDBD5]" />
                <span className="sr-only">{t.footer.whatsappAria}: </span>
                <span className="tabular-nums">{ZEN_SPA_PILOTS_CONTACT.whatsappDisplay}</span>
              </a>

              <a
                href={ZEN_SPA_PILOTS_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#EFDBD5]"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#EFDBD5]" aria-hidden="true" />
                <span className="sr-only">{t.footer.instagramAria}: </span>
                <span>{ZEN_SPA_PILOTS_CONTACT.instagramHandle}</span>
              </a>
            </div>

            {/* Language Picker & Links */}
            <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
              <LanguageSelector
                currentLang={lang}
                onChange={onLanguageChange}
                ariaLabel={t.nav.languageLabel}
                variant="footer"
                openUpward
              />
              <div className="flex flex-col items-start gap-2 text-xs text-[#FAF7F5]/70 md:items-end">
                <Link
                  href="/"
                  className="transition-colors hover:text-[#EFDBD5] hover:underline underline-offset-4"
                >
                  {t.footer.mainSiteLink}
                </Link>
                <Link
                  href="/politicas-de-privacidad"
                  className="transition-colors hover:text-[#EFDBD5] hover:underline underline-offset-4"
                >
                  {t.footer.privacyLink}
                </Link>
              </div>
            </div>
          </div>

          <nav
            aria-label={t.nav.languageLabel}
            className="mt-10 border-t border-white/10 pt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] text-[#FAF7F5]/65"
          >
            {LANGUAGES.map((l) => (
              <Link
                key={l.code}
                href={getPilotLangPath(l.code)}
                hrefLang={l.code}
                className={`transition-colors hover:text-[#EFDBD5] ${
                  l.code === lang ? "font-semibold text-[#EFDBD5] underline underline-offset-4" : ""
                }`}
              >
                {l.nativeName}
              </Link>
            ))}
          </nav>

          <div className="mt-5 text-center text-[11px] tracking-[0.12em] text-[#FAF7F5]/55">
            {t.footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
