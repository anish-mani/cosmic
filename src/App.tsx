import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { GameplaySection } from './components/GameplaySection';
import { GuardiansSection } from './components/GuardiansSection';
import { HeroSection } from './components/HeroSection';
import { MediaSection } from './components/MediaSection';
import { Navbar } from './components/Navbar';
import { UniverseSection } from './components/UniverseSection';

const SECTION_IDS = ['home', 'universe', 'guardians', 'gameplay', 'media', 'about'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#050711] text-[#F5F7FF] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#176BFF] focus:text-[#F5F7FF] focus:rounded-sm focus:font-accent"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <UniverseSection />
        <GuardiansSection />
        <GameplaySection />
        <MediaSection />
        <AboutSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
