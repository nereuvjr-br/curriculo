import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { AnalyticsConsent } from "../analytics-consent";
import { profile } from "../data";
import { getContent, hasLocale, languageAlternates, localeInfo, localePath, locales } from "../i18n";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  return {
    metadataBase: new URL(profile.website),
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords],
    authors: [{ name: profile.shortName, url: profile.website }],
    alternates: { canonical: localePath(lang), languages: languageAlternates() },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: localePath(lang),
      siteName: profile.name,
      locale: localeInfo[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeInfo[l].ogLocale),
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/opengraph-image"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { consent } = getContent(lang).ui;

  return (
    <html lang={localeInfo[lang].htmlLang} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <AnalyticsConsent text={consent} />
      </body>
    </html>
  );
}
