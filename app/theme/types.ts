// Theme is what the user *picked*. `system` defers to OS.
export type Theme = "light" | "dark" | "system";

// Resolved theme is what's actually applied to <html>.
export type ResolvedTheme = "light" | "dark";

export const THEME_COOKIE = "site-theme";
export const DEFAULT_THEME: Theme = "system";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}
