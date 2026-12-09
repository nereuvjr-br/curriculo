import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Download, FileText, FolderKanban, Mail, MapPin, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { profile } from "../../data";
import { getContent, hasLocale, localeInfo, localePath, type Locale, type Content } from "../../i18n";
import { absoluteUrl, breadcrumbNode, ids, jsonLd, pageMetadata, personNode, websiteNode } from "../../i18n/seo";
import { GitHubIcon, LinkedInIcon } from "../../icons";
import { LanguageSwitcher } from "../../language-switcher";
import { Wordmark } from "../../brand";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  return pageMetadata({
    lang,
    path: "/links",
    title: meta.linksTitle,
    description: meta.linksDescription,
    imageAlt: meta.ogImageAlt,
  });
}

type LinkItem = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
  download?: boolean;
  primary?: boolean;
};

function buildLinks(lang: Locale, t: Content["ui"]["links"]): LinkItem[] {
  return [
  {
    title: "WhatsApp",
    description: t.whatsapp,
    href: profile.whatsapp,
    icon: <MessageCircle size={20} />,
    external: true,
    primary: true,
  },
  {
    title: t.resume,
    description: t.resumeDescription,
    href: localePath(lang),
    icon: <FileText size={20} />,
  },
  {
    title: t.projects,
    description: t.projectsDescription,
    href: `${localePath(lang)}#projetos`,
    icon: <FolderKanban size={20} />,
  },
  {
    title: "LinkedIn",
    description: t.linkedinDescription,
    href: profile.linkedin,
    icon: <LinkedInIcon size={20} />,
    external: true,
  },
  {
    title: "GitHub",
    description: t.githubDescription,
    href: profile.github,
    icon: <GitHubIcon size={20} />,
    external: true,
  },
  {
    title: t.email,
    description: profile.email,
    href: `mailto:${profile.email}`,
    icon: <Mail size={20} />,
  },
  {
    title: t.saveContact,
    description: t.saveContactDescription,
    href: "/nereu-vieira-jr.vcf",
    icon: <Download size={20} />,
    download: true,
  },
];
}

export default async function LinksPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { role, location, ui, meta, projects } = getContent(lang);
  const pageUrl = absoluteUrl(localePath(lang, "/links"));
  const links = buildLinks(lang, ui.links);

  return (
    <main className="flex min-h-screen flex-col items-center px-5 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            websiteNode(),
            personNode(lang),
            {
              "@type": "ContactPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: meta.linksTitle,
              description: meta.linksDescription,
              inLanguage: localeInfo[lang].htmlLang,
              isPartOf: { "@id": ids.website },
              mainEntity: { "@id": ids.person },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            {
              ...breadcrumbNode([
                { name: ui.links.resume, path: localePath(lang) },
                { name: ui.nav.contact, path: localePath(lang, "/links") },
              ]),
              "@id": `${pageUrl}#breadcrumb`,
            },
          ]),
        }}
      />
      <div className="w-full max-w-md animate-reveal">
        <div className="mb-10 flex justify-center">
          <LanguageSwitcher locale={lang} path="/links" label={ui.languageLabel} />
        </div>
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={144} height={108} className="h-20 w-auto" />
          <h1 className="mt-5 text-ink">
            <span className="sr-only">{profile.name}</span>
            <Wordmark className="h-7" />
          </h1>
          <p className="mt-1 text-sm font-medium text-accent">{role}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={14} aria-hidden="true" /> {location}
          </p>
        </div>

        <ul className="mt-10 space-y-3">
          {links.map((link) => {
            const className = `group flex items-center gap-4 rounded-xl border p-4 transition-colors ${
              link.primary
                ? "border-ink bg-ink text-white hover:bg-slate-800"
                : "border-slate-200 bg-white text-ink hover:border-slate-300"
            }`;
            const content = (
              <>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    link.primary ? "bg-white/10 text-white" : "bg-slate-100 text-slate-600 group-hover:text-accent"
                  }`}
                >
                  {link.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{link.title}</span>
                  <span className={`block truncate text-xs ${link.primary ? "text-slate-300" : "text-slate-500"}`}>
                    {link.description}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className={`shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    link.primary ? "text-slate-300" : "text-slate-400"
                  }`}
                  aria-hidden="true"
                />
              </>
            );

            return (
              <li key={link.title}>
                {link.external || link.download || link.href.startsWith("mailto:") ? (
                  <a
                    href={link.href}
                    className={className}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(link.download ? { download: true } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={link.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <section aria-labelledby="projetos-links" className="mt-10">
          <h2 id="projetos-links" className="section-title mb-3">{ui.sections.projects}</h2>
          <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={localePath(lang, `/projetos/${project.slug}`)}
                  className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-slate-50"
                >
                  <FolderKanban size={18} className="shrink-0 text-slate-400 group-hover:text-accent" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{project.name}</span>
                    <span className="block truncate text-xs text-slate-500">{project.tagline}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-col items-center gap-2">
          <Image
            src="/qr-links-blue.png"
            width={150}
            height={150}
            alt={ui.links.qrAlt}
            className="h-20 w-20 rounded-lg border border-slate-200 bg-white p-1"
          />
          <p className="text-xs text-slate-400">nereujr.com.br/links</p>
        </div>
      </div>
    </main>
  );
}
