import { Award } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { certificationsData } from '../data/certifications';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  if (certificationsData.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="06"
          label="CERTIFICATIONS"
          title="Verified Credentials"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <SpotlightCard className="h-full p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs text-text-muted">{cert.period}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
                  {cert.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-text-secondary">
                  <span>{cert.issuer}</span>
                  {cert.grade && (
                    <span className="rounded border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {cert.grade}
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
