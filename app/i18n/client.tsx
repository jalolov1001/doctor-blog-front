"use client";

import { createContext, useContext, useCallback } from "react";
import { useRouter } from "next/navigation";
import { COOKIE_NAME, DEFAULT_LANG, t as translate, type Lang } from "./dictionary";

interface LangContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key) => translate(key, DEFAULT_LANG),
});

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const router = useRouter();

  const setLang = useCallback(
    (next: Lang) => {
      // Persist for one year. Path=/ so all routes see it.
      const oneYear = 60 * 60 * 24 * 365;
      document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=${oneYear}; samesite=lax`;
      // Re-render server components with the new locale.
      router.refresh();
    },
    [router]
  );

  const t = useCallback((key: string) => translate(key, initialLang), [initialLang]);

  return (
    <LangContext.Provider value={{ lang: initialLang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}
