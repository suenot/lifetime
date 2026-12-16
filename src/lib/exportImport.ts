import dayjs from 'dayjs';
import type { LifeEvent } from '../types';

export interface ExportData {
  birthDate: string;
  deathDate: string | null;
  events: LifeEvent[];
}

export type ImportErrorCode =
  | 'notJson'
  | 'invalidFormat'
  | 'unsupportedVersion'
  | 'missingBirthDate'
  | 'invalidBirthDate';

/** Import validation error; the UI shows a translated message for `code`. */
export class ImportError extends Error {
  constructor(readonly code: ImportErrorCode) {
    super(code);
    this.name = 'ImportError';
  }
}

interface ExportFile {
  version: '1';
  exportedAt: string;
  data: ExportData;
}

/**
 * Exports user data as a downloadable JSON file.
 */
export function exportToJSON(data: ExportData): void {
  const payload: ExportFile = {
    version: '1',
    exportedAt: new Date().toISOString(),
    data,
  };

  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lifetime-export-${dayjs().format('YYYY-MM-DD')}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Parses and validates an imported JSON file.
 * Returns the data or throws an error if the file format is invalid.
 */
export async function importFromJSON(file: File): Promise<ExportData> {
  const text = await file.text();
  let parsed: unknown;

  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ImportError('notJson');
  }

  if (typeof parsed !== 'object' || parsed === null) {
    throw new ImportError('invalidFormat');
  }

  const obj = parsed as Record<string, unknown>;

  if (obj.version !== '1') {
    throw new ImportError('unsupportedVersion');
  }

  const data = obj.data as Record<string, unknown> | undefined;

  if (!data || typeof data.birthDate !== 'string') {
    throw new ImportError('missingBirthDate');
  }

  if (!dayjs(data.birthDate).isValid()) {
    throw new ImportError('invalidBirthDate');
  }

  const deathDate = data.deathDate != null
    ? (typeof data.deathDate === 'string' ? data.deathDate : null)
    : null;

  const events = Array.isArray(data.events) ? (data.events as LifeEvent[]) : [];

  return {
    birthDate: data.birthDate,
    deathDate,
    events,
  };
}
