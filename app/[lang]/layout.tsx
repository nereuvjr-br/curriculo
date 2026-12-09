import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { AnalyticsConsent } from "../analytics-consent";
import { profile } from "../data";
import { getContent, hasLocale, localeInfo, locales } from "../i18n";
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

export const viewport: Viewport = {
  themeColor: "#0b1324",
  colorScheme: "light",
};

/** Shared by every page; each page adds its own title, description, canonical, Open Graph and Twitter. */
export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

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
