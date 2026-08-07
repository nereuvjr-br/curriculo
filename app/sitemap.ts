import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.nereujr.com.br", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.nereujr.com.br/links", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.nereujr.com.br/projetos/linkvitrini", changeFrequency: "monthly", priority: 0.9 },
  ];
}
