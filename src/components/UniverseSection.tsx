import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { UNIVERSE_REGIONS, type UniverseRegion } from '../data/cosmicData';
import { ModalFrame } from './ModalFrame';
import { SafeCosmicImage } from './SafeCosmicImage';
import { ScrollReveal } from './ScrollReveal';

export function UniverseSection() {
  const [selectedRegion, setSelectedRegion] = useState<UniverseRegion | null>(null);

  return (
    <section
      id="universe"
      aria-labelledby="universe-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#050711] overflow-hidden"
    >
      {/* Subtle Ambient Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[160px] opacity-15"
        style={{ background: 'radial-gradient(ellipse, #176BFF 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="max-w-3xl mb-14 lg:mb-18">
            <p className="font-accent text-sm font-semibold tracking-[0.22em] text-[#00D9FF] mb-3.5">
              01 · The Universe
            </p>
            <h2
              id="universe-heading"
              className="font-display font-semibold tracking-[0.03em] text-[#F5F7FF] leading-[1.15] mb-5"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
            >
              An Infinite Universe. Endless Possibilities.
            </h2>
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#A7B1C5] max-w-2xl">
              Beyond the boundaries of known space lies a universe filled with extraordinary worlds,
              ancient mysteries, and undiscovered civilizations.
            </p>
          </div>
        </ScrollReveal>

        {/* Three Distinct Cosmic Regions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {UNIVERSE_REGIONS.map((region, index) => {
            const spanClass =
              index === 0 ? 'md:col-span-2 lg:col-span-12' : 'md:col-span-1 lg:col-span-6';
            const aspectClass =
              index === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3] lg:aspect-[16/10]';

            return (
              <ScrollReveal key={region.id} delayMs={index * 90} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className="group relative w-full text-left block rounded-md overflow-hidden border border-[#F5F7FF]/10 hover:border-[#00D9FF]/45 bg-[#090F25] transition-colors duration-300 cursor-pointer focus-visible:outline-offset-4"
                >
                  <div className={`relative w-full ${aspectClass} overflow-hidden`}>
                    <SafeCosmicImage
                      src={region.image}
                      alt={region.imageAlt}
                      objectPosition={region.imagePosition}
                      fallbackTitle={region.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        region.imageScaleClass ?? 'group-hover:scale-[1.05]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/95 via-[#050711]/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#050711]/70 via-transparent to-transparent" />

                    {/* Top-right open cue */}
                    <div
                      aria-hidden="true"
                      className="absolute top-5 right-5 w-10 h-10 rounded-sm flex items-center justify-center bg-[#050711]/55 backdrop-blur-sm border border-[#F5F7FF]/15 text-[#F5F7FF]/85 group-hover:border-[#00D9FF]/60 group-hover:text-[#00D9FF] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Text Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                      <p className="font-accent text-xs sm:text-sm font-medium tracking-[0.18em] text-[#A7B1C5] mb-2">
                        <span>{region.index}</span>
                        <span aria-hidden="true" className="mx-2 text-[#F5F7FF]/30">
                          ·
                        </span>
                        <span style={{ color: region.accentColor }}>{region.subtitle}</span>
                      </p>
                      <h3
                        className="font-display font-semibold tracking-[0.04em] text-[#F5F7FF] mb-2.5"
                        style={{
                          fontSize:
                            index === 0
                              ? 'clamp(1.35rem, 2.5vw, 2.1rem)'
                              : 'clamp(1.2rem, 1.8vw, 1.55rem)',
                        }}
                      >
                        {region.title}
                      </h3>
                      <p className="font-body text-[14px] sm:text-[15px] leading-[1.65] text-[#C8D2E6] max-w-xl">
                        {region.description}
                      </p>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Environment Detail Modal */}
      <ModalFrame
        open={Boolean(selectedRegion)}
        onClose={() => setSelectedRegion(null)}
        title={selectedRegion?.title ?? ''}
        eyebrow={
          selectedRegion ? `Environment Study ${selectedRegion.index} · ${selectedRegion.subtitle}` : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {selectedRegion && (
          <div className="space-y-6">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-sm bg-[#050711] border border-[#F5F7FF]/10">
              <SafeCosmicImage
                src={selectedRegion.image}
                alt={selectedRegion.imageAlt}
                loading="eager"
                fallbackTitle={selectedRegion.title}
                className={`w-full h-full object-cover ${
                  selectedRegion.id === 'void-expanse' ? 'scale-[1.14]' : ''
                }`}
              />
            </div>
            <div className="max-w-2xl space-y-3">
              <p className="font-body text-base leading-[1.7] text-[#F5F7FF]/92">
                {selectedRegion.description}
              </p>
              <p className="font-body text-[15px] leading-[1.75] text-[#A7B1C5]">
                {selectedRegion.extendedNote}
              </p>
            </div>
            <p className="pt-4 border-t border-[#F5F7FF]/10 font-accent text-xs tracking-[0.14em] text-[#A7B1C5]">
              Visual concept study representing the atmosphere of this region.
            </p>
          </div>
        )}
      </ModalFrame>
    </section>
  );
}
