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
  tagline: 'Conseil stratégique & accompagnement dirigeants',
  defaultTitle: 'BLOOM — Conseil stratégique 360° & Personal Branding dirigeants',
  defaultDescription:
    'BLOOM accompagne les entreprises (Your Business) et leurs dirigeants (Yourself) avec la méthode CTB : Clarifier, Tisser, Booster.',
  email: 'bonjour@bloom-conseil.fr',
  instagram: 'https://www.instagram.com/bloom_leclub/',
  instagramHandle: 'bloom_leclub',
  reassurance: 'Réponse sous 24h • Sans engagement',
} as const;

export const CREDIBILITY_METRICS = [
  { value: '+15 ans', label: 'en marketing & commerce', tone: 'cerise' as const },
  { value: '+10 ans', label: 'à des postes de direction', tone: 'emeraude' as const },
  { value: '+3 ans', label: 'à la direction générale d’entreprise', tone: 'cerise' as const },
];

export const BRAND_COLORS: BrandColor[] = [
  {
    id: 'cerise-noire',
    name: 'Cerise noire',
    token: '--color-cerise',
    hex: '#720D35',
    rgb: '114, 13, 53',
    role: 'principale',
    mood: 'Profondeur & stature',
    usage: 'Couleur d’ancrage statutaire, territoire Yourself / Cherry, titres et fonds profonds.',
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
    usage: 'Territoire Your Business / Olive, italiques éditoriaux, damiers et rayures de marque.',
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
    usage: 'Accents lumineux sur Cerise noire, fruit Olive lumineux et touches délicates.',
  },
  {
    id: 'citron-givre',
    name: 'Citron givré',
    token: '--color-citron-givre',
    hex: '#F2E66D',
    rgb: '242, 230, 109',
    role: 'annexe',
    mood: 'Optimisme & élan',
    usage: 'CTA sur fond sombre, blocs « Grande Idée / Promesse » et signatures solaires.',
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

export const BUSINESS_PILLARS = [
  {
    num: '01.',
    title: 'Stratégie & Développement',
    items: ['Vision & positionnement', 'Différenciation & modèle économique', 'Priorités de croissance'],
  },
  {
    num: '02.',
    title: 'Marque & Marketing',
    items: ['Plateforme de marque & identité', 'Stratégie marketing & communication', 'Expérience & fidélisation client'],
  },
  {
    num: '03.',
    title: 'Organisation & RH',
    items: ['Structuration & fonctions clés', 'Management & recrutement', 'Culture & conduite du changement'],
  },
  {
    num: '04.',
    title: 'Commerce & Performance',
    items: ['Stratégie commerciale & CA', 'Parcours & relation client', 'Pilotage financier & rentabilité'],
  },
];

export const BUSINESS_FORMATS = [
  {
    num: '01.',
    name: 'THE PIT STOP',
    subtitle: 'Diagnostic ponctuel',
    description:
      'Faire le point sur une problématique précise, trier les urgences et retrouver rapidement de la clarté.',
  },
  {
    num: '02.',
    name: 'THE BLOOM PROJECT',
    subtitle: 'Enjeu dédié',
    description:
      'Un accompagnement ciblé autour d’un cap clé, de la réflexion stratégique jusqu’au plan d’action priorisé.',
  },
  {
    num: '03.',
    name: 'THE BLOOM PARTNERSHIP',
    subtitle: 'Partenariat dans la durée',
    description:
      'Votre bras droit décisionnel pour sécuriser vos arbitrages et coordonner vos chantiers tout au long de l’année.',
  },
];

export const BLOOM_SIGNATURES = [
  {
    name: 'The Blooming File',
    frenchLabel: 'Portrait initial',
    description: 'Vos acquis et leviers clés posés dès le départ.',
    accent: 'emeraude' as const,
  },
  {
    name: 'The Cherry Note',
    frenchLabel: 'Note après séance',
    description: 'Décisions actées et prochain pas en quelques lignes.',
    accent: 'cerise' as const,
  },
  {
    name: "Look What You've Grown",
    frenchLabel: 'Suivi des avancées',
    description: 'Mesurer vos progrès réels et ancrer votre confiance.',
    accent: 'emeraude' as const,
  },
  {
    name: 'The Blooming Portrait',
    frenchLabel: 'Bilan final',
    description: 'Une vue claire du chemin parcouru et du cap à tenir.',
    accent: 'cerise' as const,
  },
  {
    name: 'The Seed Book',
    frenchLabel: 'Carnet de réflexion',
    description: 'Un support concret pour vos déclics entre deux séances.',
    accent: 'emeraude' as const,
  },
  {
    name: 'A Little Something to Help You Bloom',
    frenchLabel: 'Attention dédiée',
    description: 'Une marque d’attention choisie pour accompagner un cap.',
    accent: 'cerise' as const,
  },
];

export const HOME_FAQ = [
  {
    id: 'temps',
    point: 'Alléger la charge mentale',
    question: '« Je manque de temps pour un accompagnement »',
    answer:
      'BLOOM est conçu pour trier vos priorités et alléger votre charge mentale — jamais pour vous ajouter des tâches opérationnelles.',
  },
  {
    id: 'budget',
    point: 'Formats progressifs',
    question: '« Quel budget prévoir ? »',
    answer:
      'Du diagnostic ponctuel (The Pit Stop) au partenariat dans la durée, chaque format est calibré sur mesure sans sur-accompagnement inutile.',
  },
  {
    id: 'posture',
    point: 'Pragmatisme & action',
    question: '« Je ne cherche pas de coaching personnel ni de thérapie »',
    answer:
      'Notre approche est concrète, orientée posture professionnelle, légitimité et décisions — zéro ésotérisme, zéro thérapie.',
  },
];

export const CLUB_RUBRICS = [
  {
    name: 'Cherry on Top',
    subtitle: 'Le détail qui change tout',
    description: 'Audace et singularité pour votre marque.',
    accent: 'cerise' as const,
  },
  {
    name: 'Olive You',
    subtitle: 'Stratégie durable',
    description: 'Vision, positionnement et cohérence.',
    accent: 'emeraude' as const,
  },
  {
    name: 'Seed Your Growth',
    subtitle: 'Actions concrètes',
    description: 'Questions stratégiques à activer dès maintenant.',
    accent: 'emeraude' as const,
  },
  {
    name: 'The Pit Stop',
    subtitle: 'Prendre du recul',
    description: 'Vérifier votre cap avant d’accélérer.',
    accent: 'citron' as const,
  },
  {
    name: "Look What You've Grown",
    subtitle: 'Célébrer vos avancées',
    description: 'Mesurer le chemin déjà parcouru.',
    accent: 'cerise' as const,
  },
  {
    name: 'A Little Ego Boost',
    subtitle: 'Reconnaître sa valeur',
    description: 'Muscler votre légitimité professionnelle.',
    accent: 'cerise' as const,
  },
  {
    name: 'The Blooming People',
    subtitle: 'Regards de dirigeants',
    description: 'Convictions et déclics d’entrepreneurs.',
    accent: 'emeraude' as const,
  },
];

export interface CTBStep {
  id: 'clarifier' | 'tisser' | 'booster';
  letter: 'C' | 'T' | 'B';
  num: '01' | '02' | '03';
  kicker: string;
  verb: string;
  sub: string;
  shortSub: string;
  metaphor: string;
  headline: string;
  summary: string;
  business: string;
  yourself: string;
  accentColor: string;
}

export const CTB_STEPS: CTBStep[] = [
  {
    id: 'clarifier',
    letter: 'C',
    num: '01',
    kicker: 'Clarifier · Comprendre',
    verb: 'CLARIFIER',
    sub: 'Comprendre & Reconnaître',
    shortSub: 'Reconnaître',
    metaphor: 'La graine et le terrain existant.',
    headline: 'Faire le point pour y voir clair.',
    summary:
      'Sortir du brouillard, identifier vos forces, vos fragilités et vos objectifs prioritaires.',
    business:
      'Diagnostic 360° de votre modèle, marque, organisation et commerce pour isoler les vrais enjeux.',
    yourself:
      'Mise en lumière de votre parcours, vos forces distinctives et vos leviers de posture.',
    accentColor: '#00745F',
  },
  {
    id: 'tisser',
    letter: 'T',
    num: '02',
    kicker: 'Tisser · Relier',
    verb: 'TISSER',
    sub: 'Relier & Révéler',
    shortSub: 'Révéler',
    metaphor: 'Les racines qui relient l’ensemble.',
    headline: 'Construire une vision d’ensemble.',
    summary:
      'Connecter vos dimensions business et humaines pour bâtir une toile stratégique cohérente.',
    business:
      'Aligner vision dirigeant, marque, marketing, organisation d’équipe et priorités commerciales.',
    yourself: 'Relier votre récit professionnel, votre signature personnelle et votre leadership.',
    accentColor: '#720D35',
  },
  {
    id: 'booster',
    letter: 'B',
    num: '03',
    kicker: 'Booster · Impulser',
    verb: 'BOOSTER',
    sub: 'Impulser & Oser',
    shortSub: 'Propulser',
    metaphor: 'L’éclosion en mouvement durable.',
    headline: 'Donner l’élan pour oser et avancer.',
    summary:
      'Prioriser sans s’éparpiller, décider concrètement et renforcer la confiance pour oser davantage.',
    business: 'Feuille de route claire, arbitrages assumés et coordination fluide avec vos équipes.',
    yourself: 'Passage à l’action concret, posture affirmée et recul continu sur vos avancées.',
    accentColor: '#D42F70',
  },
];
