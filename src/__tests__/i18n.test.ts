import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, formatDate, getDictionary, getLocaleFromUrl } from '../i18n';
import { fr } from '../i18n/fr';
import { en } from '../i18n/en';

function collectLeafPaths(obj: Record<string, unknown>, prefix = ''): string[] {
  const paths: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const nextPath = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      paths.push(...collectLeafPaths(value as Record<string, unknown>, nextPath));
    } else {
      paths.push(nextPath);
    }
  }
  return paths.sort();
}

function getValueAtPath(obj: Record<string, unknown>, keyPath: string): unknown {
  return keyPath.split('.').reduce<unknown>((acc, seg) => {
    if (acc && typeof acc === 'object' && seg in acc) {
      return (acc as Record<string, unknown>)[seg];
    }
    return undefined;
  }, obj);
}

describe('Site-Bloom i18n parity & helpers', () => {
  it('supports fr as default locale and en as secondary locale', () => {
    expect(DEFAULT_LOCALE).toBe('fr');
    expect(SUPPORTED_LOCALES).toEqual(['fr', 'en']);
  });

  it('maintains 100% key parity and non-empty strings between fr and en dictionaries', () => {
    const frPaths = collectLeafPaths(fr as unknown as Record<string, unknown>);
    const enPaths = collectLeafPaths(en as unknown as Record<string, unknown>);

    expect(enPaths).toEqual(frPaths);

    for (const p of frPaths) {
      const frVal = getValueAtPath(fr as unknown as Record<string, unknown>, p);
      const enVal = getValueAtPath(en as unknown as Record<string, unknown>, p);
      expect(typeof frVal, `fr.${p} must be a string`).toBe('string');
      expect(typeof enVal, `en.${p} must be a string`).toBe('string');
      expect((frVal as string).trim().length, `fr.${p} must not be empty`).toBeGreaterThan(0);
      expect((enVal as string).trim().length, `en.${p} must not be empty`).toBeGreaterThan(0);
    }
  });

  it('resolves locale from URLs properly', () => {
    expect(getLocaleFromUrl(new URL('https://www.bloom-letsgrowth.com/'))).toBe('fr');
    expect(getLocaleFromUrl(new URL('https://www.bloom-letsgrowth.com/methode'))).toBe('fr');
    expect(getLocaleFromUrl(new URL('https://www.bloom-letsgrowth.com/en'))).toBe('en');
    expect(getLocaleFromUrl(new URL('https://www.bloom-letsgrowth.com/en/blog'))).toBe('en');
    expect(getLocaleFromUrl(new URL('https://www.bloom-letsgrowth.com/entreprise'))).toBe('fr');
  });

  it('returns the right dictionary and formats dates per locale', () => {
    expect(getDictionary('fr').lang).toBe('fr');
    expect(getDictionary('en').lang).toBe('en');
    expect(getDictionary().lang).toBe('fr');

    const date = new Date(Date.UTC(2026, 11, 6, 12, 0, 0));
    expect(formatDate(date, 'fr')).toContain('décembre');
    expect(formatDate(date, 'fr')).toContain('2026');
    expect(formatDate(date, 'en')).toContain('December');
    expect(formatDate(date, 'en')).toContain('2026');
  });
});
