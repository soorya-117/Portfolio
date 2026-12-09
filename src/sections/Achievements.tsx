import { Trophy } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Achievements() {
  if (achievementsData.length === 0) {
    return null;
  }

  return (
    <section id="achievements" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="07"
          label="ACHIEVEMENTS"
          title="Highlights"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {achievementsData.map((item) => (
            <SpotlightCard key={item.id} className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <Trophy className="mt-0.5 h-4 w-4 text-accent-warm" aria-hidden="true" />
                {item.date && (
                  <span className="font-mono text-xs text-text-muted">{item.date}</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
                {item.title}
              </h3>
              {item.detail && (
                <p className="mt-1.5 text-sm text-text-secondary">{item.detail}</p>
              )}
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
