"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { GALLERY_PHOTOS } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";

interface InsideZenSpaGalleryProps {
  t: PilotTranslation;
  onGalleryOpen: (photoId: string) => void;
}

export function InsideZenSpaGallery({
  t,
  onGalleryOpen,
}: InsideZenSpaGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    const photo = GALLERY_PHOTOS[index];
    if (photo) onGalleryOpen(photo.id);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const stepLightbox = (delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  const scrollCarousel = (dir: "left" | "right") => {
    const el = carouselRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.82;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;
  const activeCopy = activePhoto
    ? t.gallery.captions[activePhoto.id] ?? { alt: activePhoto.id, caption: "" }
    : null;

  return (
    <section
      id="inside"
      className="scroll-mt-20 bg-[#FAF7F5] py-16 text-[#211A18] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
              {t.gallery.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl lg:text-5xl">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#211A18]/75 sm:text-base">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Mobile carousel arrows */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              aria-label={t.gallery.prevAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#8C5C51]/25 bg-white text-[#3F0C08] transition-colors hover:bg-[#EFDBD5]/50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              aria-label={t.gallery.nextAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#8C5C51]/25 bg-white text-[#3F0C08] transition-colors hover:bg-[#EFDBD5]/50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile manual swipeable carousel */}
        <div
          ref={carouselRef}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {GALLERY_PHOTOS.map((photo, idx) => {
            const copy = t.gallery.captions[photo.id] ?? { alt: photo.id, caption: "" };
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`${t.gallery.zoomAria}: ${copy.caption}`}
                className="group relative aspect-[3/4] w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-sm bg-[#EFDBD5]/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51]"
              >
                <Image
                  src={photo.src}
                  alt={copy.alt}
                  fill
                  sizes="80vw"
                  loading="lazy"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#211A18]/80 via-[#211A18]/30 to-transparent p-4">
                  <span className="text-xs font-medium tracking-wide text-white">
                    {copy.caption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop Editorial Grid */}
        <div className="mt-10 hidden grid-cols-12 gap-4 md:grid lg:gap-5">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const copy = t.gallery.captions[photo.id] ?? { alt: photo.id, caption: "" };
            const layoutClasses = [
              "col-span-5 row-span-2 min-h-[500px]",
              "col-span-4 min-h-[240px]",
              "col-span-3 min-h-[240px]",
              "col-span-3 min-h-[240px]",
              "col-span-4 min-h-[240px]",
              "col-span-12 min-h-[280px] lg:col-span-12",
            ][idx] ?? "col-span-4 min-h-[240px]";

            // For 6 photos, a balanced 2-row asymmetric grid (top: 5+4+3, bottom: 3+4+5? Wait: idx 0 spans 2 rows, so row 2 has 7 cols left; let's make all 6 align cleanly into 2 balanced rows!)
            const balancedLayout = [
              "col-span-5 aspect-[4/5]",
              "col-span-4 aspect-[4/5]",
              "col-span-3 aspect-[4/5]",
              "col-span-3 aspect-[4/5]",
              "col-span-4 aspect-[4/5]",
              "col-span-5 aspect-[4/5]",
            ][idx];

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`${t.gallery.zoomAria}: ${copy.caption}`}
                className={`group relative overflow-hidden rounded-sm bg-[#EFDBD5]/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${balancedLayout ?? layoutClasses}`}
              >
                <Image
                  src={photo.src}
                  alt={copy.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#211A18]/80 via-[#211A18]/25 to-transparent p-4">
                  <span className="text-xs font-medium tracking-wide text-white">
                    {copy.caption}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-white/15 text-white opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox */}
      {activePhoto && activeCopy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCopy.caption || activeCopy.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A18]/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label={t.gallery.closeLightboxAria}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => stepLightbox(-1)}
            aria-label={t.gallery.prevAria}
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="flex max-h-[85dvh] max-w-3xl flex-col items-center">
            <div className="relative h-[70dvh] w-[82vw] max-w-2xl">
              <Image
                src={activePhoto.src}
                alt={activeCopy.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            {activeCopy.caption && (
              <p className="mt-4 text-center text-sm font-medium text-[#EFDBD5]">
                {activeCopy.caption}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => stepLightbox(1)}
            aria-label={t.gallery.nextAria}
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
