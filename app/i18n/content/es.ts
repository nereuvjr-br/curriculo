import type { Content } from "../types";

const es: Content = {
  meta: {
    title: "Nereu Vieira Jr. | Especialista en TI y Full Stack",
    description:
      "Nereu Vieira Jr., Especialista en TI y Desarrollador Full Stack en Brasil: más de 10 años en soporte N3, infraestructura, redes y software seguro para notarías.",
    ogImageAlt: "Nereu Vieira Jr. — Especialista en TI y Desarrollador Full Stack",
    linksTitle: "Contacto y enlaces | Nereu Vieira Jr.",
    linksDescription: "Contacta a Nereu Vieira Jr., Especialista en TI y Desarrollador Full Stack: WhatsApp, correo, LinkedIn, GitHub, currículum en PDF, proyectos y tarjeta vCard.",
    projectTitleSuffix: "Proyecto",
  },
  role: "Especialista en TI · Soporte N3 y Desarrollador Full Stack",
  jobTitle: "Especialista en TI y Desarrollador Full Stack",
  location: "Campina Grande, PB, Brasil",
  summary:
    "Especialista en TI y Desarrollador Full Stack con más de 10 años de experiencia en soporte N3, infraestructura y redes de entornos críticos. Actualmente diseña y desarrolla sistemas para una notaría: el sitio web institucional, la intranet IntraCart, la plataforma de Notificación Digital de Protesto (Intimação Digital) y DocNexus, para la gestión de actos notariales, con foco en seguridad, registro de auditoría, cumplimiento de las normas (Provimentos) del Consejo Nacional de Justicia (CNJ) y continuidad operativa. Combina la experiencia en operación de infraestructura con arquitectura de software, APIs, automatización e integraciones.",
  differentials: [
    { label: "Experiencia", value: "10+ años" },
    { label: "Soporte", value: "N3 · 24/7" },
    { label: "Sistemas para notarías", value: "4 proyectos" },
    { label: "Stack principal", value: "Python · Next.js" },
  ],
  skills: [
    {
      title: "Desarrollo Full Stack",
      items: ["Python", "FastAPI", "SQLAlchemy", "TypeScript", "Next.js", "React", "Tailwind CSS", "APIs REST / OpenAPI"],
    },
    {
      title: "Datos y almacenamiento",
      items: ["PostgreSQL", "Alembic", "Prisma", "Redis", "MinIO (S3)", "Supabase"],
    },
    {
      title: "Seguridad e identidad",
      items: ["OpenID Connect", "2FA / TOTP", "Registro de auditoría", "Cifrado en reposo", "LGPD"],
    },
    {
      title: "Infraestructura y redes",
      items: ["Linux", "Windows Server", "Docker", "Proxmox", "pfSense", "WireGuard", "Tailscale", "Cloudflare", "Copias de seguridad y recuperación"],
    },
    {
      title: "Integraciones y automatización",
      items: ["WhatsApp (WAHA / Cloud API)", "OpenAI API", "PWA y Web Push", "Procesamiento de PDF"],
    },
  ],
  languages: [
    { name: "Portugués", level: "Nativo" },
    { name: "Inglés", level: "Técnico (lectura)" },
  ],
  projects: [
    {
      slug: "intracart",
      name: "IntraCart",
      tagline:
        "Intranet corporativa de notaría con firma electrónica, auditoría inmutable, capacitaciones, tareas, monitor del Diario de Justicia Electrónico (DJE) e inicio de sesión único.",
      context:
        "Plataforma interna que reúne la comunicación, los documentos, la gobernanza y la rutina del equipo de una notaría. Reemplazó la antigua intranet en WordPress y cumple los requisitos de trazabilidad, conservación de registros y seguridad de la información de los Provimentos del CNJ.",
      role: "Arquitecto y Desarrollador Full Stack",
      seoTitle: "IntraCart: intranet para notaría | Nereu Vieira Jr.",
      seoDescription:
        "IntraCart, intranet notarial creada por Nereu Vieira Jr. con FastAPI y Next.js: firma electrónica, auditoría inmutable, acceso único OIDC y capacitación.",
      status: "En producción",
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Next.js 16", "React 19", "TypeScript", "MinIO", "Ory Hydra (OIDC)", "Docker Compose", "FFmpeg", "OpenAI API"],
      highlights: [
        "Monorepo con API en FastAPI, frontend en Next.js 16, worker de video aislado y paquetes compartidos.",
        "Firma electrónica de toma de conocimiento con hash SHA-256 del contenido y código de verificación.",
        "Registro de auditoría de solo inserción, con estado anterior y posterior y sellos encadenados en SHA-256.",
        "Inicio de sesión único OpenID Connect (Ory Hydra) para los demás sistemas de la notaría, con 2FA TOTP.",
        "Capacitaciones con video propio convertido con FFmpeg, preguntas durante el video y reciclaje periódico.",
        "Monitor del Diario de Justicia Electrónico con extracción de PDF, filtro por términos y borradores generados por IA.",
        "Tareas con kanban, rutinas, proyectos, solicitudes entre áreas e indicadores.",
        "Copias de seguridad automáticas con rotación de hasta 5 años, restauración de verificación diaria y copia cifrada en la nube.",
        "PWA instalable en Windows, Web Push propio (RFC 8291/8292) y avisos en tiempo real mediante SSE.",
      ],
      printHighlights: [
        "Intranet en FastAPI + Next.js + PostgreSQL + MinIO, desplegada con Docker Compose y en producción.",
        "Firma electrónica SHA-256 y registro de auditoría inmutable con sellos encadenados.",
        "Inicio de sesión único OpenID Connect (Ory Hydra), 2FA TOTP, PWA y Web Push.",
        "Capacitaciones con video propio, monitor del DJE con IA, tareas y copias de seguridad automatizadas.",
      ],
      sections: [
        {
          title: "Arquitectura",
          items: [
            "Monorepo con API en FastAPI/SQLAlchemy, frontend en Next.js 16 con React 19 y Tailwind, worker de video independiente y paquetes compartidos (base de la notaría, cliente de SSO y componentes de interfaz).",
            "PostgreSQL 17 con más de 90 migraciones Alembic y MinIO (S3) para documentos, adjuntos y videos.",
            "Docker Compose con redes internas segregadas, perfiles de desarrollo y producción, y publicación mediante túnel de Cloudflare.",
            "Tiempo real con LISTEN/NOTIFY de PostgreSQL transmitido al navegador mediante Server-Sent Events; la plataforma también aloja el módulo de Notificación Digital.",
          ],
        },
        {
          title: "Seguridad y cumplimiento",
          items: [
            "Registro de auditoría de solo inserción, con estado anterior y posterior por campo y sellos SHA-256 encadenados con verificación periódica de integridad.",
            "Prueba automatizada que recorre todas las rutas de la API y falla si una ruta que modifica datos no queda registrada en la auditoría.",
            "Segundo factor TOTP, bloqueo por intentos fallidos, roles de base de datos separados sin superusuario y datos sensibles cifrados en reposo.",
            "Política de conservación de registros, revisión de accesos y registro de las versiones desplegadas.",
          ],
        },
        {
          title: "Módulos de la intranet",
          items: [
            "Comunicados, políticas, procedimientos operativos estándar (POE) y documentos con público objetivo, programación y firma de toma de conocimiento.",
            "Equipo: áreas, funciones, ausencias y suplencias, vacaciones, horario de almuerzo, exámenes ocupacionales y certificados digitales.",
            "Capacitaciones, formularios, encuestas y sondeos con flujos de aprobación e indicadores CSAT/NPS.",
            "Tareas con kanban, rutinas y proyectos; monitor del DJE; integración con la atención por WhatsApp; importación del contenido heredado de WordPress.",
          ],
        },
        {
          title: "Integraciones e IA",
          items: [
            "Proveedor de identidad OpenID Connect para los demás sistemas de la notaría, con API de personas mediante client credentials y rotación de claves.",
            "Monitor del DJE con extracción de PDF, términos configurables y borradores por IA que aprenden de los descartes manuales.",
            "IA en las tareas con límite de uso mensual configurable.",
            "Web Push implementado sin bibliotecas de terceros (RFC 8291/8292, VAPID) y PWA distribuida en las estaciones de trabajo mediante políticas de Edge.",
          ],
        },
        {
          title: "Operación y continuidad",
          items: [
            "Copia de seguridad automática de la base de datos y réplica de los archivos, con rotación diaria, semanal y mensual de hasta 5 años.",
            "Restauración de verificación diaria en una base de pruebas y envío cifrado de las copias a almacenamiento de objetos en la nube.",
            "Entornos de desarrollo y producción separados y registro interno de novedades (changelog).",
            "Suite de pytest con más de 100 archivos de prueba, incluida la ejecución con los roles de base de datos de producción.",
          ],
        },
      ],
    },
    {
      slug: "intimacao-digital",
      name: "Notificación Digital de Protesto (Intimação Digital)",
      tagline:
        "Plataforma de notificación digital de protesto: aviso por WhatsApp, portal del deudor con validación y registro trazable de toma de conocimiento.",
      context:
        "Sistema para la notaría de protestos que reemplaza la entrega física de la notificación por un aviso digital con enlace, validación del deudor y registro de toma de conocimiento, manteniendo la vía física como alternativa. Desarrollado con base en la Lei 9.492/1997 y los Provimentos 149/2023 y 186/2024 del CNJ.",
      role: "Arquitecto y Desarrollador Full Stack",
      seoTitle: "Notificación Digital de Protesto | Nereu Vieira Jr.",
      seoDescription:
        "Plataforma de notificación digital de protesto creada por Nereu Vieira Jr.: avisos por WhatsApp, portal del deudor con verificación de identidad y acuse trazable.",
      status: "En producción",
      links: [{ label: "documentos.koerner.com.br", href: "https://documentos.koerner.com.br" }],
      stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "MinIO", "Next.js", "React", "TypeScript", "Docker Compose", "WhatsApp Cloud API", "WAHA", "Cloudflare Turnstile"],
      highlights: [
        "Arquitectura de servicios: API del equipo, puerta de enlace del portal, worker con cola en PostgreSQL y puentes aislados para integraciones externas.",
        "Lectura automática del lote de notificaciones en PDF, con verificación de aranceles, línea digitable del boleto bancario, número de protocolo y acuse de recibo.",
        "Recorte por protocolo de la notificación, del boleto y del acuse de recibo, almacenados cifrados (MultiFernet).",
        "Portal público del deudor (documentos.koerner.com.br) independiente en Next.js, con sesión en cookie HttpOnly y validación por CPF/CNPJ y fecha de nacimiento.",
        "Comunicación con el portal firmada con HMAC-SHA256, con nonce, límites por IP y bloqueo tras intentos fallidos.",
        "Toma de conocimiento con regla de 24 horas, comprobante en PDF y registro de auditoría encadenado por hash.",
        "Envío por WhatsApp (WAHA y API oficial de Meta) con eventos de entrega y lectura.",
        "Pantallas del equipo con inicio de sesión único de la intranet (OIDC), roles, panel, informes y PDF para el notificador de la vía física.",
      ],
      printHighlights: [
        "Notificación de protesto con aviso por WhatsApp y portal del deudor con validación y toma de conocimiento.",
        "Lectura de lotes en PDF con verificación de boleto, aranceles y acuse de recibo; documentos cifrados en reposo.",
        "Portal aislado mediante contrato OpenAPI con HMAC, límites por IP y registro de auditoría encadenado.",
        "Comprobante de toma de conocimiento en PDF y vía física integrada al flujo de la notaría.",
      ],
      sections: [
        {
          title: "Flujo del proceso",
          items: [
            "Carga del lote de notificaciones (PDF) y del edicto; el sistema extrae los datos y verifica cada título.",
            "Una base de contactos propia vincula al deudor con los números que informó; el equipo autoriza el envío por notificación o por lote.",
            "WhatsApp solo avisa que hay un documento, con enlace y código; en el portal el deudor se valida, declara la toma de conocimiento y descarga la notificación y el boleto.",
            "Sin contacto, con fallo o sin toma de conocimiento dentro del plazo, la notificación pasa automáticamente a la vía física con el notificador.",
          ],
        },
        {
          title: "Arquitectura",
          items: [
            "Servicios en Python/FastAPI (API del equipo, puerta de enlace del portal y worker) y pantallas en Next.js integradas al diseño de la intranet.",
            "PostgreSQL propio con migraciones Alembic, máquina de estados de la notificación y cola de tareas en la base de datos (SKIP LOCKED).",
            "Portal del deudor como sistema independiente, que se comunica únicamente con la puerta de enlace del portal mediante contrato OpenAPI.",
            "Paquetes reutilizables: base (cifrado, firma HMAC, días hábiles, auditoría), protesto (boleto, lote, recorte, edicto) y cliente de inicio de sesión único.",
          ],
        },
        {
          title: "Seguridad y cumplimiento",
          items: [
            "Documentos cifrados en reposo, CPF/CNPJ enmascarados y logs sin datos personales.",
            "Solicitudes al portal firmadas con HMAC-SHA256, Turnstile en las pantallas de validación y permisos por columna en la base de datos.",
            "Registro de auditoría encadenado por hash y comprobante de toma de conocimiento, conforme a los requisitos de la NBR 15906.",
            "Contenedores en redes internas aisladas; solo los puentes de integración tienen salida a internet.",
          ],
        },
        {
          title: "Integraciones",
          items: [
            "WhatsApp mediante WAHA (vinculación por QR desde las pantallas) y mediante la Cloud API oficial de Meta, con eventos de entrega y lectura.",
            "Consulta de datos públicos de CNPJ mediante un servicio puente aislado.",
            "Inicio de sesión único de la intranet por OIDC y clasificación opcional de las respuestas por IA.",
            "Importación de contactos desde hojas de cálculo (CSV/XLSX), informe de retorno y PDF del notificador para el sistema de protestos.",
          ],
        },
        {
          title: "Calidad",
          items: [
            "Pruebas automatizadas con pytest y node --test.",
            "Pruebas de conformidad del contrato OpenAPI de la puerta de enlace del portal.",
            "Guion de validación de extremo a extremo del flujo completo de la notificación.",
          ],
        },
      ],
    },
    {
      slug: "site-koerner",
      name: "Sitio web de Koerner Tabelionato",
      tagline:
        "Sitio web institucional de Koerner Tabelionato de Notas e Protesto, con servicios, e-Notariado, verificación de documentos, edictos y panel de administración.",
      context:
        "Reconstrucción en Next.js del sitio web de la notaría (antes en Framer), con todo el contenido editable por el equipo sin depender de código, SEO regional estructurado y adecuación a la LGPD. También es la puerta de entrada a la Notificación Digital, con orientaciones y alertas contra fraudes.",
      role: "Desarrollador Full Stack",
      seoTitle: "Sitio web de Koerner Tabelionato | Nereu Vieira Jr.",
      seoDescription:
        "Sitio web institucional de Koerner Tabelionato creado por Nereu Vieira Jr.: servicios, e-Notariado, verificación de documentos, edictos y panel administrativo.",
      status: "En producción",
      links: [{ label: "koerner.com.br", href: "https://www.koerner.com.br" }],
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL (RLS)", "Zod", "Motion", "pdf-lib", "Docker", "Cloudflare Tunnel"],
      highlights: [
        "Páginas propias para 14 actos notariales y 4 servicios de protesto, cada uno con checklist o formulario en PDF.",
        "Central con los checklists en PDF de los 53 actos notariales, agrupados por categoría y con búsqueda.",
        "Panel de administración con inicio de sesión para editar servicios, checklists, edictos, menús, aviso de privacidad y banner de cookies.",
        "Gestión de los formularios del sitio (contacto, defensoría del cliente, LGPD, trabaje con nosotros) con registro de quién los vio y archivó.",
        "API de envíos con claves personales por usuario, almacenadas solo como hash y revocables en cualquier momento.",
        "Contenido en Supabase con fallback automático a Markdown local: el sitio sigue en línea incluso sin la base de datos.",
        "SEO estructurado con Open Graph dinámico, JSON-LD (LegalService, BreadcrumbList, FAQPage) y palabras clave regionales.",
        "Página de e-Notariado, verificación pública de documentos y edictos publicados por la propia notaría.",
      ],
      printHighlights: [
        "Sitio web institucional en Next.js 16 + Supabase, con servicios notariales y de protesto, e-Notariado y edictos.",
        "Panel de administración para todo el contenido, los formularios recibidos y claves de API por usuario.",
        "Fallback a Markdown local, Row Level Security y SEO estructurado con JSON-LD.",
      ],
      sections: [
        {
          title: "Sitio público",
          items: [
            "14 actos notariales y 4 servicios de protesto con página propia, cada uno con checklist o formulario en PDF descargable.",
            "Central de checklists de los 53 actos notariales, con búsqueda y agrupación por categoría.",
            "e-Notariado con guía paso a paso y preguntas frecuentes, verificación pública de documentos, edictos y páginas institucionales y de cumplimiento.",
            "Formularios de contacto, defensoría del cliente, delegado de protección de datos (LGPD) y trabaje con nosotros, con carga de currículum en un área privada.",
          ],
        },
        {
          title: "Panel de administración",
          items: [
            "Inicio de sesión del equipo con Supabase Auth, sin registro público, con rutas protegidas en el servidor.",
            "Edición de servicios, checklists, edictos, menús, aviso de privacidad y texto del banner de cookies, con carga de los PDF.",
            "Bandeja de envíos de los formularios con detalles, marcado como visto y archivado con registro de quién y cuándo.",
            "Selección del chat de atención del sitio sin necesidad de un nuevo despliegue.",
          ],
        },
        {
          title: "Datos y seguridad",
          items: [
            "Supabase (PostgreSQL, Auth y Storage) con control de acceso mediante Row Level Security y validación con Zod.",
            "API de solo lectura de envíos autenticada con clave personal (almacenada como hash) o clave de automatización.",
            "Claves de integración que nunca se vuelven a mostrar después de guardarse y llamadas externas realizadas solo desde el servidor.",
            "Contenido con fallback automático a Markdown local cuando la base de datos no está disponible.",
          ],
        },
        {
          title: "SEO y operación",
          items: [
            "Metadatos, canonical y Open Graph generados de forma consistente, con imagen OG dinámica.",
            "JSON-LD LegalService, BreadcrumbList y FAQPage, sitemap con rutas dinámicas y palabras clave de los municipios atendidos.",
            "Analytics y chat cargados solo en producción, para no contaminar los datos con entornos de demostración.",
            "Despliegue en Docker publicado mediante túnel de Cloudflare, también compatible con Vercel.",
          ],
        },
      ],
    },
    {
      slug: "docnexus",
      name: "DocNexus",
      tagline:
        "Sistema modular de gestión de actos notariales, desde la apertura del protocolo hasta la entrega, con flujos configurables y registro auditable.",
      context:
        "Da seguimiento a cada acto entre las áreas de la notaría —dónde está, quién debe actuar, qué impide su avance y el historial completo— con un registro único de clientes y documentos reutilizables. Diseñado para funcionar de forma independiente de la intranet, con instalación propia en otras notarías.",
      role: "Arquitecto de Software y Desarrollador Full Stack",
      seoTitle: "DocNexus: gestión de actos notariales | Nereu Vieira Jr.",
      seoDescription:
        "DocNexus, sistema modular de gestión de actos notariales creado por Nereu Vieira Jr. con FastAPI y Next.js: flujos configurables, expediente documental y auditoría.",
      status: "En desarrollo",
      stack: ["Python 3.13", "FastAPI", "SQLAlchemy 2.0", "Alembic", "PostgreSQL 17", "MinIO", "Authlib (OIDC)", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Docker Compose"],
      highlights: [
        "Arquitectura modular con núcleo y 19 módulos de dominio, cada uno con sus propios modelos, reglas, rutas, migraciones y pruebas.",
        "Motor de flujos configurable por tipo de acto, con etapas, transiciones, checklists y plazos versionados.",
        "Registro único de clientes y expediente documental versionado, reutilizable entre actos.",
        "Inicio de sesión propio (Argon2 + TOTP) e inicio de sesión único OIDC opcional, con permisos granulares por perfil.",
        "Registro de auditoría de solo inserción, con sellos encadenados por hash y verificación de integridad.",
        "Cola de tareas y rutinas en el propio PostgreSQL (SKIP LOCKED, NOTIFY, backoff exponencial), sin Redis.",
        "Alertas, paneles con indicadores, informes y mensajes al cliente por WhatsApp con proveedores intercambiables.",
        "Cerca de 7.000 pruebas de backend con PostgreSQL real, más de 1.000 pruebas de frontend y pruebas de extremo a extremo.",
      ],
      printHighlights: [
        "Gestión de actos notariales con FastAPI modular (núcleo + 19 módulos) y Next.js 16.",
        "Flujos configurables por tipo de acto, expediente documental versionado y registro único de clientes.",
        "Auditoría de solo inserción con sellos encadenados; inicio de sesión Argon2 + TOTP y OIDC.",
        "Cola en PostgreSQL, migraciones por módulo y cerca de 8.000 pruebas automatizadas.",
      ],
      sections: [
        {
          title: "Producto y módulos",
          items: [
            "Da seguimiento a cada acto desde la apertura del protocolo hasta su finalización, puesta a disposición y entrega, con responsable, tiempo de espera e indicador de retraso.",
            "Módulos entregados por etapas: organización y accesos, identidad, registros, calendario y plazos, archivos, clientes, auditoría, integraciones, expediente, flujos, actos, verificación, pendientes, cierre, tareas, alertas, paneles y mensajes.",
            "Pendientes con ciclo propio, verificación con checklist documental y comprobante de entrega en PDF.",
            "Reglas transversales: nada se borra (la cancelación y la reapertura generan eventos) y los conflictos de edición nunca sobrescriben en silencio.",
          ],
        },
        {
          title: "Arquitectura",
          items: [
            "Backend en un único paquete Python con puntos de entrada para API, worker, migración y configuración, todos en la misma imagen.",
            "Comunicación entre módulos solo mediante servicios públicos y puntos de extensión del núcleo, con fronteras verificadas por script.",
            "Frontend en Next.js 16 como BFF, con tipos TypeScript generados a partir del contrato OpenAPI.",
            "Paquetes compartidos consumidos con versión fija; las integraciones externas se incorporan como adaptadores opcionales.",
          ],
        },
        {
          title: "Seguridad y auditoría",
          items: [
            "Autorización siempre verificada en el servidor, con permiso declarado por ruta y reautenticación para acciones sensibles.",
            "Inicio de sesión propio con Argon2 y segundo factor TOTP, además de inicio de sesión único OIDC opcional.",
            "Registro de auditoría grabado en la misma transacción del cambio, con sellos encadenados y una rutina que detecta rupturas en la cadena.",
            "Contenedores con sistema de archivos de solo lectura, sin capabilities, sin nuevos privilegios y con usuario no root.",
          ],
        },
        {
          title: "Worker, migraciones y despliegue",
          items: [
            "Worker con cola y rutinas periódicas en PostgreSQL: deduplicación por clave, SKIP LOCKED, NOTIFY, backoff exponencial y advisory lock.",
            "Alertas, exportaciones, sellado del registro de auditoría y demás rutinas ejecutadas fuera del ciclo HTTP.",
            "Migraciones Alembic por módulo, aplicadas por un contenedor dedicado.",
            "Actualización con copia de seguridad de la base de datos antes de migrar y espera del estado saludable de los contenedores; script dedicado de restauración.",
          ],
        },
        {
          title: "Calidad y proceso",
          items: [
            "Pruebas de backend con PostgreSQL real; frontend con node --test, ESLint, verificación de tipos y build.",
            "Pruebas de extremo a extremo por etapa de entrega, con API y worker reales.",
            "Especificación versionada (producto, arquitectura, permisos, auditoría, LGPD e infraestructura).",
            "Reglas documentadas para el desarrollo asistido por agentes de IA.",
          ],
        },
      ],
    },
  ],
  experiences: [
    {
      company: "NJR Tech",
      role: "Consultor de TI Sénior / Soporte N3",
      period: "ene 2015 – ene 2026",
      items: [
        "Atención N3 de incidentes complejos, con diagnóstico de causa raíz, corrección de fallos y seguimiento de la estabilidad tras la intervención.",
        "Administración de servidores Linux y Windows, servicios de red, permisos, actualizaciones, rutinas de copia de seguridad y recuperación de datos.",
        "Implementación y mantenimiento de entornos virtualizados con Proxmox, incluidas máquinas virtuales, almacenamiento y continuidad de los servicios.",
        "Configuración y soporte de redes, pfSense, reglas de firewall, VPN WireGuard y Tailscale, acceso remoto seguro y segmentación de entornos.",
        "Implementación de redundancia de conectividad con Starlink y fibra para reducir la indisponibilidad en operaciones críticas.",
        "Implementación de soluciones Open Source, como Rocket.Chat y Novo SGA, para estandarizar la comunicación y la atención al cliente.",
        "Desarrollo de conectores vía API, aplicaciones web, automatizaciones y herramientas internas para integrar datos y reducir tareas manuales.",
        "Modernización tecnológica del Cartório Koerner, con foco en continuidad operativa y adecuación al Provimento 213 del CNJ.",
        "Documentación de configuraciones, procedimientos de soporte y rutinas de contingencia para facilitar el mantenimiento y la recuperación de los entornos.",
      ],
      printItems: [
        "Soporte N3, diagnóstico de causa raíz y resolución de incidentes en entornos críticos.",
        "Administración de servidores Linux/Windows, Proxmox, redes, pfSense, copias de seguridad y recuperación de datos.",
        "VPN con WireGuard/Tailscale y redundancia de conectividad con Starlink + fibra.",
        "Implementación de soluciones Open Source y desarrollo de integraciones vía API y automatizaciones.",
        "Modernización del Cartório Koerner con foco en continuidad operativa y el Provimento 213 del CNJ.",
      ],
    },
    {
      company: "DF Assistência Técnica LTDA",
      role: "Analista / Técnico Informático",
      period: "ene 2020 – may 2023",
      items: [
        "Soporte avanzado N2/N3 en entornos de red críticos.",
        "Gestión de tickets con SLA y continuidad operativa.",
        "Planificación y control de materiales técnicos de campo.",
      ],
      printItems: [
        "Soporte avanzado N2/N3 en entornos de red críticos, con gestión de tickets por SLA.",
        "Planificación y control de materiales técnicos de campo.",
      ],
    },
    {
      company: "Personnaliser Colchões",
      role: "Técnico de TI",
      period: "sept 2015 – sept 2019",
      items: [
        "Gestión integral de la infraestructura industrial durante cuatro años.",
        "Soporte a las áreas administrativa y de producción, incluido el mantenimiento de la red local.",
        "Garantía de disponibilidad continua de los sistemas de producción.",
      ],
      printItems: [
        "Gestión integral de la infraestructura industrial, soporte administrativo y de producción y mantenimiento de la red local.",
      ],
    },
  ],
  ui: {
    nav: {
      summary: "Resumen",
      projects: "Proyectos",
      experience: "Experiencia",
      skills: "Competencias",
      contact: "Contacto",
      sectionsLabel: "Secciones",
    },
    sections: {
      summary: "Resumen profesional",
      projects: "Proyectos",
      experience: "Experiencia profesional",
      contact: "Contacto",
      skills: "Competencias",
      languages: "Idiomas",
    },
    downloadPdf: "Descargar PDF",
    technicalDetails: "Detalles técnicos",
    preferredChannel: "Canal preferido: WhatsApp. Es posible que no se atiendan llamadas debido al volumen de spam.",
    footerContact: "Contacto y redes",
    footerVcard: "Guardar contacto (vCard)",
    languageLabel: "Idioma",
    print: { whatsappSuffix: "(WhatsApp)", stack: "Stack", qrAlt: "Código QR del currículum en línea" },
    project: {
      back: "Volver al currículum",
      eyebrow: "Proyecto",
      highlights: "Principales logros",
      technologies: "Tecnologías",
      details: "Detalles técnicos",
      publicNote: "Proyecto en producción y disponible públicamente.",
      internalNote: "Proyecto interno, sin acceso público. Se pueden presentar más detalles en una entrevista.",
      next: "Siguiente",
    },
    links: {
      whatsapp: "Canal de contacto preferido",
      resume: "Currículum",
      resumeDescription: "Experiencia, competencias y versión en PDF",
      projects: "Proyectos",
      projectsDescription: "Sitio web de Koerner, Notificación Digital, IntraCart y DocNexus",
      linkedinDescription: "Perfil profesional",
      githubDescription: "Código y repositorios públicos",
      email: "Correo electrónico",
      saveContact: "Guardar contacto",
      saveContactDescription: "Descargar tarjeta de presentación (vCard)",
      qrAlt: "Código QR de esta página",
    },
    consent: {
      text: "Este sitio usa Google Analytics para entender las visitas y mejorar la experiencia. Puede aceptar o continuar sin métricas.",
      accept: "Aceptar",
      decline: "Rechazar",
      label: "Preferencias de privacidad",
    },
  },
};

export default es;
