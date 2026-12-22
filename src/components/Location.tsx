"use client";

import zenSpaSchema from "@/lib/zen-spa-schema.json";
import { trackCommercialEvent } from "@/lib/analytics";
import { motion } from "motion/react";
import { MapPin, Phone, Clock } from "lucide-react";

export function Location() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-zen-beige overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          
          {/* Column 1: Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-zen-brown text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
              Sede Principal
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-zen-wine mb-8 leading-tight">
              Encuéntranos en <br />
              <span className="italic text-zen-brown">Roldanillo</span>
            </h2>
            <div className="w-12 h-px bg-zen-brown mb-8" />

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-zen-brown/10 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-zen-brown" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-zen-wine mb-1">Dirección</h4>
                  <p className="font-sans text-zen-wine/80 text-sm leading-relaxed">
                    {zenSpaSchema.address.streetAddress}, <br />
                    Roldanillo, Valle del Cauca.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-zen-brown/10 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5 text-zen-brown" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-zen-wine mb-1">Teléfono</h4>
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
                    className="font-sans text-zen-wine/80 text-sm hover:text-zen-pink transition-colors tabular-nums"
                  >
                    {zenSpaSchema.telephone}
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-zen-brown/10 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-5 h-5 text-zen-brown" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-zen-wine mb-1">Horario de Atención</h4>
                  <p className="font-sans text-zen-wine/80 text-sm leading-relaxed">
                    Lunes a viernes: 8:00 a. m. - 5:00 p. m. <br />
                    Sábado: 8:00 a. m. - 2:00 p. m. <br />
                    Domingo: cerrado
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group rounded-2xl overflow-hidden shadow-md min-h-56 w-full border border-zen-brown/10 bg-zen-wine"
          >
            {/* Subtle overlay & Google Maps CTA */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-500 flex items-center justify-center p-4 text-center">
              <a 
                href={zenSpaSchema.hasMap} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() =>
                  trackCommercialEvent("maps_click", {
                    button_location: "home_location_map_cta",
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#3f0c08] text-[#efdbd5] hover:bg-[#efdbd5] hover:text-[#3f0c08] transition-all rounded-full text-xs font-semibold tracking-wider uppercase shadow-md transform group-hover:scale-105 duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                ¿Cómo llegar? Abrir en Google Maps
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
