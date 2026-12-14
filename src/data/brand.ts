export type ColorRole = 'principale' | 'annexe' | 'reserve';

export interface BrandColor {
  id: string;
  name: string;
  token: string;
  hex: string;
  rgb: string;
  role: ColorRole;
  mood: string;
  usage: string;
}

export const SITE_META = {
  brandName: 'BLOOM',
  baseline: 'your business, yourself',
  founder: 'Charline Teissier Blanche',
  tagline: 'Conseil stratégique & accompagnement',
  defaultTitle: 'BLOOM — Conseil stratégique & accompagnement · your business, yourself',
  defaultDescription:
    'BLOOM accompagne les entreprises et leurs dirigeants à clarifier leur cap, tisser une vision transversale et booster leur développement durable.',
  email: 'bonjour@bloom-conseil.fr',
  linkedin: 'https://www.linkedin.com',
  instagram: 'https://www.instagram.com/bloom_leclub',
  instagramHandle: 'bloom_leclub',
} as const;

export const BRAND_COLORS: BrandColor[] = [
  {
    id: 'cerise-noire',
    name: 'Cerise noire',
    token: '--color-cerise',
    hex: '#720D35',
    rgb: '114, 13, 53',
    role: 'principale',
    mood: 'Profondeur & stature',
    usage: 'Couleur d’ancrage statutaire, couvertures éditoriales, titres principaux et fonds profonds.',
  },
  {
    id: 'bleu-saphir',
    name: 'Bleu saphir',
    token: '--color-saphir',
    hex: '#163D8C',
    rgb: '22, 61, 140',
    role: 'principale',
    mood: 'Clarté & stratégie',
    usage: 'Publications affirmées, encres de contraste et respiration froide Deep Winter.',
  },
  {
    id: 'emeraude',
    name: 'Émeraude',
    token: '--color-emeraude',
    hex: '#00745F',
    rgb: '0, 116, 95',
    role: 'principale',
    mood: 'Ancrage & vitalité',
    usage: 'Mots clés italiques éditoriaux, univers Olive, damiers et rayures de marque.',
  },
  {
    id: 'framboise',
    name: 'Framboise',
    token: '--color-framboise',
    hex: '#D42F70',
    rgb: '212, 47, 112',
    role: 'principale',
    mood: 'Audace & énergie',
    usage: 'Énergie Cherry, touches rétro-girly assumées, accents dynamiques et fruits contrastés.',
  },
  {
    id: 'prune-royale',
    name: 'Prune royale',
    token: '--color-prune',
    hex: '#512A72',
    rgb: '81, 42, 114',
    role: 'annexe',
    mood: 'Élégance singulière',
    usage: 'Supports premium, écrin idéal pour les accents Rose givré et Citron givré.',
  },
  {
    id: 'petrole',
    name: 'Pétrole',
    token: '--color-petrole',
    hex: '#075B63',
    rgb: '7, 91, 99',
    role: 'annexe',
    mood: 'Force tranquille',
    usage: 'Compositions éditoriales calmes et associations avec Rose givré ou Citron givré.',
  },
  {
    id: 'rose-givre',
    name: 'Rose givré',
    token: '--color-rose-givre',
    hex: '#EBC7DE',
    rgb: '235, 199, 222',
    role: 'annexe',
    mood: 'Douceur rétro',
    usage: 'Fonds lumineux éditoriaux, fruit Olive lumineux sur Cerise noire et touches délicates.',
  },
  {
    id: 'citron-givre',
    name: 'Citron givré',
    token: '--color-citron-givre',
    hex: '#F2E66D',
    rgb: '242, 230, 109',
    role: 'annexe',
    mood: 'Optimisme & élan',
    usage: 'Blocs « Grande Idée » et « Promesse », signature sur fond sombre et accents solaires.',
  },
  {
    id: 'noir',
    name: 'Noir',
    token: '--color-noir',
    hex: '#111111',
    rgb: '17, 17, 17',
    role: 'reserve',
    mood: 'Réserve monochrome',
    usage: 'Impression une couleur et fond de secours à contraste maximal.',
  },
  {
    id: 'blanc',
    name: 'Blanc',
    token: '--color-blanc',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    role: 'reserve',
    mood: 'Respiration pure',
    usage: 'Fonds éditoriaux propres, déclinaisons en aplat et réserve de lisibilité.',
  },
];

export interface BusinessField {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyLever: string;
}

export const BUSINESS_FIELDS: BusinessField[] = [
  {
    id: 'strategie',
    number: '01',
    title: 'Stratégie & développement',
    summary: 'Vision, ambition, positionnement, modèle économique et évolution de l’activité.',
    keyLever: 'Fixer un cap lisible qui arbitre chaque décision opérationnelle.',
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Marketing & communication',
    summary: 'Différenciation, marque, expérience client, acquisition et fidélisation.',
    keyLever: 'Rendre visible ce qui fait déjà la singularité réelle de l’entreprise.',
  },
  {
    id: 'organisation',
    number: '03',
    title: 'Organisation & structuration',
    summary: 'Processus, priorités, organisation du travail et conduite du changement.',
    keyLever: 'Créer un cadre souple qui libère le temps dirigeant sans alourdir.',
  },
  {
    id: 'rh',
    number: '04',
    title: 'Ressources humaines & management',
    summary: 'Équipes, recrutement, fidélisation, culture et dynamique collective.',
    keyLever: 'Faire grandir la culture interne au rythme de l’ambition.',
  },
  {
    id: 'finance',
    number: '05',
    title: 'Finance & pilotage',
    summary: 'Indicateurs, budget, rentabilité, performance et aide à la décision.',
    keyLever: 'Piloter avec des repères simples pour oser investir au bon moment.',
  },
  {
    id: 'commerce',
    number: '06',
    title: 'Commerce & relation client',
    summary: 'Stratégie commerciale, développement du chiffre d’affaires et parcours client.',
    keyLever: 'Transformer la valeur perçue en croissance durable et fidèle.',
  },
];

export interface CTBStep {
  id: 'clarifier' | 'tisser' | 'booster';
  letter: 'C' | 'T' | 'B';
  kicker: string;
  verb: string;
  headline: string;
  description: string;
  cap: string;
  summaryLine: string;
  accentColor: string;
}

export const CTB_STEPS: CTBStep[] = [
  {
    id: 'clarifier',
    letter: 'C',
    kicker: 'Clarifier · Comprendre',
    verb: 'Clarifier',
    headline: 'Faire le point pour y voir clair.',
    description:
      'Poser les choses, comprendre la situation et identifier les forces, les fragilités, les enjeux et les ambitions. Sortir du brouillard, prendre de la hauteur et retrouver une vision claire.',
    cap: 'Savoir d’où l’on part et où l’on souhaite aller.',
    summaryLine: 'Clarifier pour savoir où aller.',
    accentColor: '#00745F',
  },
  {
    id: 'tisser',
    letter: 'T',
    kicker: 'Tisser · Relier',
    verb: 'Tisser',
    headline: 'Construire une vision d’ensemble.',
    description:
      'Mettre en relation les dimensions de l’entreprise, faire émerger les liens et identifier les leviers. Donner du sens aux décisions et bâtir une toile cohérente et stratégique.',
    cap: 'Relier les sujets plutôt que multiplier les actions isolées.',
    summaryLine: 'Tisser pour construire intelligemment.',
    accentColor: '#720D35',
  },
  {
    id: 'booster',
    letter: 'B',
    kicker: 'Booster · Mettre en mouvement',
    verb: 'Booster',
    headline: 'Donner l’élan pour oser et avancer.',
    description:
      'Définir les priorités, impulser leur mise en place et entretenir une dynamique de progression. Renforcer aussi la confiance, l’audace et la posture du dirigeant.',
    cap: 'Transformer la stratégie en mouvement, avec la personne.',
    summaryLine: 'Booster pour oser et avancer.',
    accentColor: '#D42F70',
  },
];
