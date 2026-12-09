import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeProjectIds = new Set<string>();
  if (selectedSkill) {
    for (const cat of skillsData) {
      for (const skill of cat.skills) {
        if (skill.name === selectedSkill && skill.projectIds) {
          skill.projectIds.forEach((id) => activeProjectIds.add(id));
        }
      }
    }
  }

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="02"
          label="SKILLS"
          title="Technical Stack"
          subtitle="Hover or tap a skill to highlight the projects where it is applied."
        />

        {/* Linked Projects Indicator Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-bg-surface px-4 py-3">
          <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
            Linked Projects:
          </span>
          {projectsData.map((project) => {
            const isHighlighted = activeProjectIds.has(project.id);
            return (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-xs font-medium transition-all ${
                  isHighlighted
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-border bg-bg-elevated/60 text-text-secondary hover:border-border-strong hover:text-text-primary'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isHighlighted ? 'bg-accent' : 'bg-text-muted'
                  }`}
                  aria-hidden="true"
                />
                <span>{project.title}</span>
              </a>
            );
          })}
          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="ml-auto font-mono text-xs text-text-muted underline underline-offset-4 hover:text-text-primary"
            >
              Clear
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category, index) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <SpotlightCard className="h-full p-5 sm:p-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                  {category.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const hasProjects = Boolean(skill.projectIds?.length);
                    const isSelected = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => hasProjects && setSelectedSkill(skill.name)}
                        onMouseLeave={() => hasProjects && setSelectedSkill(null)}
                        onClick={() =>
                          hasProjects &&
                          setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))
                        }
                        aria-pressed={hasProjects ? isSelected : undefined}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                          isSelected
                            ? 'border-accent bg-accent-soft text-accent'
                            : hasProjects
                              ? 'border-border-strong bg-bg-elevated/80 text-text-primary hover:border-accent hover:text-accent'
                              : 'cursor-default border-border bg-bg-subtle text-text-secondary'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
