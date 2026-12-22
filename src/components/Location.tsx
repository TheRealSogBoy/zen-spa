"use client";

import { useState } from "react";
import Image from "next/image";
import zenSpaSchema from "@/lib/zen-spa-schema.json";
import { trackCommercialEvent } from "@/lib/analytics";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const LOCATION_PHOTOS = [
  {
    src: "/images/sede-san-esteban/entrada-zen-spa-roldanillo.webp",
    alt: "Entrada principal de Zen Spa Bienestar Roldanillo con letrero rosado y aviso circular negro.",
    label: "Entrada principal",
    caption: "Puerta blanca debajo del letrero rosado y el aviso circular negro.",
  },
  {
    src: "/images/sede-san-esteban/fachada-zen-spa-san-esteban-roldanillo.webp",
    alt: "Fachada de Zen Spa en Urbanización San Esteban, Roldanillo.",
    label: "Fachada actual",
    caption: "Sede actual en Carrera 15 B # 6-59, Urbanización San Esteban.",
  },
  {
    src: "/images/sede-san-esteban/acceso-segundo-piso-zen-spa-roldanillo.webp",
    alt: "Escaleras de acceso al segundo piso de Zen Spa Roldanillo.",
    label: "Acceso 2.º piso",
    caption: "Ingresa por la puerta blanca y sube las escaleras al segundo piso.",
  },
] as const;

export function Location() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = LOCATION_PHOTOS[activeIndex];

  return (
    <section
      id="ubicacion"
      className="py-20 md:py-28 px-5 sm:px-6 md:px-12 lg:px-20 bg-zen-beige overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Column 1: Arrival Instructions & Official Contact */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-zen-brown text-xs font-bold tracking-[0.28em] uppercase mb-3 block">
              Sede actual · Urbanización San Esteban
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-zen-wine mb-5 leading-tight">
              ¿Cómo llegar a <br />
              <span className="italic text-zen-brown">Zen Spa?</span>
            </h2>
            <div className="w-12 h-px bg-zen-brown mb-6" />

            <p className="font-sans text-zen-wine/90 text-sm sm:text-base leading-relaxed mb-3">
              Estamos en la <strong>Urbanización San Esteban, Carrera 15 B # 6-59, segundo piso</strong>, Roldanillo, Valle del Cauca.
            </p>
            <p className="font-sans text-zen-wine/80 text-sm sm:text-base leading-relaxed mb-7">
              Identifica nuestro <strong>letrero rosado de Zen Spa</strong> y el{" "}
              <strong>aviso circular negro</strong>. Ingresa por la{" "}
              <strong>puerta blanca</strong> ubicada debajo del letrero y sube al
              segundo piso.
            </p>

            <div className="space-y-5 mb-8">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-white border border-zen-brown/15 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-4 h-4 text-zen-brown" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-base text-zen-wine mb-0.5">
                    Dirección oficial
                  </h3>
                  <p className="font-sans text-zen-wine/80 text-sm leading-relaxed">
                    {zenSpaSchema.address.streetAddress}, Roldanillo, Valle del Cauca.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-white border border-zen-brown/15 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-4 h-4 text-zen-brown" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-base text-zen-wine mb-0.5">
                    WhatsApp y citas
                  </h3>
                  <a
                    href={zenSpaSchema.potentialAction.target}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCommercialEvent("phone_click", {
                        button_location: "home_location_phone",
                        booking_method: "whatsapp",
                      })
                    }
                    className="font-sans text-zen-wine/85 text-sm hover:text-zen-brown underline underline-offset-2 transition-colors tabular-nums"
                  >
                    {zenSpaSchema.telephone}
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-white border border-zen-brown/15 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-4 h-4 text-zen-brown" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-base text-zen-wine mb-0.5">
                    Horario de atención
                  </h3>
                  <p className="font-sans text-zen-wine/80 text-sm leading-relaxed">
                    Lunes a viernes: 8:00 a. m. - 5:00 p. m.
                    <br />
                    Sábado: 8:00 a. m. - 2:00 p. m. · Domingo: cerrado
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={zenSpaSchema.hasMap}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCommercialEvent("maps_click", {
                    button_location: "home_location_map_cta",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 bg-[#3f0c08] text-[#efdbd5] hover:bg-zen-brown hover:text-white transition-colors rounded-full text-xs font-semibold tracking-[0.14em] uppercase shadow-md"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cómo llegar con Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 2: Authentic San Esteban Entrance, Facade & Stairs Gallery */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              {/* Featured photo */}
              <figure className="sm:col-span-8 rounded-2xl overflow-hidden bg-white border border-zen-brown/15 shadow-md flex flex-col">
                <div className="relative aspect-[3/4] w-full bg-zen-wine/10">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={960}
                    height={1280}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 480px"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-white text-xs sm:text-sm text-zen-wine/85 font-sans">
                  <span className="font-semibold text-zen-wine">
                    {activePhoto.label}:
                  </span>{" "}
                  {activePhoto.caption}
                </figcaption>
              </figure>

              {/* Selectable thumbnails */}
              <div
                className="sm:col-span-4 grid grid-cols-3 sm:grid-cols-1 gap-3"
                role="tablist"
                aria-label="Fotografías de la fachada y acceso de Zen Spa"
              >
                {LOCATION_PHOTOS.map((photo, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`group block w-full relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zen-wine ${
                        isActive
                          ? "border-zen-wine ring-2 ring-zen-wine/25 shadow-sm"
                          : "border-zen-brown/15 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="relative aspect-[3/4] sm:aspect-[4/3] w-full bg-zen-wine/10">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          width={960}
                          height={1280}
                          sizes="(max-width: 640px) 30vw, 180px"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-2.5 py-2">
                          <span className="block text-[11px] font-semibold text-white leading-tight">
                            {photo.label}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
