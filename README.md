# Currículo Digital — Nereu Vieira Jr.

Currículo digital e portfólio técnico de **Nereu Vieira Jr.**, Especialista em TI, Suporte N3 e Desenvolvedor Full Stack.

[![Site](https://img.shields.io/badge/site-nereujr.com.br-3b82f6?style=flat-square)](https://www.nereujr.com.br)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Nereu_Vieira_Jr.-0a66c2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/nereu-vieira-jr-b8680538a/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## Sobre

O projeto apresenta experiência profissional em infraestrutura, redes, suporte N3 e desenvolvimento de produtos SaaS. Além da versão web responsiva, inclui currículo otimizado para impressão, página de contatos e um estudo técnico detalhado da **LinkVitrini**.

### Destaques profissionais

- Mais de 10 anos de atuação em suporte N3, servidores Linux/Windows, redes e ambientes críticos.
- Desenvolvimento Full Stack com Next.js, React, TypeScript, Python, APIs e PostgreSQL.
- Experiência com produtos SaaS multi-tenant, checkout, assinaturas, analytics e painéis administrativos.
- Infraestrutura com Proxmox, pfSense, VPNs, backups, alta disponibilidade e Cloudflare.
- Integrações com Supabase, Prisma, Redis, Efí Bank e Melhor Envio.

## LinkVitrini

A [LinkVitrini](https://linkvitrini.com.br) é o projeto em destaque do portfólio: uma plataforma SaaS para criação de vitrines digitais e vendas por páginas mobile-first.

O estudo técnico disponível em [`/projetos/linkvitrini`](https://www.nereujr.com.br/projetos/linkvitrini) detalha:

- Arquitetura com App Router, Server Components e ISR.
- Modelagem multi-tenant com Supabase, PostgreSQL e Prisma.
- Pagamentos Pix/cartão e processamento de webhooks com a Efí Bank.
- Cotação de frete, etiquetas e rastreamento com o Melhor Envio.
- Domínios personalizados com Cloudflare for SaaS.
- Analytics com Redis, internacionalização e administração do SaaS.

## Funcionalidades do portfólio

- Currículo web responsivo e acessível.
- Versão A4 dedicada à impressão ou exportação em PDF.
- Estudo técnico da LinkVitrini.
- Página agregadora de contatos em `/links`.
- Download de contato em formato vCard.
- Metadados Open Graph, JSON-LD, sitemap e robots.txt.
- Google Analytics carregado somente após consentimento.
- Suporte a preferência de movimento reduzido.

## Tecnologias

| Área | Tecnologias |
|---|---|
| Aplicação | Next.js 16, React 19, TypeScript |
| Interface | Tailwind CSS 4, Lucide React |
| SEO | Metadata API, Open Graph, JSON-LD |
| Qualidade | ESLint, TypeScript, build estático |
| Deploy | Vercel e Cloudflare |

## Executando localmente

Requisitos: Node.js 20.9 ou superior e npm.

```bash
git clone https://github.com/nereuvjr-br/curriculo.git
cd curriculo
npm ci
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev    # servidor de desenvolvimento
npm run lint   # análise estática
npm run build  # build de produção e validação TypeScript
npm run start  # servidor de produção
```

## Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Currículo e experiência profissional |
| `/links` | Contatos e links profissionais |
| `/projetos/linkvitrini` | Estudo técnico da LinkVitrini |
| `/sitemap.xml` | Sitemap gerado pelo Next.js |
| `/robots.txt` | Regras para mecanismos de busca |

## Privacidade e segurança

- Nenhuma credencial é necessária para executar este projeto.
- Arquivos de ambiente, certificados e credenciais são ignorados pelo Git.
- O identificador público do Google Analytics não concede acesso à conta.
- Dados de contato exibidos no site são informações profissionais destinadas ao recrutamento.

## Contato

- [Site profissional](https://www.nereujr.com.br)
- [LinkedIn](https://www.linkedin.com/in/nereu-vieira-jr-b8680538a/)
- [GitHub](https://github.com/nereuvjr-br)
- [E-mail](mailto:contato@nereujr.com.br)

> Código-fonte disponibilizado para avaliação técnica e apresentação profissional. Nenhuma licença de reutilização foi concedida.
