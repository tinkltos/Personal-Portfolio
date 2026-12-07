import { motion } from 'framer-motion';
import { personalInfo, cvData } from '../../data/portfolio';
import { Badge } from '../ui/Badge';

export function About() {
  const focusAreas = [
    'Full Stack Development',
    'Backend Engineering',
    'API Architecture',
    'Business Automation',
    'AI Integrations',
  ];

  return (
    <section id="about" className="section bg-bg" aria-labelledby="about-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 id="about-title" className="section-title">
            About Me
          </h2>
          <p className="section-subtitle">
            A brief introduction to my background and what I do.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <p className="text-lg text-text-muted leading-relaxed">
                {cvData.summary}
              </p>
              <p className="text-base text-text-muted leading-relaxed">
                I specialize in building end-to-end software products — from architecture and API design
                to polished user interfaces and production deployment. My work spans web applications,
                backend systems, and AI-powered automation tools that solve real business problems.
              </p>
              <p className="text-base text-text-muted leading-relaxed">
                Currently focused on AI automation workflows, local-first AI applications, and helping
                businesses integrate AI capabilities into their existing systems through n8n, custom
                integrations, and Telegram-based products.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="list" aria-label="Focus areas">
              {focusAreas.map((area) => (
                <Badge key={area} variant="outline" role="listitem">
                  {area}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm text-text-light">Location</p>
                <p className="text-base font-medium text-text">{personalInfo.location}</p>
              </div>
              <div>
                <p className="text-sm text-text-light">Availability</p>
                <p className="text-base font-medium text-text">{personalInfo.availability}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-light to-transparent rounded-2xl blur-2xl opacity-30" aria-hidden="true" />
              <div className="relative rounded-2xl border border-border bg-bg-elevated p-8 h-full flex items-center justify-center">
                <div className="text-center max-w-xs">
                  <svg
                    className="w-24 h-24 mx-auto text-accent mb-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                  <h3 className="text-xl font-semibold text-text mb-2">Software Craftsmanship</h3>
                  <p className="text-text-muted">
                    Clean code, thoughtful architecture, and attention to detail in every project.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}