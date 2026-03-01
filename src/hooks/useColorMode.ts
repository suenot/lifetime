'use client';

import { useMemo } from 'react';
import { useMediaQuery } from '@mui/material';
import { useLocalStorage } from './useLocalStorage';
import type { ColorMode } from '../types';

/**
 * Manages color mode (light/dark/system) with:
 * - System preference detection via prefers-color-scheme
 * - User override stored in localStorage
 */
export function useColorMode() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const [override, setOverride] = useLocalStorage<ColorMode>('lifetime:colorMode', 'system');

  const mode = useMemo((): 'light' | 'dark' => {
    if (override === 'system') return prefersDark ? 'dark' : 'light';
    if (override === 'dark' || override === 'light') return override;
    return 'light';
  }, [override, prefersDark]);

  return { mode, override, setOverride };
}
