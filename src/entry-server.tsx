import { renderToString } from 'react-dom/server';
import { I18nProvider, DEFAULT_LOCALE, type Locale } from './i18n';
import App from './App';
import './index.css';

// Minimal App wrapper for SSR that avoids browser-only side effects
function SSRApp({ locale }: { locale: Locale }) {
  return (
    <I18nProvider initialLocale={locale}>
      <App initialLocale={locale} isUnknownRoute={false} />
    </I18nProvider>
  );
}

export function renderApp(locale: Locale): string {
  const appHtml = renderToString(<SSRApp locale={locale} />);
  return appHtml;
}

export { DEFAULT_LOCALE };