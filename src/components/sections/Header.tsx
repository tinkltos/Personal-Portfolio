import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { LinkIcon } from '../ui/LinkIcon';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { usePersonalInfo } from '../../data/portfolio';
import { useTranslation } from '../../i18n';

const navigation = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'expertise', labelKey: 'nav.expertise' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'contact', labelKey: 'nav.contact' },
];

function scrollToSection(sectionId: string) {
  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    const headerOffset = 76;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function Header() {
  const { t } = useTranslation();
  const personalInfo = usePersonalInfo();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  const githubLink = personalInfo.socialLinks.find((s) => s.platform === 'github');
  const linkedinLink = personalInfo.socialLinks.find((s) => s.platform === 'linkedin');

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled || mobileMenuOpen
          ? 'bg-[#08090c]/90 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      )}
      role="banner"
    >
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4 overflow-visible">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-lg"
            aria-label={t.common.home}
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.1] font-mono text-xs font-medium text-text group-hover:border-accent-bright/50 transition-colors shrink-0">
              TL
            </span>
            <span className="font-semibold text-[0.9375rem] sm:text-base tracking-tight text-text truncate group-hover:text-white transition-colors">
              {personalInfo.name}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={cn(
                    'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-text bg-white/[0.07]'
                      : 'text-text-muted hover:text-text hover:bg-white/[0.04]'
                  )}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {t[item.labelKey]}
                </a>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2.5">
            {githubLink && (
              <LinkIcon
                platform="github"
                href={githubLink.url}
                size="sm"
                aria-label={githubLink.ariaLabel}
              />
            )}
            {linkedinLink && (
              <LinkIcon
                platform="linkedin"
                href={linkedinLink.url}
                size="sm"
                aria-label={linkedinLink.ariaLabel}
              />
            )}
            <LanguageSwitcher variant="header" />
          </div>

          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <LanguageSwitcher variant="header" />
            <button
              type="button"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border bg-white/[0.04] text-text-muted hover:text-text hover:bg-white/[0.08] transition-colors"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden py-4 border-t border-border bg-[#0b0d13]/95 backdrop-blur-2xl -mx-4 px-4 sm:-mx-6 sm:px-6 animate-slide-down"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      'flex items-center justify-between px-3 py-3 rounded-xl text-[0.9375rem] font-medium transition-colors min-h-[44px]',
                      isActive
                        ? 'text-text bg-white/[0.08]'
                        : 'text-text-muted hover:text-text hover:bg-white/[0.04]'
                    )}
                  >
                    <span>{t[item.labelKey]}</span>
                    <span className="font-mono text-xs text-text-light">#{item.id}</span>
                  </a>
                );
              })}

              <div className="flex items-center justify-between gap-3 pt-4 mt-2 border-t border-border">
                <LanguageSwitcher variant="mobile" />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}