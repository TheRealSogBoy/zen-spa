"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { SEASONAL_PILOTS_BANNER_ENABLED } from "@/lib/business";
import { trackCommercialEvent } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<{
    open: boolean;
    openedOnPath: string;
  }>({ open: false, openedOnPath: "" });
  const showMobileMenu =
    mobileMenu.open && mobileMenu.openedOnPath === pathname;
  const useDarkBrand = isScrolled || showMobileMenu;

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Bronceado", href: "/bronceado" },
    { name: "Faciales", href: "/faciales" },
    { name: "Masajes", href: "/masajes" },
    { name: "Experiencias", href: "/experiencias" },
    { name: "Mini Divas", href: "/minidivas" },
    { name: "Corporativo", href: "/corporativo" },
    { name: "Blog", href: "/blog" },
    ...(SEASONAL_PILOTS_BANNER_ENABLED
      ? [{ name: "Pilots", href: "/pilots" }]
      : []),
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenu((m) =>
      !m.open
        ? { open: true, openedOnPath: pathname }
        : { open: false, openedOnPath: m.openedOnPath }
    );
  };

  const closeMobileMenu = () =>
    setMobileMenu((m) => ({ open: false, openedOnPath: m.openedOnPath }));

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-4 bg-zen-beige/90 backdrop-blur-md shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between gap-4 px-5 md:px-10">
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-zen-wine rounded-sm shrink-0"
          >
            <Image
              src={
                useDarkBrand
                  ? "/images/logo/zen-spa-logo-cafe.svg"
                  : "/images/logo/zen-spa-logo-blanco.webp"
              }
              alt="Zen Spa Logo"
              width={44}
              height={44}
              sizes="44px"
              className="h-11 w-11 object-contain transition-all duration-300"
            />
            <span
              className={`font-serif text-base md:text-lg tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-300 ${
                useDarkBrand
                  ? "text-[#3f0c08] font-semibold"
                  : "text-[#efdbd5]"
              }`}
            >
              ZEN SPA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-6 2xl:gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const textColor = isScrolled
                ? isActive
                  ? "text-zen-wine font-medium"
                  : "text-zen-wine/75"
                : isActive
                  ? "text-white font-medium drop-shadow-md"
                  : "text-white/80";

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors hover:text-zen-pink focus:outline-none focus:ring-2 focus:ring-zen-wine rounded-sm relative ${textColor}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  {isActive && (
                    <span
                      className={`absolute -bottom-2 left-0 right-0 h-px ${
                        isScrolled ? "bg-zen-wine" : "bg-white"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="https://wa.me/573156881765"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCommercialEvent("whatsapp_click", {
                  service_name: "Reserva General Navbar",
                  button_location: "navbar_desktop",
                  booking_method: "whatsapp",
                })
              }
              className={`border px-5 py-2 text-[11px] tracking-[0.18em] whitespace-nowrap flex items-center gap-2 uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-zen-wine focus:ring-offset-2 focus:ring-offset-zen-beige rounded-sm ${
                isScrolled
                  ? "border-zen-wine text-zen-wine hover:bg-zen-wine hover:text-zen-beige"
                  : "border-white/50 text-white hover:bg-white/10 hover:border-white"
              }`}
              aria-label="Reservar cita en WhatsApp"
            >
              Reservar
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className={`xl:hidden p-2 focus:outline-none focus:ring-2 focus:ring-zen-wine rounded-sm ${
              useDarkBrand ? "text-zen-wine" : "text-white"
            }`}
            onClick={toggleMobileMenu}
            aria-expanded={showMobileMenu}
            aria-label="Toggle Menu"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-40 bg-zen-beige pt-24 px-6 pb-8 flex flex-col items-center justify-center h-dvh overflow-y-auto xl:hidden">
          <div className="flex flex-col space-y-5 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-2xl sm:text-3xl font-serif transition-colors focus:outline-none focus:ring-2 focus:ring-zen-wine rounded-sm ${
                  pathname === link.href
                    ? "text-zen-wine italic"
                    : "text-zen-wine/80"
                }`}
                onClick={closeMobileMenu}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://wa.me/573156881765"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 bg-zen-wine text-zen-beige px-10 py-4 text-xs tracking-[0.2em] uppercase border border-zen-wine hover:bg-transparent hover:text-zen-wine transition-colors focus:outline-none focus:ring-2 focus:ring-zen-wine focus:ring-offset-2 focus:ring-offset-zen-beige rounded-sm"
              onClick={() => {
                trackCommercialEvent("whatsapp_click", {
                  service_name: "Reserva General Navbar",
                  button_location: "navbar_mobile",
                  booking_method: "whatsapp",
                });
                closeMobileMenu();
              }}
            >
              Reservar Cita
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
