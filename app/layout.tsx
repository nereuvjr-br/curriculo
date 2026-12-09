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
  title: "Nereu Vieira Jr. | Especialista em TI e Desenvolvedor Full Stack",
  description:
    "Especialista em TI e Desenvolvedor Full Stack com mais de 10 anos de experiência em suporte N3, infraestrutura e redes, e desenvolvimento de sistemas para cartórios.",
  keywords: [
    "Nereu Vieira Jr",
    "Suporte N3",
    "Desenvolvedor de Soluções",
    "Especialista em TI",
    "Infraestrutura de Redes",
    "Proxmox",
    "Alta Disponibilidade",
    "Desenvolvedor Full Stack",
    "Python FastAPI",
    "Next.js",
    "Sistemas para cartório",
    "Intimação digital de protesto"
  ],
  authors: [{ name: "Nereu Vieira Jr", url: "https://www.nereujr.com.br" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nereu Vieira Jr. | Especialista em TI e Desenvolvedor Full Stack",
    description: "Especialista em TI, suporte N3 e infraestrutura, e Desenvolvedor Full Stack de sistemas para cartórios.",
    url: "https://www.nereujr.com.br",
    siteName: "Nereu Vieira Jr.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Nereu Vieira Jr — Especialista em TI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nereu Vieira Jr. | Especialista em TI e Desenvolvedor Full Stack",
    description: "Especialista em TI, suporte N3 e infraestrutura, e Desenvolvedor Full Stack de sistemas para cartórios.",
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
