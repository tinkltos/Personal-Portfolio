import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, Terminal } from 'lucide-react';
import { LinkIcon } from '../ui/LinkIcon';
import { Button } from '../ui/Button';
import { usePersonalInfo, useLanguages, certifications } from '../../data/portfolio';
import { cn } from '../../utils/cn';
import { useTranslation } from '../../i18n';

const scrollTo = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    const headerOffset = 76;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
};

type TabKey = 'profile' | 'runtime';

export function Hero() {
  const { t } = useTranslation();
  const personalInfo = usePersonalInfo();
  const languages = useLanguages();
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const profileTabRef = useRef<HTMLButtonElement>(null);
  const runtimeTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: TabKey = activeTab === 'profile' ? 'runtime' : 'profile';
      setActiveTab(next);
      (next === 'profile' ? profileTabRef : runtimeTabRef).current?.focus();
    }
  };

  return (
    <section
      id="home"
      className={cn(
        'relative flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24',
        'full-screen-section'
      )}
      aria-labelledby="hero-title"
    >
      <div className="container flex-1 flex items-center">
        <div className="grid w-full lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Primary Editorial Positioning */}
          <div className="lg:col-span-7 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-text-muted">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{t.hero.availability}</span>
                <span className="text-text-light" aria-hidden="true">·</span>
                <span className="text-text-light">{personalInfo.location}</span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.25rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-text tracking-[-0.035em] leading-[1.08] mb-5 md:text-center lg:text-left"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl lg:text-[1.375rem] font-medium text-text/90 tracking-[-0.015em] mb-4 md:text-center lg:text-left"
            >
              {personalInfo.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed mb-8 md:max-w-none md:text-center lg:max-w-xl lg:text-left"
            >
              {personalInfo.subtitle} {t.hero.subtitleExtra}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 mb-8 md:justify-center lg:justify-start"
            >
              <Button
                as="a"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('projects');
                }}
                variant="primary"
                size="md"
                className="sm:w-auto"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => scrollTo('contact')}
              >
                {t.hero.contactMe}
              </Button>
              <Button
                as="a"
                href={t.hero.cvHref}
                download={t.hero.cvFilename}
                variant="ghost"
                size="md"
                leftIcon={<Download className="w-4 h-4" aria-hidden="true" />}
                className="w-full sm:w-auto border border-white/[0.08] sm:border-transparent"
              >
                {t.hero.downloadCV}
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 md:justify-center lg:justify-start"
              aria-label={t.common.socialLinks}
            >
              {personalInfo.socialLinks.map((social) => (
                <li key={social.platform}>
                  <LinkIcon
                    platform={social.platform}
                    href={social.url}
                    size="md"
                    aria-label={social.ariaLabel}
                  />
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Refined IDE Inspector Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="surface-panel rounded-2xl overflow-hidden">
              {/* Editor Tab Chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-white/[0.02]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.14]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.14]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.14]" />
                </div>

                <div
                  className="flex items-center gap-1 bg-black/30 p-0.5 rounded-lg border border-white/[0.06]"
                  role="tablist"
                  aria-label={t.hero.tabsLabel}
                >
                  <button
                    ref={profileTabRef}
                    id="hero-tab-profile"
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'profile'}
                    aria-controls="hero-panel-profile"
                    tabIndex={activeTab === 'profile' ? 0 : -1}
                    onClick={() => setActiveTab('profile')}
                    onKeyDown={handleTabKeyDown}
                    className={cn(
                      'px-2.5 py-1 rounded-md font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
                      activeTab === 'profile'
                        ? 'bg-white/[0.1] text-text'
                        : 'text-text-light hover:text-text-muted'
                    )}
                  >
                    {t.hero.profileTab}
                  </button>
                  <button
                    ref={runtimeTabRef}
                    id="hero-tab-runtime"
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'runtime'}
                    aria-controls="hero-panel-runtime"
                    tabIndex={activeTab === 'runtime' ? 0 : -1}
                    onClick={() => setActiveTab('runtime')}
                    onKeyDown={handleTabKeyDown}
                    className={cn(
                      'px-2.5 py-1 rounded-md font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
                      activeTab === 'runtime'
                        ? 'bg-white/[0.1] text-text'
                        : 'text-text-light hover:text-text-muted'
                    )}
                  >
                    {t.hero.stackTab}
                  </button>
                </div>

                <span className="font-mono text-xs text-text-light hidden sm:inline">
                  {t.hero.utf8}
                </span>
              </div>

              {/* Code Content */}
              <div
                id={activeTab === 'profile' ? 'hero-panel-profile' : 'hero-panel-runtime'}
                role="tabpanel"
                aria-labelledby={activeTab === 'profile' ? 'hero-tab-profile' : 'hero-tab-runtime'}
                className="p-3 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-[1.7] overflow-x-auto"
              >
                {activeTab === 'profile' ? (
                  <pre className="text-text-muted">
                    <code>
                      <CodeLine n={1}>
                        <span className="text-purple-300">export const</span>{' '}
                        <span className="text-accent-bright">engineer</span>{' '}
                        <span className="text-text-light">=</span> {'{'}
                      </CodeLine>
                      <CodeLine n={2}>
                        {'  '}name<span className="text-text-light">:</span>{' '}
                        <span className="text-emerald-300">"{personalInfo.name}"</span>,
                      </CodeLine>
                      <CodeLine n={3}>
                        {'  '}role<span className="text-text-light">:</span>{' '}
                        <span className="text-emerald-300">"{t.hero.role}"</span>,
                      </CodeLine>
                      <CodeLine n={4}>
                        {'  '}location<span className="text-text-light">:</span>{' '}
                        <span className="text-emerald-300">"{personalInfo.location}"</span>,
                      </CodeLine>
                      <CodeLine n={5}>
                        {'  '}status<span className="text-text-light">:</span>{' '}
                        <span className="text-emerald-300">"{t.hero.availability}"</span>,
                      </CodeLine>
                      <CodeLine n={6}>
                        {'  '}focus<span className="text-text-light">:</span> [
                      </CodeLine>
                      <CodeLine n={7}>
                        {'    '}<span className="text-emerald-300">"{t.hero.focus.web}"</span>,
                      </CodeLine>
                      <CodeLine n={8}>
                        {'    '}<span className="text-emerald-300">"{t.hero.focus.backend}"</span>,
                      </CodeLine>
                      <CodeLine n={9}>
                        {'    '}<span className="text-emerald-300">"{t.hero.focus.ai}"</span>,
                      </CodeLine>
                      <CodeLine n={10}>
                        {'  '}],
                      </CodeLine>
                      <CodeLine n={11}>
                        {'}'} <span className="text-purple-300">as const</span>;
                      </CodeLine>
                    </code>
                  </pre>
                ) : (
                  <pre className="text-text-muted">
                    <code>
                      <CodeLine n={1}>{'{'}</CodeLine>
                      <CodeLine n={2}>
                        {'  '}<span className="text-accent-bright">"core"</span>
                        <span className="text-text-light">:</span> [
                        <span className="text-emerald-300">"TypeScript"</span>,{' '}
                        <span className="text-emerald-300">"React"</span>,{' '}
                        <span className="text-emerald-300">"Node.js"</span>],
                      </CodeLine>
                      <CodeLine n={3}>
                        {'  '}<span className="text-accent-bright">"data"</span>
                        <span className="text-text-light">:</span> [
                        <span className="text-emerald-300">"PostgreSQL"</span>,{' '}
                        <span className="text-emerald-300">"MongoDB"</span>,{' '}
                        <span className="text-emerald-300">"Redis"</span>],
                      </CodeLine>
                      <CodeLine n={4}>
                        {'  '}<span className="text-accent-bright">"ai"</span>
                        <span className="text-text-light">:</span> [
                        <span className="text-emerald-300">"OpenAI"</span>,{' '}
                        <span className="text-emerald-300">"n8n"</span>,{' '}
                        <span className="text-emerald-300">"ComfyUI"</span>],
                      </CodeLine>
                      <CodeLine n={5}>
                        {'  '}<span className="text-accent-bright">"languages"</span>
                        <span className="text-text-light">:</span> [
                        {languages.map((l, i) => (
                          <span key={l.name}>
                            <span className="text-emerald-300">"{l.name}"</span>
                            {i < languages.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                        ],
                      </CodeLine>
                      {certifications.length > 0 ? (
                        <>
                          <CodeLine n={6}>
                            {'  '}<span className="text-accent-bright">"certified"</span>
                            <span className="text-text-light">:</span> [
                          </CodeLine>
                          {certifications.map((c, i) => (
                            <CodeLine key={c.name} n={7 + i}>
                              {'    '}<span className="text-emerald-300">"{c.name}"</span>
                              {i < certifications.length - 1 ? ',' : ''}
                            </CodeLine>
                          ))}
                          <CodeLine n={7 + certifications.length}>{'  ]'}</CodeLine>
                          <CodeLine n={8 + certifications.length}>{'}'}</CodeLine>
                        </>
                      ) : (
                        <CodeLine n={6}>{'}'}</CodeLine>
                      )}
                    </code>
                  </pre>
                )}
              </div>

              {/* Terminal Copy Bar */}
              <div className="flex items-center justify-between gap-2.5 px-4 py-3 border-t border-border bg-black/25">
                <div className="flex items-center gap-2 min-w-0 font-mono text-xs text-text-muted">
                  <Terminal className="w-3.5 h-3.5 text-accent-bright shrink-0" aria-hidden="true" />
                  <span className="truncate">{personalInfo.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(personalInfo.email)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] font-mono text-xs text-text transition-colors shrink-0"
                  aria-label={t.hero.copyEmail}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="hidden sm:inline text-emerald-300">{t.hero.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                      <span className="hidden sm:inline">{t.hero.copyEmail}</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? t.hero.copiedAnnouncement : ''}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CodeLine({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="flex">
      <span
        className="select-none w-6 sm:w-7 shrink-0 text-right pr-2 sm:pr-3 text-text-light/70"
        aria-hidden="true"
      >
        {n}
      </span>
      <span className="flex-1 whitespace-pre">{children}</span>
    </span>
  );
}
