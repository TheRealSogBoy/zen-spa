"use client";

import React from "react";
import Image from "next/image";
import type { PilotTranslation } from "../_data/i18n";
import {
  TopographicBackdrop,
  NeckShouldersIcon,
  BackRelaxIcon,
  TiredLegsIcon,
  FacialDropIcon,
} from "./Icons";

interface PilotConnectionSectionProps {
  t: PilotTranslation;
}

export function PilotConnectionSection({ t }: PilotConnectionSectionProps) {
  const focusAreas = [
    { key: "neck", label: t.connection.areas.neck, Icon: NeckShouldersIcon },
    { key: "back", label: t.connection.areas.back, Icon: BackRelaxIcon },
    { key: "legs", label: t.connection.areas.legs, Icon: TiredLegsIcon },
    { key: "facial", label: t.connection.areas.facial, Icon: FacialDropIcon },
  ];

  return (
    <section
      id="connection"
      className="relative overflow-hidden bg-[#FAF7F5] py-16 text-[#211A18] sm:py-24 lg:py-28"
    >
      <TopographicBackdrop className="pointer-events-none absolute inset-0 h-full w-full text-[#8C5C51]/[0.06]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Real post-flight massage photography */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#EFDBD5]/40">
            <Image
              src="/pilots/images/09-masaje-espalda.webp"
              alt={t.connection.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Editorial copy + 4 linear icon focus pillars */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
            {t.connection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl lg:text-5xl">
            {t.connection.title}
          </h2>
          <div className="mt-5 h-px w-14 bg-[#8C5C51]/40" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#211A18]/80 sm:text-[17px]">
            {t.connection.body}
          </p>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5">
            {focusAreas.map(({ key, label, Icon }) => (
              <div
                key={key}
                className="flex items-center gap-3.5 border-t border-[#8C5C51]/20 pt-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#EFDBD5]/60 text-[#3F0C08]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold leading-snug text-[#3F0C08]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
