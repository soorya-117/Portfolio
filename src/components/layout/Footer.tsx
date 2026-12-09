import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { siteConfig } from '../../data/site';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-bg-primary/90 md:pl-8 lg:pl-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div>
          <a
            href="#hero"
            className="inline-flex items-baseline font-display text-base font-bold tracking-tight text-text-primary"
          >
            <span>{siteConfig.brandName}</span>
            <span className="ml-0.5 text-accent">.</span>
          </a>
          <p className="mt-1 font-mono text-xs text-text-muted">
            {profileData.headline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {profileData.socials.map((social) => {
            const Icon = social.kind === 'github' ? Github : Linkedin;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary transition-colors hover:text-accent"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{social.label}</span>
              </a>
            );
          })}

          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-surface px-3 py-1.5 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
