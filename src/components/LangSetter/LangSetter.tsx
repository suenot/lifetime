'use client';

import { useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * Syncs the HTML lang attribute with the selected language.
 * Renders nothing — side-effect only.
 */
export default function LangSetter() {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return null;
}
