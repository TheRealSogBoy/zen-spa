"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ExternalLink, ShieldCheck, AlertCircle } from "lucide-react";
import { isClientProductionHost } from "@/lib/business";
import {
  buildWhatsAppUrl,
  type LanguageCode,
  type PilotServiceConfig,
} from "../_data/config";
import type { PilotTranslation } from "../_data/i18n";
import { formatCop } from "../_data/currency";
import { WhatsAppIcon } from "./Icons";

interface BoldPaymentModalProps {
  service: PilotServiceConfig | null;
  lang: LanguageCode;
  t: PilotTranslation;
  onClose: () => void;
  onConfirmWhatsApp: (service: PilotServiceConfig) => void;
  onProceedToBold: (service: PilotServiceConfig) => void;
  onAlreadyPaidClick: (service: PilotServiceConfig) => void;
}

const ACCEPTED_CARDS = [
  { name: "Visa", src: "/pilots/payments/visa.svg", width: 52, height: 18 },
  { name: "Mastercard", src: "/pilots/payments/mastercard.svg", width: 38, height: 24 },
  { name: "American Express", src: "/pilots/payments/amex.svg", width: 32, height: 24 },
  { name: "Diners Club", src: "/pilots/payments/diners.svg", width: 70, height: 22 },
];

export function BoldPaymentModal({
  service,
  lang,
  t,
  onClose,
  onConfirmWhatsApp,
  onProceedToBold,
  onAlreadyPaidClick,
}: BoldPaymentModalProps) {
  const [therapeuticConfirmed, setTherapeuticConfirmed] = useState(false);
  const [checkoutOpened, setCheckoutOpened] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!service) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [service, onClose]);

  if (!service) return null;

  const serviceCopy = t.servicesSection.items[service.id];
  const formattedPrice = formatCop(service.priceCop, lang);
  const confirmWhatsappHref = buildWhatsAppUrl(serviceCopy.whatsappMessage);
  const paidConfirmationHref = buildWhatsAppUrl(serviceCopy.paidConfirmationMessage);
  const canProceedToBold = !service.requiresAssessment || therapeuticConfirmed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#211A18]/75 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bold-modal-title"
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-md bg-[#FAF7F5] text-[#211A18] shadow-2xl sm:rounded-sm"
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#8C5C51]/15 bg-white px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#8C5C51] uppercase">
              {t.modal.eyebrow}
            </p>
            <h3
              id="bold-modal-title"
              className="mt-1 text-xl font-bold text-[#3F0C08] sm:text-2xl"
            >
              {serviceCopy.name}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.modal.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-[#3F0C08]/70 transition-colors hover:bg-[#EFDBD5]/50 hover:text-[#3F0C08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {/* Exact COP Amount + Bold & Card Logos */}
          <div className="flex flex-col gap-4 rounded-sm border border-[#8C5C51]/20 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium tracking-[0.12em] text-[#8C5C51] uppercase">
                  {t.modal.finalAmountLabel}
                </p>
                <p className="mt-0.5 text-2xl font-bold text-[#3F0C08] tabular-nums">
                  {formattedPrice}
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-sm bg-[#FAF7F5] px-3 py-2">
                <Image
                  src="/pilots/payments/bold.svg"
                  alt="Bold"
                  width={68}
                  height={24}
                  unoptimized
                  className="h-5 w-auto object-contain"
                />
              </div>
            </div>

            <div className="border-t border-[#8C5C51]/10 pt-3">
              <p className="mb-2 text-[11px] text-[#211A18]/65">{t.modal.acceptedCardsLabel}</p>
              <div className="flex flex-wrap items-center gap-3.5">
                {ACCEPTED_CARDS.map((card) => (
                  <Image
                    key={card.name}
                    src={card.src}
                    alt={card.name}
                    width={card.width}
                    height={card.height}
                    unoptimized
                    className="h-5 w-auto object-contain"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Standard vs Therapeutic Confirmation Copy */}
          <div
            className={`rounded-sm border p-4 ${
              service.requiresAssessment
                ? "border-[#3F0C08]/30 bg-[#EFDBD5]/60"
                : "border-[#8C5C51]/20 bg-[#EFDBD5]/35"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {service.requiresAssessment ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#3F0C08]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8C5C51]" aria-hidden="true" />
              )}
              <div>
                <h4 className="text-sm font-bold text-[#3F0C08]">
                  {service.requiresAssessment
                    ? t.modal.therapeuticHeading
                    : t.modal.standardHeading}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#211A18]/85 sm:text-sm">
                  {service.requiresAssessment ? t.modal.therapeuticBody : t.modal.standardBody}
                </p>
              </div>
            </div>

            {service.requiresAssessment && (
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-sm bg-white/80 p-3 text-xs font-medium leading-snug text-[#3F0C08]">
                <input
                  type="checkbox"
                  checked={therapeuticConfirmed}
                  onChange={(e) => setTherapeuticConfirmed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#3F0C08]"
                />
                <span>{t.modal.therapeuticCheckboxLabel}</span>
              </label>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <a
              href={confirmWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onConfirmWhatsApp(service)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#3F0C08] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8C5C51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.modal.confirmWhatsappCta}</span>
            </a>

            {canProceedToBold ? (
              isClientProductionHost() ? (
                <a
                  href={service.boldCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setCheckoutOpened(true);
                    onProceedToBold(service);
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#3F0C08] bg-white px-5 py-3 text-center text-xs font-semibold tracking-[0.1em] text-[#3F0C08] uppercase transition-colors hover:bg-[#EFDBD5]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51]"
                >
                  <span>
                    {service.requiresAssessment
                      ? t.modal.continueTherapeuticCta
                      : t.modal.continuePaymentCta}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <div
                  role="status"
                  className="rounded-sm border border-amber-700/35 bg-amber-50 px-4 py-3 text-center text-xs font-medium text-amber-950"
                >
                  Preview mode: live Bold checkout links are disabled on preview
                  deployments to prevent accidental real charges.
                </div>
              )
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-sm border border-[#8C5C51]/25 bg-white/50 px-5 py-3 text-center text-xs font-semibold tracking-[0.1em] text-[#3F0C08]/45 uppercase"
              >
                <span>{t.modal.continueTherapeuticCta}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Post-checkout receipt confirmation flow */}
          <div
            className={`rounded-sm border p-4 transition-colors ${
              checkoutOpened
                ? "border-[#3F0C08]/35 bg-white"
                : "border-[#8C5C51]/15 bg-white/70"
            }`}
          >
            <p className="text-xs font-bold tracking-[0.06em] text-[#3F0C08]">
              {t.modal.alreadyPaidHeading}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#211A18]/80">
              {t.modal.alreadyPaidBody}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#8C5C51]">
              {t.modal.privacyTip}
            </p>
            <a
              href={paidConfirmationHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onAlreadyPaidClick(service)}
              className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border border-[#8C5C51]/40 bg-[#FAF7F5] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#3F0C08] uppercase transition-colors hover:border-[#3F0C08] hover:bg-[#EFDBD5]/45"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.modal.alreadyPaidCta}</span>
            </a>
          </div>

          {/* Honest verification notice */}
          <p className="text-[11px] leading-relaxed text-[#211A18]/65">
            {t.modal.verificationNote}
          </p>
        </div>
      </div>
    </div>
  );
}
