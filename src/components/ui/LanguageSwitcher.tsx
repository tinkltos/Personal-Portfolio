import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown } from 'lucide-react';
import { useTranslation } from '../../i18n/I18nContext';
import { cn } from '../../utils/cn';

const languages = [
  { code: 'uk' as const, label: 'UA', name: 'Українська', path: '/uk' },
  { code: 'en' as const, label: 'EN', name: 'English', path: '/en' },
];

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer' | 'mobile';
  className?: string;
}

export function LanguageSwitcher({ variant = 'header', className }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSelect = (code: 'uk' | 'en') => {
    const lang = languages.find(l => l.code === code);
    if (lang) {
      setLocale(code);
      // Navigate to the language-specific URL for SEO-friendly routing
      window.location.href = lang.path;
    }
    setIsOpen(false);
  };

  const currentLang = languages.find(l => l.code === locale) || languages[0];

  if (variant === 'footer') {
    return (
      <div className={cn('relative inline-block', className)}>
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-xs font-medium transition-colors',
            'text-text-muted hover:text-text hover:bg-white/[0.04]'
          )}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={t.common.language}
        >
          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{currentLang.label}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-3.5 h-3.5 text-text-muted flex items-center justify-center"
            aria-hidden="true"
            style={{ transformOrigin: 'center center' }}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              ref={dropdownRef}
              className="absolute bottom-full left-0 mb-2 w-36 rounded-xl bg-[#0e1015] border border-white/10 py-1.5 shadow-xl overflow-hidden"
              role="listbox"
              aria-label={t.common.language}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={locale === lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors',
                    locale === lang.code
                      ? 'bg-white/5 text-text'
                      : 'text-text-muted hover:text-text hover:bg-white/3'
                  )}
                >
                  {locale === lang.code && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 flex-shrink-0 flex items-center justify-center text-emerald-400"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.span>
                  )}
                  <span className="font-mono font-medium">{lang.label}</span>
                  <span className="text-text-muted ml-auto hidden sm:inline">{lang.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Header/Mobile variant
  return (
    <div className={cn('relative inline-block', className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-xs font-medium transition-colors',
          variant === 'mobile'
            ? 'text-text-muted hover:text-text hover:bg-white/[0.04] w-full justify-between'
            : 'text-text-muted hover:text-text hover:bg-white/[0.04]'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t.common.language}
      >
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{currentLang.label}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-3.5 h-3.5 text-text-muted flex items-center justify-center"
          aria-hidden="true"
          style={{ transformOrigin: 'center center' }}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            ref={dropdownRef}
            className={cn(
              'absolute right-0 top-full mt-1.5 w-40 rounded-xl bg-[#0e1015] border border-white/10 py-1.5 shadow-xl overflow-hidden z-[60]',
              variant === 'mobile' && 'left-0 right-auto w-full'
            )}
            role="listbox"
            aria-label={t.common.language}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={locale === lang.code}
                onClick={() => handleSelect(lang.code)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors',
                  locale === lang.code
                    ? 'bg-white/5 text-text'
                    : 'text-text-muted hover:text-text hover:bg-white/3'
                )}
              >
                <span className="font-mono font-medium text-text">{lang.label}</span>
                <span className="text-text-muted ml-auto">{lang.name}</span>
                {locale === lang.code && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-4 h-4 flex-shrink-0 flex items-center justify-center text-emerald-400"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}