import { ScrollReveal } from './ScrollReveal';

const VISION_PILLARS = [
  {
    index: '01',
    title: 'Infinite Scale',
    description:
      'Designed around awe and perspective — placing solitary ships against ringed worlds, distant nebulae, and vast horizons.',
  },
  {
    index: '02',
    title: 'Ancient Mystery',
    description:
      'Quiet ruins, weathered gateways, and silent anomalies invite curiosity without forcing loud exposition.',
  },
  {
    index: '03',
    title: 'Cosmic Stewardship',
    description:
      'At its heart, The Cosmic Guardians asks what endures when explorers stand at the threshold between light and the unknown.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#050711] overflow-hidden"
    >
      {/* Subtle Astronomical Rings Ornament */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-[0.14]"
      >
        <circle cx="300" cy="300" r="240" stroke="#176BFF" strokeWidth="1" />
        <circle cx="300" cy="300" r="180" stroke="#00D9FF" strokeWidth="1" strokeDasharray="4 10" />
        <ellipse
          cx="300"
          cy="300"
          rx="275"
          ry="84"
          stroke="#F5F7FF"
          strokeWidth="0.9"
          transform="rotate(-22 300 300)"
        />
      </svg>

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="font-accent text-sm font-semibold tracking-[0.22em] text-[#00D9FF] mb-3.5">
              05 · About the Game
            </p>
            <h2
              id="about-heading"
              className="font-display font-semibold tracking-[0.03em] text-[#F5F7FF] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
            >
              The Universe Is Waiting
            </h2>
          </ScrollReveal>

          <ScrollReveal delayMs={80} className="lg:col-span-7 space-y-6">
            <p className="font-body text-[16px] sm:text-[18px] leading-[1.75] text-[#E6ECFA] max-w-2xl">
              Created by COSMIC, <span className="font-semibold text-[#F5F7FF]">The Cosmic Guardians</span>{' '}
              is a space exploration and science-fiction adventure built on a single enduring idea:
              beyond the stars, a new destiny awaits.
            </p>
            <p className="font-body text-[15px] sm:text-[16px] leading-[1.8] text-[#A7B1C5] max-w-2xl">
              Rather than crowding space with noise, the project focuses on cinematic atmosphere —
              uncharted planetary frontiers, mysterious ancient worlds, advanced starships, and the
              quiet courage required to venture deeper into the unknown.
            </p>
          </ScrollReveal>
        </div>

        {/* Unboxed Editorial Pillars with Hairline Top Rules */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {VISION_PILLARS.map((pillar, idx) => (
            <ScrollReveal key={pillar.index} delayMs={idx * 80}>
              <div className="border-t border-[#F5F7FF]/14 pt-6">
                <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#00D9FF] tabular-nums mb-3">
                  {pillar.index}
                </p>
                <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-[0.04em] text-[#F5F7FF] mb-3">
                  {pillar.title}
                </h3>
                <p className="font-body text-[14px] sm:text-[15px] leading-[1.7] text-[#A7B1C5]">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
