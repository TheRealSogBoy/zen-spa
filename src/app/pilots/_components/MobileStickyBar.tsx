"use client";

import React, { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { WhatsAppIcon } from "./Icons";

interface MobileStickyBarProps {
  t: PilotTranslation;
  onWhatsAppClick: (location: string) => void;
}

export function MobileStickyBar({ t, onWhatsAppClick }: MobileStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappGeneralMessage);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#8C5C51]/20 bg-[#FAF7F5]/95 px-4 pt-2.5 shadow-[0_-4px_20px_rgba(33,26,24,0.12)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold tracking-[0.18em] text-[#8C5C51] uppercase">
            FLY &amp; RECOVER
          </p>
          <p className="truncate text-xs font-semibold text-[#3F0C08]">
            {t.mobileBar.fromLabel}
          </p>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onWhatsAppClick("mobile_sticky_bar")}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#8C5C51]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>{t.mobileBar.bookCta}</span>
        </a>
      </div>
    </div>
  );
}
