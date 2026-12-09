import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // LinkVitrini foi descontinuada; links antigos voltam para a seção de projetos.
      { source: "/projetos/linkvitrini", destination: "/#projetos", permanent: true },
    ];
  },
};

export default nextConfig;
