import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Background } from './components/ui/Background';
import { PageLoader } from './components/ui/PageLoader';
import { I18nProvider, LanguageSelector, useTranslation, DEFAULT_LOCALE } from './i18n';
import './App.css';

// Extract locale from URL path (/uk/..., /en/..., or root)
function getLocaleFromPath(): 'uk' | 'en' {
  const path = window.location.pathname;
  if (path.startsWith('/en')) return 'en';
  if (path.startsWith('/uk')) return 'uk';
  return DEFAULT_LOCALE;
}

// Inner app component that has access to translations
function AppContent() {
  const { t, isReady, locale } = useTranslation();

  // Sync document language with current locale (always run, even during loading)
  useEffect(() => {
    document.documentElement.lang = locale;

    if (!isReady) return;

    // Update document title and meta based on language
    document.title = t.seo.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.seo.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.seo.ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', t.seo.ogDescription);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      const baseUrl = 'https://taras.dev';
      const path = window.location.pathname;
      ogUrl.setAttribute('content', `${baseUrl}/${locale}${path.replace(`/${locale}`, '') || ''}`);
    }
  }, [t, locale, isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <Background />
        <Header />
        <main id="main-content" role="main" className="relative z-10 flex-1">
          <Hero />
          <About />
          <Projects />
          <Expertise />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

function App() {
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [isI18nReady, setIsI18nReady] = useState(false);
  const [initialLocale, setInitialLocale] = useState<'uk' | 'en'>(DEFAULT_LOCALE);

  // Initialize locale from URL path on mount
  useEffect(() => {
    const localeFromPath = getLocaleFromPath();
    setInitialLocale(localeFromPath);

    // Check if user has a saved language preference (only if not in URL)
    const checkLanguagePreference = () => {
      try {
        const stored = localStorage.getItem('portfolio-locale');
        const localeFromPath = getLocaleFromPath();

        // If URL has explicit language, use it and update localStorage
        if (window.location.pathname.startsWith('/uk') || window.location.pathname.startsWith('/en')) {
          localStorage.setItem('portfolio-locale', localeFromPath);
        } else if (!stored) {
          // No saved preference and no URL language - show selector
          setShowLanguageSelector(true);
        }
      } catch {
        // Ignore localStorage errors
      } finally {
        setIsI18nReady(true);
      }
    };

    checkLanguagePreference();
  }, []);

  const handleLanguageSelected = () => {
    setShowLanguageSelector(false);
  };

  // Custom I18nProvider wrapper to pass initial locale
  return (
    <I18nProvider initialLocale={initialLocale}>
      <AnimatePresence mode="wait">
        <PageLoader isReady={isI18nReady} onComplete={() => {}} />
        {isI18nReady && (
          <>
            <AppContent />
            <AnimatePresence>
              {showLanguageSelector && (
                <LanguageSelector
                  onComplete={handleLanguageSelected}
                  isOpen={showLanguageSelector}
                />
              )}
            </AnimatePresence>
          </>
        )}
      </AnimatePresence>
    </I18nProvider>
  );
}

export default App;