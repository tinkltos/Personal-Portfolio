import { motion } from 'framer-motion';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { experience, education } from '../../data/portfolio';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
          <p className="section-subtitle">
            Professional journey and educational background.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-text mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-accent" aria-hidden="true" />
              Professional Experience
            </h3>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
              <div className="space-y-8 pl-16">
                {experience.map((job, index) => (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="relative">
                      <div className="absolute left-[-16px] top-1 w-3 h-3 rounded-full bg-accent border-4 bg-bg-elevated border-border" aria-hidden="true" />
                      <Card variant="bordered" padding="md">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <CardTitle className="text-lg">{job.role}</CardTitle>
                              {job.current && (
                                <Badge variant="default" size="sm">Current</Badge>
                              )}
                            </div>
                            <p className="text-accent font-medium">{job.company}</p>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-text-muted shrink-0">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" aria-hidden="true" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" aria-hidden="true" />
                              {formatDate(job.startDate)} – {job.endDate ? formatDate(job.endDate) : 'Present'}
                            </span>
                          </div>
                        </div>

                        <CardDescription className="text-base mb-4">{job.description}</CardDescription>

                        {job.achievements.length > 0 && (
                          <ul className="space-y-2 mb-4" role="list">
                            {job.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2 text-text-muted text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex flex-wrap gap-2" role="list">
                          {job.technologies.map((tech) => (
                            <Badge key={tech} variant="neutral" role="listitem">{tech}</Badge>
                          ))}
                        </div>
                      </Card>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-text mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent" aria-hidden="true" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card variant="bordered" padding="md">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <CardTitle className="text-lg">{edu.degree} in {edu.field}</CardTitle>
                        <p className="text-accent font-medium">{edu.institution}</p>
                        {edu.description && <CardDescription className="mt-1">{edu.description}</CardDescription>}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-text-muted shrink-0">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" aria-hidden="true" />
                          {formatDate(edu.startDate)} – {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.article>
              ))}
            </div>
          </motion.div>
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