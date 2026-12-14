export const fr = {
  lang: 'fr',
  locale: 'fr_FR',
  nav: {
    home: 'Accueil',
    method: 'Méthode CTB',
    caseStudies: 'Études de cas',
    blog: 'Blog',
    designSystem: 'Design System',
    cta: 'Échanger',
    skipToContent: 'Aller au contenu principal',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
  },
  footer: {
    tagline: 'Conseil stratégique & accompagnement — your business, yourself.',
    navigation: 'Navigation',
    territories: 'Territoires',
    contact: 'Contact',
    rights: 'Tous droits réservés.',
    backToTop: 'Haut de page',
  },
  blog: {
    kicker: 'Journal & réflexions',
    title: 'Prendre de la hauteur,',
    titleAccent: 'nourrir les décisions.',
    description:
      'Analyses, méthodes et retours de terrain autour de la stratégie d’entreprise, de la structuration et de la posture dirigeant.',
    readMore: 'Lire l’article',
    readingTime: 'min de lecture',
    backToList: 'Tous les articles',
    publishedOn: 'Publié le',
    relatedHeading: 'Poursuivre la lecture',
  },
  caseStudies: {
    kicker: 'Études de cas',
    title: 'Des entreprises qui',
    titleAccent: 'osent éclore.',
    description:
      'Comment la méthode CTB — Clarifier, Tisser, Booster — transforme un cap flou en trajectoire structurée et mesurable.',
    readMore: 'Découvrir le cas',
    backToList: 'Toutes les études de cas',
    client: 'Client',
    sector: 'Secteur',
    territory: 'Territoire',
    duration: 'Durée',
    keyResults: 'Résultats clés',
  },
} as const;

export type Dictionary = typeof fr;
