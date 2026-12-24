import { useState } from 'react';
import { GUARDIAN_CONCEPTS, type GuardianConcept } from '../data/cosmicData';
import { SafeCosmicImage } from './SafeCosmicImage';
import { ScrollReveal } from './ScrollReveal';

function ConceptVisualPlate({ concept }: { concept: GuardianConcept }) {
  if (concept.visualType === 'portrait' && concept.artwork) {
    return (
      <SafeCosmicImage
        src={concept.artwork}
        alt={concept.artworkAlt ?? concept.title}
        objectPosition="center top"
        fallbackTitle={concept.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    );
  }

  if (concept.visualType === 'astrolabe') {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0A173B] via-[#070E24] to-[#050711]">
        <div
          aria-hidden="true"
          className="absolute inset-0 cosmic-grid-bg opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute w-72 h-72 rounded-full blur-[90px] opacity-30"
          style={{ background: 'radial-gradient(circle, #176BFF 0%, transparent 72%)' }}
        />
        <svg
          viewBox="0 0 360 440"
          className="relative z-10 w-[82%] max-w-[320px] h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Conceptual astrolabe emblem representing the Deep-Space Pathfinder placeholder role"
        >
          <circle cx="180" cy="210" r="132" stroke="#176BFF" strokeOpacity="0.32" strokeWidth="1" />
          <g className="animate-slow-orbit" style={{ transformOrigin: '180px 210px' }}>
            <circle
              cx="180"
              cy="210"
              r="112"
              stroke="#00D9FF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
            <circle cx="180" cy="98" r="4" fill="#00D9FF" />
          </g>
          <g className="animate-slow-orbit-reverse" style={{ transformOrigin: '180px 210px' }}>
            <ellipse
              cx="180"
              cy="210"
              rx="145"
              ry="48"
              stroke="#176BFF"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              transform="rotate(-26 180 210)"
            />
            <ellipse
              cx="180"
              cy="210"
              rx="145"
              ry="48"
              stroke="#F5F7FF"
              strokeOpacity="0.22"
              strokeWidth="1"
              transform="rotate(26 180 210)"
            />
          </g>
          {/* Minimalist armored navigator silhouette crest */}
          <path
            d="M180 144L214 196L196 278H164L146 196L180 144Z"
            fill="#090F25"
            stroke="#F5F7FF"
            strokeOpacity="0.65"
            strokeWidth="1.25"
          />
          <path d="M158 198H202" stroke="#00D9FF" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M180 112V308M104 210H256"
            stroke="#F5F7FF"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <polygon
            points="180,318 188,332 180,346 172,332"
            stroke="#00D9FF"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#160D33] via-[#070B1E] to-[#050711]">
      <div aria-hidden="true" className="absolute inset-0 cosmic-grid-bg opacity-50" />
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full blur-[95px] opacity-30"
        style={{ background: 'radial-gradient(circle, #743BFF 0%, transparent 72%)' }}
      />
      <svg
        viewBox="0 0 360 440"
        className="relative z-10 w-[82%] max-w-[320px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Conceptual eclipse crest representing the Void Sentinel placeholder role"
      >
        <circle cx="180" cy="210" r="120" fill="#050711" stroke="#743BFF" strokeOpacity="0.7" strokeWidth="1.5" />
        <g className="animate-slow-orbit" style={{ transformOrigin: '180px 210px' }}>
          <circle
            cx="180"
            cy="210"
            r="138"
            stroke="#743BFF"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="18 8 4 8"
          />
        </g>
        <circle cx="180" cy="210" r="88" stroke="#F5F7FF" strokeOpacity="0.18" strokeWidth="1" />
        {/* Eclipse rim */}
        <path
          d="M116 146A92 92 0 0 1 258 232"
          stroke="#00D9FF"
          strokeOpacity="0.75"
          strokeWidth="2"
        />
        {/* Angular sentinel chevron shield */}
        <path
          d="M180 128L232 184L198 292H162L128 184L180 128Z"
          fill="#090F25"
          fillOpacity="0.88"
          stroke="#743BFF"
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />
        <path d="M150 186L180 198L210 186" stroke="#F5F7FF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M180 218V270" stroke="#743BFF" strokeOpacity="0.75" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function GuardiansSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeConcept = GUARDIAN_CONCEPTS[activeIndex];

  return (
    <section
      id="guardians"
      aria-labelledby="guardians-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#090F25]/55 border-y border-[#F5F7FF]/8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <p className="font-accent text-sm font-semibold tracking-[0.22em] text-[#00D9FF] mb-3.5">
                02 · Meet the Guardians
              </p>
              <h2
                id="guardians-heading"
                className="font-display font-semibold tracking-[0.03em] text-[#F5F7FF] leading-[1.15] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
              >
                The Guardians of the Cosmos
              </h2>
              <p className="font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#A7B1C5]">
                Every universe needs protectors. Discover the forces standing between existence and
                annihilation.
              </p>
            </div>
            <p className="font-body text-xs sm:text-[13px] leading-[1.6] text-[#A7B1C5] max-w-sm lg:text-right">
              These entries are early conceptual placeholders — names, roles, and lore are creative
              proposals awaiting final confirmation.
            </p>
          </div>
        </ScrollReveal>

        {/* Balanced Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Concept Artwork Frame */}
          <ScrollReveal className="lg:col-span-5">
            <div className="relative h-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] aspect-[3/4] lg:aspect-auto w-full rounded-md overflow-hidden border border-[#F5F7FF]/12 bg-[#050711]">
              <ConceptVisualPlate concept={activeConcept} />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 bg-gradient-to-t from-[#050711] via-[#050711]/75 to-transparent">
                <p className="font-accent text-xs font-medium tracking-[0.16em] text-[#00D9FF] mb-1.5">
                  {activeConcept.proposalLabel}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF] mb-1.5">
                  {activeConcept.title}
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#C8D2E6]">
                  {activeConcept.artwork
                    ? 'Illustrative concept artwork · Placeholder identity'
                    : 'Schematic placeholder emblem · Final artwork pending'}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Selectable Archetype Roster */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="border-t border-[#F5F7FF]/12">
              {GUARDIAN_CONCEPTS.map((concept, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`group w-full text-left py-7 sm:py-8 px-4 sm:px-6 border-b border-[#F5F7FF]/12 transition-colors duration-200 cursor-pointer ${
                      isSelected ? 'bg-[#090F25]/90' : 'hover:bg-[#090F25]/45'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2.5">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span
                          className="font-display text-sm font-semibold tabular-nums"
                          style={{ color: isSelected ? concept.accentHex : '#A7B1C5' }}
                        >
                          {concept.index}.
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-semibold tracking-[0.03em] text-[#F5F7FF]">
                          {concept.title}
                        </h3>
                      </div>
                      <span className="font-accent text-xs font-medium tracking-[0.14em] text-[#A7B1C5] shrink-0">
                        {isSelected ? 'Selected' : 'View'}
                      </span>
                    </div>

                    <p className="font-accent text-sm font-medium tracking-[0.12em] text-[#00D9FF]/90 mb-3">
                      {concept.role}
                      <span aria-hidden="true" className="mx-2 text-[#F5F7FF]/25">
                        ·
                      </span>
                      <span className="text-[#A7B1C5]">Placeholder proposal</span>
                    </p>

                    <p className="font-body text-[14px] sm:text-[15px] leading-[1.68] text-[#C8D2E6] max-w-2xl mb-4">
                      {concept.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A7B1C5]">
                      <span
                        aria-hidden="true"
                        className="inline-block w-3 h-3 rounded-xs shrink-0"
                        style={{ backgroundColor: concept.accentHex }}
                      />
                      <span className="font-accent tracking-[0.1em] text-[#F5F7FF]/85">
                        {concept.accentName}
                      </span>
                      <span aria-hidden="true" className="text-[#F5F7FF]/25">
                        —
                      </span>
                      <span className="font-body">{concept.identityTrait}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
