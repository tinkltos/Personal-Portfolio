import { uk } from './uk';
import { en } from './en';

export { uk, en };

export type Locale = 'uk' | 'en';

export type TranslationKeys = typeof uk;

export const LOCALES: Locale[] = ['uk', 'en'];
export const DEFAULT_LOCALE: Locale = 'uk';

export const localeNames: Record<Locale, string> = {
  uk: 'Українська',
  en: 'English',
};

export const localeCodes: Record<Locale, string> = {
  uk: 'uk',
  en: 'en',
};

export const allTranslations: Record<Locale, TranslationKeys> = {
  uk,
  en,
};
