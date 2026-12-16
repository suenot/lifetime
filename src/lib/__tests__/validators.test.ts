import { describe, expect, it } from 'vitest';
import dayjs from 'dayjs';
import { validateBirthDate, validateDeathDate } from '../validators';
import type { Translations } from '../../types';

const t: Translations = {
  title: '',
  subtitle: '',
  description: '',
  birthDate: '',
  deathDate: '',
  age: '',
  year: '',
  errors: {
    birthDateRequired: 'Birth date is required',
    birthDateFuture: 'Birth date cannot be in the future',
    deathDateBeforeBirth: 'Death date cannot be before birth date',
  },
  stats: {
    yearsLived: '',
    yearsLeft: '',
    progressPercent: '',
    weeksLived: '',
    weeksLeft: '',
  },
  seasons: {
    winter: '',
    spring: '',
    summer: '',
    autumn: '',
  },
};

const now = dayjs('2025-01-01');

describe('validateBirthDate', () => {
  it('returns error when birth is null', () => {
    expect(validateBirthDate(null, now, t)).toBe(t.errors.birthDateRequired);
  });

  it('returns error when birth is in the future', () => {
    const future = dayjs('2030-01-01');
    expect(validateBirthDate(future, now, t)).toBe(t.errors.birthDateFuture);
  });

  it('returns null for valid past birth date', () => {
    const past = dayjs('1990-01-01');
    expect(validateBirthDate(past, now, t)).toBeNull();
  });

  it('returns null for birth date equal to today', () => {
    expect(validateBirthDate(now, now, t)).toBeNull();
  });
});

describe('validateDeathDate', () => {
  const birth = dayjs('1990-01-01');

  it('returns null when death is null', () => {
    expect(validateDeathDate(birth, null, t)).toBeNull();
  });

  it('returns null when birth is null', () => {
    expect(validateDeathDate(null, dayjs('2070-01-01'), t)).toBeNull();
  });

  it('returns error when death is before birth', () => {
    const death = dayjs('1985-01-01');
    expect(validateDeathDate(birth, death, t)).toBe(t.errors.deathDateBeforeBirth);
  });

  it('returns null when death is after birth', () => {
    const death = dayjs('2070-01-01');
    expect(validateDeathDate(birth, death, t)).toBeNull();
  });
});
