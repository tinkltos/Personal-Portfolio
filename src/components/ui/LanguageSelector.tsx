import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Globe, Check, ChevronRight, X } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { cn } from '../../utils/cn';

interface LanguageSelectorProps {
  onComplete: () => void;
}

const languages = [
  { code: 'uk' as const, badge: 'UK', name: 'Українська', nativeName: 'Українська', path: '/uk' },
  { code: 'en' as const, badge: 'EN', name: 'English', nativeName: 'English', path: '/en' },
];

export function LanguageSelector({ onComplete }: LanguageSelectorProps) {
  const { t, setLocale, locale } = useTranslation();
  const [selected, setSelected] = useState<'uk' | 'en'>(locale);
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  const applyAndClose = useCallback(
    (code: 'uk' | 'en') => {
      const lang = languages.find((l) => l.code === code);
      setLocale(code);
      if (lang && window.location.pathname !== lang.path) {
        window.history.pushState({}, '', lang.path + window.location.hash);
      }
      onComplete();
    },
    [onComplete, setLocale]
  );

  const handleSkip = useCallback(() => {
    setLocale(locale);
    onComplete();
  }, [locale, onComplete, setLocale]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    // Focus the first radio button (selected language) instead of the close button
    const firstRadio = dialog?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]');
    firstRadio?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
        return;
      }

      if (e.key === 'Tab' && dialog) {
        const items = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [handleSkip]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md safe-area-insets"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-selector-title"
      onClick={handleSkip}
      style={{
        paddingTop: `calc(1rem + env(safe-area-inset-top, 0))`,
        paddingBottom: `calc(1rem + env(safe-area-inset-bottom, 0))`,
        paddingLeft: `calc(1rem + env(safe-area-inset-left, 0))`,
        paddingRight: `calc(1rem + env(safe-area-inset-right, 0))`,
      }}
    >
      <motion.div
        ref={dialogRef}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-2xl bg-bg-elevated border border-border-strong overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.05] border border-border">
              <Globe className="w-4 h-4 text-accent-bright" aria-hidden="true" />
            </div>
            <h2 id="language-selector-title" className="text-lg font-semibold text-text">
              {t.common.chooseLanguage}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-white/[0.06] transition-colors"
            aria-label={t.common.skip}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 space-y-2.5" role="radiogroup" aria-labelledby="language-selector-title">
          {languages.map((lang) => {
            const isSelected = selected === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelected(lang.code)}
                className={cn(
                  'w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl border transition-[border-color,background-color] duration-200',
                  isSelected
                    ? 'bg-accent/[0.10] border-accent-bright/50'
                    : 'border-border hover:border-border-strong hover:bg-white/[0.04]'
                )}
              >
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/[0.05] border border-white/[0.1] font-mono text-xs font-medium text-text shrink-0"
                  aria-hidden="true"
                >
                  {lang.badge}
                </span>
                <div className="flex-1 text-left">
                  <p className="font-medium text-text">{lang.nativeName}</p>
                  <p className="text-xs text-text-muted">{lang.name}</p>
                </div>
                <span
                  className={cn(
                    'flex items-center justify-center w-6 h-6 rounded-full border transition-colors shrink-0',
                    isSelected
                      ? 'bg-[#f5f5f7] border-[#f5f5f7] text-[#08090c]'
                      : 'border-border-strong bg-transparent text-transparent'
                  )}
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="px-4 pb-4 pt-1 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => applyAndClose(selected)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f5f5f7] text-[#08090c] font-medium text-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-elevated"
          >
            <span>{t.common.continue}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 pb-4 text-center">
          <p className="text-xs text-text-light">{t.common.languageDescription}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
