import { useState, useEffect, lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { CapabilitiesShowcase } from './components/sections/CapabilitiesShowcase';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Background } from './components/ui/Background';
import { Preloader } from './components/ui/Preloader';
import { I18nProvider, useTranslation, DEFAULT_LOCALE, type Locale } from './i18n';
import { initTelegram } from './utils/telegram';
import './App.css';

const LanguageSelector = lazy(() =>
  import('./components/ui/LanguageSelector').then((m) => ({ default: m.LanguageSelector }))
);

const VALID_ROUTE_PATTERN = /^\/((uk|en)\/?|index\.html|en\.html)?$/;

function getLocaleFromPath(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  const path = window.location.pathname;
  if (/^\/en(\/|$)/.test(path) || path === '/en.html') return 'en';
  if (/^\/uk(\/|$)/.test(path) || path === '/index.html') return 'uk';
  return DEFAULT_LOCALE;
}

function isKnownPortfolioRoute(): boolean {
  if (typeof window === 'undefined') return true;
  return VALID_ROUTE_PATTERN.test(window.location.pathname);
}

function shouldShowInitialSelector(): boolean {
  if (typeof window === 'undefined') return false;
  if (!isKnownPortfolioRoute()) return false;
  const path = window.location.pathname;
  if (/^\/(uk|en)(\/|$)/.test(path) || path === '/en.html') return false;
  try {
    return !localStorage.getItem('portfolio-locale');
  } catch {
    return false;
  }
}

function NotFoundView() {
  const { t, setLocale } = useTranslation();

  return (
    <div className="relative min-h-screen flex flex-col">
      <Background />
      <main id="main-content" role="main" className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="surface-panel rounded-2xl p-8 max-w-md w-full text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-bright">
            {t.notFound.code}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">{t.notFound.title}</h1>
          <p className="text-sm text-text-muted leading-relaxed">{t.notFound.description}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="/uk"
              onClick={(e) => {
                e.preventDefault();
                setLocale('uk');
                if (typeof window !== 'undefined') {
                  window.history.pushState({}, '', '/uk');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#08090c] font-medium text-sm hover:bg-white transition-colors"
            >
              {t.notFound.goUk}
            </a>
            <a
              href="/en"
              onClick={(e) => {
                e.preventDefault();
                setLocale('en');
                if (typeof window !== 'undefined') {
                  window.history.pushState({}, '', '/en');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.12] text-text font-medium text-sm hover:bg-white/[0.1] transition-colors"
            >
              {t.notFound.goEn}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

function updateMetaAttr(selector: string, attr: string, value: string) {
  if (typeof document === 'undefined') return;
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

interface AppContentProps {
  isUnknownRoute: boolean;
}

function AppContent({ isUnknownRoute }: AppContentProps) {
  const { t, locale } = useTranslation();

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale;
    // Canonical must follow the actual page URL. Only the locale-less entry paths
    // ("/", "/index.html", "/en.html") fall back to locale-based routing; an
    // explicit /uk or /en URL always wins, even if localStorage prefers another locale.
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl =
      path === '/uk' || path === '/en'
        ? `https://taras.dev${path}`
        : `https://taras.dev/${locale}`;

    if (isUnknownRoute) {
      document.title = `${t.notFound.title} | Taras Lytvynskyi`;
      updateMetaAttr('meta[name="robots"]', 'content', 'noindex');
      return;
    }

    document.title = t.seo.title;
    updateMetaAttr('meta[name="robots"]', 'content', 'index, follow');
    updateMetaAttr('meta[name="description"]', 'content', t.seo.description);
    updateMetaAttr('meta[name="language"]', 'content', locale === 'uk' ? 'ukrainian' : 'english');
    updateMetaAttr('link[rel="canonical"]', 'href', canonicalUrl);

    updateMetaAttr('meta[property="og:title"]', 'content', t.seo.ogTitle);
    updateMetaAttr('meta[property="og:description"]', 'content', t.seo.ogDescription);
    updateMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaAttr('meta[property="og:locale"]', 'content', locale === 'uk' ? 'uk_UA' : 'en_US');

    updateMetaAttr('meta[name="twitter:title"]', 'content', t.seo.ogTitle);
    updateMetaAttr('meta[name="twitter:description"]', 'content', t.seo.ogDescription);
    updateMetaAttr('meta[name="twitter:url"]', 'content', canonicalUrl);
  }, [t, locale, isUnknownRoute]);

  if (isUnknownRoute) {
    return <NotFoundView />;
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        {t.common.skipToContent}
      </a>
      <Preloader />
      <Background />
      <Header />
      <main id="main-content" role="main" className="relative z-10 flex-1">
        <Hero />
        <CapabilitiesShowcase />
        <About />
        <Projects />
        <Expertise />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

interface AppProps {
  initialLocale?: Locale;
  isUnknownRoute?: boolean;
}

function App({ initialLocale: propsInitialLocale, isUnknownRoute: propsIsUnknownRoute }: AppProps) {
  const [initialLocale] = useState<Locale>(() => propsInitialLocale ?? getLocaleFromPath());
  const [showLanguageSelector, setShowLanguageSelector] = useState<boolean>(() =>
    propsInitialLocale == null ? shouldShowInitialSelector() : false
  );
  const [isUnknownRoute, setIsUnknownRoute] = useState<boolean>(() =>
    propsIsUnknownRoute ?? !isKnownPortfolioRoute()
  );

  // Initialize Telegram WebApp integration (client-side only)
  useEffect(() => {
    initTelegram();
  }, []);

  // Sync route changes (client-side only)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncRoute = () => {
      setIsUnknownRoute(!isKnownPortfolioRoute());
    };
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider initialLocale={initialLocale}>
        <AppContent isUnknownRoute={isUnknownRoute} />
        <Suspense fallback={null}>
          <AnimatePresence>
            {showLanguageSelector && (
              <LanguageSelector onComplete={() => setShowLanguageSelector(false)} />
            )}
          </AnimatePresence>
        </Suspense>
      </I18nProvider>
    </MotionConfig>
  );
}

export default App;