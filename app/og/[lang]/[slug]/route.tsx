import { profile } from "../../../data";
import { getContent, hasLocale, locales } from "../../../i18n";
import { clip, renderCard } from "../../card";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getContent(lang).projects.map((project) => ({ lang, slug: project.slug })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });
  const content = getContent(lang);
  const project = content.projects.find((item) => item.slug === slug);
  if (!project) return new Response("Not found", { status: 404 });
  return renderCard({
    eyebrow: [content.meta.projectTitleSuffix, project.status].filter(Boolean).join(" · "),
    title: project.name,
    subtitle: clip(project.tagline, 120),
    footer: `${profile.name} — ${project.role}`,
  });
}
