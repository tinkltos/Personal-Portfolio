import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { LinkIcon } from '../ui/LinkIcon';
import { usePersonalInfo } from '../../data/portfolio';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useTranslation } from '../../i18n';

const CURRENT_YEAR = new Date().getFullYear();

type FooterNavId = 'about' | 'projects' | 'expertise' | 'experience' | 'contact';

const footerLinks: ReadonlyArray<{ id: FooterNavId }> = [
  { id: 'about' },
  { id: 'projects' },
  { id: 'expertise' },
  { id: 'experience' },
  { id: 'contact' },
];

function scrollToSection(id: string) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function Footer() {
  const { t } = useTranslation();
  const personalInfo = usePersonalInfo();

  return (
    <footer className="relative z-10 border-t border-border bg-bg-deep safe-bottom" role="contentinfo" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
      <div className="container py-12 lg:py-16">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-flex items-center gap-2.5 group"
              aria-label={t.common.home}
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.1] font-mono text-xs font-medium text-text">
                TL
              </span>
              <span className="font-semibold text-lg text-text group-hover:text-white transition-colors">
                {personalInfo.name}
              </span>
            </a>

            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              {personalInfo.headline}. {personalInfo.subtitle}
            </p>

            <ul className="flex items-center gap-2.5 pt-1" aria-label={t.common.socialLinks}>
              {personalInfo.socialLinks.map((social) => (
                <li key={social.platform}>
                  <LinkIcon
                    platform={social.platform}
                    href={social.url}
                    size="sm"
                    aria-label={social.ariaLabel}
                  />
                </li>
              ))}
            </ul>
          </div>

          <nav className="md:col-span-3 space-y-3" aria-label={t.footer.navigation}>
            <h2 className="font-mono text-xs uppercase tracking-wider text-text-light">
              {t.footer.navigation}
            </h2>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-sm text-text-muted hover:text-text transition-colors"
                  >
                    {t.nav[link.id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-text-light">
              {t.footer.contact}
            </h2>
            <address className="not-italic space-y-2.5 text-sm text-text-muted">
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-text transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                <span>
                  {personalInfo.location} · {personalInfo.availability}
                </span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-text-light">
            © {CURRENT_YEAR} {personalInfo.name} · {t.footer.builtWith}
          </p>

          <div className="flex items-center gap-4">
            <LanguageSwitcher variant="footer" />
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-text transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
