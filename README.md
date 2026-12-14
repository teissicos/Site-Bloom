# Site-Bloom

Site vitrine officiel de **BLOOM** (*your business, yourself* — Conseil stratégique & accompagnement), conçu pour un **SEO optimal** et un **affichage ultra-rapide**.

## Stack technique

- **Astro 7** (rendu 100 % statique SSG, zéro JS runtime par défaut, Astro View Transitions & prefetch au survol)
- **Tailwind CSS v4** (`@tailwindcss/vite`, tokens dans `src/styles/tokens.css`)
- **Polices auto-hébergées** via `@fontsource` (`DM Sans Variable`, `Cormorant Garamond`, `Fraunces Variable`, `Pinyon Script`) — zéro requête externe Google Fonts
- **Contenu Git / MDX** via Astro Content Collections (`src/content/blog/` et `src/content/etudes-de-cas/`) avec validation Zod au build
- **SEO natif** : composant `SeoHead` centralisé (canonical, OpenGraph, `hreflang`, JSON-LD `Organization` / `WebSite` / `BlogPosting` / `Article` / `BreadcrumbList`), `sitemap-index.xml` automatique, `robots.txt`
- **i18n prêt** : français par défaut sans préfixe (`/`), anglais préparé sous `/en/...` (`src/i18n/`)

## Commandes

```bash
npm install
npm run dev      # Serveur local (http://localhost:4321)
npm run check    # Vérification TypeScript / Astro
npm run build    # Build statique de production dans dist/
npm run preview  # Prévisualisation du build statique
```

## Structure du projet

```text
src/
├── content.config.ts          # Schémas Zod (blog & études de cas)
├── content/
│   ├── blog/                  # Articles SEO (.mdx)
│   └── etudes-de-cas/         # Études de cas (.mdx)
├── data/
│   └── brand.ts               # Source de vérité marque BLOOM (sync Design-system)
├── styles/
│   ├── tokens.css             # Tokens Deep Winter & typographie (@theme Tailwind v4)
│   └── global.css             # Styles de base, prose MDX & reveal GPU
├── i18n/
│   ├── fr.ts                  # Textes d'interface FR
│   ├── en.ts                  # Squelette EN prêt à activer
│   └── index.ts               # Helpers de langue & formatage de dates
├── components/
│   ├── brand/                 # BloomLogo.astro, FruitMark.astro (SVG 0-JS)
│   ├── seo/                   # SeoHead.astro (meta + JSON-LD)
│   ├── ui/                    # Section, Container, Button, Badge, Callout, Card, KeyMetrics, PatternBand, EditorialHeading
│   └── sections/              # Header.astro, Footer.astro
├── layouts/
│   ├── BaseLayout.astro       # Squelette HTML + polices + transitions + reveal
│   └── EditorialLayout.astro  # Gabarit articles de blog & études de cas
└── pages/
    ├── index.astro            # Accueil vitrine
    ├── blog/                  # Liste & articles dynamiques
    ├── etudes-de-cas/         # Liste & études de cas dynamiques
    └── design-system.astro    # Catalogue vivant du Design System (noindex)
```

## Ajouter du contenu dans Git

- **Nouvel article de blog** : créer un fichier `.mdx` dans `src/content/blog/` (voir les exemples existants).
- **Nouvelle étude de cas** : créer un fichier `.mdx` dans `src/content/etudes-de-cas/`.
- Les composants `<Callout />` et `<KeyMetrics />` sont directement importables dans vos fichiers `.mdx`.

## Déploiement recommandé

Hébergement statique Edge (**Cloudflare Pages** ou **Vercel**) :
- Build command : `npm run build`
- Output directory : `dist`
- Variable d'environnement optionnelle : `SITE_URL=https://votre-domaine.fr`
