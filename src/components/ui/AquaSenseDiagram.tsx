import { Cpu, Database, Droplets, LayoutDashboard, Server } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const NODES = [
  { id: 'sensors', label: 'YF-S401 Flow Sensors', sub: 'Upstream & downstream', Icon: Droplets },
  { id: 'esp32', label: 'ESP32', sub: 'Edge capture', Icon: Cpu },
  { id: 'fastapi', label: 'FastAPI', sub: 'API & anomaly check', Icon: Server },
  { id: 'sqlite', label: 'SQLite', sub: 'Telemetry store', Icon: Database },
  { id: 'react', label: 'React Dashboard', sub: 'Live analytics', Icon: LayoutDashboard },
];

export function AquaSenseDiagram() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="rounded-xl border border-border bg-bg-elevated/60 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
          Signal Pipeline // Water Loss Estimation
        </span>
        <span className="font-mono text-[11px] text-text-muted">
          Upstream − Downstream
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5 sm:gap-2">
        {NODES.map(({ id, label, sub, Icon }, index) => (
          <div key={id} className="relative flex items-center sm:flex-col sm:items-stretch">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="flex flex-1 items-center gap-2.5 rounded-lg border border-border bg-bg-surface px-3 py-2.5 sm:flex-col sm:items-start sm:gap-1.5"
            >
              <div className="flex w-full items-center justify-between">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.32,
                    }}
                  />
                )}
              </div>
              <div>
                <p className="text-xs font-semibold leading-tight text-text-primary">{label}</p>
                <p className="mt-0.5 font-mono text-[10px] text-text-muted">{sub}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
