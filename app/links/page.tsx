import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Download, FileText, FolderKanban, Mail, MapPin, MessageCircle } from "lucide-react";
import { profile } from "../data";
import { GitHubIcon, LinkedInIcon } from "../icons";

export const metadata: Metadata = {
  title: "Links | Nereu Vieira Jr.",
  description: "Contato, currículo, projetos e redes profissionais de Nereu Vieira Jr.",
  alternates: { canonical: "/links" },
  openGraph: {
    url: "/links",
    title: "Links | Nereu Vieira Jr.",
    description: "Contato, currículo, projetos e redes profissionais de Nereu Vieira Jr.",
  },
};

type LinkItem = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
  download?: boolean;
  primary?: boolean;
};

const links: LinkItem[] = [
  {
    title: "WhatsApp",
    description: "Canal preferencial de contato",
    href: profile.whatsapp,
    icon: <MessageCircle size={20} />,
    external: true,
    primary: true,
  },
  {
    title: "Currículo",
    description: "Experiência, competências e versão em PDF",
    href: "/",
    icon: <FileText size={20} />,
  },
  {
    title: "Projetos",
    description: "Site Koerner, Intimação Digital, IntraCart e DocNexus",
    href: "/#projetos",
    icon: <FolderKanban size={20} />,
  },
  {
    title: "LinkedIn",
    description: "Perfil profissional",
    href: profile.linkedin,
    icon: <LinkedInIcon size={20} />,
    external: true,
  },
  {
    title: "GitHub",
    description: "Código e repositórios públicos",
    href: profile.github,
    icon: <GitHubIcon size={20} />,
    external: true,
  },
  {
    title: "E-mail",
    description: profile.email,
    href: `mailto:${profile.email}`,
    icon: <Mail size={20} />,
  },
  {
    title: "Salvar contato",
    description: "Baixar cartão de visita (vCard)",
    href: "/nereu-vieira-jr.vcf",
    icon: <Download size={20} />,
    download: true,
  },
];

export default function LinksPage() {
  return (
    <main className="flex min-h-screen flex-col items-center px-5 py-14">
      <div className="w-full max-w-md animate-reveal">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ink text-2xl font-semibold tracking-tight text-white">
            NJ
          </div>
          <h1 className="mt-5 text-2xl font-semibold text-ink">{profile.name}</h1>
          <p className="mt-1 text-sm font-medium text-accent">{profile.role}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={14} aria-hidden="true" /> {profile.location}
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

        <div className="mt-12 flex flex-col items-center gap-2">
          <Image
            src="/qr-links-blue.png"
            width={150}
            height={150}
            alt="QR Code desta página"
            className="h-20 w-20 rounded-lg border border-slate-200 bg-white p-1"
          />
          <p className="text-xs text-slate-400">nereujr.com.br/links</p>
        </div>
      </div>
    </main>
  );
}
