import { useScrollProgress } from '../../hooks/useScrollProgress';

export function SignalLine() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-4 top-16 bottom-0 z-20 hidden w-px lg:left-8 md:block"
    >
      <div className="h-full w-full bg-border" />
      <div
        className="absolute left-0 top-0 h-full w-full origin-top bg-gradient-to-b from-accent via-accent to-accent-warm transition-transform duration-75 ease-out"
        style={{ transform: `scaleY(${progress})` }}
      />
    </div>
  );
}
