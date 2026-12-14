import type { Dictionary } from './fr';

export const en: Record<keyof Dictionary, unknown> = {
  lang: 'en',
  locale: 'en_US',
  nav: {
    home: 'Home',
    method: 'CTB Method',
    caseStudies: 'Case Studies',
    blog: 'Journal',
    designSystem: 'Design System',
    cta: 'Get in touch',
    skipToContent: 'Skip to main content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  footer: {
    tagline: 'Strategic consulting & leadership advisory — your business, yourself.',
    navigation: 'Navigation',
    territories: 'Territories',
    contact: 'Contact',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
  blog: {
    kicker: 'Journal & insights',
    title: 'Step back,',
    titleAccent: 'sharpen your decisions.',
    description:
      'Essays, frameworks, and field notes on business strategy, organization, and executive positioning.',
    readMore: 'Read article',
    readingTime: 'min read',
    backToList: 'All articles',
    publishedOn: 'Published on',
    relatedHeading: 'Continue reading',
  },
  caseStudies: {
    kicker: 'Case studies',
    title: 'Companies that',
    titleAccent: 'dare to bloom.',
    description:
      'How the CTB method — Clarify, Weave, Boost — turns ambiguity into clear, measurable momentum.',
    readMore: 'View case study',
    backToList: 'All case studies',
    client: 'Client',
    sector: 'Sector',
    territory: 'Territory',
    duration: 'Duration',
    keyResults: 'Key outcomes',
  },
};
