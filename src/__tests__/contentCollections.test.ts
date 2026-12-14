import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const contentRoot = path.resolve(__dirname, '../content');
const blogDir = path.join(contentRoot, 'blog');
const caseStudiesDir = path.join(contentRoot, 'etudes-de-cas');

function extractFrontmatter(raw: string): Record<string, unknown> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    throw new Error('Missing YAML frontmatter block');
  }
  const block = match[1];
  const result: Record<string, unknown> = {};
  const lines = block.split(/\r?\n/);

  let currentArrayKey: string | null = null;
  let currentObjects: Array<Record<string, string>> = [];

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    // Handle nested list of objects (e.g. metrics)
    if (currentArrayKey && /^\s+-\s+/.test(line)) {
      const pair = line.replace(/^\s+-\s+/, '');
      const [k, ...rest] = pair.split(':');
      currentObjects.push({ [k.trim()]: stripQuotes(rest.join(':').trim()) });
      result[currentArrayKey] = currentObjects;
      continue;
    }
    if (currentArrayKey && /^\s{4,}[a-zA-Z0-9_]+\s*:/.test(line) && currentObjects.length > 0) {
      const [k, ...rest] = line.trim().split(':');
      currentObjects[currentObjects.length - 1][k.trim()] = stripQuotes(rest.join(':').trim());
      continue;
    }

    currentArrayKey = null;
    currentObjects = [];

    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const rawVal = line.slice(idx + 1).trim();

    if (rawVal === '') {
      currentArrayKey = key;
      currentObjects = [];
      result[key] = currentObjects;
    } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      const inner = rawVal.slice(1, -1).trim();
      result[key] = inner
        ? inner.split(',').map((item) => stripQuotes(item.trim()))
        : [];
    } else if (rawVal === 'true' || rawVal === 'false') {
      result[key] = rawVal === 'true';
    } else if (/^\d+$/.test(rawVal)) {
      result[key] = Number(rawVal);
    } else {
      result[key] = stripQuotes(rawVal);
    }
  }

  return result;
}

function stripQuotes(val: string): string {
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

describe('MDX content collections schema validation', () => {
  const validCategories = new Set([
    'Stratégie & Business',
    'Personal Branding & Posture',
    'Vie de dirigeant',
  ]);
  const validTerritories = new Set(['Your Business', 'Yourself', 'Your Business & Yourself']);

  it('validates all blog MDX articles against Astro content.config.ts constraints', () => {
    const files = fs.readdirSync(blogDir).filter((f) => /\.mdx?$/.test(f));
    expect(files.length).toBeGreaterThanOrEqual(5);

    for (const file of files) {
      const raw = fs.readFileSync(path.join(blogDir, file), 'utf-8');
      const fm = extractFrontmatter(raw);

      expect(typeof fm.title, `${file}: title`).toBe('string');
      expect((fm.title as string).length, `${file}: title length`).toBeGreaterThanOrEqual(10);
      expect((fm.title as string).length, `${file}: title length`).toBeLessThanOrEqual(120);

      expect(typeof fm.description, `${file}: description`).toBe('string');
      expect((fm.description as string).length, `${file}: description length`).toBeGreaterThanOrEqual(40);
      expect((fm.description as string).length, `${file}: description length`).toBeLessThanOrEqual(175);

      expect(Number.isNaN(Date.parse(String(fm.publishedAt))), `${file}: publishedAt`).toBe(false);
      expect(validCategories.has(String(fm.category)), `${file}: category ${fm.category}`).toBe(true);

      if (fm.accent !== undefined) {
        expect(['emeraude', 'cerise']).toContain(fm.accent);
      }
      if (fm.readingTime !== undefined) {
        expect(Number(fm.readingTime)).toBeGreaterThan(0);
      }
      if (fm.lang !== undefined) {
        expect(['fr', 'en']).toContain(fm.lang);
      }
    }
  });

  it('validates all etudes-de-cas MDX entries against Astro content.config.ts constraints', () => {
    const files = fs.readdirSync(caseStudiesDir).filter((f) => /\.mdx?$/.test(f));
    expect(files.length).toBeGreaterThanOrEqual(1);

    for (const file of files) {
      const raw = fs.readFileSync(path.join(caseStudiesDir, file), 'utf-8');
      const fm = extractFrontmatter(raw);

      expect((fm.title as string).length).toBeGreaterThanOrEqual(10);
      expect((fm.title as string).length).toBeLessThanOrEqual(120);
      expect((fm.description as string).length).toBeGreaterThanOrEqual(40);
      expect((fm.description as string).length).toBeLessThanOrEqual(175);
      expect(Number.isNaN(Date.parse(String(fm.publishedAt)))).toBe(false);
      expect(typeof fm.client).toBe('string');
      expect(typeof fm.sector).toBe('string');
      expect(validTerritories.has(String(fm.territory))).toBe(true);
      expect(typeof fm.duration).toBe('string');

      const metrics = fm.metrics as Array<Record<string, string>>;
      expect(Array.isArray(metrics)).toBe(true);
      expect(metrics.length).toBeGreaterThanOrEqual(1);
      expect(metrics.length).toBeLessThanOrEqual(3);
      for (const m of metrics) {
        expect(m.value).toBeTruthy();
        expect(m.label).toBeTruthy();
      }
    }
  });
});
