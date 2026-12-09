import { useMemo } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SignalLine } from './components/layout/SignalLine';
import { siteConfig } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import { About } from './sections/About';
import { Achievements } from './sections/Achievements';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
import { Resume } from './sections/Resume';
import { Skills } from './sections/Skills';

export function App() {
  const sectionIds = useMemo(
    () => siteConfig.navItems.map((item) => item.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="signal-grid-bg relative min-h-screen bg-bg-primary text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070B10]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <SignalLine />

      <main id="main-content" className="relative z-10 md:pl-8 lg:pl-12">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Journey />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
