import { useState, useRef, useEffect, useId } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { cn } from '../../utils/cn';

const languages = [
  { code: 'uk' as const, label: 'UA', name: 'Українська', path: '/uk' },
  { code: 'en' as const, label: 'EN', name: 'English', path: '/en' },
];

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function LanguageSwitcher({ variant = 'header', className }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: 'uk' | 'en') => {
    const lang = languages.find((l) => l.code === code);
    setLocale(code);
    if (lang && window.location.pathname !== lang.path) {
      window.history.pushState({}, '', lang.path + window.location.hash);
    }
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleOptionKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      optionRefs.current[(index + 1) % languages.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      optionRefs.current[(index - 1 + languages.length) % languages.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      optionRefs.current[languages.length - 1]?.focus();
    }
  };

  const currentLang = languages.find((l) => l.code === locale) || languages[0];
  const isFooter = variant === 'footer';

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-xs font-medium transition-colors',
          'text-text-muted hover:text-text hover:bg-white/[0.04] min-h-[36px]'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-label={`${t.common.language}: ${currentLang.name}`}
      >
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{currentLang.label}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="w-3.5 h-3.5 text-text-muted flex items-center justify-center"
          aria-hidden="true"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={listboxId}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: isFooter ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: isFooter ? 6 : -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className={cn(
              'absolute w-44 rounded-xl bg-bg-elevated border border-border-strong py-1.5 shadow-xl overflow-hidden',
              isFooter
                ? 'bottom-full left-0 sm:left-auto sm:right-0 mb-2 z-50'
                : 'right-0 top-full mt-1.5 z-[60]'
            )}
            role="listbox"
            aria-label={t.common.language}
          >
            {languages.map((lang, idx) => {
              const isSelected = locale === lang.code;
              return (
                <button
                  key={lang.code}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(lang.code)}
                  onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
                    isSelected
                      ? 'bg-white/[0.06] text-text'
                      : 'text-text-muted hover:text-text hover:bg-white/[0.04]'
                  )}
                >
                  <span className="font-mono text-xs font-medium text-text w-6 text-left">
                    {lang.label}
                  </span>
                  <span className="text-text-muted flex-1 text-left truncate">{lang.name}</span>
                  <Check
                    className={cn(
                      'w-3.5 h-3.5 shrink-0 transition-opacity',
                      isSelected ? 'opacity-100 text-accent-bright' : 'opacity-0'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
