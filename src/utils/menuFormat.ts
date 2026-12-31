import type { DayHours } from "@/data/houstonMenus";
import { INTL_LOCALE, translate, type Lang } from "@/data/translations";

/** A dish price in US dollars, or the translated "Price not listed" when there is none. */
export function formatPrice(price: number | null, lang: Lang): string {
  if (price === null) return translate(lang, "price.notListed");
  try {
    return new Intl.NumberFormat(INTL_LOCALE[lang], { style: "currency", currency: "USD" }).format(
      price,
    );
  } catch {
    return `$${price.toFixed(2)}`;
  }
}

/** "21:30" -> "9:30 PM" (12-hour for en/es/tl) or "21:30" (24-hour for zh-CN/vi). */
export function formatTime(time: string, lang: Lang): string {
  const [hourText = "0", minuteText = "00"] = time.split(":");
  const hour = Number.parseInt(hourText, 10);
  if (Number.isNaN(hour)) return time;
  const minute = minuteText.padStart(2, "0");
  if (lang === "zh-CN" || lang === "vi") return `${String(hour).padStart(2, "0")}:${minute}`;
  const suffix = lang === "es" ? (hour < 12 ? "a. m." : "p. m.") : hour < 12 ? "AM" : "PM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute} ${suffix}`;
}

export function formatHours(hours: DayHours, lang: Lang): string {
  return `${formatTime(hours.open, lang)} – ${formatTime(hours.close, lang)}`;
}

/** Formats an ISO date or timestamp for display; returns the input when it cannot be parsed. */
export function formatDate(value: string, lang: Lang): string {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  try {
    return new Intl.DateTimeFormat(INTL_LOCALE[lang], { dateStyle: "long" }).format(date);
  } catch {
    return value;
  }
}

/** "(713) 555-0136" -> "tel:+17135550136" */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:${digits.length === 11 && digits.startsWith("1") ? "+" : ""}${digits}`;
}
