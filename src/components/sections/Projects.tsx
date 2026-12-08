import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, GitBranch, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useProjects } from '../../data/portfolio';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';
import { useTranslation, type TranslationKeys, type Locale } from '../../i18n';
import { formatMonthYear } from '../../utils/date';

const statusVariants = {
  completed: 'success',
  'in-progress': 'default',
  planned: 'neutral',
} as const;

function getStatusLabel(status: Project['status'], t: TranslationKeys): string {
  switch (status) {
    case 'completed':
      return t.projects.status.completed;
    case 'in-progress':
      return t.projects.status.inProgress;
    case 'planned':
      return t.projects.status.planned;
  }
}

function getViewsLabel(count: number, t: TranslationKeys, locale: Locale): string {
  if (count === 1) return t.projects.preview;
  if (locale === 'uk') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return t.projects.viewsOne;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return t.projects.viewsFew;
    return t.projects.viewsMany;
  }
  return t.projects.viewsMany;
}

const previewSurfaceByProject: Record<string, string> = {
  nutribot: 'bg-[#0d1016] p-2.5',
  'business-crm': 'bg-[#09161b] p-2',
  'local-ai-video-studio': 'bg-[#0b0d12]',
};

export function Projects() {
  const { t, locale } = useTranslation();
  const projects = useProjects();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  const openProject = (projectId: string) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setCurrentImageIndex(0);
    setSelectedProjectId(projectId);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = useCallback(() => {
    setSelectedProjectId(null);
    document.body.style.overflow = '';
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus?.();
    });
  }, []);

  const nextImage = useCallback(() => {
    if (selectedProject && selectedProject.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
  }, [selectedProject]);

  const prevImage = useCallback(() => {
    if (selectedProject && selectedProject.images.length > 0) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length
      );
    }
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeProject();
        return;
      }
      if (e.key === 'ArrowRight' && selectedProject.images.length > 1) {
        nextImage();
        return;
      }
      if (e.key === 'ArrowLeft' && selectedProject.images.length > 1) {
        prevImage();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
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
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeProject, nextImage, prevImage]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section
      id="projects"
      className="section border-t border-border"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.projects.kicker}</span>
          <h2 id="projects-title" className="section-title">
            {t.projects.title}
          </h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={cn(
                'flex',
                featuredProjects.length === 3 && index === 2 && 'md:col-span-2 lg:col-span-1'
              )}
            >
              <ProjectCard
                project={project}
                onOpen={() => openProject(project.id)}
                t={t}
                locale={locale}
              />
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
            onClick={closeProject}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg-elevated rounded-2xl border border-border-strong shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 sm:px-8 py-5 bg-bg-elevated/95 backdrop-blur-xl border-b border-border">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <h3
                      id="project-modal-title"
                      className="text-xl sm:text-2xl font-semibold text-text"
                    >
                      {selectedProject.name}
                    </h3>
                    <Badge variant={statusVariants[selectedProject.status]} size="sm">
                      {getStatusLabel(selectedProject.status, t)}
                    </Badge>
                  </div>
                  <p className="text-sm text-accent-bright font-medium">
                    {selectedProject.tagline}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="p-2 rounded-xl bg-white/[0.05] border border-border text-text-muted hover:text-text hover:bg-white/[0.1] transition-colors shrink-0"
                  onClick={closeProject}
                  aria-label={t.projects.closeDetails}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-8 space-y-7">
                {selectedProject.images.length > 0 && (
                  <div className="rounded-xl overflow-hidden border border-border bg-[#0b0d12]">
                    <div
                      className={cn(
                        'relative aspect-video overflow-hidden flex items-center justify-center',
                        currentImageIndex === 0
                          ? previewSurfaceByProject[selectedProject.id] || 'bg-[#0b0d12]'
                          : 'bg-[#0b0d12]'
                      )}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={selectedProject.images[currentImageIndex].src}
                          src={selectedProject.images[currentImageIndex].src}
                          alt={selectedProject.images[currentImageIndex].alt}
                          width={1280}
                          height={720}
                          decoding="async"
                          className={cn(
                            'w-full h-full',
                            currentImageIndex === 0 && selectedProject.id !== 'local-ai-video-studio'
                              ? 'object-contain rounded-lg'
                              : 'object-cover'
                          )}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22 }}
                        />
                      </AnimatePresence>

                      {selectedProject.images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prevImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white hover:bg-black/90 transition-colors"
                            aria-label={t.projects.previousImage}
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={nextImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white hover:bg-black/90 transition-colors"
                            aria-label={t.projects.nextImage}
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-border bg-white/[0.02]">
                      <span className="text-xs font-mono text-text-muted">
                        {selectedProject.images[currentImageIndex].caption ||
                          selectedProject.images[currentImageIndex].alt}
                      </span>

                      {selectedProject.images.length > 1 && (
                        <div className="flex items-center gap-1.5">
                          {selectedProject.images.map((img, i) => (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setCurrentImageIndex(i)}
                              className={cn(
                                'h-1.5 rounded-full transition-[width,background-color] duration-200',
                                i === currentImageIndex
                                  ? 'bg-accent-bright w-6'
                                  : 'bg-white/20 w-2 hover:bg-white/40'
                              )}
                              aria-label={`${getViewsLabel(selectedProject.images.length, t, locale)} ${i + 1}`}
                              aria-current={i === currentImageIndex ? 'true' : 'false'}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h4 className="font-mono text-xs text-text-light uppercase tracking-wider mb-2">
                      {t.projects.overview}
                    </h4>
                    <p className="text-text-muted leading-relaxed">{selectedProject.description}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 p-5 rounded-xl bg-white/[0.025] border border-border">
                    <div>
                      <h4 className="font-mono text-xs text-text-light uppercase tracking-wider mb-2">
                        {t.projects.problem}
                      </h4>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {selectedProject.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs text-text-light uppercase tracking-wider mb-2">
                        {t.projects.contribution}
                      </h4>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {selectedProject.contribution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-text-light uppercase tracking-wider mb-3">
                      {t.projects.techStack}
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedProject.links.length > 0 && (
                    <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs text-text-light">
                        {formatMonthYear(selectedProject.startDate, locale)} –{' '}
                        {selectedProject.endDate
                          ? formatMonthYear(selectedProject.endDate, locale)
                          : t.projects.present}
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/[0.06] border border-white/[0.12] text-text hover:bg-white/[0.12] hover:border-white/[0.2] transition-colors"
                          >
                            {link.type === 'github' ? (
                              <GitBranch className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                            ) : (
                              <ExternalLink
                                className="w-4 h-4 text-accent-bright"
                                aria-hidden="true"
                              />
                            )}
                            <span>{link.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
  t,
  locale,
}: {
  project: Project;
  onOpen: () => void;
  t: TranslationKeys;
  locale: Locale;
}) {
  const surfaceClass = previewSurfaceByProject[project.id] || 'bg-[#0b0d12]';
  const isContainPreview = project.id !== 'local-ai-video-studio';

  return (
    <Card
      variant="interactive"
      padding="none"
      className="relative w-full flex flex-col group focus-within:ring-2 focus-within:ring-focus"
    >
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden border-b border-border',
          surfaceClass
        )}
      >
        {project.images[0] ? (
          <div
            className={cn(
              'w-full h-full overflow-hidden',
              project.id === 'nutribot' && 'rounded-lg bg-[#e9edf2] p-1.5 ring-1 ring-white/10'
            )}
          >
            <img
              src={project.images[0].src}
              alt={project.images[0].alt}
              width={640}
              height={400}
              decoding="async"
              className={cn(
                'w-full h-full transition-transform duration-300 group-hover:scale-[1.03]',
                isContainPreview ? 'object-contain rounded-md' : 'object-cover'
              )}
              loading="lazy"
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-light font-mono text-xs">
            {t.projects.noPreview}
          </div>
        )}
      </div>

      <CardContent className="flex-1 flex flex-col p-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-xs text-text-light">
            {formatMonthYear(project.startDate, locale)} –{' '}
            {project.endDate ? formatMonthYear(project.endDate, locale) : t.projects.present}
          </span>
          <Badge variant={statusVariants[project.status]} size="sm">
            {getStatusLabel(project.status, t)}
          </Badge>
        </div>

        <div className="mb-3">
          <h3 className="text-xl font-semibold text-text tracking-tight group-hover:text-white transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-accent-bright font-medium mt-1">{project.tagline}</p>
        </div>

        <p className="text-text-muted text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        <ul className="flex flex-wrap gap-1.5 mb-5" aria-label={t.projects.techStack}>
          {project.techStack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-xs text-text-muted"
            >
              {tech}
            </li>
          ))}
          {project.techStack.length > 4 && (
            <li className="px-2 py-0.5 rounded-md bg-white/[0.02] border border-white/[0.06] font-mono text-xs text-text-light">
              +{project.techStack.length - 4}
            </li>
          )}
        </ul>

        <div className="flex items-center justify-between pt-4 border-t border-border text-sm">
          <span className="font-mono text-xs text-text-light">
            {project.images.length} {getViewsLabel(project.images.length, t, locale)}
          </span>
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${t.projects.viewDetails}: ${project.name}`}
            className="inline-flex items-center gap-1.5 font-medium text-text group-hover:text-accent-bright transition-colors focus-visible:outline-none after:absolute after:inset-0"
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
