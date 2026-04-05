import { getPreferredLocale, type Locale } from "@/lib/locale";

export const THEME_COOKIE_NAME = "openharness-theme";
export const LOCALE_COOKIE_NAME = "openharness-locale";

export type ThemePreference = "system" | "light" | "dark";
export type LocalePreference = "auto" | Locale;

export function getThemePreference(value?: string | null): ThemePreference {
  if (value === "light" || value === "dark") {
    return value;
  }

  return "system";
}

export function getLocalePreference(value?: string | null): LocalePreference {
  if (!value) {
    return "auto";
  }

  const normalized = value.toLowerCase();

  if (normalized === "en") {
    return "en";
  }

  if (normalized === "zh_tw" || normalized === "zh-tw" || normalized === "zh") {
    return "zh_TW";
  }

  return "auto";
}

export function resolveLocalePreference(
  localePreference: LocalePreference,
  acceptLanguage?: string | null,
): Locale {
  if (localePreference === "auto") {
    return getPreferredLocale(acceptLanguage);
  }

  return localePreference;
}

export function getThemeAttribute(
  themePreference: ThemePreference,
): "light" | "dark" | undefined {
  if (themePreference === "system") {
    return undefined;
  }

  return themePreference;
}
