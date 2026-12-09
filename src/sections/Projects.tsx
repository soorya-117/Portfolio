import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { AquaSenseDiagram } from '../components/ui/AquaSenseDiagram';
import { LibroTrackFlow } from '../components/ui/LibroTrackFlow';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="03"
          label="PROJECTS"
          title="Selected Engineering Work"
          subtitle="Systems built from physical sensors and REST backends up to user-facing dashboards."
        />

        <div className="grid grid-cols-1 gap-8">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
                  <div>
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                      0{index + 1} // {project.subtitle}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-fit items-center gap-2 rounded-lg border border-border-strong bg-bg-elevated px-4 py-2 text-xs font-bold uppercase tracking-wider text-text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-6">
                  {project.diagramType === 'aquasense' ? (
                    <AquaSenseDiagram />
                  ) : (
                    <LibroTrackFlow />
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg-subtle px-2.5 py-1 font-mono text-xs text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-bg-surface p-6 shadow-frame sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {selectedProject.subtitle}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-text-primary"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg-elevated text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                {selectedProject.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-primary">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                {selectedProject.diagramType === 'aquasense' ? (
                  <AquaSenseDiagram />
                ) : (
                  <LibroTrackFlow />
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-bg-subtle px-2.5 py-1 font-mono text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
