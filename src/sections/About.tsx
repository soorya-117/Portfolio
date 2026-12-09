import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="01"
          label="ABOUT"
          title="Connecting Hardware to Software"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {profileData.about}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {profileData.bento.map((tile, index) => (
              <motion.div
                key={tile.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                    {tile.label}
                  </span>
                  <p className="mt-2 font-display text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                    {tile.value}
                  </p>
                  {tile.detail && (
                    <p className="mt-1.5 text-xs text-text-secondary sm:text-sm">
                      {tile.detail}
                    </p>
                  )}
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
