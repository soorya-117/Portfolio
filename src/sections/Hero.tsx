import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { SensorNetwork } from '../components/ui/SensorNetwork';

const FOCUS_AREAS = [
  'IoT & Sensor Systems',
  'AI & Machine Learning',
  'Full Stack Web Development',
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4.25rem)] flex-col justify-between overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Stage: Editorial Display Typography over subtle SensorNetwork */}
        <div className="relative lg:col-span-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-10 hidden h-[340px] w-[360px] opacity-60 lg:block"
          >
            <SensorNetwork />
          </div>

          <div className="relative z-20">
            <motion.div {...fadeUp(0.06)}>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted sm:text-sm">
                Hi there! this is
              </p>
              <p className="mt-1 font-display text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                {profileData.name}
              </p>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="mt-4 font-display text-[clamp(2.75rem,8vw,6rem)] font-bold uppercase leading-[0.88] tracking-tight text-text-primary"
            >
              <span className="block">IoT &amp; AI</span>
              <span className="block">CONNECTED</span>
              <span className="block text-accent">SOFTWARE</span>
            </motion.h1>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-border-strong/70 bg-bg-surface/80 px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-accent-warm" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-text-secondary">
                {profileData.headline}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Right Editorial Rail */}
        <motion.aside
          {...fadeUp(0.24)}
          className="flex flex-col justify-center gap-6 border-t border-border pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          <ul className="space-y-2.5 text-base font-semibold text-text-primary">
            {FOCUS_AREAS.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>

          <div className="border-t border-border-strong/60 pt-5">
            <div className="flex flex-col gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center justify-between border-b border-border-strong/60 pb-2.5 text-base font-bold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>View Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between border-b border-border-strong/60 pb-2.5 text-base font-bold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>Contact Me</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <p className="text-sm font-medium leading-relaxed text-text-secondary sm:text-[15px]">
            {profileData.intro}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-strong/60 pt-4">
            <span className="font-mono text-xs font-medium text-text-secondary">
              {profileData.location}
            </span>

            <div className="flex items-center gap-2">
              {profileData.socials.map((social) => {
                const Icon = social.kind === 'github' ? Github : Linkedin;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-bg-surface text-text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Bottom subtle scroll cue */}
      <div className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="#about"
          className="font-mono text-xs font-medium text-text-secondary transition-colors hover:text-accent"
        >
          (Scroll down)
        </a>
        <span className="font-mono text-xs font-medium text-text-secondary">
          SECE · 2025–2029
        </span>
      </div>
    </section>
  );
}
