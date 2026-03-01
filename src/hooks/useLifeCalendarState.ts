'use client';

import { useMemo, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dayjs, { Dayjs } from 'dayjs';
import { useLocalStorage } from './useLocalStorage';
import { calculateStats, computeWeekGrid } from '../lib/lifeCalendarUtils';
import { validateBirthDate, validateDeathDate } from '../lib/validators';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';

const DEFAULT_BIRTH = '1989-01-07';
const DEFAULT_DEATH = '2069-01-01';

function parseDateParam(param: string | null, fallback: string): Dayjs {
  if (!param) return dayjs(fallback);
  const parsed = dayjs(param);
  return parsed.isValid() ? parsed : dayjs(fallback);
}

export function useLifeCalendarState() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations];
  const currentDate = useMemo(() => dayjs(), []);

  // Read URL params (highest priority)
  const birthParam = searchParams.get('birth');
  const deathParam = searchParams.get('death');

  // localStorage as fallback
  const [storedBirth, setStoredBirth] = useLocalStorage<string>('lifetime:birthDate', DEFAULT_BIRTH);
  const [storedDeath, setStoredDeath] = useLocalStorage<string | null>('lifetime:deathDate', DEFAULT_DEATH);

  // Resolved values: URL param > localStorage > default
  const birthDate = useMemo(
    () => parseDateParam(birthParam || storedBirth, DEFAULT_BIRTH),
    [birthParam, storedBirth]
  );
  const deathDate = useMemo(
    () => parseDateParam(deathParam || storedDeath, DEFAULT_DEATH),
    [deathParam, storedDeath]
  );

  // Validation
  const birthDateError = useMemo(
    () => validateBirthDate(birthDate, currentDate, t),
    [birthDate, currentDate, t]
  );
  const deathDateError = useMemo(
    () => validateDeathDate(birthDate, deathDate, t),
    [birthDate, deathDate, t]
  );

  // Stats
  const stats = useMemo(() => {
    if (birthDateError || deathDateError) return null;
    return calculateStats(birthDate, deathDate, currentDate);
  }, [birthDate, deathDate, currentDate, birthDateError, deathDateError]);

  // Pre-computed week grid (2D boolean array)
  const weekGrid = useMemo(() => {
    if (birthDateError) return [];
    return computeWeekGrid(birthDate, deathDateError ? null : deathDate, currentDate);
  }, [birthDate, deathDate, currentDate, birthDateError, deathDateError]);

  // Update URL + localStorage on date change
  const updateUrlAndStorage = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [searchParams, router]
  );

  const handleBirthDateChange = useCallback(
    (newValue: Dayjs | null) => {
      const iso = newValue?.format('YYYY-MM-DD') ?? null;
      setStoredBirth(iso ?? DEFAULT_BIRTH);
      updateUrlAndStorage('birth', iso);
    },
    [setStoredBirth, updateUrlAndStorage]
  );

  const handleDeathDateChange = useCallback(
    (newValue: Dayjs | null) => {
      const iso = newValue?.format('YYYY-MM-DD') ?? null;
      setStoredDeath(iso);
      updateUrlAndStorage('death', iso);
    },
    [setStoredDeath, updateUrlAndStorage]
  );

  return {
    birthDate,
    deathDate,
    birthDateError,
    deathDateError,
    stats,
    weekGrid,
    handleBirthDateChange,
    handleDeathDateChange,
    t,
    currentDate,
  };
}
