import { useState } from 'react';
import { GAMEPLAY_THEMES } from '../data/cosmicData';
import { SafeCosmicImage } from './SafeCosmicImage';
import { ScrollReveal } from './ScrollReveal';

export function GameplaySection() {
  const [activeId, setActiveId] = useState(GAMEPLAY_THEMES[0].id);
  const activeTheme = GAMEPLAY_THEMES.find((t) => t.id === activeId) ?? GAMEPLAY_THEMES[0];

  return (
    <section
      id="gameplay"
      aria-labelledby="gameplay-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#050711] overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="max-w-3xl mb-14 lg:mb-16">
            <p className="font-accent text-sm font-semibold tracking-[0.22em] text-[#00D9FF] mb-3.5">
              03 · Gameplay Experience
            </p>
            <h2
              id="gameplay-heading"
              className="font-display font-semibold tracking-[0.03em] text-[#F5F7FF] leading-[1.15] mb-4"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
            >
              Your Journey. Your Destiny.
            </h2>
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#A7B1C5] max-w-2xl">
              An early look at the core adventure themes guiding the world of The Cosmic Guardians.
              Specific gameplay mechanics remain under development.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Cinema Panel + Theme Selectors */}
        <ScrollReveal>
          <div className="space-y-7">
            {/* Wide Active Showcase Stage */}
            <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-md overflow-hidden border border-[#F5F7FF]/12 bg-[#090F25]">
              {GAMEPLAY_THEMES.map((theme) => {
                const isActive = theme.id === activeTheme.id;
                return (
                  <div
                    key={theme.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <SafeCosmicImage
                      src={theme.image}
                      alt={theme.imageAlt}
                      loading="lazy"
                      fallbackTitle={theme.title}
                      className={`w-full h-full object-cover ${theme.imageScaleClass ?? ''}`}
                    />
                  </div>
                );
              })}

              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#050711]/92 via-[#050711]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 lg:p-10">
                <p className="font-accent text-xs sm:text-sm font-medium tracking-[0.2em] text-[#00D9FF] mb-2">
                  Theme {activeTheme.index} · Creative Direction
                </p>
                <h3
                  className="font-display font-semibold tracking-[0.04em] text-[#F5F7FF] mb-2.5"
                  style={{ fontSize: 'clamp(1.25rem, 2.4vw, 2rem)' }}
                >
                  {activeTheme.title}
                </h3>
                <p className="font-body text-[14px] sm:text-[15px] leading-[1.68] text-[#D3DCF0] max-w-2xl">
                  {activeTheme.detail}
                </p>
              </div>
            </div>

            {/* 4-Column Theme Switcher Strip */}
            <div
              role="tablist"
              aria-label="Gameplay theme previews"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#F5F7FF]/12 border border-[#F5F7FF]/12 rounded-md overflow-hidden"
            >
              {GAMEPLAY_THEMES.map((theme) => {
                const isSelected = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(theme.id)}
                    className={`text-left p-5 sm:p-6 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#0C1638] text-[#F5F7FF]'
                        : 'bg-[#050711] hover:bg-[#090F25] text-[#A7B1C5]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-display text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#00D9FF]' : 'text-[#A7B1C5]'
                          }`}
                        >
                          {theme.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-[2px] w-8 transition-colors ${
                            isSelected ? 'bg-[#00D9FF]' : 'bg-[#F5F7FF]/15'
                          }`}
                        />
                      </div>
                      <h4 className="font-display text-[14px] sm:text-[15px] font-semibold tracking-[0.03em] text-[#F5F7FF] mb-2">
                        {theme.title}
                      </h4>
                      <p className="font-body text-[13px] leading-[1.6] text-[#A7B1C5]">
                        {theme.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
