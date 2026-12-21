"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Info } from "lucide-react";
import { ZEN_SPA_PILOTS_CONTACT, buildWhatsAppUrl } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { WhatsAppIcon } from "./Icons";

interface LocationSectionProps {
  t: PilotTranslation;
  onDirectionsClick: () => void;
  onWhatsAppDirectionsClick: () => void;
  onVideoPlay: () => void;
}

export function LocationSection({
  t,
  onDirectionsClick,
  onWhatsAppDirectionsClick,
  onVideoPlay,
}: LocationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const hasTrackedPlay = useRef(false);

  // Lazy load map iframe when section nears viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Viewport-aware autoplay/pause for entrance video respecting reduced-motion & save-data
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(navConn?.saveData);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!prefersReducedMotion && !saveData) {
              const playPromise = video.play();
              if (playPromise) {
                playPromise.catch(() => {
                  // Autoplay prevented; native controls remain available
                });
              }
            }
          } else {
            if (!video.paused) {
              video.pause();
            }
          }
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const whatsappDirectionsHref = buildWhatsAppUrl(t.location.whatsappDirectionsMessage);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="scroll-mt-20 bg-white py-16 text-[#211A18] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
            {t.location.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl lg:text-5xl">
            {t.location.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Vertical 9:16 real entrance video */}
          <div className="mx-auto w-full max-w-[320px] lg:col-span-4 lg:mx-0 lg:max-w-none">
            <div className="overflow-hidden rounded-sm border border-[#8C5C51]/20 bg-[#211A18] shadow-sm">
              <div className="relative aspect-[9/16] w-full">
                <video
                  ref={videoRef}
                  src="/pilots/video/entrada.mp4"
                  poster="/pilots/images/entrada.webp"
                  muted
                  playsInline
                  loop
                  controls
                  preload="none"
                  aria-label={t.location.videoAria}
                  onPlay={() => {
                    if (!hasTrackedPlay.current) {
                      hasTrackedPlay.current = true;
                      onVideoPlay();
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="bg-[#FAF7F5] px-4 py-3 text-xs font-medium text-[#3F0C08]">
                {t.location.videoCaption}
              </p>
            </div>
          </div>

          {/* Official Address, Access Instructions, Relocation Note & Map */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Address + Walking Cue */}
            <div className="rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5] p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#EFDBD5] text-[#3F0C08]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8C5C51] uppercase">
                    {t.location.addressLabel}
                  </p>
                  <address className="mt-2 not-italic text-base font-bold leading-snug text-[#3F0C08] sm:text-lg">
                    {ZEN_SPA_PILOTS_CONTACT.brandName}
                    <br />
                    {ZEN_SPA_PILOTS_CONTACT.address.line1}
                    <br />
                    {ZEN_SPA_PILOTS_CONTACT.address.line2} · {ZEN_SPA_PILOTS_CONTACT.address.floor}
                    <br />
                    <span className="font-medium text-[#211A18]/80">
                      {ZEN_SPA_PILOTS_CONTACT.address.cityRegion}, {ZEN_SPA_PILOTS_CONTACT.address.country}
                    </span>
                  </address>
                </div>
              </div>

              <p className="mt-5 border-t border-[#8C5C51]/15 pt-5 text-sm leading-relaxed text-[#211A18]/85 sm:text-[15px]">
                {t.location.accessInstructions}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={ZEN_SPA_PILOTS_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onDirectionsClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#8C5C51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.location.getDirectionsCta}</span>
                </a>

                <a
                  href={whatsappDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsAppDirectionsClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#3F0C08]/30 bg-white px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#3F0C08] uppercase transition-colors hover:border-[#3F0C08] hover:bg-[#EFDBD5]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.location.askDirectionsCta}</span>
                </a>
              </div>
            </div>

            {/* Warm, discreet relocation notice for returning pilots */}
            <div className="rounded-sm border-l-2 border-[#8C5C51] bg-[#EFDBD5]/45 p-5 sm:px-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8C5C51]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold tracking-wide text-[#3F0C08]">
                    {t.location.relocationTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#211A18]/80">
                    {t.location.relocationBody}
                  </p>
                </div>
              </div>
            </div>

            {/* Lazy-loaded Google Map of verified San Esteban coordinates */}
            <div className="overflow-hidden rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5]">
              <div className="relative h-64 w-full bg-[#EFDBD5]/35 sm:h-72">
                {shouldLoadMap ? (
                  <iframe
                    src={ZEN_SPA_PILOTS_CONTACT.googleMapsEmbedUrl}
                    title={t.location.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-10 h-full w-full border-0 bg-transparent"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-[#8C5C51]">
                    {ZEN_SPA_PILOTS_CONTACT.address.line2}, Roldanillo
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
