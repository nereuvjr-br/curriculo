import type { MetadataRoute } from "next";
import { contentUpdatedAt } from "./data";
import { defaultLocale, getContent, languageAlternates, localePath, locales } from "./i18n";
import { absoluteUrl } from "./i18n/seo";

function entry(path: string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([key, value]) => [key, absoluteUrl(value)]),
  );
  return locales.map((locale) => ({
    url: absoluteUrl(localePath(locale, path)),
    lastModified: contentUpdatedAt,
    changeFrequency: "monthly",
    priority: locale === defaultLocale ? priority : Math.round((priority - 0.1) * 10) / 10,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("", 1),
    ...entry("/links", 0.8),
    ...getContent(defaultLocale).projects.flatMap((project) => entry(`/projetos/${project.slug}`, 0.7)),
  ];
}
