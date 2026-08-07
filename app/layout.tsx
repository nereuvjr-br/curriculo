import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AnalyticsConsent } from "./analytics-consent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nereujr.com.br"),
  title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor",
  description:
    "Especialista em TI com mais de 10 anos de experiência em suporte N3, infraestrutura, redes, servidores, automação e desenvolvimento de soluções.",
  keywords: [
    "Nereu Vieira Jr",
    "Suporte N3",
    "Desenvolvedor de Soluções",
    "Especialista em TI",
    "Infraestrutura de Redes",
    "Proxmox",
    "Alta Disponibilidade",
    "IA Generativa",
    "Desenvolvedor Python Next.js",
    "Open Source Estratégico"
  ],
  authors: [{ name: "Nereu Vieira Jr", url: "https://www.nereujr.com.br" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor",
    description: "Especialista em TI e Infraestrutura de Missão Crítica. 10+ anos resolvendo complexidade técnica com precisão executiva.",
    url: "https://www.nereujr.com.br",
    siteName: "Nereu Jr Resume",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Nereu Vieira Jr — Especialista em TI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor",
    description: "Especialista em suporte N3, infraestrutura, redes, automação e desenvolvimento de soluções.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
