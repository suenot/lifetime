import { describe, expect, it } from 'vitest';
import { importFromJSON, ImportError, type ImportErrorCode } from '../exportImport';

const fileOf = (text: string) => new File([text], 'lifetime.json', { type: 'application/json' });

async function codeOf(text: string): Promise<ImportErrorCode | 'no error'> {
  try {
    await importFromJSON(fileOf(text));
    return 'no error';
  } catch (err) {
    if (err instanceof ImportError) return err.code;
    throw err;
  }
}

describe('importFromJSON', () => {
  it('reads a valid export', async () => {
    const data = await importFromJSON(
      fileOf(
        JSON.stringify({
          version: '1',
          exportedAt: '2026-12-16T00:00:00.000Z',
          data: { birthDate: '1990-05-01', deathDate: '2070-05-01', events: [] },
        })
      )
    );
    expect(data).toEqual({ birthDate: '1990-05-01', deathDate: '2070-05-01', events: [] });
  });

  it('reports each problem with its own code', async () => {
    expect(await codeOf('{not json')).toBe('notJson');
    expect(await codeOf('null')).toBe('invalidFormat');
    expect(await codeOf('42')).toBe('invalidFormat');
    expect(await codeOf(JSON.stringify({ version: '2', data: {} }))).toBe('unsupportedVersion');
    expect(await codeOf(JSON.stringify({ version: '1', data: {} }))).toBe('missingBirthDate');
    expect(await codeOf(JSON.stringify({ version: '1', data: { birthDate: 'soon' } }))).toBe('invalidBirthDate');
  });
});
