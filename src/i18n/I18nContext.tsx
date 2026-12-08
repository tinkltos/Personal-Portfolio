import { useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Locale } from './locales';
import { allTranslations, DEFAULT_LOCALE, LOCALES } from './locales';
import { I18nContext } from './context';

interface I18nProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

const STORAGE_KEY = 'portfolio-locale';

function getPathLocale(): Locale | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname;
  if (/^\/en(\/|$)/.test(path)) return 'en';
  if (/^\/uk(\/|$)/.test(path)) return 'uk';
  return null;
}

function resolveInitialLocale(fallback: Locale): Locale {
  // During SSR, we never reach here because initial state is set from props
  if (typeof window === 'undefined') return fallback;

  const pathLocale = getPathLocale();
  if (pathLocale) {
    try {
      localStorage.setItem(STORAGE_KEY, pathLocale);
    } catch {
      // Ignore storage errors
    }
    return pathLocale;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && LOCALES.includes(stored as Locale)) {
      return stored as Locale;
    }
  } catch {
    // Ignore storage errors
  }

  return fallback;
}

export function I18nProvider({ children, initialLocale = DEFAULT_LOCALE }: I18nProviderProps) {
  // Use the passed initialLocale directly for SSR; client will resolve from path/storage in useEffect
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // On client, resolve the actual locale from path or storage
    const resolved = resolveInitialLocale(initialLocale);
    setLocaleState(resolved);
  }, [initialLocale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, newLocale);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.lang = newLocale;
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'uk' ? 'en' : 'uk');
  }, [locale, setLocale]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const pathLocale = getPathLocale();
      if (pathLocale) {
        setLocale(pathLocale);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [setLocale]);

  const translations = allTranslations[locale];

  return (
    <I18nContext.Provider value={{ locale, t: translations, setLocale, toggleLocale, isReady: isClient }}>
      {children}
    </I18nContext.Provider>
  );
}