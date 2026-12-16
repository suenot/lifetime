import { describe, expect, it } from 'vitest';
import { parseLanguage, translations } from '../../i18n/translations';

function keyPaths(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object' ? keyPaths(value, `${prefix}${key}.`) : [`${prefix}${key}`]
  );
}

function leaves(obj: object): unknown[] {
  return Object.values(obj).flatMap((value) => (value && typeof value === 'object' ? leaves(value) : [value]));
}

describe('parseLanguage', () => {
  it('accepts supported languages', () => {
    expect(parseLanguage('en')).toBe('en');
    expect(parseLanguage('ru')).toBe('ru');
  });

  it('falls back to English for anything else', () => {
    expect(parseLanguage(null)).toBe('en');
    expect(parseLanguage(undefined)).toBe('en');
    expect(parseLanguage('')).toBe('en');
    expect(parseLanguage('de')).toBe('en');
    expect(parseLanguage('RU')).toBe('en');
    expect(parseLanguage('constructor')).toBe('en');
    expect(parseLanguage('__proto__')).toBe('en');
  });
});

describe('translations', () => {
  it('has the same keys in every language', () => {
    const en = keyPaths(translations.en).sort();
    for (const [lang, strings] of Object.entries(translations)) {
      expect(keyPaths(strings).sort(), lang).toEqual(en);
    }
  });

  it('has no empty strings', () => {
    for (const strings of Object.values(translations)) {
      for (const value of leaves(strings)) {
        expect(typeof value).toBe('string');
        expect((value as string).trim()).not.toBe('');
      }
    }
  });
});
