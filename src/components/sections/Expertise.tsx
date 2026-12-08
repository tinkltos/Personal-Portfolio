import { motion } from 'framer-motion';
import { Award, Cpu, Database, Layout, Server, ArrowUpRight } from 'lucide-react';
import { useSkillCategories, certifications } from '../../data/portfolio';
import { useTranslation } from '../../i18n';

const categoryMeta: Record<string, { icon: React.ReactNode; subtitleKey: string }> = {
  Frontend: {
    icon: <Layout className="w-4 h-4 text-accent-bright" aria-hidden="true" />,
    subtitleKey: 'expertise.frontend.subtitle',
  },
  Backend: {
    icon: <Server className="w-4 h-4 text-accent-bright" aria-hidden="true" />,
    subtitleKey: 'expertise.backend.subtitle',
  },
  Database: {
    icon: <Database className="w-4 h-4 text-accent-bright" aria-hidden="true" />,
    subtitleKey: 'expertise.database.subtitle',
  },
  'AI & Automation': {
    icon: <Cpu className="w-4 h-4 text-accent-bright" aria-hidden="true" />,
    subtitleKey: 'expertise.aiAutomation.subtitle',
  },
};

const exploring = ['Rust', 'WebAssembly', 'Tauri', 'Kubernetes', 'MLOps'];

export function Expertise() {
  const { t } = useTranslation();
  const skillCategories = useSkillCategories();

  return (
    <section id="expertise" className="section border-t border-border" aria-labelledby="expertise-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.expertise.kicker}</span>
          <h2 id="expertise-title" className="section-title">
            {t.expertise.title}
          </h2>
          <p className="section-subtitle">
            {t.expertise.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const meta = categoryMeta[category.category];
            return (
              <motion.article
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="surface-panel rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border bg-white/[0.02]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-accent-light border border-accent-bright/20 flex items-center justify-center shrink-0">
                      {meta?.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-text truncate">
                        {category.category}
                      </h3>
                      {meta?.subtitleKey && (
                        <p className="text-xs text-text-light truncate">{t[meta.subtitleKey]}</p>
                      )}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-text-light shrink-0">
                    {category.skills.length} {t.expertise.items}
                  </span>
                </div>

                <div className="p-5 grid sm:grid-cols-2 gap-2.5" role="list">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      role="listitem"
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04] transition-colors"
                    >
                      <span className="text-sm font-medium text-text truncate">
                        {skill.name}
                      </span>
                      {skill.years && (
                        <span className="font-mono text-[11px] text-text-light shrink-0">
                          {skill.years}y+
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Exploring + Certifications Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 grid lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-6 surface-panel rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-accent-bright uppercase tracking-wider">
                {t.expertise.currentlyExploring}
              </span>
              <p className="text-sm text-text-muted mt-1">
                {t.expertise.exploringDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {exploring.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 surface-panel rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-accent-bright uppercase tracking-wider flex items-center gap-2">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                {t.expertise.certifications}
              </span>
              <span className="font-mono text-xs text-text-light">{certifications.length} {t.expertise.verified}</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-2 p-3 rounded-xl bg-white/[0.025] border border-white/[0.07] hover:border-border-strong hover:bg-white/[0.05] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text leading-snug group-hover:text-white">
                      {cert.name}
                    </p>
                    <p className="font-mono text-[11px] text-text-light mt-1">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-light group-hover:text-accent-bright shrink-0 mt-0.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}