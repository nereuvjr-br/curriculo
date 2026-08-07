import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Layers3, ShoppingBag } from "lucide-react";
import { featuredProject } from "../../data";

export const metadata: Metadata = {
  title: "LinkVitrini — Projeto Full Stack | Nereu Vieira Jr.",
  description:
    "Detalhes técnicos da LinkVitrini: arquitetura SaaS multi-tenant, checkout, pagamentos, frete, analytics e infraestrutura.",
  alternates: { canonical: "/projetos/linkvitrini" },
  openGraph: {
    title: "LinkVitrini — Projeto Full Stack",
    description: "Arquitetura e desenvolvimento de uma plataforma SaaS de vitrines digitais e vendas.",
    url: "/projetos/linkvitrini",
  },
};

const stack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Efí Bank",
  "Melhor Envio",
  "Cloudflare",
];

export default function LinkVitriniProjectPage() {
  return (
    <main className="relative min-h-screen selection:bg-blue-500/30">
      <div className="mesh-bg" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-12 md:py-20">
        <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition-colors hover:text-white">
          <ArrowLeft size={17} /> Voltar ao currículo
        </Link>

        <header className="mb-16 border-b border-white/10 pb-12">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
            <ShoppingBag size={28} />
          </div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">Projeto atual · Desenvolvimento Full Stack</p>
          <h1 className="text-fluid-h1 mb-6 font-black tracking-tight text-white">LinkVitrini</h1>
          <p className="max-w-3xl text-xl leading-relaxed text-gray-300">{featuredProject.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={featuredProject.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 font-bold text-black transition-colors hover:bg-blue-400">
              Acessar linkvitrini.com.br <ExternalLink size={17} />
            </a>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-gray-300">
              <Layers3 size={17} className="text-blue-400" /> Plataforma SaaS multi-tenant
            </span>
          </div>
        </header>

        <section className="mb-16" aria-labelledby="stack-title">
          <h2 id="stack-title" className="mb-6 text-2xl font-bold text-white">Tecnologias utilizadas</h2>
          <div className="flex flex-wrap gap-2">
            {stack.map((technology) => (
              <span key={technology} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-gray-300">
                {technology}
              </span>
            ))}
          </div>
        </section>

        <section aria-labelledby="work-title">
          <div className="mb-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-blue-400">Do macro ao micro</p>
            <h2 id="work-title" className="text-fluid-h2 font-bold text-white">Arquitetura e entregas técnicas</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProject.technicalSections.map((section, index) => (
              <article key={section.title} className="glass rounded-2xl p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-blue-400">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl font-bold text-white">{section.title}</h3>
                </div>
                <ul className="space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-400">
                      <span className="font-bold text-blue-500">/</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">Projeto apresentado por Nereu Vieira Jr.</p>
          <Link href="/links" className="text-sm font-bold text-blue-400 transition-colors hover:text-blue-300">Contato e redes →</Link>
        </footer>
      </div>
    </main>
  );
}
