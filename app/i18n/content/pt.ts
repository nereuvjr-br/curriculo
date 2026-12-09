import type { Content } from "../types";

const pt: Content = {
  meta: {
    title: "Nereu Vieira Jr. | Especialista em TI e Full Stack",
    description:
      "Nereu Vieira Jr., Especialista em TI e Desenvolvedor Full Stack em Campina Grande-PB: 10+ anos em suporte N3, infraestrutura, redes e sistemas para cartórios.",
    ogImageAlt: "Nereu Vieira Jr. — Especialista em TI e Desenvolvedor Full Stack",
    linksTitle: "Contato e links | Nereu Vieira Jr.",
    linksDescription: "Fale com Nereu Vieira Jr., Especialista em TI e Desenvolvedor Full Stack: WhatsApp, e-mail, LinkedIn, GitHub, currículo em PDF, projetos e cartão vCard.",
    projectTitleSuffix: "Projeto",
  },
  role: "Especialista em TI · Suporte N3 e Desenvolvedor Full Stack",
  jobTitle: "Especialista em TI e Desenvolvedor Full Stack",
  location: "Campina Grande, PB, Brasil",
  summary:
    "Especialista em TI e Desenvolvedor Full Stack com mais de 10 anos de experiência em suporte N3, infraestrutura e redes de ambientes críticos. Atualmente projeta e desenvolve sistemas para cartório — o site institucional, a intranet IntraCart, a plataforma de Intimação Digital de protesto e o DocNexus, de gestão de atos — com foco em segurança, trilha de auditoria, conformidade com os Provimentos do CNJ e continuidade operacional. Combina a vivência em operação de infraestrutura com arquitetura de software, APIs, automação e integrações.",
  differentials: [
    { label: "Experiência", value: "10+ anos" },
    { label: "Suporte", value: "N3 · 24/7" },
    { label: "Sistemas para cartório", value: "4 projetos" },
    { label: "Stack principal", value: "Python · Next.js" },
  ],
  skills: [
    {
      title: "Desenvolvimento Full Stack",
      items: ["Python", "FastAPI", "SQLAlchemy", "TypeScript", "Next.js", "React", "Tailwind CSS", "APIs REST / OpenAPI"],
    },
    {
      title: "Dados e armazenamento",
      items: ["PostgreSQL", "Alembic", "Prisma", "Redis", "MinIO (S3)", "Supabase"],
    },
    {
      title: "Segurança e identidade",
      items: ["OpenID Connect", "2FA / TOTP", "Trilha de auditoria", "Criptografia em repouso", "LGPD"],
    },
    {
      title: "Infraestrutura e redes",
      items: ["Linux", "Windows Server", "Docker", "Proxmox", "pfSense", "WireGuard", "Tailscale", "Cloudflare", "Backup e recuperação"],
    },
    {
      title: "Integrações e automação",
      items: ["WhatsApp (WAHA / Cloud API)", "OpenAI API", "PWA e Web Push", "Processamento de PDF"],
    },
  ],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Técnico (leitura)" },
  ],
  projects: [
    {
      slug: "intracart",
      name: "IntraCart",
      tagline:
        "Intranet corporativa de cartório com assinatura eletrônica, auditoria imutável, treinamentos, tarefas, monitor do DJE e login único.",
      context:
        "Plataforma interna que reúne comunicação, documentos, governança e rotina da equipe de um cartório. Substituiu a antiga intranet em WordPress e atende às exigências de rastreabilidade, guarda de registros e segurança da informação dos Provimentos do CNJ.",
      role: "Arquiteto e Desenvolvedor Full Stack",
      seoTitle: "IntraCart: intranet para cartório | Nereu Vieira Jr.",
      seoDescription:
        "IntraCart, intranet de cartório criada por Nereu Vieira Jr. com FastAPI e Next.js: assinatura eletrônica, auditoria imutável, login único OIDC e treinamentos.",
      status: "Em produção",
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Next.js 16", "React 19", "TypeScript", "MinIO", "Ory Hydra (OIDC)", "Docker Compose", "FFmpeg", "OpenAI API"],
      highlights: [
        "Monorepo com API FastAPI, frontend Next.js 16, worker de vídeo isolado e pacotes compartilhados.",
        "Assinatura eletrônica de ciência com hash SHA-256 do conteúdo e código de verificação.",
        "Trilha de auditoria somente de inclusão, com registro do antes e depois e selos encadeados em SHA-256.",
        "Login único OpenID Connect (Ory Hydra) para os demais sistemas do cartório, com 2FA TOTP.",
        "Treinamentos com vídeo próprio convertido via FFmpeg, perguntas durante o vídeo e reciclagem periódica.",
        "Monitor do Diário de Justiça Eletrônico com extração de PDF, filtro por termos e rascunhos por IA.",
        "Tarefas com kanban, rotinas, projetos, pedidos entre setores e indicadores.",
        "Backup automático com rodízio de até 5 anos, restauração de conferência diária e cópia cifrada em nuvem.",
        "PWA instalável no Windows, Web Push próprio (RFC 8291/8292) e avisos em tempo real via SSE.",
      ],
      printHighlights: [
        "Intranet em FastAPI + Next.js + PostgreSQL + MinIO, publicada com Docker Compose e em produção.",
        "Assinatura eletrônica SHA-256 e trilha de auditoria imutável com selos encadeados.",
        "Login único OpenID Connect (Ory Hydra), 2FA TOTP, PWA e Web Push.",
        "Treinamentos com vídeo próprio, monitor do DJE com IA, tarefas e backups automatizados.",
      ],
      sections: [
        {
          title: "Arquitetura",
          items: [
            "Monorepo com API em FastAPI/SQLAlchemy, frontend em Next.js 16 com React 19 e Tailwind, worker de vídeo separado e pacotes compartilhados (base do cartório, cliente de SSO e componentes de interface).",
            "PostgreSQL 17 com mais de 90 migrações Alembic e MinIO (S3) para documentos, anexos e vídeos.",
            "Docker Compose com redes internas segregadas, perfis de desenvolvimento e produção, e publicação por túnel Cloudflare.",
            "Tempo real com LISTEN/NOTIFY do PostgreSQL repassado ao navegador via Server-Sent Events; a plataforma também hospeda o módulo de Intimação Digital.",
          ],
        },
        {
          title: "Segurança e conformidade",
          items: [
            "Trilha de auditoria somente de inclusão, com antes e depois por campo e selos SHA-256 encadeados com verificação periódica de integridade.",
            "Teste automatizado que percorre todas as rotas da API e falha se uma rota que altera dados não gravar na trilha.",
            "Segundo fator TOTP, bloqueio por tentativas, papéis de banco separados sem superusuário e dados sensíveis cifrados em repouso.",
            "Política de guarda de registros, revisão de acessos e registro das versões implantadas.",
          ],
        },
        {
          title: "Módulos da intranet",
          items: [
            "Comunicados, políticas, POPs e documentos com público-alvo, agendamento e assinatura de ciência.",
            "Equipe: setores, atribuições, ausências e coberturas, férias, horário de almoço, exames ocupacionais e certificados digitais.",
            "Treinamentos, formulários, enquetes e pesquisas com fluxos de aprovação e indicadores CSAT/NPS.",
            "Tarefas com kanban, rotinas e projetos; monitor do DJE; integração com o atendimento via WhatsApp; importação do legado WordPress.",
          ],
        },
        {
          title: "Integrações e IA",
          items: [
            "Provedor de identidade OpenID Connect para os demais sistemas do cartório, com API de pessoas por client credentials e rotação de chaves.",
            "Monitor do DJE com extração de PDF, termos configuráveis e rascunhos por IA que aprendem com os descartes manuais.",
            "IA nas tarefas com teto de uso mensal configurável.",
            "Web Push implementado sem bibliotecas prontas (RFC 8291/8292, VAPID) e PWA distribuído nas estações por política do Edge.",
          ],
        },
        {
          title: "Operação e continuidade",
          items: [
            "Backup automático do banco e espelho dos arquivos, com rodízio diário, semanal e mensal por até 5 anos.",
            "Restauração de conferência diária em banco de rascunho e envio cifrado das cópias para armazenamento de objetos em nuvem.",
            "Ambientes de desenvolvimento e produção separados e changelog interno de novidades.",
            "Suíte pytest com mais de 100 arquivos de teste, incluindo execução com os papéis de banco da produção.",
          ],
        },
      ],
    },
    {
      slug: "intimacao-digital",
      name: "Intimação Digital de Protesto",
      tagline:
        "Plataforma de intimação digital de protesto: aviso por WhatsApp, portal do devedor com validação e registro de ciência rastreável.",
      context:
        "Sistema para o tabelionato de protesto que substitui a entrega física da intimação por um aviso digital com link, validação do devedor e registro de ciência, mantendo a via física como alternativa. Desenvolvido com base na Lei 9.492/1997 e nos Provimentos 149/2023 e 186/2024 do CNJ.",
      role: "Arquiteto e Desenvolvedor Full Stack",
      seoTitle: "Intimação Digital de Protesto | Nereu Vieira Jr.",
      seoDescription:
        "Plataforma de intimação digital de protesto criada por Nereu Vieira Jr.: aviso por WhatsApp, portal do devedor com validação de identidade e ciência rastreável.",
      status: "Em produção",
      links: [{ label: "documentos.koerner.com.br", href: "https://documentos.koerner.com.br" }],
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "MinIO", "Next.js", "React", "TypeScript", "Docker Compose", "WhatsApp Cloud API", "WAHA", "Cloudflare Turnstile"],
      highlights: [
        "Arquitetura em serviços: API da equipe, porta do portal, worker com fila no PostgreSQL e pontes isoladas para integrações externas.",
        "Leitura automática do lote de intimações em PDF, com conferência de custas, linha digitável do boleto, protocolo e AR.",
        "Recorte por protocolo da intimação, do boleto e do AR, armazenados cifrados (MultiFernet).",
        "Portal público do devedor (documentos.koerner.com.br) independente em Next.js, com sessão em cookie HttpOnly e validação por CPF/CNPJ e data de nascimento.",
        "Comunicação com o portal assinada por HMAC-SHA256, com nonce, limites por IP e bloqueio após tentativas.",
        "Ciência com regra de 24 horas, comprovante em PDF e trilha de auditoria encadeada por hash.",
        "Envio por WhatsApp (WAHA e API oficial da Meta) com eventos de entrega e leitura.",
        "Telas da equipe com login único da intranet (OIDC), papéis, painel, relatórios e PDF do portador para a via física.",
      ],
      printHighlights: [
        "Intimação de protesto com aviso por WhatsApp e portal do devedor com validação e ciência.",
        "Leitura de lotes em PDF com conferência de boleto, custas e AR; documentos cifrados em repouso.",
        "Portal isolado por contrato OpenAPI com HMAC, limites por IP e trilha de auditoria encadeada.",
        "Comprovante de ciência em PDF e via física integrada ao fluxo do cartório.",
      ],
      sections: [
        {
          title: "Fluxo do processo",
          items: [
            "Envio do lote de intimações (PDF) e do edital; o sistema extrai os dados e confere cada título.",
            "Base de contatos própria liga o devedor aos números que ele informou; a equipe libera o envio por intimação ou por lote.",
            "O WhatsApp apenas avisa que há um documento, com link e código; no portal o devedor se valida, declara ciência e baixa a intimação e o boleto.",
            "Sem contato, com falha ou sem ciência no prazo, a intimação segue automaticamente para a via física com o portador.",
          ],
        },
        {
          title: "Arquitetura",
          items: [
            "Serviços em Python/FastAPI (API da equipe, porta do portal e worker) e telas em Next.js integradas ao visual da intranet.",
            "PostgreSQL próprio com migrações Alembic, máquina de estados da intimação e fila de tarefas no banco (SKIP LOCKED).",
            "Portal do devedor como sistema independente, que se comunica apenas com a porta do portal por contrato OpenAPI.",
            "Pacotes reaproveitáveis: base (cifra, assinatura HMAC, dias úteis, trilha), protesto (boleto, lote, recorte, edital) e cliente de login único.",
          ],
        },
        {
          title: "Segurança e conformidade",
          items: [
            "Documentos cifrados em repouso, CPF/CNPJ mascarados e logs sem dados pessoais.",
            "Pedidos ao portal assinados com HMAC-SHA256, Turnstile nas telas de validação e permissões por coluna no banco.",
            "Trilha de auditoria encadeada por hash e comprovante de ciência, seguindo requisitos da NBR 15906.",
            "Contêineres em redes internas isoladas; apenas as pontes de integração têm saída para a internet.",
          ],
        },
        {
          title: "Integrações",
          items: [
            "WhatsApp via WAHA (pareamento por QR nas telas) e via Cloud API oficial da Meta, com eventos de entrega e leitura.",
            "Consulta de dados públicos de CNPJ por serviço-ponte isolado.",
            "Login único da intranet por OIDC e classificação opcional das respostas por IA.",
            "Importação de contatos por planilha (CSV/XLSX), relatório de retorno e PDF do portador para o sistema de protesto.",
          ],
        },
        {
          title: "Qualidade",
          items: [
            "Testes automatizados com pytest e node --test.",
            "Testes de conformidade do contrato OpenAPI da porta do portal.",
            "Roteiro de validação ponta a ponta do fluxo completo da intimação.",
          ],
        },
      ],
    },
    {
      slug: "site-koerner",
      name: "Site Koerner Tabelionato",
      tagline:
        "Site institucional do Koerner Tabelionato de Notas e Protesto, com serviços, e-Notariado, verificação de documentos, editais e painel administrativo.",
      context:
        "Reconstrução em Next.js do site do cartório (antes em Framer), com todo o conteúdo editável pela equipe sem depender de código, SEO regional estruturado e adequação à LGPD. Também é a porta de entrada da Intimação Digital, com orientações e alerta contra golpes.",
      role: "Desenvolvedor Full Stack",
      seoTitle: "Site do Koerner Tabelionato | Nereu Vieira Jr.",
      seoDescription:
        "Site institucional do Koerner Tabelionato desenvolvido por Nereu Vieira Jr.: serviços, e-Notariado, verificação de documentos, editais e painel administrativo.",
      status: "Em produção",
      links: [{ label: "koerner.com.br", href: "https://www.koerner.com.br" }],
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL (RLS)", "Zod", "Motion", "pdf-lib", "Docker", "Cloudflare Tunnel"],
      highlights: [
        "Páginas próprias para 14 atos notariais e 4 serviços de protesto, cada um com checklist ou formulário em PDF.",
        "Central com os checklists em PDF dos 53 atos notariais, agrupados por categoria e com busca.",
        "Painel administrativo com login para editar serviços, checklists, editais, menus, aviso de privacidade e banner de cookies.",
        "Gestão dos formulários do site (contato, ouvidoria, LGPD, trabalhe conosco) com registro de quem viu e arquivou.",
        "API de envios com chaves pessoais por usuário, guardadas apenas como hash e revogáveis a qualquer momento.",
        "Conteúdo no Supabase com fallback automático para Markdown local: o site continua no ar mesmo sem o banco.",
        "SEO estruturado com Open Graph dinâmico, JSON-LD (LegalService, BreadcrumbList, FAQPage) e palavras-chave regionais.",
        "Página do e-Notariado, verificação pública de documentos e editais publicados pelo próprio cartório.",
      ],
      printHighlights: [
        "Site institucional em Next.js 16 + Supabase, com serviços de Notas e Protesto, e-Notariado e editais.",
        "Painel administrativo para todo o conteúdo, formulários recebidos e chaves de API por usuário.",
        "Fallback para Markdown local, Row Level Security e SEO estruturado com JSON-LD.",
      ],
      sections: [
        {
          title: "Site público",
          items: [
            "14 atos notariais e 4 serviços de protesto com página própria, cada um com checklist ou formulário em PDF para baixar.",
            "Central de checklists dos 53 atos notariais, com busca e agrupamento por categoria.",
            "e-Notariado com passo a passo e FAQ, verificação pública de documentos, editais e páginas institucionais e de conformidade.",
            "Formulários de contato, ouvidoria, encarregado de dados (LGPD) e trabalhe conosco, com upload de currículo em área privada.",
          ],
        },
        {
          title: "Painel administrativo",
          items: [
            "Login da equipe por Supabase Auth, sem cadastro público, com rotas protegidas no servidor.",
            "Edição de serviços, checklists, editais, menus, aviso de privacidade e texto do banner de cookies, com upload dos PDFs.",
            "Caixa de envios dos formulários com detalhes, marcação de visto e arquivamento registrando quem e quando.",
            "Escolha do chat de atendimento do site sem novo deploy.",
          ],
        },
        {
          title: "Dados e segurança",
          items: [
            "Supabase (PostgreSQL, Auth e Storage) com controle de acesso por Row Level Security e validação com Zod.",
            "API somente leitura de envios autenticada por chave pessoal (armazenada como hash) ou chave de automação.",
            "Chaves de integração nunca reexibidas depois de salvas e chamadas externas feitas apenas pelo servidor.",
            "Conteúdo com fallback automático para Markdown local quando o banco está indisponível.",
          ],
        },
        {
          title: "SEO e operação",
          items: [
            "Metadados, canonical e Open Graph gerados de forma consistente, com imagem OG dinâmica.",
            "JSON-LD LegalService, BreadcrumbList e FAQPage, sitemap com rotas dinâmicas e palavras-chave dos municípios atendidos.",
            "Analytics e chat carregados só em produção, para não poluir dados com ambientes de demonstração.",
            "Deploy em Docker publicado por túnel Cloudflare, compatível também com Vercel.",
          ],
        },
      ],
    },
    {
      slug: "docnexus",
      name: "DocNexus",
      tagline:
        "Sistema modular de gestão de atos cartorários, da abertura do protocolo à entrega, com fluxos configuráveis e trilha auditável.",
      context:
        "Acompanha cada ato entre os setores do cartório — onde está, quem deve agir, o que impede o avanço e o histórico completo — com cadastro único de clientes e documentos reaproveitáveis. Projetado para funcionar de forma independente da intranet, com instalação própria em outros cartórios.",
      role: "Arquiteto de Software e Desenvolvedor Full Stack",
      seoTitle: "DocNexus: gestão de atos cartorários | Nereu Vieira Jr.",
      seoDescription:
        "DocNexus, sistema modular de gestão de atos cartorários criado por Nereu Vieira Jr. com FastAPI e Next.js: fluxos configuráveis, dossiê documental e auditoria.",
      status: "Em desenvolvimento",
      stack: ["Python 3.13", "FastAPI", "SQLAlchemy 2.0", "Alembic", "PostgreSQL 17", "MinIO", "Authlib (OIDC)", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Docker Compose"],
      highlights: [
        "Arquitetura modular com núcleo e 19 módulos de domínio, cada um com modelos, regras, rotas, migrações e testes próprios.",
        "Motor de fluxos configurável por tipo de ato, com etapas, transições, checklists e prazos versionados.",
        "Cadastro único de clientes e dossiê documental versionado, reaproveitável entre atos.",
        "Login próprio (Argon2 + TOTP) e login único OIDC opcional, com permissões granulares por perfil.",
        "Trilha de auditoria somente de inclusão, com selos encadeados por hash e conferência de integridade.",
        "Fila de tarefas e rotinas no próprio PostgreSQL (SKIP LOCKED, NOTIFY, backoff exponencial), sem Redis.",
        "Alertas, painéis com indicadores, relatórios e mensagens ao cliente por WhatsApp com provedores plugáveis.",
        "Cerca de 7.000 testes de backend com PostgreSQL real, mais de 1.000 testes de front e provas ponta a ponta.",
      ],
      printHighlights: [
        "Gestão de atos cartorários com FastAPI modular (núcleo + 19 módulos) e Next.js 16.",
        "Fluxos configuráveis por tipo de ato, dossiê documental versionado e cadastro único de clientes.",
        "Auditoria somente de inclusão com selos encadeados; login Argon2 + TOTP e OIDC.",
        "Fila no PostgreSQL, migrações por módulo e cerca de 8.000 testes automatizados.",
      ],
      sections: [
        {
          title: "Produto e módulos",
          items: [
            "Acompanha cada ato da abertura do protocolo até a finalização, disponibilização e entrega, com responsável, espera e indicador de atraso.",
            "Módulos entregues em ondas: organização e acessos, identidade, cadastros, calendário e prazos, arquivos, clientes, auditoria, integrações, dossiê, fluxos, atos, conferência, pendências, encerramento, tarefas, alertas, painéis e mensagens.",
            "Pendências com ciclo próprio, conferência com checklist documental e comprovante de entrega em PDF.",
            "Regras transversais: nada se apaga (cancelamento e reabertura geram eventos) e conflitos de edição nunca sobrescrevem em silêncio.",
          ],
        },
        {
          title: "Arquitetura",
          items: [
            "Backend em um único pacote Python com entradas para API, worker, migração e setup, todos na mesma imagem.",
            "Comunicação entre módulos apenas por serviço público e pontos de extensão do núcleo, com fronteiras verificadas por script.",
            "Front Next.js 16 como BFF, com tipos TypeScript gerados a partir do contrato OpenAPI.",
            "Pacotes compartilhados consumidos por versão fixa; integrações externas entram como adaptadores opcionais.",
          ],
        },
        {
          title: "Segurança e auditoria",
          items: [
            "Autorização sempre conferida no servidor, com permissão declarada por rota e reautenticação para ações sensíveis.",
            "Login próprio com Argon2 e segundo fator TOTP, além de login único OIDC opcional.",
            "Trilha de auditoria gravada na mesma transação da mudança, com selos encadeados e rotina que aponta quebras na cadeia.",
            "Contêineres com sistema de arquivos somente leitura, sem capabilities, sem novos privilégios e com usuário não-root.",
          ],
        },
        {
          title: "Worker, migrações e implantação",
          items: [
            "Worker com fila e rotinas periódicas no PostgreSQL: deduplicação por chave, SKIP LOCKED, NOTIFY, backoff exponencial e advisory lock.",
            "Alertas, exportações, selagem da trilha e demais rotinas executadas fora do ciclo HTTP.",
            "Migrações Alembic por módulo, aplicadas por contêiner próprio.",
            "Atualização com backup do banco antes de migrar e espera de saúde dos contêineres; script dedicado de restauração.",
          ],
        },
        {
          title: "Qualidade e processo",
          items: [
            "Testes de backend com PostgreSQL real; front com node --test, ESLint, verificação de tipos e build.",
            "Provas ponta a ponta por onda de entrega, com API e worker reais.",
            "Especificação versionada (produto, arquitetura, permissões, auditoria, LGPD e infraestrutura).",
            "Regras documentadas para desenvolvimento assistido por agentes de IA.",
          ],
        },
      ],
    },
  ],
  experiences: [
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
        "Suporte avançado N2/N3 em ambientes críticos de rede, com gestão de chamados por SLA.",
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
        "Gestão integral da infraestrutura industrial, suporte administrativo e produtivo e manutenção da rede local.",
      ],
    },
  ],
  ui: {
    nav: {
      summary: "Resumo",
      projects: "Projetos",
      experience: "Experiência",
      skills: "Competências",
      contact: "Contato",
      sectionsLabel: "Seções",
    },
    sections: {
      summary: "Resumo profissional",
      projects: "Projetos",
      experience: "Experiência profissional",
      contact: "Contato",
      skills: "Competências",
      languages: "Idiomas",
    },
    downloadPdf: "Baixar PDF",
    technicalDetails: "Detalhes técnicos",
    preferredChannel: "Canal preferencial: WhatsApp. Ligações podem não ser atendidas devido ao volume de spam.",
    footerContact: "Contato e redes",
    footerVcard: "Salvar contato (vCard)",
    languageLabel: "Idioma",
    print: { whatsappSuffix: "(WhatsApp)", stack: "Stack", qrAlt: "QR Code do currículo online" },
    project: {
      back: "Voltar ao currículo",
      eyebrow: "Projeto",
      highlights: "Principais entregas",
      technologies: "Tecnologias",
      details: "Detalhes técnicos",
      publicNote: "Projeto em produção e disponível publicamente.",
      internalNote: "Projeto interno, sem acesso público. Detalhes adicionais podem ser apresentados em entrevista.",
      next: "Próximo",
    },
    links: {
      whatsapp: "Canal preferencial de contato",
      resume: "Currículo",
      resumeDescription: "Experiência, competências e versão em PDF",
      projects: "Projetos",
      projectsDescription: "Site Koerner, Intimação Digital, IntraCart e DocNexus",
      linkedinDescription: "Perfil profissional",
      githubDescription: "Código e repositórios públicos",
      email: "E-mail",
      saveContact: "Salvar contato",
      saveContactDescription: "Baixar cartão de visita (vCard)",
      qrAlt: "QR Code desta página",
    },
    consent: {
      text: "Este site usa Google Analytics para entender visitas e melhorar a experiência. Você pode aceitar ou continuar sem métricas.",
      accept: "Aceitar",
      decline: "Recusar",
      label: "Preferências de privacidade",
    },
  },
};

export default pt;
