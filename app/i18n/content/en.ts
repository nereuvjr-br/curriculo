import type { Content } from "../types";

const en: Content = {
  meta: {
    title: "Nereu Vieira Jr. | IT Specialist & Full Stack Developer",
    description:
      "Nereu Vieira Jr., IT Specialist and Full Stack Developer in Brazil: 10+ years in Tier 3 support, infrastructure, networking and secure software for notary offices.",
    ogImageAlt: "Nereu Vieira Jr. — IT Specialist and Full Stack Developer",
    linksTitle: "Contact & Links | Nereu Vieira Jr.",
    linksDescription: "Contact Nereu Vieira Jr., IT Specialist and Full Stack Developer: WhatsApp, email, LinkedIn, GitHub, PDF resume, project case studies and a downloadable vCard.",
    projectTitleSuffix: "Project",
  },
  role: "IT Specialist · Tier 3 Support and Full Stack Developer",
  jobTitle: "IT Specialist and Full Stack Developer",
  location: "Campina Grande, PB, Brazil",
  summary:
    "IT Specialist and Full Stack Developer with 10+ years of experience in Tier 3 support, infrastructure and networking for mission-critical environments. Currently designs and builds software for a notary office — the public website, the IntraCart intranet, the Digital Protest Notification (Intimação Digital) platform and DocNexus, a notarial-act management system — with a focus on security, audit trails, compliance with the regulations of Brazil's National Council of Justice (CNJ) and business continuity. Combines hands-on infrastructure operations experience with software architecture, APIs, automation and integrations.",
  differentials: [
    { label: "Experience", value: "10+ years" },
    { label: "Support", value: "Tier 3 · 24/7" },
    { label: "Notary office software", value: "4 projects" },
    { label: "Core stack", value: "Python · Next.js" },
  ],
  skills: [
    {
      title: "Full Stack Development",
      items: ["Python", "FastAPI", "SQLAlchemy", "TypeScript", "Next.js", "React", "Tailwind CSS", "REST APIs / OpenAPI"],
    },
    {
      title: "Data and storage",
      items: ["PostgreSQL", "Alembic", "Prisma", "Redis", "MinIO (S3)", "Supabase"],
    },
    {
      title: "Security and identity",
      items: ["OpenID Connect", "2FA / TOTP", "Audit trail", "Encryption at rest", "LGPD"],
    },
    {
      title: "Infrastructure and networking",
      items: ["Linux", "Windows Server", "Docker", "Proxmox", "pfSense", "WireGuard", "Tailscale", "Cloudflare", "Backup and recovery"],
    },
    {
      title: "Integrations and automation",
      items: ["WhatsApp (WAHA / Cloud API)", "OpenAI API", "PWA and Web Push", "PDF processing"],
    },
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Technical (reading)" },
  ],
  projects: [
    {
      slug: "intracart",
      name: "IntraCart",
      tagline:
        "Corporate intranet for a notary office with e-signatures, immutable auditing, training, tasks, an Electronic Court Gazette (DJE) monitor and single sign-on.",
      context:
        "Internal platform that brings together communication, documents, governance and day-to-day work for a notary office team. It replaced the previous WordPress intranet and meets the traceability, record-retention and information-security requirements of the CNJ regulations.",
      role: "Architect and Full Stack Developer",
      seoTitle: "IntraCart: notary office intranet | Nereu Vieira Jr.",
      seoDescription:
        "IntraCart, a notary office intranet built by Nereu Vieira Jr. with FastAPI and Next.js: e-signatures, tamper-evident audit trail, OIDC single sign-on and training.",
      status: "In production",
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Next.js 16", "React 19", "TypeScript", "MinIO", "Ory Hydra (OIDC)", "Docker Compose", "FFmpeg", "OpenAI API"],
      highlights: [
        "Monorepo with a FastAPI API, a Next.js 16 frontend, an isolated video worker and shared packages.",
        "Electronic acknowledgment signatures with a SHA-256 content hash and a verification code.",
        "Append-only audit trail recording before and after states, with chained SHA-256 seals.",
        "OpenID Connect single sign-on (Ory Hydra) for the office's other systems, with TOTP 2FA.",
        "Training with self-hosted video transcoded via FFmpeg, in-video questions and periodic refreshers.",
        "Electronic Court Gazette monitor with PDF extraction, keyword filtering and AI-generated drafts.",
        "Tasks with kanban, routines, projects, cross-department requests and metrics.",
        "Automated backups with up to 5-year rotation, daily verification restores and encrypted cloud copies.",
        "Installable PWA on Windows, custom Web Push (RFC 8291/8292) and real-time notifications via SSE.",
      ],
      printHighlights: [
        "Intranet built with FastAPI + Next.js + PostgreSQL + MinIO, deployed with Docker Compose and in production.",
        "SHA-256 e-signatures and an immutable audit trail with chained seals.",
        "OpenID Connect single sign-on (Ory Hydra), TOTP 2FA, PWA and Web Push.",
        "Self-hosted video training, AI-assisted DJE monitor, tasks and automated backups.",
      ],
      sections: [
        {
          title: "Architecture",
          items: [
            "Monorepo with a FastAPI/SQLAlchemy API, a Next.js 16 frontend with React 19 and Tailwind, a separate video worker and shared packages (office core, SSO client and UI components).",
            "PostgreSQL 17 with 90+ Alembic migrations and MinIO (S3) for documents, attachments and videos.",
            "Docker Compose with segregated internal networks, development and production profiles, and publishing through a Cloudflare tunnel.",
            "Real-time updates using PostgreSQL LISTEN/NOTIFY relayed to the browser via Server-Sent Events; the platform also hosts the Digital Protest Notification module.",
          ],
        },
        {
          title: "Security and compliance",
          items: [
            "Append-only audit trail with per-field before and after values and chained SHA-256 seals with periodic integrity checks.",
            "Automated test that walks every API route and fails if a data-changing route does not write to the trail.",
            "TOTP second factor, lockout after failed attempts, separate database roles with no superuser, and sensitive data encrypted at rest.",
            "Record-retention policy, access reviews and a log of deployed versions.",
          ],
        },
        {
          title: "Intranet modules",
          items: [
            "Announcements, policies, SOPs and documents with target audiences, scheduling and acknowledgment signatures.",
            "Team: departments, responsibilities, absences and coverage, vacations, lunch schedules, occupational health exams and digital certificates.",
            "Training, forms, polls and surveys with approval workflows and CSAT/NPS metrics.",
            "Tasks with kanban, routines and projects; DJE monitor; WhatsApp customer service integration; legacy WordPress import.",
          ],
        },
        {
          title: "Integrations and AI",
          items: [
            "OpenID Connect identity provider for the office's other systems, with a people API using client credentials and key rotation.",
            "DJE monitor with PDF extraction, configurable keywords and AI drafts that learn from manual dismissals.",
            "AI in tasks with a configurable monthly usage cap.",
            "Web Push implemented without off-the-shelf libraries (RFC 8291/8292, VAPID) and a PWA rolled out to workstations via Edge policy.",
          ],
        },
        {
          title: "Operations and continuity",
          items: [
            "Automated database backups and file mirroring, with daily, weekly and monthly rotation for up to 5 years.",
            "Daily verification restores into a scratch database and encrypted upload of backups to cloud object storage.",
            "Separate development and production environments and an internal release changelog.",
            "pytest suite with 100+ test files, including runs under the production database roles.",
          ],
        },
      ],
    },
    {
      slug: "intimacao-digital",
      name: "Digital Protest Notification (Intimação Digital)",
      tagline:
        "Digital protest notification platform: WhatsApp alerts, a debtor portal with identity verification and traceable acknowledgment records.",
      context:
        "System for the protest notary office that replaces physical delivery of notices with a digital alert containing a link, debtor verification and an acknowledgment record, while keeping physical delivery as a fallback. Built in accordance with Lei 9.492/1997 and CNJ Provimentos 149/2023 and 186/2024.",
      role: "Architect and Full Stack Developer",
      seoTitle: "Digital Protest Notification | Nereu Vieira Jr.",
      seoDescription:
        "Digital protest notification platform built by Nereu Vieira Jr.: WhatsApp alerts, a debtor portal with identity verification and traceable acknowledgment records.",
      status: "In production",
      links: [{ label: "documentos.koerner.com.br", href: "https://documentos.koerner.com.br" }],
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "MinIO", "Next.js", "React", "TypeScript", "Docker Compose", "WhatsApp Cloud API", "WAHA", "Cloudflare Turnstile"],
      highlights: [
        "Service-based architecture: staff API, portal gateway, worker with a PostgreSQL-backed queue and isolated bridges for external integrations.",
        "Automated parsing of PDF notice batches, checking fees, the bank slip payment line, protocol number and return receipt.",
        "Per-protocol splitting of the notice, bank slip and return receipt, stored encrypted (MultiFernet).",
        "Standalone public debtor portal (documentos.koerner.com.br) in Next.js, with HttpOnly cookie sessions and verification by CPF/CNPJ and date of birth.",
        "Portal communication signed with HMAC-SHA256, with nonces, per-IP rate limits and lockout after failed attempts.",
        "Acknowledgment with a 24-hour rule, PDF receipt and a hash-chained audit trail.",
        "WhatsApp delivery (WAHA and Meta's official API) with delivery and read events.",
        "Staff screens with intranet single sign-on (OIDC), roles, dashboard, reports and courier PDFs for physical delivery.",
      ],
      printHighlights: [
        "Protest notifications with WhatsApp alerts and a debtor portal with verification and acknowledgment.",
        "PDF batch parsing with bank slip, fee and return receipt checks; documents encrypted at rest.",
        "Portal isolated behind an OpenAPI contract with HMAC, per-IP limits and a chained audit trail.",
        "PDF acknowledgment receipt and physical delivery integrated into the notary office workflow.",
      ],
      sections: [
        {
          title: "Process flow",
          items: [
            "Upload of the notice batch (PDF) and the public notice; the system extracts the data and checks each protested instrument.",
            "An in-house contact database links each debtor to the phone numbers they provided; staff approve sending per notice or per batch.",
            "WhatsApp only signals that a document is available, with a link and code; on the portal the debtor verifies their identity, acknowledges receipt and downloads the notice and bank slip.",
            "With no contact, a failure or no acknowledgment within the deadline, the notice automatically falls back to physical delivery by courier.",
          ],
        },
        {
          title: "Architecture",
          items: [
            "Python/FastAPI services (staff API, portal gateway and worker) and Next.js screens matching the intranet's look and feel.",
            "Dedicated PostgreSQL with Alembic migrations, a notice state machine and an in-database task queue (SKIP LOCKED).",
            "Debtor portal as an independent system that communicates only with the portal gateway through an OpenAPI contract.",
            "Reusable packages: core (encryption, HMAC signing, business days, audit trail), protest (bank slip, batch, splitting, public notice) and single sign-on client.",
          ],
        },
        {
          title: "Security and compliance",
          items: [
            "Documents encrypted at rest, masked CPF/CNPJ and logs free of personal data.",
            "Portal requests signed with HMAC-SHA256, Turnstile on verification screens and column-level database permissions.",
            "Hash-chained audit trail and acknowledgment receipt, following NBR 15906 requirements.",
            "Containers on isolated internal networks; only the integration bridges have internet egress.",
          ],
        },
        {
          title: "Integrations",
          items: [
            "WhatsApp via WAHA (QR pairing from the staff screens) and via Meta's official Cloud API, with delivery and read events.",
            "Public CNPJ data lookup through an isolated bridge service.",
            "Intranet single sign-on via OIDC and optional AI classification of replies.",
            "Contact import from spreadsheets (CSV/XLSX), return report and courier PDF for the protest system.",
          ],
        },
        {
          title: "Quality",
          items: [
            "Automated tests with pytest and node --test.",
            "Conformance tests for the portal gateway's OpenAPI contract.",
            "End-to-end validation script covering the complete notification flow.",
          ],
        },
      ],
    },
    {
      slug: "site-koerner",
      name: "Koerner Notary Office Website",
      tagline:
        "Public website for Koerner Tabelionato de Notas e Protesto, featuring services, e-Notariado, document verification, public notices and an admin dashboard.",
      context:
        "Next.js rebuild of the notary office website (previously on Framer), with all content editable by staff without touching code, structured local SEO and LGPD compliance. It is also the entry point for the Digital Protest Notification service, with guidance and scam alerts.",
      role: "Full Stack Developer",
      seoTitle: "Koerner Notary Office Website | Nereu Vieira Jr.",
      seoDescription:
        "Website for Koerner Notary Office built by Full Stack Developer Nereu Vieira Jr.: services, e-Notariado, document verification, public notices and admin panel.",
      status: "In production",
      links: [{ label: "koerner.com.br", href: "https://www.koerner.com.br" }],
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL (RLS)", "Zod", "Motion", "pdf-lib", "Docker", "Cloudflare Tunnel"],
      highlights: [
        "Dedicated pages for 14 notarial acts and 4 protest services, each with a PDF checklist or form.",
        "Hub with PDF checklists for all 53 notarial acts, grouped by category and searchable.",
        "Authenticated admin dashboard to edit services, checklists, public notices, menus, the privacy notice and the cookie banner.",
        "Management of website form submissions (contact, ombudsman, LGPD, careers) with a record of who viewed and archived them.",
        "Submissions API with per-user personal keys, stored only as hashes and revocable at any time.",
        "Content in Supabase with automatic fallback to local Markdown: the site stays up even without the database.",
        "Structured SEO with dynamic Open Graph, JSON-LD (LegalService, BreadcrumbList, FAQPage) and local keywords.",
        "e-Notariado page, public document verification and public notices published by the office itself.",
      ],
      printHighlights: [
        "Public website built with Next.js 16 + Supabase, covering notarial and protest services, e-Notariado and public notices.",
        "Admin dashboard for all content, incoming form submissions and per-user API keys.",
        "Local Markdown fallback, Row Level Security and structured SEO with JSON-LD.",
      ],
      sections: [
        {
          title: "Public website",
          items: [
            "14 notarial acts and 4 protest services with dedicated pages, each with a downloadable PDF checklist or form.",
            "Checklist hub for all 53 notarial acts, with search and grouping by category.",
            "e-Notariado with step-by-step guide and FAQ, public document verification, public notices, and institutional and compliance pages.",
            "Contact, ombudsman, data protection officer (LGPD) and careers forms, with resume uploads to a private area.",
          ],
        },
        {
          title: "Admin dashboard",
          items: [
            "Staff login via Supabase Auth, with no public sign-up and server-side protected routes.",
            "Editing of services, checklists, public notices, menus, the privacy notice and cookie banner text, with PDF uploads.",
            "Form submission inbox with details, mark-as-viewed and archiving that records who and when.",
            "Selection of the website's live chat provider without a new deploy.",
          ],
        },
        {
          title: "Data and security",
          items: [
            "Supabase (PostgreSQL, Auth and Storage) with Row Level Security access control and Zod validation.",
            "Read-only submissions API authenticated by a personal key (stored as a hash) or an automation key.",
            "Integration keys are never shown again after saving, and external calls are made only from the server.",
            "Content automatically falls back to local Markdown when the database is unavailable.",
          ],
        },
        {
          title: "SEO and operations",
          items: [
            "Consistently generated metadata, canonical URLs and Open Graph, with a dynamic OG image.",
            "LegalService, BreadcrumbList and FAQPage JSON-LD, a sitemap with dynamic routes and keywords for the municipalities served.",
            "Analytics and chat loaded only in production, to keep demo environments out of the data.",
            "Docker deployment published through a Cloudflare tunnel, also compatible with Vercel.",
          ],
        },
      ],
    },
    {
      slug: "docnexus",
      name: "DocNexus",
      tagline:
        "Modular system for managing notarial acts, from protocol intake to delivery, with configurable workflows and an auditable trail.",
      context:
        "Tracks each act across the notary office's departments — where it is, who needs to act, what is blocking it and its full history — with a single client registry and reusable documents. Designed to run independently of the intranet, with standalone installation at other notary offices.",
      role: "Software Architect and Full Stack Developer",
      seoTitle: "DocNexus: notarial act management | Nereu Vieira Jr.",
      seoDescription:
        "DocNexus, a modular notarial act management system built by Nereu Vieira Jr. with FastAPI and Next.js: configurable workflows, document dossiers and audit trail.",
      status: "In development",
      stack: ["Python 3.13", "FastAPI", "SQLAlchemy 2.0", "Alembic", "PostgreSQL 17", "MinIO", "Authlib (OIDC)", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Docker Compose"],
      highlights: [
        "Modular architecture with a core and 19 domain modules, each with its own models, rules, routes, migrations and tests.",
        "Workflow engine configurable per act type, with versioned stages, transitions, checklists and deadlines.",
        "Single client registry and a versioned document dossier, reusable across acts.",
        "Built-in login (Argon2 + TOTP) and optional OIDC single sign-on, with granular role-based permissions.",
        "Append-only audit trail with hash-chained seals and integrity verification.",
        "Task queue and scheduled jobs in PostgreSQL itself (SKIP LOCKED, NOTIFY, exponential backoff), no Redis.",
        "Alerts, metrics dashboards, reports and WhatsApp messages to clients through pluggable providers.",
        "About 7,000 backend tests against real PostgreSQL, 1,000+ frontend tests and end-to-end checks.",
      ],
      printHighlights: [
        "Notarial act management with modular FastAPI (core + 19 modules) and Next.js 16.",
        "Workflows configurable per act type, versioned document dossier and single client registry.",
        "Append-only auditing with chained seals; Argon2 + TOTP login and OIDC.",
        "PostgreSQL-backed queue, per-module migrations and about 8,000 automated tests.",
      ],
      sections: [
        {
          title: "Product and modules",
          items: [
            "Tracks each act from protocol intake through completion, availability and delivery, with owner, waiting status and delay indicator.",
            "Modules delivered in waves: organization and access, identity, registries, calendar and deadlines, files, clients, auditing, integrations, dossier, workflows, acts, review, pending issues, closing, tasks, alerts, dashboards and messaging.",
            "Pending issues with their own lifecycle, review with a document checklist and a PDF delivery receipt.",
            "Cross-cutting rules: nothing is deleted (cancellation and reopening generate events) and edit conflicts never silently overwrite.",
          ],
        },
        {
          title: "Architecture",
          items: [
            "Backend in a single Python package with entry points for API, worker, migration and setup, all in the same image.",
            "Modules communicate only through public services and core extension points, with boundaries enforced by a script.",
            "Next.js 16 frontend as a BFF, with TypeScript types generated from the OpenAPI contract.",
            "Shared packages consumed at pinned versions; external integrations plug in as optional adapters.",
          ],
        },
        {
          title: "Security and auditing",
          items: [
            "Authorization always enforced server-side, with permissions declared per route and re-authentication for sensitive actions.",
            "Built-in login with Argon2 and a TOTP second factor, plus optional OIDC single sign-on.",
            "Audit trail written in the same transaction as the change, with chained seals and a job that flags breaks in the chain.",
            "Containers with read-only file systems, no capabilities, no new privileges and a non-root user.",
          ],
        },
        {
          title: "Worker, migrations and deployment",
          items: [
            "Worker with a queue and scheduled jobs in PostgreSQL: key-based deduplication, SKIP LOCKED, NOTIFY, exponential backoff and advisory locks.",
            "Alerts, exports, trail sealing and other jobs run outside the HTTP request cycle.",
            "Per-module Alembic migrations, applied by a dedicated container.",
            "Upgrades back up the database before migrating and wait for container health checks; dedicated restore script.",
          ],
        },
        {
          title: "Quality and process",
          items: [
            "Backend tests against real PostgreSQL; frontend with node --test, ESLint, type checking and build.",
            "End-to-end checks per delivery wave, with a real API and worker.",
            "Versioned specification (product, architecture, permissions, auditing, LGPD and infrastructure).",
            "Documented rules for AI agent-assisted development.",
          ],
        },
      ],
    },
  ],
  experiences: [
    {
      company: "NJR Tech",
      role: "Senior IT Consultant / Tier 3 Support",
      period: "Jan 2015 – Jan 2026",
      items: [
        "Tier 3 resolution of complex incidents, including root cause analysis, fault remediation and post-fix stability monitoring.",
        "Administration of Linux and Windows servers, network services, permissions, updates, backup routines and data recovery.",
        "Deployment and maintenance of Proxmox virtualized environments, including virtual machines, storage and service continuity.",
        "Network configuration and support, pfSense, firewall rules, WireGuard and Tailscale VPNs, secure remote access and environment segmentation.",
        "Implementation of redundant connectivity with Starlink and fiber to reduce downtime in critical operations.",
        "Deployment of open-source solutions such as Rocket.Chat and Novo SGA to standardize communication and customer service.",
        "Development of API connectors, web applications, automations and internal tools to integrate data and reduce manual work.",
        "Technology modernization of Cartório Koerner, focused on business continuity and compliance with CNJ Provimento 213.",
        "Documentation of configurations, support procedures and contingency routines to streamline maintenance and environment recovery.",
      ],
      printItems: [
        "Tier 3 support, root cause analysis and incident resolution in critical environments.",
        "Administration of Linux/Windows servers, Proxmox, networks, pfSense, backups and data recovery.",
        "WireGuard/Tailscale VPNs and redundant connectivity with Starlink + fiber.",
        "Deployment of open-source solutions and development of API integrations and automations.",
        "Modernization of Cartório Koerner focused on business continuity and CNJ Provimento 213.",
      ],
    },
    {
      company: "DF Assistência Técnica LTDA",
      role: "IT Analyst / Technician",
      period: "Jan 2020 – May 2023",
      items: [
        "Advanced Tier 2/Tier 3 support in critical network environments.",
        "SLA-based ticket management and business continuity.",
        "Planning and control of field technical materials.",
      ],
      printItems: [
        "Advanced Tier 2/Tier 3 support in critical network environments, with SLA-based ticket management.",
        "Planning and control of field technical materials.",
      ],
    },
    {
      company: "Personnaliser Colchões",
      role: "IT Technician",
      period: "Sep 2015 – Sep 2019",
      items: [
        "Full management of the industrial IT infrastructure for four years.",
        "Administrative and production support, including local network maintenance.",
        "Continuous availability of production systems.",
      ],
      printItems: [
        "Full management of the industrial IT infrastructure, administrative and production support, and local network maintenance.",
      ],
    },
  ],
  ui: {
    nav: {
      summary: "Summary",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      sectionsLabel: "Sections",
    },
    sections: {
      summary: "Professional summary",
      projects: "Projects",
      experience: "Professional experience",
      contact: "Contact",
      skills: "Skills",
      languages: "Languages",
    },
    downloadPdf: "Download PDF",
    technicalDetails: "Technical details",
    preferredChannel: "Preferred channel: WhatsApp. Calls may not be answered due to spam volume.",
    footerContact: "Contact and profiles",
    footerVcard: "Save contact (vCard)",
    languageLabel: "Language",
    print: { whatsappSuffix: "(WhatsApp)", stack: "Stack", qrAlt: "QR code for the online resume" },
    project: {
      back: "Back to resume",
      eyebrow: "Project",
      highlights: "Key deliverables",
      technologies: "Technologies",
      details: "Technical details",
      publicNote: "Project in production and publicly available.",
      internalNote: "Internal project with no public access. Additional details can be shared during an interview.",
      next: "Next",
    },
    links: {
      whatsapp: "Preferred contact channel",
      resume: "Resume",
      resumeDescription: "Experience, skills and PDF version",
      projects: "Projects",
      projectsDescription: "Koerner website, Digital Protest Notification, IntraCart and DocNexus",
      linkedinDescription: "Professional profile",
      githubDescription: "Code and public repositories",
      email: "Email",
      saveContact: "Save contact",
      saveContactDescription: "Download business card (vCard)",
      qrAlt: "QR code for this page",
    },
    consent: {
      text: "This site uses Google Analytics to understand visits and improve the experience. You can accept or continue without analytics.",
      accept: "Accept",
      decline: "Decline",
      label: "Privacy preferences",
    },
  },
};

export default en;
