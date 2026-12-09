import { Download, FileText } from 'lucide-react';
import { siteConfig } from '../data/site';
import { SectionHeader } from '../components/ui/SectionHeader';

export function Resume() {
  if (!siteConfig.hasResume) {
    return null;
  }

  return (
    <section id="resume" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="08"
          label="RESUME"
          title="Curriculum Vitae"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-bg-surface p-6">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-accent" aria-hidden="true" />
            <div>
              <p className="font-display text-base font-bold text-text-primary">
                Resume (PDF)
              </p>
              <p className="text-xs text-text-secondary">
                View in browser or download a copy.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border-strong bg-bg-elevated px-4 py-2 text-xs font-bold uppercase tracking-wider text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              View PDF
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#070B10] transition-colors hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
