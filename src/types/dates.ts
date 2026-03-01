import type { Dayjs } from 'dayjs';

export interface LifeStats {
  yearsLived: string;
  yearsLeft: string;
  weeksLived: number;
  weeksLeft: number;
  progress: string;
}

export interface DateRange {
  start: Dayjs;
  end: Dayjs | null;
}
