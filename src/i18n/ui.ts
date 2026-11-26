/**
 * Shared UI dictionary shape. Each locale in `src/i18n/dictionaries/<code>.ts`
 * must implement this exact interface, so TypeScript guarantees every string
 * exists in every language.
 */
export interface UI {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    treatments: string;
    process: string;
    why: string;
    blog: string;
    contact: string;
    cta: string;
  };
  a11y: {
    themeToggle: string;
    language: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    slideTag: string;
  };
  treatments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    viewDetails: string;
    close: string;
    included: string;
    tagSoon: string;
  };
  journey: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    suffix: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readMore: string;
    readTime: string;
    viewAll: string;
    featured: string;
    backToBlog: string;
    toc: string;
    share: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    responseNote: string;
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      vertical: string;
      verticalDental: string;
      verticalEye: string;
      verticalGeneral: string;
      language: string;
      languagePlaceholder: string;
      notes: string;
      notesPlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      successCta: string;
      errorTitle: string;
      errorBody: string;
      required: string;
      phoneInvalid: string;
    };
    channels: {
      whatsapp: string;
      email: string;
      phone: string;
      location: string;
    };
  };
  footer: {
    tagline: string;
    navTitle: string;
    treatmentsTitle: string;
    legalTitle: string;
    privacy: string;
    terms: string;
    cookies: string;
    rights: string;
    disclaimer: string;
    madeIn: string;
  };
  whatsapp: {
    tooltip: string;
    message: string;
    online: string;
  };
  languageNames: {
    tr: string;
    en: string;
  };
  categories: {
    dental: string;
    eye: string;
    travel: string;
  };
}
