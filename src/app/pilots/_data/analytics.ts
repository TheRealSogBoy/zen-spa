"use client";

import type { LanguageCode } from "./config";
import { isClientProductionHost } from "@/lib/business";
import { trackCommercialEvent } from "@/lib/analytics";

export type PilotAnalyticsEvent =
  | "pilots_page_view"
  | "pilots_language_selected"
  | "pilots_currency_selected"
  | "pilots_service_view"
  | "pilots_whatsapp_click"
  | "pilots_service_selected"
  | "pilots_payment_modal_open"
  | "pilots_bold_checkout_click"
  | "pilots_payment_confirmation_click"
  | "pilots_directions_click"
  | "pilots_location_video_play"
  | "pilots_gallery_open"
  | "pilots_faq_open"
  | "pilots_scroll_50"
  | "pilots_scroll_90";

export interface PilotEventParams {
  service_name?: string;
  service_id?: string;
  value?: number;
  currency?: string;
  language?: LanguageCode;
  button_location?: string;
  payment_method?: string;
  page_path?: string;
  traffic_source?: string;
  item_id?: string;
}

const UTM_STORAGE_KEY = "zenspa_pilots_utm";

interface StoredUtm {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export function captureUtmParams(): StoredUtm {
  if (typeof window === "undefined") return {};
  try {
    const search = new URLSearchParams(window.location.search);
    const utmKeys: (keyof StoredUtm)[] = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ];
    const incoming: StoredUtm = {};
    let hasIncoming = false;
    for (const k of utmKeys) {
      const val = search.get(k);
      if (val) {
        incoming[k] = val.slice(0, 100);
        hasIncoming = true;
      }
    }
    if (hasIncoming) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }
    const existing = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return existing ? (JSON.parse(existing) as StoredUtm) : {};
  } catch {
    return {};
  }
}

function getTrafficSource(): string {
  const utm = captureUtmParams();
  if (utm.utm_source) {
    return [utm.utm_source, utm.utm_medium, utm.utm_campaign]
      .filter(Boolean)
      .join(" / ");
  }
  if (typeof document !== "undefined" && document.referrer) {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return "direct";
    }
  }
  return "direct";
}

/**
 * Fires safe analytics events via existing Zen Spa GA4 and Meta Pixel instances.
 * - Suppressed on Preview / non-production hosts to keep production data clean.
 * - Maps key pilot interactions to unified site-wide GA4 commercial events without
 *   duplicating Meta Pixel standard events (Contact, InitiateCheckout, ViewContent).
 * - NEVER fires Purchase on link clicks, NEVER sends PII or financial data.
 */
export function trackPilotEvent(
  eventName: PilotAnalyticsEvent,
  params: PilotEventParams = {}
): void {
  if (typeof window === "undefined") return;
  if (!isClientProductionHost()) return;

  const payload: Record<string, string | number> = {
    page_path: params.page_path ?? window.location.pathname,
    traffic_source: params.traffic_source ?? getTrafficSource(),
  };

  if (params.service_name) payload.service_name = params.service_name;
  if (params.service_id) payload.service_id = params.service_id;
  if (typeof params.value === "number") payload.value = params.value;
  if (params.currency) payload.currency = params.currency;
  if (params.language) payload.language = params.language;
  if (params.button_location) payload.button_location = params.button_location;
  if (params.payment_method) payload.payment_method = params.payment_method;
  if (params.item_id) payload.item_id = params.item_id;

  // 1. Emit legacy pilots_* event in GA4 for continuity
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
  } catch {
    // Ignore analytics errors
  }

  // 2. Emit unified commercial GA4 event (skipMeta=true here; Meta is handled cleanly below without duplication)
  const sharedParams = {
    service_name: params.service_name,
    service_category: "pilots",
    package_name: params.service_name,
    page_type: "pilots_landing",
    language: params.language,
    button_location: params.button_location,
    currency: params.currency ?? "COP",
    value: params.value,
    payment_method: params.payment_method,
    service_id: params.service_id,
  };

  if (eventName === "pilots_whatsapp_click") {
    trackCommercialEvent(
      "whatsapp_click",
      { ...sharedParams, booking_method: "whatsapp" },
      { skipMeta: true }
    );
  } else if (eventName === "pilots_directions_click") {
    trackCommercialEvent("maps_click", sharedParams, { skipMeta: true });
  } else if (eventName === "pilots_service_view") {
    trackCommercialEvent("view_service", sharedParams, { skipMeta: true });
  } else if (eventName === "pilots_service_selected") {
    trackCommercialEvent("pilot_package_select", sharedParams, { skipMeta: true });
  } else if (eventName === "pilots_payment_modal_open") {
    trackCommercialEvent("payment_click", sharedParams, { skipMeta: true });
  } else if (eventName === "pilots_bold_checkout_click") {
    trackCommercialEvent("begin_checkout", sharedParams, { skipMeta: true });
  } else if (eventName === "pilots_language_selected") {
    trackCommercialEvent("language_change", sharedParams, { skipMeta: true });
  }

  // 3. Single, non-duplicated Meta Pixel tracking
  try {
    if (typeof window.fbq === "function") {
      if (eventName === "pilots_whatsapp_click") {
        window.fbq("track", "Contact", {
          content_name: params.service_name ?? "Fly & Recover",
          content_category: "Paragliding Pilots",
          value: params.value,
          currency: params.currency ?? "COP",
        });
      } else if (eventName === "pilots_bold_checkout_click") {
        window.fbq("track", "InitiateCheckout", {
          content_name: params.service_name ?? "Fly & Recover",
          content_ids: params.service_id ? [params.service_id] : undefined,
          value: params.value,
          currency: "COP",
        });
      } else if (eventName === "pilots_service_view") {
        window.fbq("track", "ViewContent", {
          content_name: params.service_name ?? "Fly & Recover",
          content_category: "Paragliding Pilots",
          value: params.value,
          currency: "COP",
        });
      } else if (eventName !== "pilots_page_view") {
        window.fbq("trackCustom", eventName, payload);
      }
    }
  } catch {
    // Ignore pixel errors
  }
}
