export const profile = {
  name: "Nereu Vieira Jr.",
  shortName: "Nereu Vieira Jr",
  role: "Especialista em TI | Suporte N3 e Desenvolvedor",
  location: "Campina Grande, PB",
  phoneDisplay: "(83) 98658-3508",
  phone: "+5583986583508",
  email: "contato@nereujr.com.br",
  website: "https://www.nereujr.com.br",
  linkedin: "https://www.linkedin.com/in/nereu-vieira-jr-b8680538a/",
  github: "https://github.com/nereuvjr-br",
  whatsapp: "https://wa.me/5583986583508",
} as const;

export const professionalSummary =
  "Especialista em TI e Desenvolvedor Full Stack com mais de 10 anos de experiência em suporte N3, infraestrutura e redes. Atualmente desenvolvo a LinkVitrini, uma plataforma SaaS com páginas públicas, dashboard, checkout, pagamentos, frete e analytics. Minha experiência combina operação de ambientes críticos com desenvolvimento de soluções web, integrações via API e automação de processos.";

export const featuredProject = {
  name: "LinkVitrini",
  url: "https://linkvitrini.com.br",
  role: "Desenvolvedor Full Stack",
  description:
    "Plataforma SaaS para lojistas criarem vitrines digitais, divulgarem produtos e realizarem vendas por páginas otimizadas para dispositivos móveis.",
  highlights: [
    "Desenvolvo a aplicação completa: páginas públicas, dashboard do lojista, checkout e painel administrativo.",
    "Projeto fluxos mobile-first para criação de vitrines, cadastro de ofertas e finalização de compras.",
    "Integro pagamentos Pix e cartão pela Efí Bank, incluindo webhooks, conciliação e gestão de cobranças.",
    "Implementei cotação de frete, geração de etiquetas e rastreamento com o Melhor Envio.",
    "Desenvolvi suporte a domínios personalizados com Cloudflare for SaaS e páginas públicas com cache e ISR.",
    "Estruturei analytics de visualizações, cliques, compartilhamentos e conversão, além de internacionalização da plataforma.",
  ],
} as const;

export const experiences = [
  {
    company: "NJR Tech",
    role: "Consultor de TI Sênior / Suporte N3",
    period: "Jan/2015 – Presente",
    items: [
      "Otimização de processos com soluções Open Source, como Rocket.Chat e Novo SGA, padronizando o atendimento ao cliente.",
      "Integração de sistemas por meio de conectores via API para unificar dados de infraestrutura e apoiar decisões gerenciais.",
      "Modernização tecnológica do Cartório Koerner com foco em continuidade operacional e conformidade com o Provimento 213 do CNJ.",
      "Gestão completa de redes, servidores, backups e segurança 24/7.",
      "Redundância Starlink + fibra e VPNs seguras com WireGuard e Tailscale.",
      "Desenvolvimento de aplicações web, automações e ferramentas internas para reduzir tarefas manuais.",
    ],
  },
  {
    company: "DF Assistência Técnica LTDA",
    role: "Analista / Técnico de Informática",
    period: "Jan/2020 – Mai/2023",
    items: [
      "Suporte avançado N2/N3 em ambientes críticos de rede.",
      "Gestão de chamados com SLA e continuidade operacional.",
      "Planejamento e controle de materiais técnicos de campo.",
    ],
  },
  {
    company: "Personnaliser Colchões",
    role: "Técnico de TI",
    period: "Set/2015 – Set/2019",
    items: [
      "Gestão integral da infraestrutura industrial por quatro anos.",
      "Suporte administrativo e produtivo, incluindo manutenção da rede local.",
      "Garantia de disponibilidade contínua dos sistemas de produção.",
    ],
  },
] as const;
