import { Briefcase, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { journeyData } from '../data/journey';
import { SectionHeader } from '../components/ui/SectionHeader';

export function Journey() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="05"
          label="JOURNEY"
          title="Education & Experience"
        />

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-border-strong sm:left-3.5"
          />

          <ol className="space-y-6">
            {journeyData.map((entry, index) => {
              const Icon = entry.kind === 'education' ? GraduationCap : Briefcase;
              return (
                <motion.li
                  key={entry.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.45rem] top-5 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-bg-primary sm:-left-[1.7rem]"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </span>

                  <div className="rounded-xl border border-border bg-bg-surface p-5 transition-colors hover:border-border-strong sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{entry.kind}</span>
                      </span>

                      {entry.period && (
                        <span className="font-mono text-xs text-text-muted">
                          {entry.period}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-text-primary sm:text-xl">
                      {entry.title}
                    </h3>

                    {(entry.organization || entry.metric) && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
                        {entry.organization && <span>{entry.organization}</span>}
                        {entry.metric && (
                          <span className="font-mono text-xs font-semibold text-accent-warm">
                            {entry.metric}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
