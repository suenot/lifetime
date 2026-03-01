import dayjs, { Dayjs } from 'dayjs';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import type { LifeStats } from '../types';

dayjs.extend(weekOfYear);

/**
 * Calculates life statistics based on birth, death, and current dates.
 * Returns null if inputs are invalid.
 */
export function calculateStats(
  birthDate: Dayjs,
  deathDate: Dayjs | null,
  currentDate: Dayjs
): LifeStats {
  const endDate = deathDate || currentDate;
  const totalYears = endDate.diff(birthDate, 'year', true);
  const yearsLeft = deathDate ? Math.max(0, deathDate.diff(currentDate, 'year', true)) : 0;
  const weeksLived = endDate.diff(birthDate, 'week');
  const weeksLeft = deathDate ? Math.max(0, deathDate.diff(currentDate, 'week')) : 0;
  const progress = deathDate
    ? (currentDate.diff(birthDate, 'week') / deathDate.diff(birthDate, 'week')) * 100
    : 0;

  return {
    yearsLived: totalYears.toFixed(1),
    yearsLeft: yearsLeft.toFixed(1),
    weeksLived,
    weeksLeft,
    progress: Math.min(100, Math.max(0, progress)).toFixed(1),
  };
}

/**
 * Determines if a given week (by year and 0-based week index) was lived.
 * A week is "lived" if its start date falls between birthDate and currentDate.
 */
export function isWeekLived(
  year: number,
  weekIndex: number,
  birthDate: Dayjs,
  currentDate: Dayjs
): boolean {
  const weekStart = dayjs().year(year).week(weekIndex + 1).startOf('week');

  if (weekStart.isBefore(birthDate)) return false;
  if (weekStart.isAfter(currentDate)) return false;

  return true;
}

/**
 * Pre-computes the entire week grid as a 2D boolean array.
 * weekGrid[yearOffset][weekIndex] = true if week was lived.
 */
export function computeWeekGrid(
  birthDate: Dayjs,
  deathDate: Dayjs | null,
  currentDate: Dayjs,
  weeksInYear = 52
): boolean[][] {
  const totalYears = deathDate ? deathDate.diff(birthDate, 'year') + 1 : 100;

  return Array.from({ length: totalYears }, (_, yearOffset) => {
    const year = birthDate.year() + yearOffset;
    return Array.from({ length: weeksInYear }, (__, weekIndex) =>
      isWeekLived(year, weekIndex, birthDate, currentDate)
    );
  });
}

/**
 * Returns the age (in years) at a given calendar year.
 */
export function getAgeAtYear(birthDate: Dayjs, year: number): number {
  return year - birthDate.year();
}
