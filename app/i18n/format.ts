// Deterministic locale-aware date formatting.
// We avoid `Date.prototype.toLocaleDateString` because its output depends on
// the host's ICU version, which differs between Node.js (server render) and
// the browser (hydration). Hand-rolled formatting guarantees identical
// strings on both sides.

import type { Lang } from "./dictionary";

const MONTHS_LONG: Record<Lang, string[]> = {
  uz: [
    "yanvar", "fevral", "mart", "aprel", "may", "iyun",
    "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
  ],
  ru: [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ],
};

const MONTHS_SHORT: Record<Lang, string[]> = {
  uz: [
    "yan", "fev", "mar", "apr", "may", "iyn",
    "iyl", "avg", "sen", "okt", "noy", "dek",
  ],
  ru: [
    "янв", "фев", "мар", "апр", "май", "июн",
    "июл", "авг", "сен", "окт", "ноя", "дек",
  ],
};

// "1 январь 2026" / "1 yanvar 2026"
export function formatDateLong(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const day = d.getUTCDate();
  const month = MONTHS_LONG[lang][d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

// "01" + "янв" / "01" + "yan" — used for the date badge on blog cards
export function formatDateBadge(iso: string, lang: Lang): { day: string; month: string } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { day: "", month: "" };
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = MONTHS_SHORT[lang][d.getUTCMonth()];
  return { day, month };
}
