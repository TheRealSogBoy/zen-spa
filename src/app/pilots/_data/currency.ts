import type { LanguageCode } from "./config";
import { LANGUAGES } from "./config";

export type DisplayCurrency = "COP" | "USD" | "EUR";

export interface ExchangeRates {
  USD: number;
  EUR: number;
  updatedAt?: string;
}

const RATES_CACHE_KEY = "zenspa_pilots_fx_v1";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export function formatCop(amount: number, lang: LanguageCode): string {
  const locale = LANGUAGES.find((l) => l.code === lang)?.intlLocale ?? "en-US";
  const formattedNumber = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(amount);

  if (lang === "es") {
    return `$${formattedNumber} COP`;
  }
  return `COP ${formattedNumber}`;
}

export function formatApproxCurrency(
  amountCop: number,
  currency: Exclude<DisplayCurrency, "COP">,
  rates: ExchangeRates,
  lang: LanguageCode
): string {
  const rate = rates[currency];
  if (!rate || !Number.isFinite(rate) || rate <= 0) return "";
  const converted = amountCop * rate;
  const locale = LANGUAGES.find((l) => l.code === lang)?.intlLocale ?? "en-US";
  const formatted = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(converted));
  return `≈ ${formatted}`;
}

export async function fetchLiveExchangeRates(): Promise<ExchangeRates | null> {
  if (typeof window === "undefined") return null;

  try {
    const cachedRaw = window.sessionStorage.getItem(RATES_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { ts: number; data: ExchangeRates };
      if (Date.now() - cached.ts < CACHE_TTL_MS && cached.data?.USD > 0 && cached.data?.EUR > 0) {
        return cached.data;
      }
    }
  } catch {
    // ignore cache errors
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/COP", {
      signal: controller.signal,
    });
    window.clearTimeout(timeout);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: Record<string, number>;
    };
    const usd = json?.rates?.USD;
    const eur = json?.rates?.EUR;
    if (typeof usd === "number" && usd > 0 && typeof eur === "number" && eur > 0) {
      const data: ExchangeRates = {
        USD: usd,
        EUR: eur,
        updatedAt: json.time_last_update_utc,
      };
      try {
        window.sessionStorage.setItem(RATES_CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
      } catch {
        // ignore storage errors
      }
      return data;
    }
    return null;
  } catch {
    window.clearTimeout(timeout);
    return null;
  }
}
