import { AnimatePresence } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import './App.css';

function App() {
  return (
    <AnimatePresence mode="wait">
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
    </AnimatePresence>
  );
}

export default App;