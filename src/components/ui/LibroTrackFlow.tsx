import { useState } from 'react';
import { BookCheck, BookOpen, CalendarClock, Search } from 'lucide-react';

const STEPS = [
  {
    id: 'search',
    label: '01. Add & Search',
    title: 'Catalog REST APIs',
    detail: 'Add new books and search availability across records stored in MySQL.',
    Icon: Search,
  },
  {
    id: 'issue',
    label: '02. Issue Book',
    title: 'Student Issue & Due Date',
    detail: 'Assign book to a student with automatic due-date generation.',
    Icon: BookOpen,
  },
  {
    id: 'track',
    label: '03. Track',
    title: 'Active Circulation',
    detail: 'Monitor active student issues and upcoming return deadlines.',
    Icon: CalendarClock,
  },
  {
    id: 'return',
    label: '04. Return & Fine',
    title: 'Automatic Fine Calculation',
    detail: 'Process book returns and calculate overdue fines automatically.',
    Icon: BookCheck,
  },
];

export function LibroTrackFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <div className="rounded-xl border border-border bg-bg-elevated/60 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
          Issue &amp; Return Workflow
        </span>
        <span className="font-mono text-[11px] text-text-muted">Spring Boot · MySQL</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEPS.map((step, index) => {
          const isActive = index === activeIndex;
          const Icon = step.Icon;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={isActive}
              className={`flex flex-col items-start gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                isActive
                  ? 'border-accent bg-accent-soft text-text-primary'
                  : 'border-border bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isActive ? 'text-accent' : 'text-text-muted'}`}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium">{step.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-border bg-bg-surface px-3.5 py-2.5">
        <p className="text-xs font-semibold text-text-primary">{current.title}</p>
        <p className="mt-0.5 text-xs text-text-secondary">{current.detail}</p>
      </div>
    </div>
  );
}
