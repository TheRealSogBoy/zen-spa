"use client";

import { ZEN_SPA_BUSINESS } from "@/lib/business";
import zenSpaSchema from "@/lib/zen-spa-schema.json";
import { trackCommercialEvent } from "@/lib/analytics";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export function Location() {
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
              Sede actual · Roldanillo
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-zen-wine mb-5 leading-tight">
              ¿Cómo llegar a <br />
              <span className="italic text-zen-brown">Zen Spa?</span>
            </h2>
            <div className="w-12 h-px bg-zen-brown mb-6" />

            <p className="font-sans text-zen-wine/90 text-sm sm:text-base leading-relaxed mb-3">
              Estamos en <strong>{ZEN_SPA_BUSINESS.address.line1}</strong>, Roldanillo, Valle del Cauca.
            </p>
            <p className="font-sans text-zen-wine/80 text-sm sm:text-base leading-relaxed mb-7">
              Usa el mapa actualizado para llegar a la nueva dirección. Si necesitas indicaciones para reconocer la entrada, escríbenos por WhatsApp.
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

          {/* Map of current address */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-zen-brown/15 bg-white shadow-md">
              <iframe
                src={ZEN_SPA_BUSINESS.maps.embedUrl}
                title="Mapa de Zen Spa — Carrera 6 # 9-70, Roldanillo"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full border-0 md:h-[480px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
