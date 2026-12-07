import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, GitBranch, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { projects } from '../../data/portfolio';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';

const statusConfig = {
  completed: { label: 'Completed', variant: 'success' as const },
  'in-progress': { label: 'In Progress', variant: 'default' as const },
  planned: { label: 'Planned', variant: 'neutral' as const },
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openProject = (project: Project) => {
    setCurrentImageIndex(0);
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    }
  };

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 id="projects-title" className="section-title">
            Featured Projects
          </h2>
          <p className="section-subtitle">
            Selected work showcasing full-stack development, AI integration, and automation solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard project={project} onClick={() => openProject(project)} />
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeProject}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg-elevated rounded-2xl border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-bg-elevated/80 backdrop-blur-sm border border-border text-text-muted hover:text-text hover:bg-border-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={closeProject}
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 id="project-modal-title" className="text-2xl lg:text-3xl font-bold text-text">
                        {selectedProject.name}
                      </h3>
                      <Badge variant={statusConfig[selectedProject.status].variant}>
                        {statusConfig[selectedProject.status].label}
                      </Badge>
                    </div>
                    <p className="text-accent font-medium">{selectedProject.tagline}</p>
                  </div>
                </div>

                {selectedProject.images.length > 0 && (
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-border-light mb-6">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImageIndex}
                        src={selectedProject.images[currentImageIndex].src}
                        alt={selectedProject.images[currentImageIndex].alt}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>

                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg-elevated/80 backdrop-blur-sm border border-border text-text hover:bg-border-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg-elevated/80 backdrop-blur-sm border border-border text-text hover:bg-border-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                          {selectedProject.images.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setCurrentImageIndex(i)}
                              className={cn(
                                'w-2 h-2 rounded-full transition-all',
                                i === currentImageIndex ? 'bg-accent w-6' : 'bg-text-light hover:bg-text-muted'
                              )}
                              aria-label={`Go to image ${i + 1}`}
                              aria-current={i === currentImageIndex ? 'true' : 'false'}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {selectedProject.images[currentImageIndex].caption && (
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-sm">
                        {selectedProject.images[currentImageIndex].caption}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-3">Overview</h4>
                    <p className="text-text-muted leading-relaxed">{selectedProject.description}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-3">Problem</h4>
                      <p className="text-text-muted leading-relaxed">{selectedProject.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-3">My Contribution</h4>
                      <p className="text-text-muted leading-relaxed">{selectedProject.contribution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-3">Technology Stack</h4>
                    <div className="flex flex-wrap gap-2" role="list">
                      {selectedProject.techStack.map((tech) => (
                        <Badge key={tech} variant="neutral" role="listitem">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {selectedProject.links.length > 0 && (
                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-3">Links</h4>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg border border-accent text-accent hover:bg-accent-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                          >
                            {link.type === 'github' ? <GitBranch className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                            {link.label}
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

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <Card variant="interactive" onClick={onClick} className="h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden bg-border-light">
        {project.images[0] ? (
          <img
            src={project.images[0].src}
            alt={project.images[0].alt}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-light">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-1.5">
          <Badge variant={statusConfig[project.status].variant} className="shadow-md">
            {statusConfig[project.status].label}
          </Badge>
        </div>
      </div>

      <CardContent className="flex-1 flex flex-col p-5">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-text mb-1">{project.name}</h3>
          <p className="text-sm text-accent font-medium">{project.tagline}</p>
        </div>

        <p className="text-text-muted text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4" role="list">
          {project.techStack.slice(0, 5).map((tech) => (
            <Badge key={tech} variant="neutral" className="text-xs" role="listitem">
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 5 && (
            <Badge variant="neutral" className="text-xs" role="listitem">
              +{project.techStack.length - 5} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-sm text-text-muted">
            {formatDate(project.startDate)} – {project.endDate ? formatDate(project.endDate) : 'Present'}
          </span>
          <span className="text-sm font-medium text-accent">View details →</span>
        </div>
      </CardContent>
    </Card>
  );
}

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}