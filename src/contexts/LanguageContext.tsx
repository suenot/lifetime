'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useLanguageFromUrl, Language } from '../hooks/useLanguage';
import { translations } from '../i18n/translations';
import type { Translations } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { language, setLanguage } = useLanguageFromUrl();

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** Strings for the current language; English outside the provider (error screens). */
export function useTranslations(): Translations {
  const context = useContext(LanguageContext);
  return translations[context?.language ?? 'en'];
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
