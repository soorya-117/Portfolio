import type { SiteConfig } from '../types/portfolio';

export const siteConfig: SiteConfig = {
  siteUrl: 'https://sooryag.netlify.app',
  brandName: 'Soorya G',
  hasResume: false,
  showResearchDetails: false,
  navItems: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ],
};
