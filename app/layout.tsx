import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor Vibe Coding",
  description:
    "Especialista em TI com 10+ anos de experiência em infraestrutura, redes e suporte N3. Pioneiro em Vibe Coding com IA para automação e alta disponibilidade em ambientes críticos.",
  keywords: [
    "Nereu Vieira Jr",
    "Suporte N3",
    "Vibe Coding",
    "Especialista em TI",
    "Infraestrutura de Redes",
    "Proxmox",
    "Alta Disponibilidade",
    "IA Generativa",
    "Desenvolvedor Python Next.js",
    "Open Source Estratégico"
  ],
  authors: [{ name: "Nereu Vieira Jr", url: "https://www.nereujr.com.br" }],
  openGraph: {
    title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor Vibe Coding",
    description: "Especialista em TI e Infraestrutura de Missão Crítica. 10+ anos resolvendo complexidade técnica com precisão executiva.",
    url: "https://www.nereujr.com.br",
    siteName: "Nereu Jr Resume",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nereu Vieira Jr | Suporte N3 & Desenvolvedor Vibe Coding",
    description: "Especialista em Infraestrutura e Vibe Coding com IA.",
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
        {/* Google Tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0SCY54SM2S"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-0SCY54SM2S');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
