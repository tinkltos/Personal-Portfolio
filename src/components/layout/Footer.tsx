import { Link } from 'react-scroll';
import { LinkIcon } from '../ui/LinkIcon';
import { personalInfo } from '../../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-border bg-bg-elevated/50" role="contentinfo">
      <div className="container py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="space-y-6">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="font-semibold text-xl text-text hover:opacity-80 transition-opacity inline-block"
              aria-label="Go to top"
            >
              {personalInfo.name}
            </Link>
            <p className="text-text-muted max-w-xs">
              {personalInfo.subtitle}
            </p>
            <div className="flex items-center gap-3" role="list" aria-label="Social links">
              {personalInfo.socialLinks.map((social) => (
                <LinkIcon
                  key={social.platform}
                  platform={social.platform as 'github' | 'linkedin' | 'fiverr' | 'email' | 'website'}
                  href={social.url}
                  size="md"
                  aria-label={social.ariaLabel}
                  role="listitem"
                />
              ))}
            </div>
          </div>

          <nav className="space-y-4" aria-label="Footer navigation">
            <h3 className="font-semibold text-text">Navigate</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href.replace('#', '')}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="text-text-muted hover:text-accent transition-colors cursor-pointer"
                    spy={true}
                    activeClass="text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h3 className="font-semibold text-text">Connect</h3>
            <address className="not-italic space-y-3 text-text-muted">
              <a href={`mailto:${personalInfo.email}`} className="hover:text-accent transition-colors flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {personalInfo.email}
              </a>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {personalInfo.location}
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a href="#privacy" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-accent transition-colors">Terms</a>
            <span aria-hidden="true">·</span>
            <span>Built with React, TypeScript, Tailwind CSS, Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}