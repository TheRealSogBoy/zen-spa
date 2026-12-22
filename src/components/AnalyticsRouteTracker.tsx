"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureSiteUtmParams } from "@/lib/analytics";
import { isClientProductionHost } from "@/lib/business";

/**
 * Tracks SPA client-side route transitions for Meta Pixel without duplicating
 * the initial PageView fired in root layout, and preserves incoming UTM params.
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

  return null;
}
