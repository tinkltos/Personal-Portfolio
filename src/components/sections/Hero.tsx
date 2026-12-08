import { useState } from 'react';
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

const handleCopyEmail = async (email: string) => {
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    // Fallback ignored if clipboard blocked
  }
};

type TabKey = 'profile' | 'runtime';

export function Hero() {
  const { t } = useTranslation();
  const personalInfo = usePersonalInfo();
  const languages = useLanguages();
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [copied] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[min(100vh,860px)] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Primary Editorial Positioning */}
          <div className="lg:col-span-7 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-text-muted">
                <span className="relative flex h-2 w-2 shrink-0">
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
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-text tracking-[-0.035em] leading-[1.08] mb-5"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl lg:text-[1.375rem] font-medium text-text/90 tracking-[-0.015em] mb-4"
            >
              {personalInfo.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed mb-8"
            >
              {personalInfo.subtitle} {t.hero.subtitleExtra}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 mb-9"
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
                className="w-full sm:w-auto"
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
                href="/cv.pdf"
                download="Taras_Lytvynskyi_CV.pdf"
                variant="ghost"
                size="md"
                leftIcon={<Download className="w-4 h-4" aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                {t.hero.downloadCV}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
              role="list"
              aria-label={t.common.socialLinks}
            >
              {personalInfo.socialLinks.map((social) => (
                <LinkIcon
                  key={social.platform}
                  platform={social.platform}
                  href={social.url}
                  size="md"
                  aria-label={social.ariaLabel}
                  role="listitem"
                />
              ))}
            </motion.div>
          </div>

          {/* Right: Refined IDE Inspector Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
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

                <div className="flex items-center gap-1 bg-black/30 p-0.5 rounded-lg border border-white/[0.06]" role="tablist" aria-label={t.hero.tabsLabel}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'profile'}
                    onClick={() => setActiveTab('profile')}
                    className={cn(
                      'px-2.5 py-1 rounded-md font-mono text-xs transition-colors',
                      activeTab === 'profile'
                        ? 'bg-white/[0.1] text-text'
                        : 'text-text-light hover:text-text-muted'
                    )}
                  >
                    {t.hero.profileTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'runtime'}
                    onClick={() => setActiveTab('runtime')}
                    className={cn(
                      'px-2.5 py-1 rounded-md font-mono text-xs transition-colors',
                      activeTab === 'runtime'
                        ? 'bg-white/[0.1] text-text'
                        : 'text-text-light hover:text-text-muted'
                    )}
                  >
                    {t.hero.stackTab}
                  </button>
                </div>

                <span className="font-mono text-[11px] text-text-light hidden sm:inline">
                  {t.hero.utf8}
                </span>
              </div>

              {/* Code Content */}
              <div className="p-4 sm:p-5 font-mono text-[11.5px] sm:text-[13px] leading-[1.7] overflow-x-auto">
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
                    </code>
                  </pre>
                )}
              </div>

              {/* Terminal Copy Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-border bg-black/25">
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
                      <span className="text-emerald-300">{t.hero.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                      <span>{t.hero.copyEmail}</span>
                    </>
                  )}
                </button>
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
      <span className="select-none w-7 shrink-0 text-right pr-3 text-text-light/50">{n}</span>
      <span className="flex-1 whitespace-pre">{children}</span>
    </span>
  );
}