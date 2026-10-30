'use client';

import React, { createContext, useContext, useSyncExternalStore, useEffect, ReactNode } from 'react';
import { translations } from '@/lib/translations';

type Language = 'en' | 'ar';
type TranslationAt<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T ? TranslationAt<T[K], Rest> : string
  : P extends keyof T ? T[P] : string;
type Translate = <P extends string>(key: P) => TranslationAt<typeof translations.en, P>;
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translate;
}
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
const storageKey = 'plannorium-language';
const languageEvent = 'plannorium-language-change';
function getLanguage(): Language {
  const saved = localStorage.getItem(storageKey);
  if (saved === 'ar' || saved === 'en') return saved;
  return navigator.language.split('-')[0] === 'ar' ? 'ar' : 'en';
}
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(languageEvent, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(languageEvent, onChange);
  };
}
function setLanguage(lang: Language) {
  localStorage.setItem(storageKey, lang);
  window.dispatchEvent(new Event(languageEvent));
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, () => 'en' as Language);
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);
  const t: Translate = <P extends string>(key: P) => {
    let value: unknown = translations[language];
    for (const k of key.split('.')) {
      value = value && typeof value === 'object' ? (value as Record<string, unknown>)[k] : undefined;
    }
    return (value ?? key) as TranslationAt<typeof translations.en, P>;
  };
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}
