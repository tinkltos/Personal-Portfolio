import { MotionConfig } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Background } from './components/ui/Background';
import './App.css';

function App() {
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

export default App;
