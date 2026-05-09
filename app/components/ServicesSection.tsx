"use client";

import { useLang } from "../i18n/client";

const SERVICE_KEYS = [
  {
    titleKey: "services.card.nose.title",
    itemKeys: ["services.item.pediatric", "services.item.earDisorders", "services.item.hearingDisorders", "services.item.earTubes", "services.item.tonsillectomy"],
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="20" rx="2"/>
        <line x1="8" y1="9" x2="16" y2="9"/>
        <line x1="8" y1="13" x2="16" y2="13"/>
        <line x1="8" y1="17" x2="13" y2="17"/>
        <path d="M20 10l6 0M23 7v6"/>
      </svg>
    ),
  },
  {
    titleKey: "services.card.headNeck.title",
    itemKeys: ["services.item.pediatric", "services.item.earDisorders", "services.item.hearingDisorders", "services.item.earTubes", "services.item.tonsillectomy"],
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="10" r="6"/>
        <path d="M9 16c-3 2-5 5-5 8h22c0-3-2-6-5-8"/>
        <path d="M12 18l-2 6M18 18l2 6"/>
      </svg>
    ),
  },
  {
    titleKey: "services.card.inOffice.title",
    itemKeys: ["services.item.pediatric", "services.item.earDisorders", "services.item.hearingDisorders", "services.item.earTubes", "services.item.tonsillectomy"],
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="10" r="5"/>
        <path d="M7 28c0-5 3.6-9 8-9s8 4 8 9"/>
        <path d="M21 14l5 3-2 3"/>
        <circle cx="24" cy="20" r="3"/>
      </svg>
    ),
  },
  {
    titleKey: "services.card.hearing.title",
    itemKeys: ["services.item.pediatric", "services.item.earDisorders", "services.item.hearingDisorders", "services.item.earTubes", "services.item.tonsillectomy"],
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="8" r="5"/>
        <path d="M8 28c0-5 3-8 7-8s7 3 7 8"/>
        <path d="M22 12c2 1 3 3 3 5s-1 4-3 5"/>
        <path d="M25 9c3 2 4 5 4 8s-1 6-4 8"/>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const { t } = useLang();
  return (
    <section className="bg-teal" id="services">
      {/* Top header */}
      <div className="relative overflow-hidden py-8 sm:py-12 lg:py-14">
        {/* Hexagon decorative pattern */}
        <div className="absolute left-0 top-0 opacity-20 pointer-events-none">
          <svg width="260" height="200" viewBox="0 0 260 200" fill="none">
            {[
              [40, 40], [100, 40], [160, 40],
              [70, 90], [130, 90], [190, 90],
              [40, 140], [100, 140], [160, 140],
            ].map(([cx, cy], i) => (
              <polygon
                key={i}
                points={hexPoints(cx, cy, 32)}
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
            ))}
          </svg>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <span className="inline-block bg-white text-teal text-xs font-bold tracking-widest px-4 py-1.5 rounded mb-5">
              {t("services.badge")}
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-4xl font-extrabold text-white leading-snug">
              {t("services.heading.line1")}<br />{t("services.heading.line2")}
            </h2>
          </div>
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
            {t("services.description")}
          </p>
        </div>
      </div>

      {/* Service cards */}
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_KEYS.map((service) => (
            <ServiceCard key={service.titleKey} service={service} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Service = {
  titleKey: string;
  itemKeys: string[];
  icon: React.ReactNode;
};

function ServiceCard({ service, t }: { service: Service; t: (key: string) => string }) {
  return (
    <div
      className="group flex flex-col px-5 sm:px-8 py-7 sm:py-10 gap-4 sm:gap-5 min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] transition-colors duration-300 cursor-pointer"
      style={{ backgroundColor: "transparent" }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1B2C5E")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
    >
      <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:bg-white/30 transition-colors duration-300">
        {service.icon}
      </div>

      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white">{t(service.titleKey)}</h3>

      <ul className="flex flex-col gap-2">
        {service.itemKeys.map((key) => (
          <li key={key} className="flex items-center gap-2 text-white/85 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
            {t(key)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 30);
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
}
