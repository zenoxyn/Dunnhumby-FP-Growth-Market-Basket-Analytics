import { createContext, createElement, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { en } from './en';
import { id } from './id';
import type { Language, TranslationDictionary } from './types';

export type { Language, TranslationDictionary } from './types';

export const DICTIONARIES: Record<Language, TranslationDictionary> = { en, id };
const STORAGE_KEY = 'mba_showcase_lang';

export function parseLanguageParam(raw: string | null | undefined): Language | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'en' || normalized === 'id') {
    return normalized;
  }
  return null;
}

export function resolveInitialLanguage(
  search: string,
  stored?: string | null
): Language {
  try {
    const params = new URLSearchParams(search);
    const fromUrl = parseLanguageParam(params.get('lang'));
    if (fromUrl) return fromUrl;
  } catch {
    // Ignore malformed query strings
  }
  const fromStore = parseLanguageParam(stored);
  return fromStore ?? 'en';
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    return resolveInitialLanguage(window.location.search, saved);
  });

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore storage/history restrictions
    }
  }, []);

  useEffect(() => {
    const dict = DICTIONARIES[language];
    document.documentElement.lang = language;
    document.title = dict.meta.pageTitle;
  }, [language]);

  return createElement(
    LanguageContext.Provider,
    {
      value: {
        language,
        setLanguage,
        t: DICTIONARIES[language],
      },
    },
    children
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
