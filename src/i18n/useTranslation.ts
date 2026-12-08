import { useContext } from 'react';
import { I18nContext } from './context';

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
