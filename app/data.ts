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
  "Especialista em TI e Desenvolvedor Full Stack com mais de 10 anos de experiência em suporte N3, infraestrutura e redes. Atuação atual no desenvolvimento da LinkVitrini, plataforma SaaS com páginas públicas, dashboard, checkout, pagamentos, frete e analytics. Experiência que combina operação de ambientes críticos, desenvolvimento de soluções web, integrações via API e automação de processos.";

export const featuredProject = {
  name: "LinkVitrini",
  url: "https://linkvitrini.com.br",
  role: "Desenvolvedor Full Stack",
  description:
    "Plataforma SaaS para lojistas criarem vitrines digitais, divulgarem produtos e realizarem vendas por páginas otimizadas para dispositivos móveis.",
  summaryHighlights: [
    "Desenvolvimento da aplicação completa: páginas públicas, dashboard do lojista, checkout e painel administrativo.",
    "Estruturação de páginas públicas com ISR e interfaces mobile-first para criação de ofertas e finalização de compras.",
    "Modelagem da operação multi-tenant com usuários, workspaces, ofertas, pedidos, pagamentos e assinaturas.",
    "Integração de Pix e cartão pela Efí Bank, com webhooks, atualização de status e conciliação de cobranças.",
    "Integração com o Melhor Envio para cotação de frete, compra de etiquetas e rastreamento.",
    "Implementação de domínios personalizados com Cloudflare for SaaS e buffer de analytics em Redis.",
    "Desenvolvimento de métricas de visualizações, cliques, compartilhamentos e CTR para o dashboard.",
    "Implementação de internacionalização independente para vitrines públicas e painel administrativo.",
  ],
  printHighlights: [
    "Aplicação full stack com páginas públicas, dashboard, checkout e painel administrativo.",
    "Arquitetura multi-tenant com Next.js, Supabase, Prisma e PostgreSQL.",
    "Pagamentos Pix/cartão pela Efí Bank e frete integrado ao Melhor Envio.",
    "Domínios personalizados com Cloudflare for SaaS e analytics com Redis.",
    "Interfaces mobile-first, internacionalização e métricas de conversão.",
  ],
  technicalSections: [
    {
      title: "Arquitetura e frontend",
      items: [
        "Desenvolvimento da aplicação com Next.js 16, React 19 e TypeScript, utilizando App Router e Server Components.",
        "Estruturação de páginas públicas com ISR para carregamento rápido e redução de consultas repetidas à aplicação.",
        "Criação de interfaces responsivas para dashboard, cadastro de ofertas, checkout e painel administrativo.",
        "Implementação de internacionalização própria, com separação entre o idioma da vitrine e o idioma do painel administrativo.",
      ],
    },
    {
      title: "Backend e dados",
      items: [
        "Modelagem da estrutura multi-tenant com workspaces, usuários, ofertas, assinaturas, pedidos, pagamentos e configurações.",
        "Uso de Supabase para PostgreSQL, autenticação e armazenamento, com Prisma na camada de acesso aos dados.",
        "Validação de entradas com Zod para proteção das operações do dashboard e das APIs.",
      ],
    },
    {
      title: "Pagamentos e checkout",
      items: [
        "Integração de Pix e cartão com a Efí Bank para vendas dos lojistas e cobrança dos planos da plataforma.",
        "Processamento de webhooks, atualização do status dos pagamentos e conciliação das cobranças.",
        "Estruturação do checkout para cálculo do frete antes do pagamento e apresentação do valor total da compra.",
      ],
    },
    {
      title: "Frete e integrações",
      items: [
        "Integração com o Melhor Envio via OAuth2 para cotação, compra de etiquetas e rastreamento.",
        "Ativação do frete por workspace, permitindo configuração independente para cada lojista.",
        "Integração de pixels Meta, TikTok e Google Tag Manager às vitrines públicas.",
      ],
    },
    {
      title: "Infraestrutura e performance",
      items: [
        "Implementação de domínios personalizados com Cloudflare for SaaS.",
        "Uso de Redis como buffer de eventos de analytics para reduzir gravações diretas no banco.",
        "Desenvolvimento de métricas de visualizações, cliques, compartilhamentos e CTR para o dashboard.",
      ],
    },
    {
      title: "Administração do SaaS",
      items: [
        "Desenvolvimento de painel interno para gestão de usuários, planos, assinaturas, cobranças e registros da Efí Bank.",
        "Implementação de recursos administrativos para acompanhamento da operação e suporte aos lojistas.",
      ],
    },
  ],
} as const;

export const experiences = [
  {
    company: "NJR Tech",
    role: "Consultor de TI Sênior / Suporte N3",
    period: "Jan/2015 – Jan/2026",
    items: [
      "Atendimento N3 de incidentes complexos, com diagnóstico de causa raiz, correção de falhas e acompanhamento da estabilidade após a intervenção.",
      "Administração de servidores Linux e Windows, serviços de rede, permissões, atualizações, rotinas de backup e recuperação de dados.",
      "Implantação e manutenção de ambientes virtualizados com Proxmox, incluindo máquinas virtuais, armazenamento e continuidade dos serviços.",
      "Configuração e suporte de redes, pfSense, regras de firewall, VPNs WireGuard e Tailscale, acesso remoto seguro e segmentação de ambientes.",
      "Implementação de redundância de conectividade com Starlink e fibra para reduzir indisponibilidade em operações críticas.",
      "Implantação de soluções Open Source, como Rocket.Chat e Novo SGA, para padronização da comunicação e do atendimento ao cliente.",
      "Desenvolvimento de conectores via API, aplicações web, automações e ferramentas internas para integrar dados e reduzir tarefas manuais.",
      "Modernização tecnológica do Cartório Koerner, com foco em continuidade operacional e adequação ao Provimento 213 do CNJ.",
      "Documentação de configurações, procedimentos de suporte e rotinas de contingência para facilitar manutenção e recuperação dos ambientes.",
    ],
    printItems: [
      "Suporte N3, diagnóstico de causa raiz e resolução de incidentes em ambientes críticos.",
      "Administração de servidores Linux/Windows, Proxmox, redes, pfSense, backups e recuperação de dados.",
      "VPNs com WireGuard/Tailscale e redundância de conectividade com Starlink + fibra.",
      "Implantação de soluções Open Source e desenvolvimento de integrações via API e automações.",
      "Modernização do Cartório Koerner com foco em continuidade operacional e Provimento 213 do CNJ.",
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
    printItems: [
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
    printItems: [
      "Gestão integral da infraestrutura industrial por quatro anos.",
      "Suporte administrativo e produtivo, manutenção de rede local e disponibilidade dos sistemas.",
    ],
  },
] as const;
