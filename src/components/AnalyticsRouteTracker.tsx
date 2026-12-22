"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureSiteUtmParams, trackCommercialEvent } from "@/lib/analytics";
import { isClientProductionHost } from "@/lib/business";

/**
 * 1. Tracks SPA client-side route transitions for Meta Pixel without duplicating
 *    the initial PageView fired in root layout.
 * 2. Preserves incoming UTM params in sessionStorage.
 * 3. Provides a deduplicated fallback listener for any <a href="https://wa.me/...">
 *    across server/dynamic components (e.g. Faciales, Corporativo, Mini Divas, Blog)
 *    guaranteeing every real WhatsApp click fires `whatsapp_click` exactly ONCE.
 */
export function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    captureSiteUtmParams();

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!isClientProductionHost()) return;

    try {
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "PageView");
      }
    } catch {
      // non-blocking
    }
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (!href.includes("wa.me/") && !href.includes("api.whatsapp.com")) {
        return;
      }

      // If an explicit React onClick handler already fired within the same tick,
      // trackCommercialEvent deduplicates automatically via the 400ms window.
      window.setTimeout(() => {
        trackCommercialEvent("whatsapp_click", {
          service_name: "WhatsApp Direct Link",
          service_category:
            window.location.pathname.split("/").filter(Boolean)[0] || "home",
          page_location: window.location.pathname,
          button_location: "global_wa_link_fallback",
          booking_method: "whatsapp",
        });
      }, 0);
    };

    document.addEventListener("click", onDocumentClick, { passive: true });
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  return null;
}
