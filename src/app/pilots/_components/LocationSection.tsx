"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin, Navigation, Info } from "lucide-react";
import {
  ZEN_SPA_PILOTS_CONTACT,
  buildWhatsAppUrl,
  type LanguageCode,
} from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { WhatsAppIcon } from "./Icons";

interface LocationSectionProps {
  lang: LanguageCode;
  t: PilotTranslation;
  onDirectionsClick: () => void;
  onWhatsAppDirectionsClick: () => void;
  onVideoPlay: () => void;
}

interface PhotoCopy {
  entranceLabel: string;
  entranceAlt: string;
  facadeLabel: string;
  facadeAlt: string;
  stairsLabel: string;
  stairsAlt: string;
}

const LOCATION_PHOTO_COPY: Record<LanguageCode, PhotoCopy> = {
  en: {
    entranceLabel: "Main entrance",
    entranceAlt: "Main entrance of Zen Spa Bienestar Roldanillo with pink sign and round black sign",
    facadeLabel: "San Esteban facade",
    facadeAlt: "Facade of Zen Spa Bienestar in Urbanización San Esteban, Roldanillo",
    stairsLabel: "2nd floor stairs",
    stairsAlt: "Stairs leading to the second floor of Zen Spa Roldanillo",
  },
  es: {
    entranceLabel: "Entrada principal",
    entranceAlt: "Entrada principal de Zen Spa Bienestar Roldanillo con letrero rosado y aviso circular negro",
    facadeLabel: "Fachada actual",
    facadeAlt: "Fachada de Zen Spa en Urbanización San Esteban, Roldanillo",
    stairsLabel: "Acceso 2.º piso",
    stairsAlt: "Escaleras de acceso al segundo piso de Zen Spa Roldanillo",
  },
  fr: {
    entranceLabel: "Entrée principale",
    entranceAlt: "Entrée principale de Zen Spa Bienestar Roldanillo avec enseigne rose et panneau rond noir",
    facadeLabel: "Façade San Esteban",
    facadeAlt: "Façade actuelle de Zen Spa à Urbanización San Esteban, Roldanillo",
    stairsLabel: "Escalier 2e étage",
    stairsAlt: "Escalier menant au deuxième étage de Zen Spa Roldanillo",
  },
  de: {
    entranceLabel: "Haupteingang",
    entranceAlt: "Haupteingang von Zen Spa Bienestar Roldanillo mit rosa Schild und rundem schwarzem Schild",
    facadeLabel: "Fassade San Esteban",
    facadeAlt: "Fassade von Zen Spa in Urbanización San Esteban, Roldanillo",
    stairsLabel: "Treppe 2. Stock",
    stairsAlt: "Treppe in den zweiten Stock von Zen Spa Roldanillo",
  },
  it: {
    entranceLabel: "Ingresso principale",
    entranceAlt: "Ingresso principale di Zen Spa Bienestar Roldanillo con insegna rosa e cartello rotondo nero",
    facadeLabel: "Facciata San Esteban",
    facadeAlt: "Facciata di Zen Spa a Urbanización San Esteban, Roldanillo",
    stairsLabel: "Scale 2° piano",
    stairsAlt: "Scale di accesso al secondo piano di Zen Spa Roldanillo",
  },
  pt: {
    entranceLabel: "Entrada principal",
    entranceAlt: "Entrada principal do Zen Spa Bienestar Roldanillo com placa rosa e letreiro redondo preto",
    facadeLabel: "Fachada San Esteban",
    facadeAlt: "Fachada do Zen Spa em Urbanización San Esteban, Roldanillo",
    stairsLabel: "Escadas 2.º andar",
    stairsAlt: "Escadas de acesso ao segundo andar do Zen Spa Roldanillo",
  },
  pl: {
    entranceLabel: "Główne wejście",
    entranceAlt: "Główne wejście do Zen Spa Bienestar Roldanillo z różowym szyldem i czarnym okrągłym znakiem",
    facadeLabel: "Fasada San Esteban",
    facadeAlt: "Fasada Zen Spa w Urbanización San Esteban, Roldanillo",
    stairsLabel: "Schody 2. piętro",
    stairsAlt: "Schody prowadzące na drugie piętro Zen Spa Roldanillo",
  },
  nl: {
    entranceLabel: "Hoofdingang",
    entranceAlt: "Hoofdingang van Zen Spa Bienestar Roldanillo met roze bord en rond zwart bord",
    facadeLabel: "Gevel San Esteban",
    facadeAlt: "Gevel van Zen Spa in Urbanización San Esteban, Roldanillo",
    stairsLabel: "Trap 2e verdieping",
    stairsAlt: "Trap naar de tweede verdieping van Zen Spa Roldanillo",
  },
  cs: {
    entranceLabel: "Hlavní vchod",
    entranceAlt: "Hlavní vchod Zen Spa Bienestar Roldanillo s růžovou cedulí a kulatou černou cedulí",
    facadeLabel: "Fasáda San Esteban",
    facadeAlt: "Fasáda Zen Spa v Urbanización San Esteban, Roldanillo",
    stairsLabel: "Schody 2. patro",
    stairsAlt: "Schody do druhého patra Zen Spa Roldanillo",
  },
  ko: {
    entranceLabel: "정문 입구",
    entranceAlt: "분홍색 간판과 둥근 검은색 간판이 있는 Zen Spa Bienestar Roldanillo 입구",
    facadeLabel: "외관 전경",
    facadeAlt: "롤다니요 산 에스테반 Zen Spa 외관",
    stairsLabel: "2층 계단",
    stairsAlt: "Zen Spa Roldanillo 2층으로 올라가는 계단",
  },
  ja: {
    entranceLabel: "正面入口",
    entranceAlt: "ピンクと黒の丸い看板があるZen Spa Bienestar Roldanilloの入口",
    facadeLabel: "建物外観",
    facadeAlt: "ロルダニージョ・サンエステバンのZen Spa外観",
    stairsLabel: "2階への階段",
    stairsAlt: "Zen Spa Roldanilloの2階へ上がる階段",
  },
  "zh-CN": {
    entranceLabel: "主入口",
    entranceAlt: "带有粉色招牌和黑色圆形标牌的 Zen Spa Bienestar Roldanillo 主入口",
    facadeLabel: "建筑外景",
    facadeAlt: "罗尔达尼略 San Esteban 社区 Zen Spa 外观",
    stairsLabel: "二楼楼梯",
    stairsAlt: "通往 Zen Spa Roldanillo 二楼的楼梯入口",
  },
  tr: {
    entranceLabel: "Ana giriş",
    entranceAlt: "Pembe ve yuvarlak siyah tabelalı Zen Spa Bienestar Roldanillo ana girişi",
    facadeLabel: "San Esteban cephesi",
    facadeAlt: "Urbanización San Esteban, Roldanillo Zen Spa dış cephesi",
    stairsLabel: "2. kat merdiveni",
    stairsAlt: "Zen Spa Roldanillo ikinci kat erişim merdiveni",
  },
  sv: {
    entranceLabel: "Huvudentré",
    entranceAlt: "Huvudentrén till Zen Spa Bienestar Roldanillo med rosa skylt och rund svart skylt",
    facadeLabel: "Fasad San Esteban",
    facadeAlt: "Fasad på Zen Spa i Urbanización San Esteban, Roldanillo",
    stairsLabel: "Trappa 2:a våningen",
    stairsAlt: "Trappa upp till andra våningen på Zen Spa Roldanillo",
  },
  no: {
    entranceLabel: "Hovedinngang",
    entranceAlt: "Hovedinngang til Zen Spa Bienestar Roldanillo med rosa skilt og rundt svart skilt",
    facadeLabel: "Fasade San Esteban",
    facadeAlt: "Fasade til Zen Spa i Urbanización San Esteban, Roldanillo",
    stairsLabel: "Trapp 2. etasje",
    stairsAlt: "Trapp opp til andre etasje hos Zen Spa Roldanillo",
  },
  ru: {
    entranceLabel: "Главный вход",
    entranceAlt: "Главный вход Zen Spa Bienestar Roldanillo с розовой и круглой чёрной вывеской",
    facadeLabel: "Фасад San Esteban",
    facadeAlt: "Фасад Zen Spa в Urbanización San Esteban, Рольданильо",
    stairsLabel: "Лестница на 2 этаж",
    stairsAlt: "Лестница на второй этаж Zen Spa Roldanillo",
  },
  da: {
    entranceLabel: "Hovedindgang",
    entranceAlt: "Hovedindgang til Zen Spa Bienestar Roldanillo med lyserødt skilt og rundt sort skilt",
    facadeLabel: "Facade San Esteban",
    facadeAlt: "Facade på Zen Spa i Urbanización San Esteban, Roldanillo",
    stairsLabel: "Trappe 2. sal",
    stairsAlt: "Trappe til anden sal hos Zen Spa Roldanillo",
  },
  fi: {
    entranceLabel: "Pääsisäänkäynti",
    entranceAlt: "Zen Spa Bienestar Roldanillon sisäänkäynti vaaleanpunaisella ja pyöreällä mustalla kyltillä",
    facadeLabel: "Julkisivu",
    facadeAlt: "Zen Span julkisivu Urbanización San Estebanissa, Roldanillossa",
    stairsLabel: "Portaat 2. kerrokseen",
    stairsAlt: "Portaat Zen Spa Roldanillon toiseen kerrokseen",
  },
  el: {
    entranceLabel: "Κύρια είσοδος",
    entranceAlt: "Κύρια είσοδος του Zen Spa Bienestar Roldanillo με ροζ και στρογγυλή μαύρη πινακίδα",
    facadeLabel: "Πρόσοψη",
    facadeAlt: "Πρόσοψη του Zen Spa στη συνοικία Urbanización San Esteban, Roldanillo",
    stairsLabel: "Σκάλες 2ου ορόφου",
    stairsAlt: "Σκάλες πρόσβασης στον δεύτερο όροφο του Zen Spa Roldanillo",
  },
  ro: {
    entranceLabel: "Intrare principală",
    entranceAlt: "Intrarea principală Zen Spa Bienestar Roldanillo cu semn roz și semn rotund negru",
    facadeLabel: "Fațadă San Esteban",
    facadeAlt: "Fațada Zen Spa din Urbanización San Esteban, Roldanillo",
    stairsLabel: "Scări etaj 2",
    stairsAlt: "Scările de acces către etajul al doilea la Zen Spa Roldanillo",
  },
};

export function LocationSection({
  lang,
  t,
  onDirectionsClick,
  onWhatsAppDirectionsClick,
  onVideoPlay,
}: LocationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const hasTrackedPlay = useRef(false);

  const photoCopy = LOCATION_PHOTO_COPY[lang] ?? LOCATION_PHOTO_COPY.en;
  const entrancePhotos = [
    {
      src: "/images/sede-san-esteban/entrada-zen-spa-roldanillo.webp",
      alt: photoCopy.entranceAlt,
      label: photoCopy.entranceLabel,
    },
    {
      src: "/images/sede-san-esteban/fachada-zen-spa-san-esteban-roldanillo.webp",
      alt: photoCopy.facadeAlt,
      label: photoCopy.facadeLabel,
    },
    {
      src: "/images/sede-san-esteban/acceso-segundo-piso-zen-spa-roldanillo.webp",
      alt: photoCopy.stairsAlt,
      label: photoCopy.stairsLabel,
    },
  ];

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

          {/* Official Address, Access Photos, Relocation Note & Map */}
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

              {/* Visual recognition strip: real San Esteban entrance, facade & stairs */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {entrancePhotos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-sm border border-[#8C5C51]/20 bg-white"
                  >
                    <div className="relative aspect-[3/4] w-full bg-[#EFDBD5]/30">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={960}
                        height={1280}
                        sizes="(max-width: 640px) 30vw, 220px"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="px-2 py-1.5 text-center text-[11px] font-medium text-[#3F0C08] leading-tight">
                      {photo.label}
                    </figcaption>
                  </figure>
                ))}
              </div>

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
