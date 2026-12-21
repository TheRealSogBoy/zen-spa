"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { buildWhatsAppUrl, type LanguageCode } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { LanguageSelector } from "./LanguageSelector";

interface PilotsHeaderProps {
  lang: LanguageCode;
  t: PilotTranslation;
  onLanguageChange: (lang: LanguageCode) => void;
  onWhatsAppClick: (location: string) => void;
}

export function PilotsHeader({
  lang,
  t,
  onLanguageChange,
  onWhatsAppClick,
}: PilotsHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappGeneralMessage);
  const isLightSurface = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isLightSurface
          ? "border-b border-[#8C5C51]/15 bg-[#FAF7F5]/95 shadow-[0_2px_18px_rgba(33,26,24,0.06)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#211A18]/65 via-[#211A18]/25 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:px-6 lg:px-10">
        {/* Brand Identity: Official Zen Spa Logo + Fly & Recover */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] sm:gap-3"
        >
          <Image
            src={
              isLightSurface
                ? "/pilots/logos/zen-spa-logo-color.svg"
                : "/pilots/logos/zen-spa-logo-blanco.png"
            }
            alt="Zen Spa Bienestar"
            width={40}
            height={40}
            unoptimized={isLightSurface}
            className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <div className="flex min-w-0 flex-col leading-none">
            <span
              className={`whitespace-nowrap text-[10px] font-bold tracking-[0.15em] uppercase transition-colors sm:text-xs sm:tracking-[0.22em] ${
                isLightSurface ? "text-[#3F0C08]" : "text-white"
              }`}
            >
              FLY &amp; RECOVER
            </span>
            <span
              className={`mt-1 whitespace-nowrap text-[9px] tracking-[0.12em] uppercase transition-colors sm:text-[10px] sm:tracking-[0.14em] ${
                isLightSurface ? "text-[#8C5C51]" : "text-[#EFDBD5]/90"
              }`}
            >
              by Zen Spa
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          <a
            href="#services"
            className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${
              isLightSurface
                ? "text-[#211A18]/80 hover:text-[#3F0C08]"
                : "text-white/85 hover:text-white"
            }`}
          >
            {t.nav.services}
          </a>
          <a
            href="#inside"
            className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${
              isLightSurface
                ? "text-[#211A18]/80 hover:text-[#3F0C08]"
                : "text-white/85 hover:text-white"
            }`}
          >
            {t.nav.gallery}
          </a>
          <a
            href="#location"
            className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${
              isLightSurface
                ? "text-[#211A18]/80 hover:text-[#3F0C08]"
                : "text-white/85 hover:text-white"
            }`}
          >
            {t.nav.location}
          </a>
          <a
            href="#faq"
            className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${
              isLightSurface
                ? "text-[#211A18]/80 hover:text-[#3F0C08]"
                : "text-white/85 hover:text-white"
            }`}
          >
            {t.nav.faq}
          </a>
        </nav>

        {/* Right Controls: High-priority Language Selector + Book CTA / Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSelector
            currentLang={lang}
            onChange={onLanguageChange}
            ariaLabel={t.nav.languageLabel}
            variant={isLightSurface ? "light-header" : "dark-header"}
          />

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onWhatsAppClick("header")}
            className={`hidden min-h-[40px] items-center justify-center rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2 sm:inline-flex ${
              isLightSurface
                ? "bg-[#3F0C08] text-white hover:bg-[#8C5C51]"
                : "bg-white text-[#3F0C08] hover:bg-[#EFDBD5]"
            }`}
          >
            {t.nav.book}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] lg:hidden ${
              isLightSurface
                ? "text-[#3F0C08] hover:bg-[#EFDBD5]/50"
                : "text-white hover:bg-white/10"
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Compact Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#8C5C51]/15 bg-[#FAF7F5] px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {[
              { href: "#services", label: t.nav.services },
              { href: "#inside", label: t.nav.gallery },
              { href: "#location", label: t.nav.location },
              { href: "#faq", label: t.nav.faq },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#8C5C51]/10 text-sm font-medium tracking-[0.12em] text-[#3F0C08] uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onWhatsAppClick("mobile_menu");
                setMenuOpen(false);
              }}
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#3F0C08] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#8C5C51]"
            >
              {t.hero.primaryCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
