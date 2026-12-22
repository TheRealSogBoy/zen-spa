"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { BookingEventDetail } from "@/components/BookingModal";

const BookingModal = dynamic(
  () => import("@/components/BookingModal").then((m) => m.BookingModal),
  { ssr: false }
);

/**
 * Defers downloading the 1,270-line BookingModal chunk until a user actually
 * clicks a booking CTA, keeping initial mobile JS and TBT lean while passing
 * the first click's detail directly as a prop so no event can be dropped.
 */
export function LazyBookingModal() {
  const [initialDetail, setInitialDetail] = useState<BookingEventDetail | null>(
    null
  );
  const readyRef = useRef(false);

  const handleReady = useCallback(() => {
    readyRef.current = true;
  }, []);

  useEffect(() => {
    const onBeforeReadyOpen = (e: Event) => {
      if (readyRef.current) return;
      const customEvent = e as CustomEvent<BookingEventDetail>;
      if (customEvent.detail?.section) {
        setInitialDetail(customEvent.detail);
      }
    };

    window.addEventListener("open-booking-modal", onBeforeReadyOpen);
    return () =>
      window.removeEventListener("open-booking-modal", onBeforeReadyOpen);
  }, []);

  if (!initialDetail) return null;
  return (
    <BookingModal initialDetail={initialDetail} onReady={handleReady} />
  );
}
