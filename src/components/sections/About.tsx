import { motion } from 'framer-motion';
import { Globe, MapPin, Sparkles } from 'lucide-react';
import { personalInfo, cvData, languages } from '../../data/portfolio';

const focusAreas = [
  { index: '01', name: 'Full Stack Development', detail: 'React, Angular, TypeScript interfaces' },
  { index: '02', name: 'Backend Engineering', detail: 'Node.js, NestJS, Express, FastAPI' },
  { index: '03', name: 'API & Data Architecture', detail: 'REST, GraphQL, WebSockets, PostgreSQL' },
  { index: '04', name: 'Business Automation', detail: 'n8n pipelines & Telegram Mini Apps' },
  { index: '05', name: 'AI Integrations', detail: 'OpenAI APIs, LangChain, local ComfyUI' },
];

export function About() {
  return (
    <section id="about" className="section border-t border-border/60" aria-labelledby="about-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">01 / About</span>
          <h2 id="about-title" className="section-title">
            Engineering products end to end.
          </h2>
          <p className="section-subtitle">
            From system design and database modeling to refined user interfaces and production deployment.
          </p>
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
            <p className="text-lg text-text leading-relaxed font-normal">
              {cvData.summary}
            </p>
            <p className="text-base text-text-muted leading-relaxed">
              I build end-to-end software products from architecture and API design
              to polished interfaces and production deployment. My work spans web applications,
              backend systems, and AI automation tools that solve real business problems.
            </p>
            <p className="text-base text-text-muted leading-relaxed">
              Currently focused on AI automation workflows, local-first AI applications, and helping
              businesses integrate AI into existing systems through n8n, custom
              integrations, and Telegram-based products.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
                  Location
                </div>
                <p className="text-sm font-medium text-text">{personalInfo.location}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Availability
                </div>
                <p className="text-sm font-medium text-text">{personalInfo.availability}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-border">
                <div className="flex items-center gap-2 text-xs font-mono text-text-light uppercase tracking-wider mb-1.5">
                  <Globe className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
                  Languages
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
                <span className="font-mono text-xs text-text-muted">capabilities.manifest</span>
                <span className="font-mono text-[11px] text-accent-bright">5 domains</span>
              </div>
              <ul className="divide-y divide-border" role="list" aria-label="Core focus areas">
                {focusAreas.map((area) => (
                  <li key={area.index} className="px-5 py-3.5 flex items-start gap-4 hover:bg-white/[0.02] transition-colors">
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
                <span className="font-mono text-xs text-text-light">Communication</span>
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
