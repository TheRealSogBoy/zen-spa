"use client";

import React from "react";
import Image from "next/image";
import { CreditCard, Info, CheckCircle2 } from "lucide-react";
import {
  PILOT_SERVICES,
  buildWhatsAppUrl,
  type LanguageCode,
  type PilotServiceConfig,
} from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import {
  formatCop,
  formatApproxCurrency,
  type DisplayCurrency,
  type ExchangeRates,
} from "../_data/currency";
import { WhatsAppIcon } from "./Icons";

interface ServicesSectionProps {
  lang: LanguageCode;
  t: PilotTranslation;
  currency: DisplayCurrency;
  rates: ExchangeRates | null;
  onCurrencyChange: (currency: DisplayCurrency) => void;
  onServiceWhatsAppClick: (service: PilotServiceConfig) => void;
  onPayByCardClick: (service: PilotServiceConfig) => void;
  lastCheckoutService: PilotServiceConfig | null;
  onAlreadyPaidClick: (service: PilotServiceConfig) => void;
}

export function ServicesSection({
  lang,
  t,
  currency,
  rates,
  onCurrencyChange,
  onServiceWhatsAppClick,
  onPayByCardClick,
  lastCheckoutService,
  onAlreadyPaidClick,
}: ServicesSectionProps) {
  const regularServices = PILOT_SERVICES.filter((s) => !s.featured);
  const featuredService = PILOT_SERVICES.find((s) => s.featured);

  const renderPrice = (amountCop: number) => {
    const copText = formatCop(amountCop, lang);
    const approx =
      currency !== "COP" && rates
        ? formatApproxCurrency(amountCop, currency, rates, lang)
        : "";
    return { copText, approx };
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white py-16 text-[#211A18] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header + Optional Live Currency Toggle */}
        <div className="flex flex-col gap-6 border-b border-[#8C5C51]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
              {t.servicesSection.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl lg:text-5xl">
              {t.servicesSection.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#211A18]/75 sm:text-base">
              {t.servicesSection.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="text-[11px] font-medium tracking-[0.14em] text-[#8C5C51] uppercase">
              {t.servicesSection.finalPriceNote}
            </span>

            {rates && (
              <div className="flex flex-col items-start gap-1.5 lg:items-end">
                <div
                  role="group"
                  aria-label={t.servicesSection.currencyLabel}
                  className="inline-flex rounded-sm border border-[#8C5C51]/25 bg-[#FAF7F5] p-0.5"
                >
                  {(["COP", "USD", "EUR"] as DisplayCurrency[]).map((curr) => {
                    const active = currency === curr;
                    return (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => onCurrencyChange(curr)}
                        aria-pressed={active}
                        className={`min-h-[34px] rounded-[2px] px-3 py-1 text-xs font-semibold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] ${
                          active
                            ? "bg-[#3F0C08] text-white"
                            : "text-[#3F0C08]/75 hover:text-[#3F0C08]"
                        }`}
                      >
                        {curr === "COP" ? "COP" : `≈ ${curr}`}
                      </button>
                    );
                  })}
                </div>
                {currency !== "COP" && (
                  <p className="text-[11px] text-[#8C5C51]">
                    {t.servicesSection.approxDisclaimer}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Discreet persistent bar once the user opens a Bold checkout */}
        {lastCheckoutService && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#8C5C51]/30 bg-[#FAF7F5] p-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8C5C51]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#3F0C08]">
                  {t.servicesSection.alreadyPaidBanner}
                </p>
                <p className="mt-0.5 text-xs text-[#211A18]/75">
                  {t.servicesSection.items[lastCheckoutService.id].name} ·{" "}
                  {formatCop(lastCheckoutService.priceCop, lang)}
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                t.servicesSection.items[lastCheckoutService.id].paidConfirmationMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onAlreadyPaidClick(lastCheckoutService)}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8C5C51]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.servicesSection.alreadyPaidCta}</span>
            </a>
          </div>
        )}

        {/* Services 01 – 04 Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {regularServices.map((service) => {
            const copy = t.servicesSection.items[service.id];
            const { copText, approx } = renderPrice(service.priceCop);
            const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);

            return (
              <article
                key={service.id}
                data-service-id={service.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#8C5C51]/18 bg-[#FAF7F5]/60 transition-colors hover:border-[#8C5C51]/40"
              >
                {/* Real Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFDBD5]/35">
                  <Image
                    src={service.image}
                    alt={copy.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-[#211A18]/75 px-2.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#EFDBD5] backdrop-blur-[2px]">
                    {service.order}
                  </span>
                  {copy.badge && (
                    <span className="absolute right-4 top-4 rounded-sm bg-[#FAF7F5]/95 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#3F0C08]">
                      {copy.badge}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-[-0.01em] text-[#3F0C08] sm:text-2xl">
                      {copy.name}
                    </h3>
                    <div className="text-right">
                      <p className="text-lg font-bold tracking-tight text-[#3F0C08] tabular-nums sm:text-xl">
                        {copText}
                      </p>
                      {approx && (
                        <p className="text-xs font-medium text-[#8C5C51] tabular-nums">
                          {approx}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#211A18]/80 sm:text-[15px]">
                    {copy.description}
                  </p>

                  {service.requiresAssessment && (
                    <div className="mt-4 flex items-start gap-2 rounded-sm border border-[#8C5C51]/25 bg-[#EFDBD5]/45 px-3.5 py-2.5 text-xs leading-relaxed text-[#3F0C08]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5C51]" aria-hidden="true" />
                      <span>{t.servicesSection.assessmentNotice}</span>
                    </div>
                  )}

                  {/* Actions: Primary WhatsApp + Secondary Bold Card Payment */}
                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onServiceWhatsAppClick(service)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-4 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8C5C51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{copy.primaryCta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onPayByCardClick(service)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#3F0C08]/30 bg-white px-4 py-3 text-xs font-semibold tracking-[0.14em] text-[#3F0C08] uppercase transition-colors hover:border-[#3F0C08] hover:bg-[#EFDBD5]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2 sm:px-5"
                    >
                      <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.servicesSection.payByCardCta}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Service 05 — Featured Editorial Experience (Pilot's Special) */}
        {featuredService && (() => {
          const copy = t.servicesSection.items[featuredService.id];
          const { copText, approx } = renderPrice(featuredService.priceCop);
          const separateCop = featuredService.separatePriceCop
            ? formatCop(featuredService.separatePriceCop, lang)
            : "";
          const savingsCop = featuredService.savingsCop
            ? formatCop(featuredService.savingsCop, lang)
            : "";
          const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);

          return (
            <article
              data-service-id={featuredService.id}
              className="mt-10 overflow-hidden rounded-sm border border-[#8C5C51]/25 bg-[#EFDBD5] lg:mt-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Editorial Dual Photography */}
                <div className="grid grid-cols-12 gap-2 bg-[#EFDBD5] p-3 sm:gap-3 sm:p-4 lg:col-span-6 lg:p-6">
                  <div className="relative col-span-7 aspect-[3/4] overflow-hidden rounded-sm bg-[#8C5C51]/15">
                    <Image
                      src={featuredService.image}
                      alt={copy.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 58vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                  {featuredService.secondaryImage && (
                    <div className="relative col-span-5 aspect-[3/4] self-end overflow-hidden rounded-sm bg-[#8C5C51]/15">
                      <Image
                        src={featuredService.secondaryImage}
                        alt={copy.secondaryImageAlt ?? copy.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 42vw, 22vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Editorial Details */}
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[11px] font-bold tracking-[0.22em] text-[#5B352D] uppercase">
                      {featuredService.order}
                    </span>
                    <span className="h-3 w-px bg-[#8C5C51]/40" aria-hidden="true" />
                    {copy.badge && (
                      <span className="rounded-sm bg-[#3F0C08] px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#EFDBD5] uppercase">
                        {copy.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] text-[#3F0C08] sm:text-3xl lg:text-4xl">
                    {copy.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#211A18]/85 sm:text-base">
                    {copy.description}
                  </p>

                  {/* Pricing & Real Savings */}
                  <div className="mt-6 border-y border-[#8C5C51]/25 py-5">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <p className="text-2xl font-bold tracking-tight text-[#3F0C08] tabular-nums sm:text-3xl">
                        {copText}
                      </p>
                      {approx && (
                        <p className="text-sm font-semibold text-[#5B352D] tabular-nums">
                          {approx}
                        </p>
                      )}
                    </div>
                    {separateCop && savingsCop && (
                      <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#3F0C08]">
                        <span>
                          {t.servicesSection.separatePriceLabel}{" "}
                          <span className="line-through text-[#5B352D] tabular-nums">{separateCop}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#3F0C08] tabular-nums">
                          {t.servicesSection.saveLabel} {savingsCop}
                        </span>
                      </p>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onServiceWhatsAppClick(featuredService)}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#8C5C51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F0C08] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFDBD5]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{copy.primaryCta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onPayByCardClick(featuredService)}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#3F0C08] bg-white/90 px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#3F0C08] uppercase transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F0C08] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFDBD5]"
                    >
                      <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.servicesSection.payByCardCta}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })()}
      </div>
    </section>
  );
}
