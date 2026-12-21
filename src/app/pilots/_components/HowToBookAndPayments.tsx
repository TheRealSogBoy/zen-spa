"use client";

import React from "react";
import Image from "next/image";
import { buildWhatsAppUrl } from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { CashIcon, WhatsAppIcon } from "./Icons";

interface HowToBookAndPaymentsProps {
  t: PilotTranslation;
  onWhatsAppClick: (location: string) => void;
}

const CARD_BRANDS = [
  { name: "Visa", src: "/pilots/payments/visa.svg", width: 62, height: 20 },
  { name: "Mastercard", src: "/pilots/payments/mastercard.svg", width: 46, height: 28 },
  { name: "American Express", src: "/pilots/payments/amex.svg", width: 38, height: 28 },
  { name: "Diners Club", src: "/pilots/payments/diners.svg", width: 88, height: 26 },
];

export function HowToBookAndPayments({
  t,
  onWhatsAppClick,
}: HowToBookAndPaymentsProps) {
  const localTransferHref = buildWhatsAppUrl(t.payments.localTransferWhatsappMessage);

  return (
    <>
      {/* How to book */}
      <section className="bg-[#FAF7F5] py-16 text-[#211A18] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
              {t.howToBook.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl">
              {t.howToBook.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {t.howToBook.steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col border-t-2 border-[#8C5C51]/30 bg-white p-6 sm:p-7"
              >
                <span
                  className="text-3xl font-light text-[#8C5C51]"
                  style={{ fontFamily: "var(--font-pilots-serif)" }}
                >
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#3F0C08]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#211A18]/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#3F0C08]/80">
            {t.howToBook.note}
          </p>
        </div>
      </section>

      {/* Flexible payment options */}
      <section
        id="payments"
        className="scroll-mt-20 border-y border-[#8C5C51]/15 bg-white py-16 text-[#211A18] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
              {t.payments.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl">
              {t.payments.title}
            </h2>
            <p className="mt-3 text-base font-medium text-[#211A18]/80">
              {t.payments.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* International Cards via Bold */}
            <div className="flex flex-col justify-between rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5] p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8C5C51]/15 pb-5">
                  <Image
                    src="/pilots/payments/bold.svg"
                    alt="Bold"
                    width={79}
                    height={28}
                    unoptimized
                    className="h-6 w-auto object-contain"
                  />
                  <div className="flex flex-wrap items-center gap-4">
                    {CARD_BRANDS.map((brand) => (
                      <Image
                        key={brand.name}
                        src={brand.src}
                        alt={brand.name}
                        width={brand.width}
                        height={brand.height}
                        unoptimized
                        className="h-6 w-auto object-contain"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#211A18]/85">
                  {t.payments.cardsNote}
                </p>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#8C5C51]">
                {t.payments.issuerNote}
              </p>
            </div>

            {/* Cash in COP */}
            <div className="flex flex-col justify-between rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5] p-6 sm:p-8 lg:col-span-3">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#EFDBD5]/70 text-[#3F0C08]">
                  <CashIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#3F0C08]">
                  {t.payments.cashLabel}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#211A18]/80">
                  {t.payments.cashNote}
                </p>
              </div>
            </div>

            {/* Local Transfers: Nequi & Bancolombia */}
            <div className="flex flex-col justify-between rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5] p-6 sm:p-8 lg:col-span-3">
              <div>
                <div className="flex flex-wrap items-center gap-5">
                  <Image
                    src="/pilots/payments/nequi.svg"
                    alt="Nequi"
                    width={82}
                    height={26}
                    unoptimized
                    className="h-5 w-auto object-contain"
                  />
                  <Image
                    src="/pilots/payments/bancolombia.svg"
                    alt="Bancolombia"
                    width={118}
                    height={33}
                    unoptimized
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <h3 className="mt-5 text-base font-bold text-[#3F0C08]">
                  {t.payments.localTransferLabel}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#211A18]/80">
                  {t.payments.localTransferNote}
                </p>
              </div>

              <a
                href={localTransferHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onWhatsAppClick("payments_local_transfer")}
                className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#3F0C08] uppercase underline decoration-[#8C5C51]/60 underline-offset-4 transition-colors hover:text-[#8C5C51]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{t.payments.localTransferCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
