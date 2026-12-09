export type Project = {
  slug: string;
  name: string;
  tagline: string;
  context: string;
  role: string;
  /** Search-result title (≈60 chars) and description (≈140–160 chars). */
  seoTitle: string;
  seoDescription: string;
  status?: string;
  /** Public addresses that may be shared; absent for internal projects. */
  links?: readonly { label: string; href: string }[];
  stack: readonly string[];
  highlights: readonly string[];
  printHighlights: readonly string[];
  sections: readonly { title: string; items: readonly string[] }[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  items: readonly string[];
  printItems: readonly string[];
};

/** Everything on the site that changes with the language. Every locale file must satisfy this type. */
export type Content = {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
    linksTitle: string;
    linksDescription: string;
    projectTitleSuffix: string;
  };
  role: string;
  /** Plain job title for structured data and image cards (no separators). */
  jobTitle: string;
  location: string;
  summary: string;
  differentials: readonly { label: string; value: string }[];
  skills: readonly { title: string; items: readonly string[] }[];
  languages: readonly { name: string; level: string }[];
  projects: readonly Project[];
  experiences: readonly Experience[];
  ui: {
    nav: { summary: string; projects: string; experience: string; skills: string; contact: string; sectionsLabel: string };
    sections: { summary: string; projects: string; experience: string; contact: string; skills: string; languages: string };
    downloadPdf: string;
    technicalDetails: string;
    preferredChannel: string;
    footerContact: string;
    footerVcard: string;
    languageLabel: string;
    print: { whatsappSuffix: string; stack: string; qrAlt: string };
    project: {
      back: string;
      eyebrow: string;
      highlights: string;
      technologies: string;
      details: string;
      publicNote: string;
      internalNote: string;
      next: string;
    };
    links: {
      whatsapp: string;
      resume: string;
      resumeDescription: string;
      projects: string;
      projectsDescription: string;
      linkedinDescription: string;
      githubDescription: string;
      email: string;
      saveContact: string;
      saveContactDescription: string;
      qrAlt: string;
    };
    consent: { text: string; accept: string; decline: string; label: string };
  };
};
