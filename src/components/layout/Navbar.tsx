import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profileData } from '../../data/profile';
import { siteConfig } from '../../data/site';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border-strong/60 backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'var(--nav-bg)' }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        {/* Left: Brand */}
        <a
          href="#hero"
          className="inline-flex items-baseline font-display text-xl font-bold tracking-tight text-text-primary sm:text-[1.35rem]"
        >
          <span>{siteConfig.brandName}</span>
          <span className="ml-0.5 text-accent">.</span>
        </a>

        {/* Center: Socials */}
        <div className="hidden items-center gap-3 text-sm lg:flex">
          <span className="font-display font-bold tracking-wide text-text-secondary">
            Socials
          </span>
          <div className="flex items-center gap-2.5 font-display font-bold text-text-primary">
            {profileData.socials.map((social, index) => {
              const Icon = social.kind === 'github' ? Github : Linkedin;
              return (
                <span key={social.label} className="inline-flex items-center gap-2.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-text-muted">
                      /
                    </span>
                  )}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                </span>
              );
            })}
          </div>
        </div>

        {/* Right: Nav links + Let's talk */}
        <div className="hidden items-center gap-6 md:flex">
          <div className="flex items-center gap-2">
            {siteConfig.navItems
              .filter((item) => item.id !== 'contact')
              .map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-2.5 py-1.5 font-display text-sm font-bold tracking-wide transition-colors ${
                      isActive
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'nav-active-dot'}
                        className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                );
              })}
          </div>

          <div className="flex items-center border-l border-border-strong/60 pl-5">
            <a
              href="#contact"
              className="border-b-2 border-accent pb-0.5 font-display text-sm font-bold tracking-wide text-text-primary transition-colors hover:text-accent"
            >
              Let&apos;s talk!
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-strong bg-bg-surface text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-border bg-bg-surface px-4 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {siteConfig.navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-md px-3 py-2.5 font-display text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-accent-soft text-accent'
                          : 'text-text-secondary hover:bg-bg-subtle hover:text-text-primary'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
