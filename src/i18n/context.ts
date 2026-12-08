import { createContext } from 'react';
import type { Locale, TranslationKeys } from './locales';

export interface I18nContextType {
  locale: Locale;
  t: TranslationKeys;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  isReady: boolean;
}

export const I18nContext = createContext<I18nContextType | undefined>(undefined);
