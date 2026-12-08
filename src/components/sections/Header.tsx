import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { LinkIcon } from '../ui/LinkIcon';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { usePersonalInfo } from '../../data/portfolio';
import { useTranslation } from '../../i18n';
import { isTelegramWebView, telegramExpand } from '../../utils/telegram';

type NavId = 'about' | 'projects' | 'expertise' | 'experience' | 'contact';

const navigation: ReadonlyArray<{ id: NavId }> = [
  { id: 'about' },
  { id: 'projects' },
  { id: 'expertise' },
  { id: 'experience' },
  { id: 'contact' },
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
  const [isTelegram] = useState(() => isTelegramWebView());
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isTelegram) {
      // Expand Telegram WebView to use full height
      telegramExpand();
    }
  }, [isTelegram]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      // Ensure last section activates when scrolled near page bottom on tall viewports
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
      } else if (window.scrollY < 120) {
        setActiveSection('');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    navigation.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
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
  const fiverrLink = personalInfo.socialLinks.find((s) => s.platform === 'fiverr');

  return (
    <header
      className={cn(
        'fixed left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200',
        'top-0 safe-top', // Use safe-area-inset-top for notches and Telegram header
        scrolled || mobileMenuOpen
          ? 'bg-bg/90 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      )}
      role="banner"
      style={{ paddingTop: isTelegram ? 'env(safe-area-inset-top, 0)' : undefined }}
    >
      <nav className="container" aria-label={t.nav.mainNavigation}>
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4">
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
                  {t.nav[item.id]}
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
              ref={menuButtonRef}
              type="button"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border bg-white/[0.04] text-text-muted hover:text-text hover:bg-white/[0.08] transition-colors"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto py-4 border-t border-b border-border bg-bg-elevated/95 backdrop-blur-2xl shadow-xl animate-slide-down safe-bottom"
          style={{ paddingBottom: 'calc(4rem + env(safe-area-inset-bottom, 0))' }}
        >
          <div className="container flex flex-col gap-1">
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
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span>{t.nav[item.id]}</span>
                  <span className="font-mono text-xs text-text-light">#{item.id}</span>
                </a>
              );
            })}

            <div className="flex items-center gap-2.5 pt-4 mt-2 border-t border-border">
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
              {fiverrLink && (
                <LinkIcon
                  platform="fiverr"
                  href={fiverrLink.url}
                  size="sm"
                  aria-label={fiverrLink.ariaLabel}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
