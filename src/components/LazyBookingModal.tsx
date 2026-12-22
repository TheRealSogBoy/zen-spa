"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const BookingModal = dynamic(
  () => import("@/components/BookingModal").then((m) => m.BookingModal),
  { ssr: false }
);

/**
 * Defers downloading the 1,268-line BookingModal chunk until a user actually
 * clicks a booking CTA, keeping initial mobile JS and TBT lean.
 */
export function LazyBookingModal() {
  const [mounted, setMounted] = useState(false);
  const pendingEventRef = useRef<unknown>(null);

  useEffect(() => {
    if (mounted) {
      if (pendingEventRef.current) {
        const detail = pendingEventRef.current;
        pendingEventRef.current = null;
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent("open-booking-modal", { detail }));
        }, 50);
      }
      return;
    }

    const onFirstOpen = (e: Event) => {
      pendingEventRef.current = (e as CustomEvent).detail;
      setMounted(true);
    };

    window.addEventListener("open-booking-modal", onFirstOpen, { once: true });
    return () => window.removeEventListener("open-booking-modal", onFirstOpen);
  }, [mounted]);

  if (!mounted) return null;
  return <BookingModal />;
}
