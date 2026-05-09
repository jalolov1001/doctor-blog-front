"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "../i18n/client";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import ThemeToggle from "../theme/ThemeToggle";

const navLinks = [
  { key: "nav.home",     section: null,       href: null },
  { key: "nav.services", section: "services", href: null },
  { key: "nav.blog",     section: "blog",     href: null },
  { key: "nav.videos",   section: "videos",   href: null },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { t } = useLang();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, section: string | null) {
    e.preventDefault();
    setMobileOpen(false);
    if (section === null) {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.href = "/";
      }
      return;
    }
    if (isHome) {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${section}`;
    }
  }

  return (
    <div
      className={`sticky top-0 z-50 px-4 transition-all duration-300 ease-in-out
        ${scrolled
          ? "py-1.5 bg-white/75 dark:bg-slate-900/75 backdrop-blur-xl shadow-lg border-b border-slate-200/60 dark:border-slate-700/60"
          : "pt-3 pb-0 bg-topbar"
        }
      `}
    >
      <nav
        className={`max-w-[1240px] mx-auto px-6 flex items-center gap-6 transition-all duration-300 ease-in-out
          ${scrolled ? "py-2 bg-transparent rounded-none shadow-none" : "py-3 bg-elevated rounded-2xl shadow-md"}
        `}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 mr-2">
          <div
            className={`rounded-full bg-teal flex items-center justify-center transition-all duration-300 ease-in-out
              ${scrolled ? "w-9 h-9" : "w-11 h-11"}
            `}
          >
            <svg width={scrolled ? "20" : "24"} height={scrolled ? "20" : "24"} viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="15" r="9" fill="white" opacity="0.9"/>
              <path d="M8 36c0-7 5.4-12 12-12s12 5 12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M17 12c0-1.7 1.3-3 3-3s3 1.3 3 3c0 3-3 5-3 5s-3-2-3-5z" fill="#3BBFB3"/>
            </svg>
          </div>
          <span
            className={`font-bold tracking-tight transition-all duration-300 ease-in-out
              ${scrolled ? "text-xl" : "text-2xl"}
            `}
          >
            <span className="text-navy dark:text-white">Doct</span>
            <span className="text-teal">ent</span>
          </span>
        </Link>

        {/* Nav links */}
        <ul className="hidden lg:flex items-center gap-7 flex-1 justify-center">
          {navLinks.map((link) => (
            <li key={link.key}>
              {link.href ? (
                <Link
                  href={link.href}
                  className={`text-[13px] font-semibold tracking-wide transition-colors ${
                    pathname === link.href ? "text-teal" : "text-gray-700 dark:text-gray-200 hover:text-teal dark:hover:text-teal"
                  }`}
                >
                  {t(link.key)}
                </Link>
              ) : (
                <a
                  href="#"
                  onClick={(e) => handleNav(e, link.section)}
                  className={`text-[13px] font-semibold tracking-wide transition-colors ${
                    link.section === null && isHome ? "text-teal" : "text-gray-700 dark:text-gray-200 hover:text-teal dark:hover:text-teal"
                  }`}
                >
                  {t(link.key)}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-3 ml-auto shrink-0">
          {/* Theme + language switchers — visible on all sizes */}
          <ThemeToggle />
          <LanguageSwitcher variant="navbar" />

          <a
            href="#contact"
            onClick={(e) => handleNav(e, "contact")}
            className={`hidden sm:inline-flex items-center bg-teal hover:bg-teal-dark text-white font-bold tracking-wide rounded-md transition-all duration-300 whitespace-nowrap
              ${scrolled ? "text-[12px] px-4 py-2" : "text-[13px] px-5 py-2.5"}
            `}
          >
            {t("nav.contact")}
          </a>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-gray-600 dark:text-gray-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t("nav.menu.close") : t("nav.menu.open")}
          >
            <div className="relative w-[22px] h-[22px]">
              <span
                className={`absolute left-0 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out
                  ${mobileOpen ? "top-[10px] w-full rotate-45" : "top-[4px] w-full rotate-0"}
                `}
              />
              <span
                className={`absolute left-0 top-[10px] h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out
                  ${mobileOpen ? "opacity-0 w-0 translate-x-2" : "opacity-100 w-3/4"}
                `}
              />
              <span
                className={`absolute left-0 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out
                  ${mobileOpen ? "top-[10px] w-full -rotate-45" : "top-[16px] w-1/2 rotate-0"}
                `}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`max-w-[1240px] mx-auto px-6 py-4 mt-2 border-t transition-all duration-300
            ${scrolled
              ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border-white/30 dark:border-slate-700/40 shadow-lg"
              : "bg-elevated rounded-b-2xl shadow-lg border-gray-100 dark:border-slate-700/60"
            }
          `}
        >
          <ul className="flex flex-col gap-0">
            {navLinks.map((link, index) => (
              <li key={link.key}>
                {link.href ? (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-sm font-semibold py-3 px-3 rounded-lg transition-all duration-200 ${
                      pathname === link.href
                        ? "text-teal bg-teal/10"
                        : "text-gray-700 dark:text-gray-200 hover:text-teal hover:bg-gray-50 dark:hover:bg-white/5"
                    }`}
                    style={{ animation: mobileOpen ? `slideIn 0.25s ease forwards ${index * 0.05}s` : "none" }}
                  >
                    {t(link.key)}
                  </Link>
                ) : (
                  <a
                    href="#"
                    onClick={(e) => handleNav(e, link.section)}
                    className={`block text-sm font-semibold py-3 px-3 rounded-lg transition-all duration-200 ${
                      link.section === null && isHome
                        ? "text-teal bg-teal/10"
                        : "text-gray-700 dark:text-gray-200 hover:text-teal hover:bg-gray-50 dark:hover:bg-white/5"
                    }`}
                    style={{ animation: mobileOpen ? `slideIn 0.25s ease forwards ${index * 0.05}s` : "none" }}
                  >
                    {t(link.key)}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0);     }
        }
      `}</style>
    </div>
  );
}
