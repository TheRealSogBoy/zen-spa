"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SEASONAL_PILOTS_BANNER_ENABLED } from "@/lib/business";
import { trackCommercialEvent } from "@/lib/analytics";

interface SeasonalPilotsBannerProps {
  variant?: "home" | "masajes" | "blog";
}

export function SeasonalPilotsBanner({
  variant = "home",
}: SeasonalPilotsBannerProps) {
  if (!SEASONAL_PILOTS_BANNER_ENABLED) {
    return null;
  }

  const isCompact = variant !== "home";

  return (
    <aside
      aria-label="Fly & Recover — Paragliding Pilots Season in Roldanillo"
      className={
        isCompact
          ? "bg-[#3F0C08] text-[#FAF7F5] border-y border-[#8C5C51]/25"
          : "bg-[#211A18] text-[#FAF7F5] border-y border-[#EFDBD5]/15"
      }
    >
      <div
        className={`mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center md:px-12 ${
          isCompact ? "py-5" : "py-6 md:py-7"
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold tracking-[0.26em] text-[#EFDBD5] uppercase">
            Fly &amp; Recover · Roldanillo Paragliding Season
          </p>
          <p className="mt-1 font-serif text-lg leading-snug text-white sm:text-xl">
            Visiting Roldanillo for paragliding?{" "}
            <span className="italic text-[#EFDBD5]">
              Relax after your flight at Zen Spa.
            </span>
          </p>
          <p className="mt-1 font-sans text-xs text-[#FAF7F5]/75">
            Post-flight massages from $100.000 COP · Available in 20 languages ·
            WhatsApp booking &amp; card payments via Bold.
          </p>
        </div>

        <Link
          href="/pilots"
          onClick={() =>
            trackCommercialEvent("pilot_package_select", {
              service_name: "Fly & Recover Landing",
              service_category: "pilots",
              page_type: variant,
              button_location: `seasonal_banner_${variant}`,
            })
          }
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm bg-[#EFDBD5] px-5 py-2.5 font-sans text-[11px] font-bold tracking-[0.18em] text-[#3F0C08] uppercase transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#211A18]"
        >
          <span>Explore pilot experiences</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
