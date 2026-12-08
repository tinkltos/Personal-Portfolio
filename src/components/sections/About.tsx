import { motion } from 'framer-motion';
import { Globe, MapPin, Sparkles } from 'lucide-react';
import { useCVSummary, usePersonalInfo, useLanguages } from '../../data/portfolio';
import { useTranslation } from '../../i18n';

export function About() {
  const { t } = useTranslation();
  const cvSummary = useCVSummary();
  const personalInfo = usePersonalInfo();
  const languages = useLanguages();

  return (
    <section id="about" className="section border-t border-border" aria-labelledby="about-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.about.kicker}</span>
          <h2 id="about-title" className="section-title">
            {t.about.title}
          </h2>
          <p className="section-subtitle">{t.about.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-7 space-y-6 min-w-0"
          >
            {/* Personal portrait — editorial row with the lead paragraph; monochrome to match the cool dark palette */}
            <div className="lg:flex lg:items-start lg:gap-8">
              <figure className="mx-auto mb-2 w-full max-w-[240px] shrink-0 lg:order-2 lg:mx-0 lg:mb-0 lg:w-64">
                <img
                  src="/assets/taras-portrait.jpg"
                  alt={t.about.portraitAlt}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover rounded-2xl border border-border [filter:grayscale(1)_contrast(1.05)]"
                />
              </figure>
              <p className="text-lg text-text leading-relaxed font-normal min-w-0">{cvSummary}</p>
            </div>
            <p className="text-base text-text-muted leading-relaxed">{t.about.description1}</p>
            <p className="text-base text-text-muted leading-relaxed">{t.about.description2}</p>

            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
                  {t.about.location}
                </div>
                <p className="text-sm font-medium text-text">{personalInfo.location}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  {t.about.availability}
                </div>
                <p className="text-sm font-medium text-text">{personalInfo.availability}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <Globe className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
                  {t.about.languages}
                </div>
                <p className="text-sm font-medium text-text">
                  {languages.map((l) => l.name).join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Structured Capabilities Inspector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="surface-panel rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-white/[0.02]">
                <span className="font-mono text-xs text-text-muted">
                  {t.about.capabilitiesManifest}
                </span>
                <span className="font-mono text-xs text-accent-bright">
                  {t.about.focusAreas.length} {t.about.domains}
                </span>
              </div>
              <ul className="divide-y divide-border" aria-label={t.about.coreFocusAreas}>
                {t.about.focusAreas.map((area) => (
                  <li
                    key={area.index}
                    className="px-5 py-3.5 flex items-start gap-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="font-mono text-xs text-accent-bright pt-0.5 shrink-0">
                      {area.index}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text">{area.name}</p>
                      <p className="text-xs text-text-muted mt-0.5">{area.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="px-5 py-3.5 border-t border-border bg-black/20 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-text-light">{t.about.communication}</span>
                <div className="flex flex-wrap gap-3 font-mono text-xs text-text-muted">
                  {languages.map((lang) => (
                    <span key={lang.name}>
                      {lang.name} <span className="text-text-light">({lang.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
