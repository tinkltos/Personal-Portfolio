import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { LinkIcon } from '../ui/LinkIcon';
import { personalInfo } from '../../data/portfolio';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const buttonStyles = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20" aria-labelledby="hero-title">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-light text-accent text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              {personalInfo.availability}
            </span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold text-text tracking-tight leading-tight mb-6"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="text-xl lg:text-2xl text-text-muted max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {personalInfo.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="text-lg lg:text-xl text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {personalInfo.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="#projects"
              className={`${buttonStyles} bg-accent text-white hover:bg-accent-hover focus-visible:ring-accent`}
            >
              View Projects
            </a>
            <Button variant="secondary" size="lg" onClick={scrollToContact}>
              Contact Me
            </Button>
            <a
              href="/cv.pdf"
              download
              className={`${buttonStyles} text-text hover:bg-border-light focus-visible:ring-border`}
            >
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
            className="flex items-center justify-center gap-4"
            role="list"
            aria-label="Social links"
          >
            {personalInfo.socialLinks.map((social) => (
              <LinkIcon
                key={social.platform}
                platform={social.platform as 'github' | 'linkedin' | 'fiverr' | 'email' | 'website' | 'twitter'}
                href={social.url}
                size="lg"
                aria-label={social.ariaLabel}
                role="listitem"
              />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          aria-hidden="true"
        >
          <svg className="w-6 h-6 text-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
