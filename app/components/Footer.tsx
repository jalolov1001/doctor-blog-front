"use client";

import { useLang } from "../i18n/client";

const QUICK_LINK_KEYS = [
  "footer.link.home",
  "footer.link.about",
  "footer.link.services",
  "footer.link.blog",
  "footer.link.contact",
];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-navy text-white">
      {/* Main footer body */}
      <div className="max-w-[1240px] mx-auto px-4 py-10 sm:py-14 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">

        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center shrink-0">
              <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="15" r="9" fill="white" opacity="0.9"/>
                <path d="M8 36c0-7 5.4-12 12-12s12 5 12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <path d="M17 12c0-1.7 1.3-3 3-3s3 1.3 3 3c0 3-3 5-3 5s-3-2-3-5z" fill="#3BBFB3"/>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Doct</span>
              <span className="text-teal">ent</span>
            </span>
          </a>
          <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
            {t("footer.tagline")}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <SocialLink label={t("aria.facebook")} href="#">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </SocialLink>
            <SocialLink label={t("aria.linkedin")} href="#">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </SocialLink>
            <SocialLink label={t("aria.instagram")} href="#">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </SocialLink>
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-5 relative inline-block">
            {t("footer.quickLinks")}
            <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-teal rounded" />
          </h4>
          <ul className="flex flex-col gap-3">
            {QUICK_LINK_KEYS.map((key) => (
              <li key={key}>
                <a
                  href="#"
                  className="flex items-center gap-2 text-white/60 text-sm hover:text-teal transition-colors group"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-teal">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Contact Info */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-5 relative inline-block">
            {t("footer.contactInfo")}
            <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-teal rounded" />
          </h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              {t("contact.info.locationValue")}
            </li>
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.38 2 2 0 0 1 3.12 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/>
              </svg>
              {t("contact.info.phoneValue")}
            </li>
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {t("contact.info.emailValue")}
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-teal hover:text-teal transition-colors"
    >
      {children}
    </a>
  );
}
