import { motion, useReducedMotion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 border-b border-border pb-6"
    >
      <div className="mb-2 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
          {index} // {label}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
