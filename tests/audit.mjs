import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PREVIEW_PORT = 4399;
const PREVIEW_ORIGIN = `http://127.0.0.1:${PREVIEW_PORT}`;

const EXPECTED_PUBLIC_ROUTES = [
  '/',
  '/your-business',
  '/yourself',
  '/methode',
  '/etudes-de-cas',
  '/etudes-de-cas/atelier-maison-verre-structuration-ctb',
  '/a-propos',
  '/blog',
  '/blog/solitude-dirigeant-bras-droit',
  '/blog/clarifier-son-cap-avant-d-accelerer',
  '/blog/personal-branding-dirigeant-alignement',
  '/blog/eviter-silos-croissance-organisation',
  '/blog/legitimite-reconnaitre-chemin-parcouru',
  '/contact',
];

const INTERNAL_ONLY_ROUTES = ['/design-system'];
const ALL_ROUTES = [...EXPECTED_PUBLIC_ROUTES, ...INTERNAL_ONLY_ROUTES];

function routeToFile(route) {
  return route === '/'
    ? path.join(DIST, 'index.html')
    : path.join(DIST, route.replace(/^\//, ''), 'index.html');
}

function readRouteHtml(route) {
  return fs.readFileSync(routeToFile(route), 'utf8');
}

function extractAttr(tag, name) {
  const re = new RegExp(`\\b${name}=["']([^"']*)["']`, 'i');
  const match = tag.match(re);
  return match ? match[1] : null;
}

function collectIds(html) {
  const ids = new Set();
  for (const m of html.matchAll(/\bid=["']([^"']+)["']/g)) {
    ids.add(m[1]);
  }
  return ids;
}

describe('Site-Bloom — Harnais de tests SEO, Performance & Intégrité', () => {
  it('génère toutes les pages statiques attendues et les fichiers SEO racine', () => {
    assert.ok(fs.existsSync(DIST), 'Le dossier dist/ doit exister (lancer npm run build)');
    for (const route of ALL_ROUTES) {
      assert.ok(fs.existsSync(routeToFile(route)), `Fichier manquant pour la route ${route}`);
    }
    for (const staticFile of ['robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'favicon.svg']) {
      assert.ok(fs.existsSync(path.join(DIST, staticFile)), `Fichier racine manquant : ${staticFile}`);
    }
  });

  it('respecte les règles SEO on-page (title, description, H1 unique, canonical, OpenGraph, JSON-LD)', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route);

      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(titleMatch && titleMatch[1].trim().length >= 10, `${route} : <title> manquant ou trop court`);
      assert.ok(titleMatch[1].trim().length <= 90, `${route} : <title> trop long (${titleMatch[1].length} car.)`);

      const descTag = html.match(/<meta\s+[^>]*name=["']description["'][^>]*>/i);
      assert.ok(descTag, `${route} : meta description manquante`);
      const desc = extractAttr(descTag[0], 'content') ?? '';
      assert.ok(desc.length >= 40 && desc.length <= 180, `${route} : meta description hors gabarit (${desc.length} car.)`);

      const h1Matches = html.match(/<h1\b[^>]*>/gi) ?? [];
      assert.equal(h1Matches.length, 1, `${route} : doit contenir exactement 1 <h1> (trouvé ${h1Matches.length})`);

      assert.match(html, /<link\s+[^>]*rel=["']canonical["'][^>]*>/i, `${route} : balise canonical manquante`);
      assert.match(html, /property=["']og:title["']/i, `${route} : og:title manquant`);
      assert.match(html, /property=["']og:description["']/i, `${route} : og:description manquant`);

      const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      assert.ok(ldBlocks.length >= 1, `${route} : aucun JSON-LD trouvé`);
      const types = ldBlocks.map((m) => {
        const parsed = JSON.parse(m[1]);
        assert.equal(parsed['@context'], 'https://schema.org', `${route} : @context JSON-LD invalide`);
        return parsed['@type'];
      });

      assert.ok(types.includes('Organization'), `${route} : JSON-LD Organization manquant`);
      if (route === '/') {
        assert.ok(types.includes('WebSite'), '/ : JSON-LD WebSite manquant');
        assert.ok(types.includes('FAQPage'), '/ : JSON-LD FAQPage manquant');
      }
      if (route.startsWith('/blog/') && route !== '/blog') {
        assert.ok(types.includes('BlogPosting'), `${route} : JSON-LD BlogPosting manquant`);
        assert.ok(types.includes('BreadcrumbList'), `${route} : JSON-LD BreadcrumbList manquant`);
      }
      if (route.startsWith('/etudes-de-cas/') && route !== '/etudes-de-cas') {
        assert.ok(types.includes('Article'), `${route} : JSON-LD Article manquant`);
        assert.ok(types.includes('BreadcrumbList'), `${route} : JSON-LD BreadcrumbList manquant`);
      }
    }
  });

  it('exclut correctement /design-system de l’indexation et du sitemap', () => {
    const dsHtml = readRouteHtml('/design-system');
    assert.match(dsHtml, /name=["']robots["'][^>]*content=["']noindex,\s*nofollow["']/i);

    const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
    assert.match(robots, /Disallow:\s*\/design-system/i);
    assert.match(robots, /Sitemap:\s*https?:\/\/.+\/sitemap-index\.xml/i);

    const sitemap = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
    assert.ok(!sitemap.includes('/design-system'), 'sitemap-0.xml ne doit pas contenir /design-system');
    for (const pubRoute of EXPECTED_PUBLIC_ROUTES) {
      const expectedSuffix = pubRoute === '/' ? '/' : pubRoute;
      assert.ok(sitemap.includes(expectedSuffix), `Route publique absente du sitemap : ${pubRoute}`);
    }
  });

  it('ne contient aucun lien interne cassé ni aucune ancre orpheline', () => {
    const idsByRoute = new Map(ALL_ROUTES.map((r) => [r, collectIds(readRouteHtml(r))]));

    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route);
      for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)) {
        const href = m[1];
        if (
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:')
        ) {
          continue;
        }

        const [rawPath, hash] = href.split('#');
        const targetRoute = rawPath === '' ? route : rawPath.replace(/\/+$/, '') || '/';

        if (targetRoute.startsWith('/_astro/') || /\.[a-z0-9]+$/i.test(targetRoute)) {
          assert.ok(
            fs.existsSync(path.join(DIST, targetRoute.replace(/^\//, ''))),
            `${route} : asset introuvable ${href}`
          );
          continue;
        }

        assert.ok(idsByRoute.has(targetRoute), `${route} : lien interne cassé vers "${href}"`);
        if (hash) {
          const targetIds = idsByRoute.get(targetRoute);
          assert.ok(
            targetIds.has(hash),
            `${route} : ancre "#${hash}" introuvable sur "${targetRoute}" (lien "${href}")`
          );
        }
      }
    }
  });

  it('respecte le budget performance (zéro Google Fonts externe, JS < 25 Ko, images WebP + width/height/alt)', () => {
    const astroDir = path.join(DIST, '_astro');
    const files = fs.readdirSync(astroDir);

    const jsFiles = files.filter((f) => f.endsWith('.js'));
    const totalJsBytes = jsFiles.reduce((sum, f) => sum + fs.statSync(path.join(astroDir, f)).size, 0);
    assert.ok(
      totalJsBytes < 25 * 1024,
      `Budget JS dépassé : ${(totalJsBytes / 1024).toFixed(1)} Ko (limite 25 Ko)`
    );

    const woff2Files = files.filter((f) => f.endsWith('.woff2'));
    assert.ok(woff2Files.length >= 4, 'Polices .woff2 auto-hébergées manquantes dans dist/_astro');

    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route);
      assert.ok(!html.includes('fonts.googleapis.com'), `${route} : requête externe Google Fonts détectée`);
      assert.ok(!html.includes('fonts.gstatic.com'), `${route} : requête externe fonts.gstatic.com détectée`);

      for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
        const tag = m[0];
        const alt = extractAttr(tag, 'alt');
        const width = extractAttr(tag, 'width');
        const height = extractAttr(tag, 'height');
        const src = extractAttr(tag, 'src') ?? '';
        assert.ok(alt && alt.trim().length > 0, `${route} : <img> sans attribut alt (${src})`);
        assert.ok(width && height, `${route} : <img> sans width/height explicites (risque CLS) (${src})`);
        assert.match(src, /\.(webp|avif|svg)$/i, `${route} : image non optimisée (${src})`);
      }
    }
  });

  describe('Smoke test HTTP live (astro preview)', () => {
    let server;

    before(async () => {
      server = spawn('npx', ['astro', 'preview', '--port', String(PREVIEW_PORT), '--host', '127.0.0.1'], {
        cwd: ROOT,
        stdio: 'ignore',
      });

      const deadline = Date.now() + 10000;
      while (Date.now() < deadline) {
        try {
          const res = await fetch(`${PREVIEW_ORIGIN}/`);
          if (res.ok) return;
        } catch {
          // wait for server
        }
        await new Promise((r) => setTimeout(r, 150));
      }
      throw new Error('astro preview n’a pas démarré dans le délai imparti');
    });

    after(() => {
      if (server && !server.killed) {
        server.kill('SIGTERM');
      }
    });

    it('sert toutes les routes HTML et fichiers SEO en HTTP 200 avec un TTFB rapide', async () => {
      const urls = [...ALL_ROUTES, '/robots.txt', '/sitemap-index.xml', '/sitemap-0.xml', '/favicon.svg'];
      for (const u of urls) {
        const start = performance.now();
        const res = await fetch(`${PREVIEW_ORIGIN}${u}`);
        const elapsedMs = performance.now() - start;
        assert.equal(res.status, 200, `HTTP ${res.status} inattendu sur ${u}`);
        assert.ok(elapsedMs < 500, `Réponse lente sur ${u} (${elapsedMs.toFixed(1)} ms)`);
      }
    });
  });
});
