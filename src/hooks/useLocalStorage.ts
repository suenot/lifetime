'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

/** Fired in this tab after a write; the 'storage' event only reaches other tabs. */
const LOCAL_EVENT = 'lifetime:local-storage';

/** Keeps values when localStorage is unavailable (private mode, quota). */
const memory = new Map<string, string>();

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(LOCAL_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(LOCAL_EVENT, onChange);
  };
}

function readRaw(key: string): string | null {
  try {
    const value = window.localStorage.getItem(key);
    if (value !== null) return value;
  } catch {
    // localStorage unavailable: fall back to memory
  }
  return memory.get(key) ?? null;
}

/**
 * Persists a JSON value in localStorage.
 *
 * All components that use the same key share one value: a write in one
 * re-renders the others, in this tab and in other tabs. The server render
 * and hydration use initialValue, the stored value applies right after.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );

  const value = useMemo(() => {
    if (raw === null) return initialValue;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initialValue;
    }
  }, [raw, initialValue]);

  const setValue = useCallback(
    (next: T) => {
      const json = JSON.stringify(next);
      memory.set(key, json);
      try {
        window.localStorage.setItem(key, json);
      } catch {
        // Ignore localStorage errors (e.g. private browsing quota exceeded)
      }
      window.dispatchEvent(new Event(LOCAL_EVENT));
    },
    [key],
  );

  return [value, setValue];
}
