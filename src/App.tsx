import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { PageLoader } from './components/ui/PageLoader';
import { Background } from './components/ui/Background';
import './App.css';

function App() {
  const [isReady, setIsReady] = useState(false);
  const [loaderComplete, setLoaderComplete] = useState(false);

  useEffect(() => {
    if (document.readyState === 'complete') {
      setIsReady(true);
      return;
    }
    const handler = () => setIsReady(true);
    window.addEventListener('load', handler, { once: true });
    return () => window.removeEventListener('load', handler);
  }, []);

  const handleLoaderComplete = () => {
    setLoaderComplete(true);
  };

  return (
    <AnimatePresence mode="wait">
      <PageLoader isReady={isReady} onComplete={handleLoaderComplete} />
      <Background />
      {loaderComplete && (
        <>
          <Header />
          <main id="main-content" role="main">
            <Hero />
            <About />
            <Projects />
            <Expertise />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </AnimatePresence>
  );
}

export default App;