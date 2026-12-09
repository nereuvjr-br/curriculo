export const locales = ["pt", "en", "es"] as const;

export type Locale = (typeof locales)[number];

/** pt-BR is served at the site root without a prefix; the others live under /en and /es. */
export const defaultLocale: Locale = "pt";

export const localeInfo: Record<Locale, { htmlLang: string; ogLocale: string; label: string; short: string }> = {
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", label: "Português (Brasil)", short: "PT" },
  en: { htmlLang: "en-US", ogLocale: "en_US", label: "English (US)", short: "EN" },
  es: { htmlLang: "es", ogLocale: "es_ES", label: "Español", short: "ES" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Builds the public URL path for a page in a given locale.
 * `path` is the locale-independent path, e.g. "" (home), "/links", "/projetos/docnexus".
 */
export function localePath(locale: Locale, path = ""): string {
  if (locale === defaultLocale) return path || "/";
  return `/${locale}${path}`;
}

/** hreflang map for `metadata.alternates.languages`. */
export function languageAlternates(path = ""): Record<string, string> {
  const entries: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [localeInfo[locale].htmlLang, localePath(locale, path)]),
  );
  entries["x-default"] = localePath(defaultLocale, path);
  return entries;
}
