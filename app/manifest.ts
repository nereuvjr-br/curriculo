import type { MetadataRoute } from "next";
import { profile } from "./data";
import { getContent } from "./i18n";

export default function manifest(): MetadataRoute.Manifest {
  const pt = getContent("pt");
  return {
    name: `${profile.name} — ${pt.jobTitle}`,
    short_name: "Nereu Jr",
    description: pt.meta.description,
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f5f7",
    theme_color: "#0b1324",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
