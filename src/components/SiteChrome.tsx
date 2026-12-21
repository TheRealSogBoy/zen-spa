"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const MainSiteChrome = dynamic(() => import("@/components/MainSiteChrome"), {
  ssr: true,
});

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPilotsRoute = pathname === "/pilots" || pathname?.startsWith("/pilots/");

  if (isPilotsRoute) {
    return <>{children}</>;
  }

  return <MainSiteChrome>{children}</MainSiteChrome>;
}
