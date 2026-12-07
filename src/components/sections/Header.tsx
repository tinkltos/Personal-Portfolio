import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { cn } from '../../utils/cn';
import { LinkIcon } from '../ui/LinkIcon';
import { Button } from '../ui/Button';
import { personalInfo } from '../../data/portfolio';

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled ? 'bg-bg/80 backdrop-blur-md border-b border-border' : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="font-semibold text-xl text-text hover:opacity-80 transition-opacity"
            aria-label="Go to top"
          >
            {personalInfo.name}
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                smooth={true}
                duration={500}
                offset={-80}
                className="text-sm font-medium text-text-muted hover:text-text transition-colors cursor-pointer"
                spy={true}
                activeClass="text-accent"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 ml-4">
              {personalInfo.socialLinks.slice(0, 3).map((social) => (
                <LinkIcon
                  key={social.platform}
                  platform={social.platform}
                  href={social.url}
                  size="sm"
                  aria-label={social.ariaLabel}
                />
              ))}
              <Button
                as="a"
                href="#contact"
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Contact
              </Button>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-3">
            {personalInfo.socialLinks.slice(0, 2).map((social) => (
              <LinkIcon
                key={social.platform}
                platform={social.platform}
                href={social.url}
                size="sm"
                aria-label={social.ariaLabel}
              />
            ))}
            <button
              className="p-2 rounded-lg text-text-muted hover:bg-border-light hover:text-text transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden py-4 border-t border-border animate-slide-down">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  to={item.id}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="text-base font-medium text-text-muted hover:text-text transition-colors px-2 py-2 cursor-pointer"
                  spy={true}
                  activeClass="text-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                {personalInfo.socialLinks.map((social) => (
                  <LinkIcon
                    key={social.platform}
                    platform={social.platform}
                    href={social.url}
                    size="md"
                    aria-label={social.ariaLabel}
                  />
                ))}
              </div>
              <Button
                as="a"
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                variant="primary"
                size="md"
                className="w-full"
              >
                Contact Me
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
