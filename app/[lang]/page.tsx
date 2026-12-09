import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { profile } from "../data";
import type { Metadata } from "next";
import { getContent, hasLocale, localeInfo, localePath, type Content } from "../i18n";
import { absoluteUrl, ids, jsonLd, pageMetadata, personNode, websiteNode } from "../i18n/seo";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { LanguageSwitcher } from "../language-switcher";
import { PrintButton } from "../print-button";

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  return pageMetadata({ lang, path: "", title: meta.title, description: meta.description, imageAlt: meta.ogImageAlt, type: "profile" });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const content = getContent(lang);
  const { role, location, summary, differentials, skills, languages, projects, experiences, ui } = content;

  return (
    <main className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            websiteNode(),
            {
              "@type": "ProfilePage",
              "@id": `${absoluteUrl(localePath(lang))}#profilepage`,
              url: absoluteUrl(localePath(lang)),
              name: content.meta.title,
              description: content.meta.description,
              inLanguage: localeInfo[lang].htmlLang,
              isPartOf: { "@id": ids.website },
              mainEntity: { "@id": ids.person },
              about: { "@id": ids.person },
              hasPart: projects.map((project) => ({ "@id": `${absoluteUrl(localePath(lang, `/projetos/${project.slug}`))}#project` })),
            },
            personNode(lang),
          ]),
        }}
      />


      <div className="no-print">
        {/* Header */}
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl font-semibold tracking-tight text-white md:h-20 md:w-20 md:text-2xl">
                  NJ
                </div>
                <div>
                  <h1>
                    <span className="block text-3xl font-semibold text-ink md:text-5xl">{profile.name}</span>
                    <span className="sr-only"> — </span>
                    <span className="mt-2 block text-base font-medium text-accent md:text-lg">{role}</span>
                  </h1>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={15} aria-hidden="true" /> {location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <MessageCircle size={17} aria-hidden="true" /> WhatsApp
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-ink"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-ink"
                >
                  <GitHubIcon />
                </a>
                <PrintButton label={ui.downloadPdf} />
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <nav aria-label={ui.nav.sectionsLabel} className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
                <a href="#resumo" className="hover:text-ink">{ui.nav.summary}</a>
                <a href="#projetos" className="hover:text-ink">{ui.nav.projects}</a>
                <a href="#experiencia" className="hover:text-ink">{ui.nav.experience}</a>
                <a href="#competencias" className="hover:text-ink">{ui.nav.skills}</a>
                <Link href={localePath(lang, "/links")} className="hover:text-ink">{ui.nav.contact}</Link>
              </nav>
              <LanguageSwitcher locale={lang} path="" label={ui.languageLabel} />
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-12">
          {/* Main column */}
          <div className="space-y-14 lg:col-span-8">
            <section id="resumo" className="animate-reveal scroll-mt-8">
              <h2 className="section-title mb-5">{ui.sections.summary}</h2>
              <p className="text-[17px] leading-relaxed text-slate-700">{summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {differentials.map((item) => (
                  <div key={item.label} className="card px-4 py-4">
                    <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                    <dd className="mt-1 text-lg font-semibold text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="projetos" className="scroll-mt-8">
              <h2 className="section-title mb-5">{ui.sections.projects}</h2>
              <div className="space-y-5">
                {projects.map((project) => (
                  <article key={project.slug} className="card p-6 md:p-8">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-ink">
                          <Link href={localePath(lang, `/projetos/${project.slug}`)} className="hover:text-accent">
                            {project.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">{project.role}</p>
                      </div>
                      {project.status && (
                        <span className="w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <p className="mt-4 font-medium text-slate-800">{project.tagline}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.context}</p>
                    {project.links && (
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-blue-800"
                          >
                            <Globe size={15} aria-hidden="true" /> {link.label}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                    <ul className="mt-5 grid gap-x-6 gap-y-2.5 md:grid-cols-2">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span key={tech} className="chip">{tech}</span>
                        ))}
                      </div>
                      <Link
                        href={localePath(lang, `/projetos/${project.slug}`)}
                        className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-blue-800"
                      >
                        {ui.technicalDetails}
                        <span className="sr-only">: {project.name}</span>
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="experiencia" className="scroll-mt-8">
              <h2 className="section-title mb-6">{ui.sections.experience}</h2>
              <ol className="relative space-y-10 border-l border-slate-200 pl-6">
                {experiences.map((experience) => (
                  <li key={experience.company} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-accent ring-1 ring-slate-200" aria-hidden="true" />
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-lg font-semibold text-ink">{experience.role}</h3>
                      <span className="text-sm font-medium tabular-nums text-slate-500">{experience.period}</span>
                    </div>
                    <p className="text-sm font-medium text-accent">{experience.company}</p>
                    <ul className="mt-3 space-y-2">
                      {experience.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="card p-6">
              <h2 className="section-title mb-4">{ui.sections.contact}</h2>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-700 hover:text-accent">
                    <Mail size={16} className="text-slate-400" aria-hidden="true" /> {profile.email}
                  </a>
                </li>
                <li>
                  <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-accent">
                    <Phone size={16} className="text-slate-400" aria-hidden="true" /> {profile.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-accent">
                    <LinkedInIcon size={16} className="text-slate-400" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-accent">
                    <GitHubIcon size={16} className="text-slate-400" /> {displayUrl(profile.github)}
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                {ui.preferredChannel}
              </p>
            </div>

            <div id="competencias" className="card scroll-mt-8 p-6">
              <h2 className="section-title mb-5">{ui.sections.skills}</h2>
              <div className="space-y-5">
                {skills.map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-2 text-sm font-semibold text-ink">{group.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span key={item} className="chip">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="section-title mb-4">{ui.sections.languages}</h2>
              <ul className="space-y-2 text-sm">
                {languages.map((language) => (
                  <li key={language.name} className="flex justify-between">
                    <span className="text-slate-700">{language.name}</span>
                    <span className="font-medium text-slate-500">{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <div className="flex items-center gap-4">
              <Link href={localePath(lang, "/links")} className="hover:text-ink">{ui.footerContact}</Link>
              <a href="/nereu-vieira-jr.vcf" download className="hover:text-ink">{ui.footerVcard}</a>
            </div>
          </div>
        </footer>
      </div>

      <PrintResume content={content} />
    </main>
  );
}

/* ================================================================
   Dedicated A4 layout — rendered only when printing / saving PDF
   ================================================================ */
function PrintResume({ content }: { content: Content }) {
  const { role, location, summary, skills, projects, experiences, languages, ui } = content;
  return (
    <div id="print-resume" className="hidden text-black">
      <header className="flex items-start justify-between gap-6 border-b-2 border-black pb-3">
        <div>
          <p className="text-[22pt] font-bold leading-none tracking-tight">{profile.name}</p>
          <p className="mt-1.5 text-[11pt] font-semibold text-[#1d4ed8]">{role}</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="whitespace-nowrap text-right text-[8.5pt] leading-snug">
            <p>{location}</p>
            <p>{profile.phoneDisplay} {ui.print.whatsappSuffix}</p>
            <p>{profile.email}</p>
            <p>{displayUrl(profile.linkedin)}</p>
            <p>{displayUrl(profile.github)}</p>
            <p className="font-semibold">{displayUrl(profile.website)}</p>
          </div>
          <Image src="/qr-website.png" width={150} height={150} alt={ui.print.qrAlt} className="h-[17mm] w-[17mm]" />
        </div>
      </header>

      <PrintSection title={ui.sections.summary}>
        <p className="text-justify">{summary}</p>
      </PrintSection>

      <PrintSection title={ui.sections.skills}>
        <div className="space-y-0.5">
          {skills.map((group) => (
            <p key={group.title}>
              <strong>{group.title}:</strong> {group.items.join(", ")}.
            </p>
          ))}
        </div>
      </PrintSection>

      <PrintSection title={ui.sections.projects}>
        <div className="space-y-2.5">
          {projects.map((project) => (
            <div key={project.slug} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[10.5pt] font-bold">
                  {project.name} <span className="font-normal text-[#334155]">— {project.role}</span>
                </p>
                {project.status && <span className="shrink-0 text-[8.5pt] font-semibold">{project.status}</span>}
              </div>
              <p className="italic text-[#334155]">
                {project.tagline}
                {project.links && (
                  <span className="not-italic font-semibold text-black"> {project.links.map((link) => link.label).join(" · ")}</span>
                )}
              </p>
              <ul className="mt-0.5 list-disc pl-4">
                {project.printHighlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="mt-0.5 text-[8.5pt] text-[#334155]"><strong>{ui.print.stack}:</strong> {project.stack.join(" · ")}</p>
            </div>
          ))}
        </div>
      </PrintSection>

      <PrintSection title={ui.sections.experience} keepTogether>
        <div className="space-y-2.5">
          {experiences.map((experience) => (
            <div key={experience.company} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[10.5pt] font-bold">
                  {experience.role} <span className="font-normal text-[#334155]">— {experience.company}</span>
                </p>
                <span className="shrink-0 text-[8.5pt] font-semibold">{experience.period}</span>
              </div>
              <ul className="mt-0.5 list-disc pl-4">
                {experience.printItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </PrintSection>

      <PrintSection title={ui.sections.languages}>
        <p>
          {languages.map((language) => `${language.name}: ${language.level}`).join("  ·  ")}
        </p>
      </PrintSection>
    </div>
  );
}

function PrintSection({
  title,
  keepTogether = false,
  children,
}: {
  title: string;
  keepTogether?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`mt-3.5 ${keepTogether ? "print-avoid-break" : ""}`}>
      <p className="mb-1.5 border-b border-[#94a3b8] pb-0.5 text-[9pt] font-bold uppercase tracking-[0.14em] text-[#1d4ed8]">
        {title}
      </p>
      {children}
    </section>
  );
}
