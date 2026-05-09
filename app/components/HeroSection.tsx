"use client";

import { useLang } from "../i18n/client";

export default function HeroSection() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--hero-grad-1) 0%, var(--hero-grad-2) 50%, var(--hero-grad-3) 100%)" }}>

      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Large circles */}
        <svg className="absolute -left-16 top-8 opacity-[0.12]" width="220" height="220" viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="100" stroke="#3B82F6" strokeWidth="18"/>
        </svg>
        <svg className="absolute left-24 bottom-24 opacity-[0.08]" width="140" height="140" viewBox="0 0 140 140" fill="none">
          <circle cx="70" cy="70" r="62" stroke="#3B82F6" strokeWidth="14"/>
        </svg>
        <svg className="absolute right-[38%] top-6 opacity-[0.1]" width="100" height="100" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="44" stroke="#3B82F6" strokeWidth="10"/>
        </svg>
        {/* DNA / helix on the right */}
        <svg className="absolute right-4 top-10 opacity-[0.08]" width="160" height="260" viewBox="0 0 80 200" fill="none" stroke="#3B82F6" strokeWidth="1.5">
          {Array.from({ length: 9 }, (_, i) => {
            const y = 10 + i * 22;
            const wave = i % 2 === 0;
            return (
              <g key={i}>
                <path d={`M10 ${y} Q40 ${y + (wave ? 10 : -10)} 70 ${y}`} />
                <line x1="10" y1={y} x2="10" y2={y + 22} />
                <line x1="70" y1={y} x2="70" y2={y + 22} />
              </g>
            );
          })}
        </svg>
        {/* Medical cross */}
        <svg className="absolute left-[42%] bottom-32 opacity-[0.07]" width="80" height="80" viewBox="0 0 80 80" fill="#3B82F6">
          <rect x="30" y="5" width="20" height="70" rx="4"/>
          <rect x="5" y="30" width="70" height="20" rx="4"/>
        </svg>
        {/* Syringe-like shape top-right area */}
        <svg className="absolute right-[28%] top-16 opacity-[0.07]" width="80" height="30" viewBox="0 0 80 30" fill="none" stroke="#3B82F6" strokeWidth="2">
          <line x1="5" y1="15" x2="70" y2="15"/>
          <polygon points="70,8 80,15 70,22"/>
          <rect x="15" y="10" width="6" height="10" rx="1"/>
          <rect x="27" y="10" width="6" height="10" rx="1"/>
          <rect x="39" y="10" width="6" height="10" rx="1"/>
        </svg>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 pt-12 pb-4 sm:pt-16 sm:pb-6 lg:pt-20 lg:pb-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center">

        {/* Left — text */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-teal text-xs font-bold tracking-widest uppercase">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            {t("hero.badge")}
          </div>

          {/* Headline */}
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white leading-tight">
              {t("hero.headline.start")}<br className="hidden sm:block" />{" "}
              <span className="text-teal relative inline-block">
                {t("hero.headline.highlight")}
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal rounded opacity-60" />
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-gray-500 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-lg">
            {t("hero.description")}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-teal flex items-center justify-center text-teal shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.38 2 2 0 0 1 3.12 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-300 font-semibold">{t("hero.cta.callLabel")}</p>
                <p className="text-navy dark:text-white font-bold text-sm">{t("hero.cta.phone")}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-2">
            <div>
              <p className="text-3xl font-extrabold text-teal leading-none">{t("hero.stats.doctorsValue")}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t("hero.stats.doctorsLabel")}</p>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-slate-600" />
            <div>
              <p className="text-3xl font-extrabold text-teal leading-none">{t("hero.stats.emergencyValue")}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t("hero.stats.emergencyLabel")}</p>
            </div>
          </div>
        </div>

        {/* Right — doctor photo */}
        <div className="relative flex justify-center items-end">
          {/* Hexagon accent shapes behind photo */}
          <div className="absolute bottom-0 right-0 z-0">
            <svg width="220" height="200" viewBox="0 0 220 200" fill="none">
              <polygon points="160,180 220,145 220,75 160,40 100,75 100,145" fill="#1B2C5E" opacity="0.12"/>
              <polygon points="190,180 250,145 250,90 190,55 130,90 130,145" fill="#3BBFB3" opacity="0.10"/>
            </svg>
          </div>

          {/* Photo */}
          <div className="relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/doctor.png"
              alt="Doctor"
              className="w-full object-contain object-bottom drop-shadow-xl"
              style={{ minHeight: "380px", maxHeight: "560px" }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex"; }}
            />
            {/* Placeholder shown when image is missing */}
            <div
              className="w-full hidden items-end justify-center rounded-2xl border-2 border-dashed border-teal/40 bg-teal/5 text-teal/50 text-sm font-semibold text-center p-8"
              style={{ minHeight: "320px" }}
            >
              <div className="flex flex-col items-center gap-3">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
                <span>{t("hero.placeholder.text")}<br/><span className="text-xs opacity-70">/images/doctor.png</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
