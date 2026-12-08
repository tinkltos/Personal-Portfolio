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
import { I18nProvider, LanguageSelector, useTranslation } from './i18n';
import './App.css';

// Inner app component that has access to translations
function AppContent() {
  const { t, isReady } = useTranslation();

  if (!isReady) {
    return null;
  }

  // Update document title and meta based on language
  useEffect(() => {
    document.title = t.seo.title;
    document.documentElement.lang = t.common.ukrainian === 'Українська' ? 'uk' : 'en';

    // Update meta tags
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
  }, [t]);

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

  // Check if user has a saved language preference
  useEffect(() => {
    const checkLanguagePreference = () => {
      try {
        const stored = localStorage.getItem('portfolio-locale');
        if (!stored) {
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

  return (
    <I18nProvider>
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