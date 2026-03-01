'use client';

import { useState } from 'react';

/**
 * Generic hook for persisting state in localStorage with SSR safety guard.
 * Falls back to initialValue if localStorage is unavailable or value is invalid.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [stored, setStored] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    setStored(value);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Ignore localStorage errors (e.g. private browsing quota exceeded)
      }
    }
  };

  return [stored, setValue];
}
