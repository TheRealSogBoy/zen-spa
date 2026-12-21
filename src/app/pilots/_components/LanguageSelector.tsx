"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Check } from "lucide-react";
import { LANGUAGES, type LanguageCode } from "../_data/config";

interface LanguageSelectorProps {
  currentLang: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  ariaLabel: string;
  variant?: "dark-header" | "light-header" | "footer";
  openUpward?: boolean;
}

export function LanguageSelector({
  currentLang,
  onChange,
  ariaLabel,
  variant = "dark-header",
  openUpward = false,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, LANGUAGES.findIndex((l) => l.code === currentLang))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = LANGUAGES.find((l) => l.code === currentLang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % LANGUAGES.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + LANGUAGES.length) % LANGUAGES.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(LANGUAGES.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const target = LANGUAGES[activeIndex];
      if (target) {
        onChange(target.code);
        setOpen(false);
        buttonRef.current?.focus();
      }
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (open && listRef.current) {
      const el = listRef.current.children[activeIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [open, activeIndex]);

  const buttonClasses =
    variant === "dark-header"
      ? "border-white/25 bg-[#211A18]/45 text-white hover:bg-[#211A18]/70 hover:border-white/50"
      : variant === "light-header"
        ? "border-[#8C5C51]/25 bg-white text-[#3F0C08] hover:border-[#3F0C08]/50"
        : "border-white/20 bg-white/5 text-[#FAF7F5] hover:bg-white/10 hover:border-white/35";

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setOpen((o) => {
            if (!o) {
              const idx = LANGUAGES.findIndex((l) => l.code === currentLang);
              if (idx >= 0) setActiveIndex(idx);
            }
            return !o;
          });
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm border px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C51] focus-visible:ring-offset-2 sm:px-3 ${buttonClasses}`}
      >
        <span className="sr-only">{ariaLabel}: </span>
        <Image
          src={selected.flag}
          alt=""
          width={20}
          height={15}
          unoptimized
          className="h-[14px] w-[19px] shrink-0 rounded-[2px] object-cover ring-1 ring-black/10"
        />
        <span className="max-w-[78px] truncate sm:max-w-[110px]">{selected.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className={`absolute right-0 z-50 w-56 overflow-hidden rounded-sm border border-[#8C5C51]/20 bg-[#FAF7F5] text-[#211A18] shadow-xl ${
            openUpward ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          <ul
            ref={listRef}
            role="listbox"
            aria-label={ariaLabel}
            className="max-h-72 overflow-y-auto py-1 overscroll-contain"
          >
            {LANGUAGES.map((lang, idx) => {
              const isSelected = lang.code === currentLang;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={lang.code}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(lang.code);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2.5 px-3.5 py-2.5 text-sm transition-colors ${
                    isSelected
                      ? "bg-[#EFDBD5]/70 font-semibold text-[#3F0C08]"
                      : isActive
                        ? "bg-[#EFDBD5]/35 text-[#211A18]"
                        : "text-[#211A18]/85 hover:bg-[#EFDBD5]/30"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Image
                      src={lang.flag}
                      alt=""
                      width={20}
                      height={15}
                      loading="eager"
                      unoptimized
                      className="h-[15px] w-[20px] shrink-0 rounded-[2px] object-cover ring-1 ring-black/10"
                    />
                    <span className="truncate">{lang.nativeName}</span>
                  </span>
                  {isSelected && <Check className="h-4 w-4 shrink-0 text-[#3F0C08]" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
