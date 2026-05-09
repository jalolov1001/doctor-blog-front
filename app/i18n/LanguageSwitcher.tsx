"use client";

import { useLang } from "./client";
import type { Lang } from "./dictionary";

interface Props {
  variant?: "topbar" | "navbar" | "mobile";
}

const OPTIONS: { code: Lang; short: string; full: string }[] = [
  { code: "uz", short: "UZ", full: "O'zbekcha" },
  { code: "ru", short: "RU", full: "Русский" },
];

export default function LanguageSwitcher({ variant = "navbar" }: Props) {
  const { lang, setLang } = useLang();

  // Compact pill — two segments, active one filled.
  const baseSize =
    variant === "topbar"
      ? "text-[11px] px-2.5 py-1"
      : variant === "mobile"
      ? "text-sm px-4 py-2"
      : "text-[11px] px-2.5 py-1";

  const wrapperBg =
    variant === "navbar"
      ? "bg-gray-100"
      : "bg-white/60 backdrop-blur";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex rounded-full ${wrapperBg} p-0.5 select-none`}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => !active && setLang(opt.code)}
            aria-pressed={active}
            className={`${baseSize} rounded-full font-bold tracking-widest transition-colors ${
              active
                ? "bg-teal text-white shadow-sm"
                : "text-gray-500 hover:text-navy"
            }`}
          >
            {opt.short}
          </button>
        );
      })}
    </div>
  );
}
