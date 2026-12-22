"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  PILOT_SERVICES,
  getPilotLangPath,
  type LanguageCode,
  type PilotServiceConfig,
  type PilotServiceId,
} from "../_data/config";
import type { PilotTranslation } from "../_data/i18n/types";
import {
  fetchLiveExchangeRates,
  type DisplayCurrency,
  type ExchangeRates,
} from "../_data/currency";
import { captureUtmParams, trackPilotEvent } from "../_data/analytics";
import { PilotsHeader } from "./PilotsHeader";
import { PilotsHero } from "./PilotsHero";
import { PilotConnectionSection } from "./PilotConnectionSection";
import { ServicesSection } from "./ServicesSection";
import { HowToBookAndPayments } from "./HowToBookAndPayments";
import { InsideZenSpaGallery } from "./InsideZenSpaGallery";
import { LocationSection } from "./LocationSection";
import { FaqSection } from "./FaqSection";
import { ClosingAndFooter } from "./ClosingAndFooter";
import { MobileStickyBar } from "./MobileStickyBar";
import { BoldPaymentModal } from "./BoldPaymentModal";

const ENGLISH_SERVICE_NAMES: Record<PilotServiceId, string> = {
  relaxing: "Relaxing Massage",
  sports: "Sports Massage",
  therapeutic: "Therapeutic Massage",
  facial: "Facial Hydration",
  combo: "Relaxing Massage + Facial Hydration",
};

interface PilotsLandingProps {
  initialLang?: LanguageCode;
  translation: PilotTranslation;
  isLocalizedRoute?: boolean;
}

export function PilotsLanding({
  initialLang = DEFAULT_LANGUAGE,
  translation: t,
  isLocalizedRoute = false,
}: PilotsLandingProps) {
  const router = useRouter();
  const lang = initialLang;
  const [currency, setCurrency] = useState<DisplayCurrency>("COP");
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [modalService, setModalService] = useState<PilotServiceConfig | null>(
    null
  );
  const [lastCheckoutService, setLastCheckoutService] =
    useState<PilotServiceConfig | null>(null);

  const viewedServicesRef = useRef<Set<string>>(new Set());
  const scroll50SentRef = useRef(false);
  const scroll90SentRef = useRef(false);

  // Capture UTMs, honor explicit ?lang= query only, and record page view without forced geo/browser redirects
  useEffect(() => {
    captureUtmParams();

    const validCodes = new Set<string>(LANGUAGES.map((l) => l.code));
    if (!isLocalizedRoute) {
      try {
        const urlLang = new URLSearchParams(window.location.search).get("lang");
        if (urlLang && validCodes.has(urlLang) && urlLang !== lang) {
          const code = urlLang as LanguageCode;
          window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
          router.replace(getPilotLangPath(code), { scroll: false });
          return;
        }
      } catch {
        // ignore URL parsing errors
      }
    } else {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      } catch {
        // ignore storage errors
      }
    }

    trackPilotEvent("pilots_page_view", { language: lang });
  }, [lang, isLocalizedRoute, router]);

  // Keep <html lang> and document.title in sync with active route language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  // Fetch optional live FX rates (gracefully hidden if unavailable)
  useEffect(() => {
    let active = true;
    fetchLiveExchangeRates().then((data) => {
      if (active && data) setRates(data);
    });
    return () => {
      active = false;
    };
  }, []);

  // Scroll depth analytics (50% and 90%)
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (window.scrollY / docHeight) * 100;
      if (pct >= 50 && !scroll50SentRef.current) {
        scroll50SentRef.current = true;
        trackPilotEvent("pilots_scroll_50", { language: lang });
      }
      if (pct >= 90 && !scroll90SentRef.current) {
        scroll90SentRef.current = true;
        trackPilotEvent("pilots_scroll_90", { language: lang });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lang]);

  // Service card view tracking via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const nodes = document.querySelectorAll<HTMLElement>("[data-service-id]");
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute("data-service-id");
          if (!id || viewedServicesRef.current.has(id)) continue;
          viewedServicesRef.current.add(id);
          const svc = PILOT_SERVICES.find((s) => s.id === id);
          if (svc) {
            trackPilotEvent("pilots_service_view", {
              service_id: svc.id,
              service_name: ENGLISH_SERVICE_NAMES[svc.id],
              value: svc.priceCop,
              currency: "COP",
              language: lang,
            });
          }
        }
      },
      { threshold: 0.4 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [lang]);

  const handleLanguageChange = useCallback(
    (nextLang: LanguageCode) => {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
      } catch {
        // ignore storage errors
      }
      trackPilotEvent("pilots_language_selected", { language: nextLang });
      const targetPath = getPilotLangPath(nextLang);
      if (typeof window !== "undefined" && window.location.pathname !== targetPath) {
        router.push(targetPath, { scroll: false });
      }
    },
    [router]
  );

  const handleCurrencyChange = useCallback(
    (nextCurrency: DisplayCurrency) => {
      setCurrency(nextCurrency);
      trackPilotEvent("pilots_currency_selected", {
        currency: nextCurrency,
        language: lang,
      });
    },
    [lang]
  );

  const handleGeneralWhatsApp = useCallback(
    (location: string) => {
      trackPilotEvent("pilots_whatsapp_click", {
        button_location: location,
        language: lang,
        currency: "COP",
      });
    },
    [lang]
  );

  const handleServiceWhatsApp = useCallback(
    (service: PilotServiceConfig) => {
      const englishName = ENGLISH_SERVICE_NAMES[service.id];
      trackPilotEvent("pilots_service_selected", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        button_location: "service_card",
      });
      trackPilotEvent("pilots_whatsapp_click", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        button_location: "service_card",
      });
    },
    [lang]
  );

  const handlePayByCardClick = useCallback(
    (service: PilotServiceConfig) => {
      const englishName = ENGLISH_SERVICE_NAMES[service.id];
      setModalService(service);
      trackPilotEvent("pilots_service_selected", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        payment_method: "bold_card",
        button_location: "service_card_pay_by_card",
      });
      trackPilotEvent("pilots_payment_modal_open", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        payment_method: "bold_card",
      });
    },
    [lang]
  );

  const handleModalConfirmWhatsApp = useCallback(
    (service: PilotServiceConfig) => {
      const englishName = ENGLISH_SERVICE_NAMES[service.id];
      trackPilotEvent("pilots_whatsapp_click", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        button_location: "payment_modal_confirm",
      });
    },
    [lang]
  );

  const handleProceedToBold = useCallback(
    (service: PilotServiceConfig) => {
      const englishName = ENGLISH_SERVICE_NAMES[service.id];
      setLastCheckoutService(service);
      trackPilotEvent("pilots_bold_checkout_click", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        payment_method: "bold_checkout",
        button_location: "payment_modal",
      });
    },
    [lang]
  );

  const handleAlreadyPaidClick = useCallback(
    (service: PilotServiceConfig) => {
      const englishName = ENGLISH_SERVICE_NAMES[service.id];
      trackPilotEvent("pilots_payment_confirmation_click", {
        service_id: service.id,
        service_name: englishName,
        value: service.priceCop,
        currency: "COP",
        language: lang,
        payment_method: "bold_receipt_whatsapp",
      });
    },
    [lang]
  );

  return (
    <div className="pilots-shell min-h-dvh w-full">
      <PilotsHeader
        lang={lang}
        t={t}
        onLanguageChange={handleLanguageChange}
        onWhatsAppClick={handleGeneralWhatsApp}
      />

      <main>
        <PilotsHero
          lang={lang}
          t={t}
          onWhatsAppClick={handleGeneralWhatsApp}
        />

        <PilotConnectionSection t={t} />

        <ServicesSection
          lang={lang}
          t={t}
          currency={currency}
          rates={rates}
          onCurrencyChange={handleCurrencyChange}
          onServiceWhatsAppClick={handleServiceWhatsApp}
          onPayByCardClick={handlePayByCardClick}
          lastCheckoutService={lastCheckoutService}
          onAlreadyPaidClick={handleAlreadyPaidClick}
        />

        <HowToBookAndPayments
          t={t}
          onWhatsAppClick={handleGeneralWhatsApp}
        />

        <InsideZenSpaGallery
          t={t}
          onGalleryOpen={(photoId) =>
            trackPilotEvent("pilots_gallery_open", {
              item_id: photoId,
              language: lang,
            })
          }
        />

        <LocationSection
          lang={lang}
          t={t}
          onDirectionsClick={() =>
            trackPilotEvent("pilots_directions_click", {
              button_location: "location_directions",
              language: lang,
            })
          }
          onWhatsAppDirectionsClick={() =>
            trackPilotEvent("pilots_whatsapp_click", {
              button_location: "location_ask_directions",
              language: lang,
            })
          }
          onVideoPlay={() =>
            trackPilotEvent("pilots_location_video_play", {
              language: lang,
            })
          }
        />

        <FaqSection
          t={t}
          onFaqOpen={(faqId) =>
            trackPilotEvent("pilots_faq_open", {
              item_id: faqId,
              language: lang,
            })
          }
        />
      </main>

      <ClosingAndFooter
        lang={lang}
        t={t}
        onLanguageChange={handleLanguageChange}
        onWhatsAppClick={handleGeneralWhatsApp}
      />

      <MobileStickyBar t={t} onWhatsAppClick={handleGeneralWhatsApp} />

      <BoldPaymentModal
        key={modalService?.id ?? "closed"}
        service={modalService}
        lang={lang}
        t={t}
        onClose={() => setModalService(null)}
        onConfirmWhatsApp={handleModalConfirmWhatsApp}
        onProceedToBold={handleProceedToBold}
        onAlreadyPaidClick={handleAlreadyPaidClick}
      />
    </div>
  );
}
