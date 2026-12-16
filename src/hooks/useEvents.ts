'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { LifeEvent } from '../types';

/**
 * CRUD hook for life events with localStorage persistence.
 */
export function useEvents() {
  const [events, setEvents] = useLocalStorage<LifeEvent[]>('lifetime:events', []);

  const addEvent = useCallback(
    (event: Omit<LifeEvent, 'id'>) => {
      const newEvent: LifeEvent = {
        ...event,
        id: crypto.randomUUID(),
      };
      setEvents([...events, newEvent]);
    },
    [events, setEvents]
  );

  const updateEvent = useCallback(
    (id: string, changes: Partial<Omit<LifeEvent, 'id'>>) => {
      setEvents(events.map((e) => (e.id === id ? { ...e, ...changes } : e)));
    },
    [events, setEvents]
  );

  const deleteEvent = useCallback(
    (id: string) => {
      setEvents(events.filter((e) => e.id !== id));
    },
    [events, setEvents]
  );

  const replaceEvents = useCallback(
    (newEvents: LifeEvent[]) => {
      setEvents(newEvents);
    },
    [setEvents]
  );

  return { events, addEvent, updateEvent, deleteEvent, replaceEvents };
}
