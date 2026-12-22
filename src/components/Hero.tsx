"use client";

import { useState, useEffect } from "react";

export function Hero() {
  const [videoSrc, setVideoSrc] = useState<string>("");
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const pickSrc = (isDesktop: boolean) =>
      isDesktop
        ? "/videos/zen-video-hero-horizontal.mp4"
        : "/videos/zen-video-hero-vertical.mp4";

    let timeoutId: number | undefined;
    let idleId: number | undefined;

    const activateVideo = () => {
      setVideoSrc(pickSrc(mediaQuery.matches));
    };

    // Defer heavy background video download until after initial hero LCP paint settles
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const scheduleLoad = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(activateVideo, { timeout: 1800 });
      } else {
        timeoutId = win.setTimeout(activateVideo, 1200);
      }
    };

    if (document.readyState === "complete") {
      scheduleLoad();
    } else {
      win.addEventListener("load", scheduleLoad, { once: true });
    }

    const handler = (e: MediaQueryListEvent) => {
      setVideoReady(false);
      setVideoSrc(pickSrc(e.matches));
    };

    mediaQuery.addEventListener("change", handler);
    return () => {
      win.removeEventListener("load", scheduleLoad);
      mediaQuery.removeEventListener("change", handler);
      if (timeoutId !== undefined) win.clearTimeout(timeoutId);
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-zen-wine">
      {/* Instant LCP Poster (art-directed mobile vs desktop) + Progressive Ambient Video */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/hero-poster-desktop.webp"
            type="image/webp"
          />
          <img
            src="/images/hero-poster-mobile.webp"
            alt="Atmósfera del santuario Zen Spa Bienestar en Roldanillo"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
        </picture>

        {videoSrc && (
          <video
            key={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? "opacity-80" : "opacity-0"
            }`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-black/45 z-10" />
      </div>

      {/* Content — rendered immediately at opacity 1 in SSR for instant LCP */}
      <div className="relative z-20 min-h-[100svh] flex flex-col items-center justify-center text-center px-4 md:px-6 pt-24 md:pt-32 pb-32 md:pb-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="text-[1.75rem] sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-zen-beige tracking-wide md:tracking-widest leading-snug md:leading-tight mb-4 md:mb-8">
            Donde el tiempo se detiene
            <span className="block italic font-light mt-1 md:mt-4 text-[0.85em] md:text-inherit">
              para que tú vuelvas a nacer
            </span>
          </h1>
          <p className="text-[10px] sm:text-xs md:text-lg lg:text-xl font-sans text-zen-beige/85 tracking-[0.15em] md:tracking-[0.2em] uppercase leading-relaxed max-w-2xl mx-auto">
            Ciencia, técnica y calidez en el corazón de Roldanillo
          </p>
        </div>

        <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 md:gap-4">
          <span className="text-zen-beige/70 text-[10px] md:text-xs tracking-widest uppercase">
            Descubre el Santuario
          </span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-zen-beige/60 to-transparent" />
        </div>
      </div>

      {/* Bottom Wave/Cap Decorative Element */}
      <div className="absolute bottom-0 left-0 w-full z-30 pointer-events-none translate-y-[1px]">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L1440 120L1440 0C1440 0 1140 120 720 120C300 120 0 0 0 0L0 120Z"
            fill="#efdbd5"
          />
        </svg>
      </div>
    </section>
  );
}
