# Currículo Digital — Nereu Vieira Jr.

Currículo digital e portfólio técnico de **Nereu Vieira Jr.**, Especialista em TI, Suporte N3 e Desenvolvedor Full Stack.

[![Site](https://img.shields.io/badge/site-nereujr.com.br-3b82f6?style=flat-square)](https://www.nereujr.com.br)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Nereu_Vieira_Jr.-0a66c2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/nereu-vieira-jr-b8680538a/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## Sobre

O projeto apresenta experiência profissional em infraestrutura, redes, suporte N3 e desenvolvimento de sistemas. Além da versão web responsiva, inclui currículo otimizado para impressão em A4, página de contatos e páginas técnicas dos projetos.

### Destaques profissionais

- Mais de 10 anos de atuação em suporte N3, servidores Linux/Windows, redes e ambientes críticos.
- Desenvolvimento Full Stack com Python, FastAPI, Next.js, React, TypeScript e PostgreSQL.
- Sistemas para cartório com trilha de auditoria, login único (OIDC), criptografia em repouso e conformidade com os Provimentos do CNJ.
- Infraestrutura com Proxmox, pfSense, VPNs, Docker, backups, alta disponibilidade e Cloudflare.

## Projetos

O site descreve escopo, arquitetura e entregas técnicas de cada projeto:

- **IntraCart** — intranet corporativa de cartório (em produção): assinatura eletrônica, auditoria imutável, treinamentos, tarefas, monitor do DJE e login único.
- **Intimação Digital de Protesto** — aviso por WhatsApp, portal do devedor com validação e registro de ciência rastreável (em produção, [documentos.koerner.com.br](https://documentos.koerner.com.br)).
- **Site Koerner Tabelionato** — site institucional com serviços, e-Notariado, editais e painel administrativo (em produção, [koerner.com.br](https://www.koerner.com.br)).
- **DocNexus** — gestão modular de atos cartorários, com fluxos configuráveis, dossiê documental e trilha auditável.

## Funcionalidades do portfólio

- Currículo web responsivo e acessível.
- Versão A4 dedicada à impressão ou exportação em PDF.
- Páginas técnicas de cada projeto em `/projetos/<slug>`.
- Três idiomas — português (padrão, na raiz), inglês em `/en` e espanhol em `/es` — com seletor por bandeiras e `hreflang`.
- Página agregadora de contatos em `/links`.
- Download de contato em formato vCard.
- SEO por página e por idioma: título e descrição próprios, canonical, `hreflang`, Open Graph e Twitter completos (helper `pageMetadata` em `app/i18n/seo.ts`).
- Imagens de compartilhamento geradas por idioma e por projeto em `/og/<idioma>` e `/og/<idioma>/<projeto>`.
- Logo em `public/logo.svg` e `app/logo.ts` (símbolo, ícone e versão simplificada para favicon), usado no cabeçalho, nos ícones e nas imagens de compartilhamento.
- Dados estruturados (JSON-LD em `@graph`): `WebSite`, `ProfilePage` + `Person`, `ContactPage`, projetos e `BreadcrumbList`.
- Sitemap com as versões de cada idioma e data de atualização (`contentUpdatedAt` em `app/data.ts`), robots.txt, manifest e ícones.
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

O português (pt-BR) é servido na raiz; as mesmas páginas existem em `/en` e `/es`.

| Rota | Conteúdo |
|---|---|
| `/`, `/en`, `/es` | Currículo e experiência profissional |
| `/links` | Contatos e links profissionais |
| `/projetos/intracart` | Detalhes técnicos do IntraCart |
| `/projetos/intimacao-digital` | Detalhes técnicos da Intimação Digital |
| `/projetos/site-koerner` | Detalhes técnicos do site Koerner |
| `/projetos/docnexus` | Detalhes técnicos do DocNexus |
| `/sitemap.xml` | Sitemap com as versões de cada idioma |
| `/robots.txt` | Regras para mecanismos de busca |

## Traduções

O conteúdo de cada idioma fica em `app/i18n/content/{pt,en,es}.ts`, todos com o mesmo tipo (`app/i18n/types.ts`) — o TypeScript acusa qualquer texto faltando. Para alterar o currículo, edite o `pt.ts` e replique a mudança nos outros dois arquivos.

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
