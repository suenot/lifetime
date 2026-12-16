'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import type { Language } from '../types';
import { parseLanguage } from '../i18n/translations';

export type { Language };

export const useLanguageFromUrl = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const currentLanguage = parseLanguage(searchParams.get('lang'));
  
  const setLanguage = useCallback((newLang: Language) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('lang', newLang);
    router.push(`?${params.toString()}`);
  }, [searchParams, router]);
  
  return {
    language: currentLanguage,
    setLanguage,
  };
};
