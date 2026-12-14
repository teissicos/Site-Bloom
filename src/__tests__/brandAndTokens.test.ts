import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BLOOM_SIGNATURES,
  BRAND_COLORS,
  BUSINESS_FORMATS,
  BUSINESS_PILLARS,
  CLUB_RUBRICS,
  CREDIBILITY_METRICS,
  CTB_STEPS,
  HOME_FAQ,
  SITE_META,
} from '../data/brand';

const tokensCssPath = path.resolve(__dirname, '../styles/tokens.css');
const tokensCss = fs.readFileSync(tokensCssPath, 'utf-8');

function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function parseCssCustomProperties(css: string): Record<string, string> {
  const map: Record<string, string> = {};
  const regex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(css)) !== null) {
    map[match[1].trim()] = match[2].trim();
  }
  return map;
}

describe('Site-Bloom brand data & CSS tokens alignment', () => {
  it('keeps every BRAND_COLORS entry synchronized with src/styles/tokens.css', () => {
    const cssTokens = parseCssCustomProperties(tokensCss);
    expect(BRAND_COLORS).toHaveLength(10);

    for (const color of BRAND_COLORS) {
      expect(color.hex).toMatch(/^#[0-9A-F]{6}$/);
      expect(color.rgb).toBe(hexToRgbString(color.hex));
      expect(cssTokens[color.token], `Missing CSS token ${color.token}`).toBeDefined();
      expect(cssTokens[color.token].toUpperCase()).toBe(color.hex.toUpperCase());
    }
  });

  it('defines self-hosted editorial typography tokens in tokens.css', () => {
    const cssTokens = parseCssCustomProperties(tokensCss);
    expect(cssTokens['--font-serif']).toContain('Cormorant Garamond');
    expect(cssTokens['--font-sans']).toContain('DM Sans');
    expect(cssTokens['--font-display']).toContain('Fraunces');
    expect(cssTokens['--font-script']).toContain('Pinyon Script');
  });

  it('validates SITE_META, CTB_STEPS, pillars, formats, signatures, FAQ, and rubrics', () => {
    expect(SITE_META.brandName).toBe('BLOOM');
    expect(SITE_META.baseline).toBe('your business, yourself');
    expect(SITE_META.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(SITE_META.instagram).toMatch(/^https:\/\//);

    expect(CREDIBILITY_METRICS).toHaveLength(3);
    expect(BUSINESS_PILLARS).toHaveLength(4);
    expect(BUSINESS_FORMATS).toHaveLength(3);
    expect(BLOOM_SIGNATURES).toHaveLength(6);
    expect(HOME_FAQ).toHaveLength(3);
    expect(CLUB_RUBRICS).toHaveLength(7);

    expect(CTB_STEPS.map((s) => s.letter)).toEqual(['C', 'T', 'B']);
    expect(CTB_STEPS.map((s) => s.num)).toEqual(['01', '02', '03']);
    const brandHexes = new Set(BRAND_COLORS.map((c) => c.hex));
    for (const step of CTB_STEPS) {
      expect(brandHexes.has(step.accentColor)).toBe(true);
    }
  });
});
