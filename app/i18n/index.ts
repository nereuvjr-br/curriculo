import type { Locale } from "./config";
import type { Content } from "./types";
import pt from "./content/pt";
import en from "./content/en";
import es from "./content/es";

const content: Record<Locale, Content> = { pt, en, es };

export function getContent(locale: Locale): Content {
  return content[locale];
}

export * from "./config";
export type { Content, Experience, Project } from "./types";
