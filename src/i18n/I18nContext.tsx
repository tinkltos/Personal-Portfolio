import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Locale, TranslationKeys } from './locales';
import { allTranslations, DEFAULT_LOCALE, LOCALES } from './locales';

interface I18nContextType {
  locale: Locale;
  t: TranslationKeys;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  isReady: boolean;
}

interface I18nProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const STORAGE_KEY = 'portfolio-locale';

export function I18nProvider({ children, initialLocale = DEFAULT_LOCALE }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isReady, setIsReady] = useState(false);

  // Initialize locale from localStorage on mount (if no initial locale from URL)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      // Only use localStorage if it exists and we didn't get locale from URL
      if (stored && LOCALES.includes(stored as Locale) && initialLocale === DEFAULT_LOCALE) {
        setLocaleState(stored as Locale);
      }
    } catch {
      // Ignore localStorage errors
    } finally {
      setIsReady(true);
    }
  }, [initialLocale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // Ignore localStorage errors
    }
    // Update document lang attribute
    document.documentElement.lang = newLocale;
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'uk' ? 'en' : 'uk');
  }, [locale, setLocale]);

  const translations = allTranslations[locale];

  // Update document lang on locale change
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, t: translations, setLocale, toggleLocale, isReady }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export function useTranslation() {
  const { t, locale, setLocale, toggleLocale, isReady } = useI18n();
  return { t, locale, setLocale, toggleLocale, isReady };
}