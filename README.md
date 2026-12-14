# Site-Bloom

Site vitrine officiel de **BLOOM** (*your business, yourself* — Conseil stratégique 360° & accompagnement dirigeants), alliant l'identité **Deep Winter / Club plus rond** (`teissicos/Design-system`), une architecture UX orientée conversion et un rendu statique ultra-rapide optimisé SEO.

## Stack technique

- **Astro 7** (rendu 100 % statique SSG, zéro JS runtime de framework, Astro View Transitions, prefetch au survol, optimisation images `astro:assets` en WebP/AVIF)
- **Tailwind CSS v4** (`@tailwindcss/vite`, tokens dans `src/styles/tokens.css`)
- **Polices auto-hébergées** via `@fontsource` (`DM Sans Variable`, `Cormorant Garamond`, `Fraunces Variable`, `Pinyon Script`)
- **Contenu Git / MDX** via Astro Content Collections (`src/content/blog/` et `src/content/etudes-de-cas/`) validé par Zod au build
- **SEO natif** : composant `SeoHead` (canonical, OpenGraph, `hreflang`, JSON-LD `Organization`, `WebSite`, `FAQPage`, `BlogPosting`, `Article`, `BreadcrumbList`), `sitemap-index.xml` automatique, `robots.txt`
- **i18n prêt** : français par défaut (`/`), anglais préparé sous `/en/...` (`src/i18n/`)

## Pages livrées

- `/` — Accueil Dual-Doorway (*Your Business* / *Yourself*), bandeau crédibilité, conviction, 2 univers, méthode CTB, 6 Signatures BLOOM, études de cas, FAQ accordéon (`FAQPage` JSON-LD) et BLOOM LE CLUB
- `/your-business` — Conseil stratégique 360°, 4 piliers, périmètre clair, 3 formats (*The Pit Stop*, *The Bloom Project*, *The Bloom Partnership*)
- `/yourself` — Personal Branding, Posture & Coaching, cadre clair
- `/methode` — Méthode CTB (*Clarifier · Tisser · Booster*) avec sélecteur de lentille interactif (*Vue globale* / *Your Business* / *Yourself*)
- `/etudes-de-cas` & `/etudes-de-cas/[slug]` — Études de cas MDX avec métriques clés
- `/a-propos` — Charline Teissier Blanche & triptyque identitaire Olive / Cherry / BLOOM
- `/blog` & `/blog/[slug]` — **BLOOM LE CLUB** : 5 articles SEO MDX, filtres par thématique, Bento 4×2 des 7 rubriques + `@bloom_leclub`
- `/contact` — Conversion à 2 vitesses (réservation créneau visio 30 min + formulaire qualifié)
- `/design-system` — Catalogue vivant du Design System (`noindex`, exclu du sitemap)

## Commandes

```bash
npm install
npm run dev      # Serveur local (http://localhost:4321)
npm run check    # Vérification TypeScript / Astro
npm run build    # Build statique de production dans dist/
npm run preview  # Prévisualisation du build statique
```
