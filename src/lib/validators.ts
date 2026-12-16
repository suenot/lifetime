import type { Dayjs } from 'dayjs';
import type { Translations } from '../types';

/**
 * Validates the birth date and returns an error message or null.
 */
export function validateBirthDate(
  birth: Dayjs | null,
  currentDate: Dayjs,
  t: Translations
): string | null {
  if (!birth) return t.errors.birthDateRequired;
  if (birth.isAfter(currentDate)) return t.errors.birthDateFuture;
  return null;
}

/**
 * Validates the death date and returns an error message or null.
 */
export function validateDeathDate(
  birth: Dayjs | null,
  death: Dayjs | null,
  t: Translations
): string | null {
  if (!death || !birth) return null;
  if (death.isBefore(birth)) return t.errors.deathDateBeforeBirth;
  return null;
}
