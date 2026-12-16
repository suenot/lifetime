import { describe, expect, it } from 'vitest';
import dayjs from 'dayjs';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import { calculateStats, isWeekLived, getAgeAtYear, computeWeekGrid } from '../lifeCalendarUtils';

dayjs.extend(weekOfYear);

describe('calculateStats', () => {
  const birth = dayjs('1990-01-01');
  const now = dayjs('2030-01-01');

  it('returns yearsLived with 1 decimal', () => {
    const stats = calculateStats(birth, null, now);
    expect(stats.yearsLived).toBe('40.0');
  });

  it('returns progress 0 when no death date', () => {
    const stats = calculateStats(birth, null, now);
    expect(stats.progress).toBe('0.0');
  });

  it('calculates progress percentage when death date is set', () => {
    const death = dayjs('2070-01-01');
    const stats = calculateStats(birth, death, now);
    const progress = parseFloat(stats.progress);
    expect(progress).toBeGreaterThan(0);
    expect(progress).toBeLessThan(100);
  });

  it('clamps progress to 100 when current date exceeds death date', () => {
    const death = dayjs('2025-01-01');
    const future = dayjs('2026-01-01');
    const stats = calculateStats(birth, death, future);
    expect(parseFloat(stats.progress)).toBeLessThanOrEqual(100);
  });

  it('returns 0 weeksLeft when no death date', () => {
    const stats = calculateStats(birth, null, now);
    expect(stats.weeksLeft).toBe(0);
  });

  it('returns positive weeksLived', () => {
    const stats = calculateStats(birth, null, now);
    expect(stats.weeksLived).toBeGreaterThan(0);
  });
});

describe('isWeekLived', () => {
  const birth = dayjs('1990-06-15');
  const now = dayjs('2025-01-01');

  it('returns false for weeks before birth', () => {
    // year 1989, week 1 — definitely before birth
    const result = isWeekLived(1989, 0, birth, now);
    expect(result).toBe(false);
  });

  it('returns false for weeks after current date', () => {
    // far future year
    const result = isWeekLived(2099, 0, birth, now);
    expect(result).toBe(false);
  });

  it('returns true for a week clearly within the lived range', () => {
    // year 2000, week 1 — clearly between 1990 and 2025
    const result = isWeekLived(2000, 0, birth, now);
    expect(result).toBe(true);
  });
});

describe('getAgeAtYear', () => {
  const birth = dayjs('1990-01-01');

  it('returns 0 for birth year', () => {
    expect(getAgeAtYear(birth, 1990)).toBe(0);
  });

  it('returns correct age', () => {
    expect(getAgeAtYear(birth, 2025)).toBe(35);
  });
});

describe('computeWeekGrid', () => {
  const birth = dayjs('1990-01-01');
  const now = dayjs('2025-01-01');

  it('returns 100 years by default when no death date', () => {
    const grid = computeWeekGrid(birth, null, now);
    expect(grid).toHaveLength(100);
  });

  it('each row has 52 weeks', () => {
    const grid = computeWeekGrid(birth, null, now);
    expect(grid[0]).toHaveLength(52);
  });

  it('limits to death date years when death date is provided', () => {
    const death = dayjs('2050-01-01');
    const grid = computeWeekGrid(birth, death, now);
    expect(grid.length).toBe(death.diff(birth, 'year') + 1);
  });
});
