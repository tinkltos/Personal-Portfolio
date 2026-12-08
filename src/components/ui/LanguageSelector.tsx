import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, ChevronRight } from 'lucide-react';
import { useTranslation } from '../../i18n/I18nContext';
import { cn } from '../../utils/cn';

interface LanguageSelectorProps {
  onComplete: () => void;
  isOpen: boolean;
}

const languages = [
  { code: 'uk' as const, name: 'Українська', nativeName: 'Українська', flag: '🇺🇦', path: '/uk' },
  { code: 'en' as const, name: 'English', nativeName: 'English', flag: '🇺🇸', path: '/en' },
];

export function LanguageSelector({ onComplete, isOpen }: LanguageSelectorProps) {
  const { t, setLocale, locale } = useTranslation();
  const [selected, setSelected] = useState(locale);

  const handleConfirm = () => {
    const lang = languages.find(l => l.code === selected);
    if (lang) {
      setLocale(selected);
      window.location.href = lang.path;
    }
    onComplete();
  };

  const handleSelect = (code: 'uk' | 'en') => {
    setSelected(code);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-selector-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md rounded-2xl bg-[#0e1015] border border-white/10 overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10">
                <Globe className="w-5 h-5 text-accent-bright" aria-hidden="true" />
              </div>
              <h2 id="language-selector-title" className="text-lg font-semibold text-text">
                {t.common.chooseLanguage}
              </h2>
            </div>
          </div>

          {/* Language Options */}
          <div className="p-4 space-y-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                className={cn(
                  'w-full relative flex items-center gap-4 px-4 py-4 rounded-xl border transition-all duration-200',
                  selected === lang.code
                    ? 'bg-white/5 border-accent-bright/50 bg-accent-light/10'
                    : 'border-white/10 hover:border-white/20 hover:bg-white/3'
                )}
              >
                <span className="text-3xl" aria-hidden="true">{lang.flag}</span>
                <div className="flex-1 text-left">
                  <p className="font-medium text-text">{lang.nativeName}</p>
                  <p className="text-sm text-text-muted">{lang.name}</p>
                </div>
                {selected === lang.code && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex items-center justify-center w-7 h-7 rounded-full bg-accent-bright text-white"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* Confirm Button */}
          <div className="px-4 pb-4 pt-2">
            <motion.button
              type="button"
              onClick={handleConfirm}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent-bright text-white font-medium text-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1015]"
            >
              {t.common.continue}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Skip/Alternative */}
          <div className="px-4 pb-4 text-center">
            <p className="text-xs text-text-muted">
              {t.common.languageDescription}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}