import type { MetadataRoute } from "next";
import { profile } from "./data";
import { defaultLocale, getContent, languageAlternates, localePath, locales } from "./i18n";

const absolute = (path: string) => new URL(path, profile.website).toString();

function entry(path: string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path))
      .filter(([key]) => key !== "x-default")
      .map(([key, value]) => [key, absolute(value)]),
  );
  return locales.map((locale) => ({
    url: absolute(localePath(locale, path)),
    changeFrequency: "monthly",
    priority: locale === defaultLocale ? priority : priority - 0.1,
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
