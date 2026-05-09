"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { THEME_COOKIE, DEFAULT_THEME, type ResolvedTheme, type Theme } from "./types";

interface ThemeContextValue {
  theme: Theme;                  // user's stored preference
  resolved: ResolvedTheme;       // what's actually applied
  setTheme: (next: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  resolved: "light",
  setTheme: () => {},
});

function systemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyClass(resolved: ResolvedTheme) {
  const html = document.documentElement;
  if (resolved === "dark") html.classList.add("dark");
  else html.classList.remove("dark");
}

export function ThemeProvider({
  initialTheme,
  children,
}: {
  initialTheme: Theme;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [resolved, setResolved] = useState<ResolvedTheme>(() =>
    initialTheme === "dark" ? "dark"
    : initialTheme === "light" ? "light"
    : "light" // server-side fallback for "system"; corrected on first effect
  );

  // Keep `resolved` and the html class in sync with `theme` + system pref.
  useEffect(() => {
    const compute = (): ResolvedTheme =>
      theme === "system" ? (systemPrefersDark() ? "dark" : "light") : theme;

    const next = compute();
    setResolved(next);
    applyClass(next);

    if (theme !== "system") return;

    // Watch the OS media query so toggling system-wide is reflected live.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const r = compute();
      setResolved(r);
      applyClass(r);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    const oneYear = 60 * 60 * 24 * 365;
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=${oneYear}; samesite=lax`;
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
