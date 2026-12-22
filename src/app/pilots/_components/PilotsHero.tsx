"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { buildWhatsAppUrl, type LanguageCode } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { formatCop } from "../_data/currency";
import { ParagliderMark, WhatsAppIcon } from "./Icons";

interface PilotsHeroProps {
  lang: LanguageCode;
  t: PilotTranslation;
  onWhatsAppClick: (location: string) => void;
}

export function PilotsHero({ lang, t, onWhatsAppClick }: PilotsHeroProps) {
  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappGeneralMessage);
  const formattedFrom = formatCop(100000, lang);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#211A18] text-white lg:justify-center"
    >
      {/* Mobile Visual Framing: Top showcase preserves full wing, pilot and sunset cleanly above copy */}
      <div className="relative h-[48svh] min-h-[300px] w-full shrink-0 overflow-hidden sm:h-[54svh] lg:absolute lg:inset-0 lg:h-full">
        <Image
          src="/pilots/images/portada.webp"
          alt={t.hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          quality={85}
          sizes="100vw"
          className="object-cover object-[72%_28%] lg:object-[76%_42%]"
        />
        {/* Mobile bottom feather into deep earth tone so copy below has effortless contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211A18] via-[#211A18]/60 to-transparent lg:hidden"
        />
        {/* Subtle top scrim for header readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#211A18]/55 to-transparent"
        />
        {/* Desktop directional left scrim preserving the bright sunset & pilot on the right */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#211A18]/88 lg:via-[#211A18]/52 lg:via-45% lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-32 lg:bg-gradient-to-t lg:from-[#211A18]/75 lg:to-transparent"
        />
      </div>

      {/* Editorial Copy Container — immediately visible at opacity 1 for optimal LCP */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-2 sm:px-8 sm:pb-12 lg:px-10 lg:py-28">
        <div className="max-w-xl">
          {/* Location eyebrow + subtle paraglider icon */}
          <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold tracking-[0.22em] text-[#EFDBD5] uppercase sm:mb-4 sm:text-[11px] sm:tracking-[0.26em]">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <ParagliderMark className="h-3.5 w-5 text-[#EFDBD5]" />
              <span>{t.hero.eyebrow}</span>
            </span>
            <span className="hidden h-3 w-px bg-white/30 sm:inline-block" aria-hidden="true" />
            <span className="whitespace-nowrap text-white/90">{t.hero.identity}</span>
          </div>

          {/* Unique H1: strong contemporary sans + refined editorial serif pairing */}
          <h1 className="text-balance text-[2rem] font-bold leading-[1.07] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
            <span className="block">{t.hero.h1Line1}</span>
            <span
              className="mt-1 block font-normal italic text-[#EFDBD5]"
              style={{ fontFamily: "var(--font-pilots-serif)" }}
            >
              {t.hero.h1Line2}
            </span>
          </h1>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-[17px]">
            {t.hero.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onWhatsAppClick("hero")}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#EFDBD5] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#3F0C08] uppercase transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#211A18] sm:px-7"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.hero.primaryCta}</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/35 bg-[#211A18]/35 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#211A18]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>

          {/* Transparent starting price microcopy */}
          <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[#EFDBD5]/85 sm:mt-5">
            {t.hero.microcopy.includes("100") ? t.hero.microcopy : `${t.hero.microcopy} (${formattedFrom})`}
          </p>
        </div>
      </div>

      {/* Discreet scroll indicator on desktop */}
      <a
        href="#connection"
        aria-label={t.hero.scrollLabel}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium tracking-[0.26em] text-white/65 uppercase transition-colors hover:text-white lg:flex"
      >
        <span>{t.hero.scrollLabel}</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
