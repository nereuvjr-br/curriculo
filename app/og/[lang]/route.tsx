import { profile } from "../../data";
import { getContent, hasLocale, locales } from "../../i18n";
import { renderCard } from "../card";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });
  const content = getContent(lang);
  return renderCard({
    eyebrow: content.differentials.map((d) => d.value).slice(0, 2).join(" · "),
    title: profile.name,
    subtitle: content.jobTitle,
    footer: content.location,
    wordmark: true,
  });
}
