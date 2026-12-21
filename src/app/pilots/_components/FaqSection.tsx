"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { PilotTranslation } from "../_data/i18n";

interface FaqSectionProps {
  t: PilotTranslation;
  onFaqOpen: (faqId: string) => void;
}

export function FaqSection({ t, onFaqOpen }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) onFaqOpen(next);
      return next;
    });
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[#FAF7F5] py-16 text-[#211A18] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8C5C51] uppercase">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#3F0C08] sm:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#211A18]/75 sm:text-base">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#8C5C51]/20 border-y border-[#8C5C51]/20">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#3F0C08] transition-colors hover:text-[#8C5C51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] sm:py-5 sm:text-[17px]"
                  >
                    <span>{item.question}</span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#8C5C51]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-[#211A18]/80 sm:text-[15px]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
