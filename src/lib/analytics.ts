"use client";

import { isClientProductionHost } from "./business";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "maps_click"
  | "view_service"
  | "select_service"
  | "booking_start"
  | "payment_click"
  | "begin_checkout"
  | "language_change"
  | "pilot_package_select";

export interface AnalyticsEventParams {
  service_name?: string;
  service_category?: string;
  package_name?: string;
  page_location?: string;
  page_type?: string;
  language?: string;
  button_location?: string;
  currency?: string;
  value?: number;
  booking_method?: string;
  payment_method?: string;
  service_id?: string;
  item_id?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    __zenLastWaClickTs?: number;
  }
}

const UTM_STORAGE_KEY = "zenspa_utm_params";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export function captureSiteUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const search = new URLSearchParams(window.location.search);
    const incoming: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const val = search.get(key);
      if (val) incoming[key] = val.slice(0, 120);
    }
    if (Object.keys(incoming).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }
    const existing = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (existing) {
      return JSON.parse(existing) as Record<string, string>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

/**
 * Unified GA4 + Meta Pixel commercial event tracker.
 * - Never fires in Preview / localhost hosts (prevents polluting production analytics).
 * - Deduplicates `whatsapp_click` within a 400ms window so dynamic links and explicit
 *   handlers can never double-fire on a single user click.
 * - Never sends PII (names, phone numbers, emails, message text).
 * - Never fires `purchase` on link clicks (requires verified server transaction).
 */
export function trackCommercialEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams = {},
  options?: { skipMeta?: boolean }
): void {
  if (typeof window === "undefined") return;

  if (eventName === "whatsapp_click") {
    const now = Date.now();
    if (
      typeof window.__zenLastWaClickTs === "number" &&
      now - window.__zenLastWaClickTs < 400
    ) {
      return;
    }
    window.__zenLastWaClickTs = now;
  }

  if (!isClientProductionHost()) return;

  const utms = captureSiteUtmParams();
  const cleanPayload: Record<string, string | number> = {
    page_location: params.page_location ?? window.location.pathname,
    language: params.language ?? (document.documentElement.lang || "es"),
  };

  if (utms.utm_source) cleanPayload.traffic_source = utms.utm_source;
  if (utms.utm_medium) cleanPayload.traffic_medium = utms.utm_medium;
  if (utms.utm_campaign) cleanPayload.traffic_campaign = utms.utm_campaign;

  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== null && val !== "") {
      cleanPayload[key] = val as string | number;
    }
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, cleanPayload);
    }
  } catch {
    // non-blocking
  }

  if (options?.skipMeta) return;

  try {
    if (typeof window.fbq === "function") {
      if (eventName === "whatsapp_click" || eventName === "phone_click") {
        window.fbq("track", "Contact", {
          content_name: params.service_name ?? "Zen Spa Contact",
          content_category: params.service_category ?? params.page_type ?? "spa",
          value: params.value ?? 0,
          currency: params.currency ?? "COP",
        });
      } else if (eventName === "begin_checkout") {
        window.fbq("track", "InitiateCheckout", {
          content_name:
            params.service_name ?? params.package_name ?? "Zen Spa Service",
          content_category: params.service_category ?? "spa",
          value: params.value ?? 0,
          currency: params.currency ?? "COP",
        });
      } else if (eventName === "view_service") {
        window.fbq("track", "ViewContent", {
          content_name: params.service_name ?? "Zen Spa Service",
          content_category: params.service_category ?? "spa",
          value: params.value ?? 0,
          currency: params.currency ?? "COP",
        });
      }
    }
  } catch {
    // non-blocking
  }
}
