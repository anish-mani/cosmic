import { ArrowRight } from 'lucide-react';
import { COSMIC_IMAGES } from '../data/cosmicData';
import { SafeCosmicImage } from './SafeCosmicImage';
import { StarfieldCanvas } from './StarfieldCanvas';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="The Cosmic Guardians Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#050711]"
    >
      {/* Background Key Art with Subtle Cinematic Drift */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="w-full h-full animate-hero-drift">
          <SafeCosmicImage
            src={COSMIC_IMAGES.hero}
            alt="Massive ringed exoplanet and futuristic vanguard starship gliding through deep space"
            loading="eager"
            decoding="sync"
            objectPosition="72% 45%"
            className="w-full h-full object-cover"
            fallbackTitle="The Cosmic Guardians"
          />
        </div>

        {/* Measured Contrast Scrims preserving planetary glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050711]/92 via-[#050711]/58 to-[#050711]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-[#050711]/45" />

        {/* Subtle Atmospheric Horizon Bloom */}
        <div
          className="absolute -left-32 top-1/3 w-[540px] h-[540px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, #176BFF 0%, transparent 70%)' }}
        />
      </div>

      {/* Subtle Interactive Starfield & Floating Dust */}
      <div className="absolute inset-0 z-[1] opacity-75">
        <StarfieldCanvas density={68} />
      </div>

      {/* Spacer for Sticky Nav */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Main Focal Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-accent text-sm sm:text-[15px] font-semibold tracking-[0.26em] text-[#00D9FF] mb-5">
            An uncharted universe awaits
          </p>

          <h1
            className="font-display font-bold tracking-[0.04em] text-[#F5F7FF] leading-[1.06] mb-6"
            style={{ fontSize: 'clamp(2.45rem, 5.4vw, 4.75rem)' }}
          >
            <span className="block">The Cosmic</span>
            <span className="block">Guardians</span>
          </h1>

          <p className="font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#C8D2E6] max-w-[540px] mb-9">
            Across the infinite reaches of the universe, ancient forces awaken. Discover distant
            worlds, uncover forgotten secrets, and stand against the darkness threatening the
            cosmos.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#universe"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-[15px] font-semibold tracking-[0.14em] whitespace-nowrap transition-colors duration-200"
            >
              <span>Explore the Universe</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-sm bg-[#090F25]/55 hover:bg-[#090F25]/85 border border-[#F5F7FF]/22 hover:border-[#00D9FF]/55 text-[#F5F7FF] font-accent text-[15px] font-semibold tracking-[0.14em] whitespace-nowrap backdrop-blur-sm transition-colors duration-200"
            >
              Discover the Game
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-8 flex items-end justify-between">
        <a
          href="#universe"
          aria-label="Scroll to The Universe section"
          className="group inline-flex items-center gap-3.5 text-[#A7B1C5] hover:text-[#F5F7FF] transition-colors"
        >
          <span className="relative w-px h-10 bg-[#F5F7FF]/20 overflow-hidden" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#00D9FF] to-[#F5F7FF] animate-scroll-cue" />
          </span>
          <span className="font-accent text-xs font-medium tracking-[0.22em]">
            Scroll to explore
          </span>
        </a>

        <p className="hidden sm:block font-accent text-xs tracking-[0.2em] text-[#A7B1C5]/80">
          Beyond the stars, a new destiny awaits.
        </p>
      </div>
    </section>
  );
}
