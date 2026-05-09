import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { getLang } from "./i18n/server";
import { LanguageProvider } from "./i18n/client";
import { t } from "./i18n/dictionary";
import { getThemePreference } from "./theme/server";
import { ThemeProvider } from "./theme/client";
import ThemeInitScript from "./theme/InitScript";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-cyrillic",
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: t("meta.title", lang),
    description: t("meta.description", lang),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();
  const theme = await getThemePreference();

  // For "light" / "dark" we can render the class on <html> directly.
  // For "system" we let the inline script decide based on prefers-color-scheme.
  const initialClass =
    theme === "dark" ? "dark"
    : theme === "light" ? ""
    : ""; // system → script will set it before paint

  return (
    <html
      lang={lang}
      className={`${jakarta.variable} ${manrope.variable} h-full ${initialClass}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeInitScript />
      </head>
      <body
        className="min-h-full flex flex-col antialiased bg-page text-text-body"
        style={{ fontFamily: "var(--font-jakarta), var(--font-cyrillic), sans-serif" }}
      >
        <ThemeProvider initialTheme={theme}>
          <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
