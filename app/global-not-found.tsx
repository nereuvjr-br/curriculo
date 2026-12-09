import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nereujr.com.br"),
  title: "404 | Nereu Vieira Jr.",
  robots: { index: false },
};

const messages = [
  { lang: "pt-BR", text: "Página não encontrada.", link: "Voltar ao currículo", href: "/" },
  { lang: "en-US", text: "Page not found.", link: "Back to resume", href: "/en" },
  { lang: "es", text: "Página no encontrada.", link: "Volver al currículum", href: "/es" },
];

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full items-center justify-center px-6">
        <main className="text-center">
          <p className="text-6xl font-semibold text-ink">404</p>
          <ul className="mt-6 space-y-3">
            {messages.map((m) => (
              <li key={m.lang} lang={m.lang} className="text-slate-600">
                {m.text}{" "}
                <a href={m.href} className="font-semibold text-accent hover:text-blue-800">
                  {m.link}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
