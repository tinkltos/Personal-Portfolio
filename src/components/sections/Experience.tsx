import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useExperience, useEducation } from '../../data/portfolio';
import { useTranslation } from '../../i18n';

export function Experience() {
  const { t } = useTranslation();
  const experience = useExperience();
  const education = useEducation();
  const workExperience = [...experience]
    .filter((job) => job.company !== "Bachelor's Degree")
    .sort((a, b) => {
      if (a.current && !b.current) return -1;
      if (!a.current && b.current) return 1;
      return b.startDate.localeCompare(a.startDate);
    });

  return (
    <section id="experience" className="section border-t border-border" aria-labelledby="experience-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.experience.kicker}</span>
          <h2 id="experience-title" className="section-title">
            {t.experience.title}
          </h2>
          <p className="section-subtitle">
            {t.experience.subtitle}
          </p>
        </motion.div>

        <div className="space-y-14">
          {/* Professional Experience Timeline */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-8 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-accent-bright" aria-hidden="true" />
              <span>{t.experience.professionalExperience}</span>
            </h3>

            <div className="relative pl-9 sm:pl-10">
              {/* Vertical rail centered at x = 12.5px */}
              <div
                className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-accent-bright/60 via-border-strong to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {workExperience.map((job, index) => (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className="relative"
                  >
                    {/* Dot centered on x = 12.5px inside pl-9 (36px) or pl-10 (40px) */}
                    <span
                      className={
                        job.current
                          ? 'absolute -left-[29.5px] sm:-left-[33.5px] top-6 w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-[#08090c]'
                          : 'absolute -left-[29.5px] sm:-left-[33.5px] top-6 w-3 h-3 rounded-full bg-bg-subtle border-2 border-accent-bright ring-4 ring-[#08090c]'
                      }
                      aria-hidden="true"
                    />

                    <div className="surface-panel rounded-2xl p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5 mb-1">
                            <h4 className="text-lg font-semibold text-text">{job.role}</h4>
                            {job.current && (
                              <Badge variant="success" size="sm">
                                {t.experience.current}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-accent-bright font-medium">{job.company}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-text-light shrink-0">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            {formatDate(job.startDate)} – {job.endDate ? formatDate(job.endDate) : t.experience.present}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-4">
                        {job.description}
                      </p>

                      {job.achievements.length > 0 && (
                        <ul className="space-y-2 mb-5" role="list">
                          {job.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-accent-bright/80 mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border" role="list">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            role="listitem"
                            className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[11px] text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-6 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-accent-bright" aria-hidden="true" />
              <span>{t.experience.education}</span>
            </h3>

            <div className="space-y-4">
              {education.map((edu) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45 }}
                  className="surface-panel rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-semibold text-text">
                        {edu.degree} in {edu.field}
                      </h4>
                      <p className="text-sm text-accent-bright font-medium mt-0.5">
                        {edu.institution}
                      </p>
                      {edu.description && (
                        <p className="text-sm text-text-muted mt-2">{edu.description}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-text-light shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {formatDate(edu.startDate)} – {edu.endDate ? formatDate(edu.endDate) : t.experience.present}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}