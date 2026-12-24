import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import {
  COSMIC_IMAGES,
  MEDIA_GALLERY,
  REEL_FRAMES,
  type MediaCategory,
  type MediaItem,
} from '../data/cosmicData';
import { ModalFrame } from './ModalFrame';
import { SafeCosmicImage } from './SafeCosmicImage';
import { ScrollReveal } from './ScrollReveal';

const FILTERS: { id: MediaCategory; label: string }[] = [
  { id: 'all', label: 'All Media' },
  { id: 'environments', label: 'Environments' },
  { id: 'spaceships', label: 'Spaceships' },
  { id: 'concepts', label: 'Concept Art' },
];

export function MediaSection() {
  const [filter, setFilter] = useState<MediaCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);
  const [reelOpen, setReelOpen] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  const visibleItems =
    filter === 'all'
      ? MEDIA_GALLERY.filter((item) => item.id !== 'media-canyon-flight')
      : MEDIA_GALLERY.filter((item) => item.category === filter);

  // Auto-advance concept reel storyboard when playing
  useEffect(() => {
    if (!reelOpen || !reelPlaying) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_FRAMES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reelOpen, reelPlaying]);

  // Keyboard navigation for lightbox and reel modals
  useEffect(() => {
    if (!lightboxItem && !reelOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (reelOpen) {
          setReelIndex((prev) => (prev + 1) % REEL_FRAMES.length);
        } else if (lightboxItem) {
          const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
          if (idx >= 0) setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        if (reelOpen) {
          setReelIndex((prev) => (prev - 1 + REEL_FRAMES.length) % REEL_FRAMES.length);
        } else if (lightboxItem) {
          const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
          if (idx >= 0) {
            setLightboxItem(visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, reelOpen, visibleItems]);

  const openReel = () => {
    setReelIndex(0);
    setReelPlaying(true);
    setReelOpen(true);
  };

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    const nextIdx = (idx + dir + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  const currentFrame = REEL_FRAMES[reelIndex];

  return (
    <section
      id="media"
      aria-labelledby="media-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#090F25]/50 border-t border-[#F5F7FF]/8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="font-accent text-sm font-semibold tracking-[0.22em] text-[#00D9FF] mb-3.5">
                04 · Cinematic Media
              </p>
              <h2
                id="media-heading"
                className="font-display font-semibold tracking-[0.03em] text-[#F5F7FF] leading-[1.15] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
              >
                Enter the Cosmic Experience
              </h2>
              <p className="font-body text-[15px] sm:text-[17px] leading-[1.7] text-[#A7B1C5]">
                Explore concept stills, distant worlds, and starship studies from The Cosmic
                Guardians visual showcase.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Featured Cinematic Trailer Placeholder (Functional Storyboard Preview) */}
        <ScrollReveal>
          <div className="mb-14">
            <button
              type="button"
              onClick={openReel}
              aria-label="Open cinematic concept preview reel"
              className="group relative w-full block aspect-[16/9] lg:aspect-[21/9] rounded-md overflow-hidden border border-[#F5F7FF]/12 hover:border-[#00D9FF]/50 bg-[#050711] text-left transition-colors duration-300 cursor-pointer"
            >
              <SafeCosmicImage
                src={COSMIC_IMAGES.expedition}
                alt="Reconnaissance starship flying over an alien canyon valley toward an ocean and ringed planet"
                fallbackTitle="Cinematic Teaser Preview"
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[#050711]/45 group-hover:bg-[#050711]/35 transition-colors duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/90 via-transparent to-[#050711]/30" />

              {/* Center Play Control */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center bg-[#090F25]/80 border border-[#F5F7FF]/35 group-hover:border-[#00D9FF] group-hover:bg-[#176BFF] text-[#F5F7FF] transition-all duration-300 mb-4 backdrop-blur-sm">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1" aria-hidden="true" />
                </span>
                <span className="font-display text-sm sm:text-base font-semibold tracking-[0.12em] text-[#F5F7FF] mb-1">
                  View Concept Preview Reel
                </span>
                <span className="font-accent text-xs sm:text-sm tracking-[0.16em] text-[#C8D2E6]">
                  Interactive Still-Frame Sequence · Official Video Trailer Pending
                </span>
              </div>
            </button>
          </div>
        </ScrollReveal>

        {/* Gallery Filter Tabs */}
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              role="group"
              aria-label="Filter media gallery"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-sm bg-[#050711] border border-[#F5F7FF]/12"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-xs font-accent text-sm font-medium tracking-[0.1em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#176BFF] text-[#F5F7FF]'
                        : 'text-[#A7B1C5] hover:text-[#F5F7FF]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <p className="font-accent text-xs tracking-[0.16em] text-[#A7B1C5] tabular-nums">
              {visibleItems.length} {visibleItems.length === 1 ? 'Frame' : 'Frames'}
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={idx * 60}
              className={filter === 'all' && item.spanClass ? item.spanClass : ''}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative w-full h-full flex flex-col text-left rounded-md overflow-hidden border border-[#F5F7FF]/10 hover:border-[#00D9FF]/45 bg-[#050711] transition-colors duration-250 cursor-pointer"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    filter === 'all' ? item.aspectClass : 'aspect-[4/3]'
                  } ${item.id === 'media-guardian-plate' && filter === 'all' ? 'lg:h-full lg:aspect-auto lg:min-h-[360px]' : ''}`}
                >
                  <SafeCosmicImage
                    src={item.image}
                    alt={item.imageAlt}
                    objectPosition={item.objectPosition}
                    fallbackTitle={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      item.imageScaleClass ?? 'group-hover:scale-[1.05]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/90 via-[#050711]/15 to-transparent" />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-9 h-9 rounded-xs inline-flex items-center justify-center bg-[#050711]/60 backdrop-blur-sm border border-[#F5F7FF]/15 text-[#F5F7FF]/80 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-accent text-xs tracking-[0.16em] text-[#00D9FF] mb-1">
                      {item.categoryLabel}
                    </p>
                    <h3 className="font-display text-base font-semibold tracking-[0.03em] text-[#F5F7FF]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Concept Reel Storyboard Modal */}
      <ModalFrame
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        title="Concept Preview Reel"
        eyebrow="Still-Frame Sequence · Official Video Trailer Not Yet Published"
        maxWidthClass="max-w-5xl"
      >
        <div className="space-y-5">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-sm bg-[#050711] border border-[#F5F7FF]/12">
            <SafeCosmicImage
              src={currentFrame.image}
              alt={currentFrame.imageAlt}
              loading="eager"
              fallbackTitle={currentFrame.title}
              className={`w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                currentFrame.imageScaleClass ?? 'scale-[1.03]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <h4 className="font-display text-base sm:text-lg font-semibold text-[#F5F7FF] mb-1">
                {currentFrame.title}
              </h4>
              <p className="font-body text-sm text-[#D3DCF0]">{currentFrame.caption}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReelIndex((prev) => (prev - 1 + REEL_FRAMES.length) % REEL_FRAMES.length)
                }
                aria-label="Previous frame"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#F5F7FF]/15 text-[#F5F7FF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                aria-label={reelPlaying ? 'Pause sequence' : 'Play sequence'}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-sm font-semibold tracking-[0.1em] transition-colors cursor-pointer"
              >
                {reelPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setReelIndex((prev) => (prev + 1) % REEL_FRAMES.length)}
                aria-label="Next frame"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#F5F7FF]/15 text-[#F5F7FF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2" aria-label="Sequence progress">
              {REEL_FRAMES.map((frame, i) => (
                <button
                  key={frame.id}
                  type="button"
                  aria-label={`Jump to frame ${i + 1}`}
                  onClick={() => setReelIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    i === reelIndex ? 'w-8 bg-[#00D9FF]' : 'w-3 bg-[#F5F7FF]/25 hover:bg-[#F5F7FF]/50'
                  }`}
                />
              ))}
              <span className="ml-2 font-accent text-xs tracking-[0.14em] text-[#A7B1C5] tabular-nums">
                {reelIndex + 1} / {REEL_FRAMES.length}
              </span>
            </div>
          </div>

          <p className="text-xs leading-[1.6] text-[#A7B1C5] border-t border-[#F5F7FF]/10 pt-4">
            This interactive preview sequences static concept artwork until an official video
            trailer is supplied by COSMIC.
          </p>
        </div>
      </ModalFrame>

      {/* Gallery Lightbox Modal */}
      <ModalFrame
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title ?? ''}
        eyebrow={lightboxItem?.categoryLabel}
        maxWidthClass="max-w-5xl"
      >
        {lightboxItem && (
          <div className="space-y-5">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-sm bg-[#050711] border border-[#F5F7FF]/10">
              <SafeCosmicImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                loading="eager"
                objectPosition={lightboxItem.objectPosition}
                fallbackTitle={lightboxItem.title}
                className={`w-full h-full ${
                  lightboxItem.id === 'media-guardian-plate'
                    ? 'object-contain bg-[#050711]'
                    : lightboxItem.id === 'media-void'
                      ? 'object-cover scale-[1.14]'
                      : 'object-cover'
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-body text-sm sm:text-[15px] text-[#C8D2E6] max-w-2xl">
                {lightboxItem.caption}
              </p>

              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous image"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#F5F7FF]/15 text-[#F5F7FF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next image"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#F5F7FF]/15 text-[#F5F7FF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </ModalFrame>
    </section>
  );
}
