export type Locale = "en" | "zh_TW";

export function getPreferredLocale(acceptLanguage?: string | null): Locale {
  if (!acceptLanguage) {
    return "en";
  }

  const tags = acceptLanguage
    .toLowerCase()
    .split(",")
    .map((entry) => entry.split(";")[0]?.trim())
    .filter(Boolean);

  for (const tag of tags) {
    if (tag.startsWith("zh")) {
      return "zh_TW";
    }

    if (tag.startsWith("en")) {
      return "en";
    }
  }

  return "en";
}

export function getHtmlLang(locale: Locale): string {
  return locale === "zh_TW" ? "zh-Hant-TW" : "en";
}
