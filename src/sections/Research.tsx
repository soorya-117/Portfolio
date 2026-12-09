import { FlaskConical } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { researchData } from '../data/research';
import { siteConfig } from '../data/site';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Research() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="research" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="04"
          label="RESEARCH"
          title="Ongoing Team Research"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div className="inline-flex items-center gap-2.5">
                <FlaskConical className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-text-primary">
                  {researchData.role}
                </span>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-accent-warm/40 bg-accent-warm-soft px-3 py-1 font-mono text-xs font-medium text-accent-warm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" aria-hidden="true" />
                {researchData.status}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {researchData.title}
            </h3>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {researchData.summary}
            </p>

            {siteConfig.showResearchDetails && researchData.stages && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {researchData.stages.map((stage) => (
                  <div
                    key={stage.label}
                    className="rounded-lg border border-border bg-bg-elevated/60 p-4"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {stage.label}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-text-primary">
                      {stage.title}
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-text-muted">
              {researchData.disclaimer}
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
