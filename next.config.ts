import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Pages live under app/[lang]; a global 404 is needed for URLs outside every locale.
    globalNotFound: true,
  },
  async redirects() {
    return [
      // LinkVitrini foi descontinuada; links antigos voltam para a seção de projetos.
      { source: "/projetos/linkvitrini", destination: "/#projetos", permanent: true },
      { source: "/:lang(en|es)/projetos/linkvitrini", destination: "/:lang#projetos", permanent: true },
      // pt-BR é servido na raiz: /pt/... vira a URL sem prefixo.
      { source: "/pt", destination: "/", permanent: true },
      { source: "/pt/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      // URLs sem prefixo de idioma são servidas pela versão pt-BR.
      beforeFiles: [
        { source: "/", destination: "/pt" },
        { source: "/links", destination: "/pt/links" },
        { source: "/projetos/:slug", destination: "/pt/projetos/:slug" },
      ],
    };
  },
};

export default nextConfig;
