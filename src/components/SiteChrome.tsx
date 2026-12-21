"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BookingModal } from "@/components/BookingModal";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPilotsRoute = pathname === "/pilots" || pathname?.startsWith("/pilots/");

  if (isPilotsRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {/* min-h-0 lets the main column grow with content so the footer stays in flow and scrollable */}
      <div className="relative z-0 flex min-h-0 flex-1 flex-col">{children}</div>
      <Footer />
      <WhatsAppButton />
      <BookingModal />
    </>
  );
}
