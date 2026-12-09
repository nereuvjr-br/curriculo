import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { getContent, hasLocale, localeInfo, localePath } from "../../../i18n";
import { absoluteUrl, breadcrumbNode, ids, jsonLd, ogImagePath, pageMetadata, personNode, websiteNode } from "../../../i18n/seo";
import { LanguageSwitcher } from "../../../language-switcher";

type Params = { lang: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }): { slug: string }[] {
  if (!hasLocale(params.lang)) return [];
  return getContent(params.lang).projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getContent(lang).projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({
    lang,
    path: `/projetos/${project.slug}`,
    title: project.seoTitle,
    description: project.seoDescription,
    imageAlt: `${project.name} — ${project.tagline}`,
    slug: project.slug,
    type: "article",
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const { projects, ui } = getContent(lang);
  const t = ui.project;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const pageUrl = absoluteUrl(localePath(lang, `/projetos/${project.slug}`));
  const publicUrl = project.links?.[0]?.href;

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            websiteNode(),
            personNode(lang),
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: project.seoTitle,
              description: project.seoDescription,
              inLanguage: localeInfo[lang].htmlLang,
              isPartOf: { "@id": ids.website },
              about: { "@id": `${pageUrl}#project` },
              primaryImageOfPage: absoluteUrl(ogImagePath(lang, project.slug)),
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            {
              "@type": publicUrl ? "WebApplication" : "CreativeWork",
              "@id": `${pageUrl}#project`,
              name: project.name,
              headline: project.tagline,
              description: project.context,
              abstract: project.tagline,
              inLanguage: localeInfo[lang].htmlLang,
              mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
              author: { "@id": ids.person },
              creator: { "@id": ids.person },
              keywords: project.stack.join(", "),
              ...(publicUrl ? { url: publicUrl, applicationCategory: "BusinessApplication", operatingSystem: "Web" } : { url: pageUrl }),
              ...(project.status ? { creativeWorkStatus: project.status } : {}),
            },
            {
              ...breadcrumbNode([
                { name: ui.links.resume, path: localePath(lang) },
                { name: project.name, path: localePath(lang, `/projetos/${project.slug}`) },
              ]),
              "@id": `${pageUrl}#breadcrumb`,
            },
          ]),
        }}
      />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href={`${localePath(lang)}#projetos`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-ink">
              <ArrowLeft size={16} aria-hidden="true" /> {t.back}
            </Link>
            <LanguageSwitcher locale={lang} path={`/projetos/${project.slug}`} label={ui.languageLabel} />
          </div>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{t.eyebrow}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-semibold text-ink md:text-5xl">{project.name}</h1>
            {project.status && (
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">{project.status}</span>
            )}
          </div>
          <p className="mt-2 font-medium text-accent">{project.role}</p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">{project.tagline}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{project.context}</p>
          {project.links && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <Globe size={16} aria-hidden="true" /> {link.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-14 px-6 py-12">
        <section aria-labelledby="destaques">
          <h2 id="destaques" className="section-title mb-5">{t.highlights}</h2>
          <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5 leading-relaxed text-slate-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack">
          <h2 id="stack" className="section-title mb-5">{t.technologies}</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="chip text-sm">{tech}</span>
            ))}
          </div>
        </section>

        <section aria-labelledby="detalhes">
          <h2 id="detalhes" className="section-title mb-5">{t.details}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {project.sections.map((section, i) => (
              <article key={section.title} className="card p-6">
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-semibold text-ink">{section.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {project.links
              ? t.publicNote
              : t.internalNote}
          </p>
          {next.slug !== project.slug && (
            <Link href={localePath(lang, `/projetos/${next.slug}`)} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-blue-800">
              {t.next}: {next.name}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </footer>
      </div>
    </main>
  );
}
