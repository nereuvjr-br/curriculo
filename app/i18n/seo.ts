import type { Metadata } from "next";
import { profile } from "../data";
import { languageAlternates, localeInfo, localePath, locales, type Locale } from "./config";
import { getContent } from "./index";

/** Absolute URL in the same form used by canonicals, hreflang, sitemap and JSON-LD. */
export function absoluteUrl(path: string): string {
  return path === "/" || path === "" ? profile.website : `${profile.website}${path}`;
}

/** Stable JSON-LD identifiers shared by every page and locale. */
export const ids = {
  person: `${profile.website}/#person`,
  website: `${profile.website}/#website`,
};

/** Localized share image: /og/<lang> for general pages, /og/<lang>/<slug> for project pages. */
export function ogImagePath(lang: Locale, slug?: string): string {
  return slug ? `/og/${lang}/${slug}` : `/og/${lang}`;
}

type PageMetaInput = {
  lang: Locale;
  /** Locale-independent path: "" (home), "/links", "/projetos/<slug>". */
  path: string;
  title: string;
  description: string;
  imageAlt: string;
  slug?: string;
  type?: "website" | "profile" | "article";
};

/**
 * Builds the complete metadata for a page. Next.js replaces (does not deep-merge) `openGraph`
 * and `twitter` from parent layouts, so every page must emit the full objects — this keeps
 * them consistent and in one place.
 */
export function pageMetadata({ lang, path, title, description, imageAlt, slug, type = "website" }: PageMetaInput): Metadata {
  const url = localePath(lang, path);
  const image = { url: ogImagePath(lang, slug), width: 1200, height: 630, alt: imageAlt };
  const profileFields =
    type === "profile" ? { firstName: "Nereu", lastName: "Vieira Jr.", username: "nereuvjr-br" } : {};

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      ...profileFields,
      title,
      description,
      url,
      siteName: profile.name,
      locale: localeInfo[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeInfo[l].ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Person node referenced (by @id) from every page's structured data. */
export function personNode(lang: Locale) {
  const content = getContent(lang);
  return {
    "@type": "Person",
    "@id": ids.person,
    name: profile.name,
    alternateName: ["Nereu Vieira Jr", "Nereu Jr"],
    givenName: "Nereu",
    familyName: "Vieira Jr.",
    jobTitle: content.jobTitle,
    description: content.summary,
    url: profile.website,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Campina Grande",
      addressRegion: "PB",
      addressCountry: "BR",
    },
    nationality: { "@type": "Country", name: "Brazil" },
    hasOccupation: {
      "@type": "Occupation",
      name: content.jobTitle,
      occupationLocation: { "@type": "City", name: "Campina Grande, PB, Brazil" },
      skills: content.skills.flatMap((group) => group.items).join(", "),
    },
    knowsAbout: content.skills.flatMap((group) => group.items),
    knowsLanguage: [
      { "@type": "Language", name: "Portuguese", alternateName: "pt-BR" },
      { "@type": "Language", name: "English", alternateName: "en" },
    ],
    sameAs: [profile.linkedin, profile.github],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: profile.website,
    name: profile.name,
    inLanguage: locales.map((l) => localeInfo[l].htmlLang),
    publisher: { "@id": ids.person },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serializes JSON-LD safely for inline <script> (prevents `</script>` breakouts). */
export function jsonLd(graph: object[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
