export const COSMIC_IMAGES = {
  hero: '/src/assets/images/hero_cosmic_guardians_1798092859196.jpg',
  nebula: '/src/assets/images/universe_nebula_frontier_1798092860492.jpg',
  forgotten: '/src/assets/images/universe_forgotten_worlds_1798092859287.jpg',
  void: '/src/assets/images/universe_void_expanse_1798092861945.jpg',
  vanguard: '/src/assets/images/guardian_vanguard_1798092862300.jpg',
  expedition: '/src/assets/images/gameplay_expedition_1798092863969.jpg',
} as const;

export interface UniverseRegion {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  extendedNote: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  imageScaleClass?: string;
  imagePosition?: string;
}

export const UNIVERSE_REGIONS: UniverseRegion[] = [
  {
    id: 'nebula-frontier',
    index: '01',
    title: 'The Nebula Frontier',
    subtitle: 'Uncharted Star Nurseries',
    description:
      'A mysterious region filled with luminous cosmic clouds and unexplored celestial territories.',
    extendedNote:
      'Vast curtains of ionized gas drift across uncharted sectors, obscuring distant star systems and inviting careful navigation through luminous twilight corridors.',
    image: COSMIC_IMAGES.nebula,
    imageAlt:
      'Towering cosmic dust pillars glowing in cobalt blue, muted violet, and cyan with a small explorer vessel silhouette',
    accentColor: '#00D9FF',
    imagePosition: 'center center',
  },
  {
    id: 'forgotten-worlds',
    index: '02',
    title: 'The Forgotten Worlds',
    subtitle: 'Silent Remnants of Antiquity',
    description:
      'Ancient planets containing lost civilizations and forgotten secrets waiting beneath quiet skies.',
    extendedNote:
      'Weathered basalt arches and circular stone monuments stand intact across misty horizons, preserving silent traces of travelers who crossed the stars long before us.',
    image: COSMIC_IMAGES.forgotten,
    imageAlt:
      'Colossal weathered circular stone gate and monoliths standing in twilight mist beneath twin crescent moons',
    accentColor: '#176BFF',
    imagePosition: 'center center',
  },
  {
    id: 'void-expanse',
    index: '03',
    title: 'The Void Expanse',
    subtitle: 'Beyond the Known Horizon',
    description:
      'A dangerous region where darkness and unknown cosmic forces dominate the farthest reaches of space.',
    extendedNote:
      'At the outer edge of mapped space, extreme gravitational shadows bend distant starlight into thin silver rings around fractured silhouettes drifting in silence.',
    image: COSMIC_IMAGES.void,
    imageAlt:
      'Dark gravitational anomaly bending starlight into a luminous cyan-white ring flanked by silent derelict structures',
    accentColor: '#743BFF',
    imageScaleClass: 'scale-[1.14] group-hover:scale-[1.2]',
    imagePosition: 'center center',
  },
];

export interface GuardianConcept {
  id: string;
  index: string;
  title: string;
  proposalLabel: string;
  role: string;
  description: string;
  identityTrait: string;
  accentHex: string;
  accentName: string;
  artwork?: string;
  artworkAlt?: string;
  visualType: 'portrait' | 'astrolabe' | 'sentinel';
}

export const GUARDIAN_CONCEPTS: GuardianConcept[] = [
  {
    id: 'concept-vanguard',
    index: '01',
    title: 'Orbital Vanguard Concept',
    proposalLabel: 'Creative Proposal A · Placeholder Identity',
    role: 'Frontline Exploration & Defense',
    description:
      'A conceptual armor study exploring how a Guardian might endure uncharted planetary atmospheres and hostile void crossings. Final character identity and narrative remain open.',
    identityTrait: 'Matte obsidian plating with brushed titanium shoulders and a narrow cyan visor strip.',
    accentHex: '#00D9FF',
    accentName: 'Electric Cyan',
    artwork: COSMIC_IMAGES.vanguard,
    artworkAlt:
      'Concept portrait of an armored cosmic explorer in a dark matte obsidian and titanium suit inside a starship hangar',
    visualType: 'portrait',
  },
  {
    id: 'concept-pathfinder',
    index: '02',
    title: 'Deep-Space Pathfinder Concept',
    proposalLabel: 'Creative Proposal B · Placeholder Identity',
    role: 'Navigation & Anomaly Survey',
    description:
      'A proposed specialist archetype centered on charting nebula corridors, reading ancient planetary signals, and guiding expeditions safely through shifting gravitational fields.',
    identityTrait: 'Minimalist cobalt silhouette framed by concentric astrolabe arcs and angular starlight lines.',
    accentHex: '#176BFF',
    accentName: 'Cosmic Blue',
    visualType: 'astrolabe',
  },
  {
    id: 'concept-sentinel',
    index: '03',
    title: 'Void Sentinel Concept',
    proposalLabel: 'Creative Proposal C · Placeholder Identity',
    role: 'High-Risk Outer Rim Reconnaissance',
    description:
      'An early conceptual direction for an enigmatic watcher stationed along the boundary of the Void Expanse. Name, origin, and equipment are placeholders awaiting official art direction.',
    identityTrait: 'Stark eclipse geometry balancing deep shadow against subdued nebula violet rim lighting.',
    accentHex: '#743BFF',
    accentName: 'Nebula Purple',
    visualType: 'sentinel',
  },
];

export interface GameplayTheme {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  imageScaleClass?: string;
}

export const GAMEPLAY_THEMES: GameplayTheme[] = [
  {
    id: 'interstellar-exploration',
    index: '01',
    title: 'Interstellar Exploration',
    summary: 'Traverse vast star systems and descend through alien atmospheres.',
    detail:
      'A core creative pillar focused on freedom of wonder — drifting from deep orbital silence down into expansive canyons, cloud decks, and calm uncharted oceans.',
    image: COSMIC_IMAGES.expedition,
    imageAlt:
      'Sleek dark reconnaissance craft gliding above an alien canyon toward a sunlit ocean and ringed gas giant',
  },
  {
    id: 'cosmic-battles',
    index: '02',
    title: 'Cosmic Battles',
    summary: 'Potential high-stakes encounters set amid infinite darkness.',
    detail:
      'Exploring visual contrast and scale for spacefaring confrontations framed around planetary rings, distant nebulae, and disciplined tactical pacing.',
    image: COSMIC_IMAGES.hero,
    imageAlt:
      'Dark futuristic vanguard starship cruising past a colossal ringed exoplanet against deep starfield',
  },
  {
    id: 'unknown-civilizations',
    index: '03',
    title: 'Unknown Civilizations',
    summary: 'Unravel monumental architecture left behind across forgotten worlds.',
    detail:
      'An atmospheric theme inviting curiosity over exposition — towering circular gates, weathered carvings, and quiet vistas that hint at lost histories.',
    image: COSMIC_IMAGES.forgotten,
    imageAlt:
      'Ancient circular stone gateway standing amid basalt peaks beneath crescent moons and mist',
  },
  {
    id: 'mysterious-discoveries',
    index: '04',
    title: 'Mysterious Discoveries',
    summary: 'Confront celestial anomalies and phenomena beyond easy explanation.',
    detail:
      'From glowing dust pillars to light-bending singularities, discovery serves as the emotional heartbeat driving the visual direction of the project.',
    image: COSMIC_IMAGES.void,
    imageAlt:
      'Luminous gravitational anomaly bending starlight beside fractured deep-space silhouettes',
    imageScaleClass: 'scale-[1.14]',
  },
];

export type MediaCategory = 'all' | 'environments' | 'spaceships' | 'concepts';

export interface MediaItem {
  id: string;
  title: string;
  category: Exclude<MediaCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  spanClass?: string;
  imageScaleClass?: string;
  objectPosition?: string;
}

export const MEDIA_GALLERY: MediaItem[] = [
  {
    id: 'media-key-art',
    title: 'Orbital Approach',
    category: 'spaceships',
    categoryLabel: 'Spaceships',
    caption: 'A vanguard starship crossing the twilight limb of a ringed exoplanet.',
    image: COSMIC_IMAGES.hero,
    imageAlt:
      'Vanguard spaceship approaching a massive ringed planet illuminated by icy cyan rim light',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'media-guardian-plate',
    title: 'Vanguard Armor Study',
    category: 'concepts',
    categoryLabel: 'Concept Art',
    caption: 'Conceptual placeholder silhouette exploring matte obsidian armor and visor light.',
    image: COSMIC_IMAGES.vanguard,
    imageAlt:
      'Concept portrait of an armored cosmic guardian standing inside a dimly lit starship bay',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center top',
  },
  {
    id: 'media-nebula',
    title: 'The Nebula Frontier',
    category: 'environments',
    categoryLabel: 'Environments',
    caption: 'Ionized pillars of interstellar dust glowing deep cobalt and violet.',
    image: COSMIC_IMAGES.nebula,
    imageAlt:
      'Interstellar gas pillars illuminated in cobalt blue and violet with a tiny explorer craft',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'media-monoliths',
    title: 'Ancient Threshold',
    category: 'environments',
    categoryLabel: 'Environments',
    caption: 'A weathered circular ring gate resting in low mountain mist.',
    image: COSMIC_IMAGES.forgotten,
    imageAlt:
      'Weathered basalt ring gate rising out of misty terrain under two crescent moons',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'media-void',
    title: 'Event Horizon Study',
    category: 'environments',
    categoryLabel: 'Environments',
    caption: 'Warped starlight encircling a quiet gravitational anomaly in deep space.',
    image: COSMIC_IMAGES.void,
    imageAlt:
      'Gravitational anomaly bending starlight into a crisp cyan halo with silent wreckage',
    aspectClass: 'aspect-[4/3]',
    imageScaleClass: 'scale-[1.14]',
  },
  {
    id: 'media-canyon-flight',
    title: 'Low-Orbit Survey',
    category: 'spaceships',
    categoryLabel: 'Spaceships',
    caption: 'Reconnaissance craft skimming a twilight canyon toward distant alien seas.',
    image: COSMIC_IMAGES.expedition,
    imageAlt:
      'Futuristic exploration craft flying over a canyon valley under a ringed gas giant sky',
    aspectClass: 'aspect-[16/9]',
  },
];

export const REEL_FRAMES = [
  {
    id: 'reel-1',
    title: 'I. Beyond the Outer Rim',
    caption: 'Deep-space arrival above an uncharted ringed world.',
    image: COSMIC_IMAGES.hero,
    imageAlt: 'Spaceship approaching a massive ringed planet',
  },
  {
    id: 'reel-2',
    title: 'II. Luminous Frontiers',
    caption: 'Navigating towering dust pillars across the Nebula Frontier.',
    image: COSMIC_IMAGES.nebula,
    imageAlt: 'Luminous blue and violet cosmic nebula pillars',
  },
  {
    id: 'reel-3',
    title: 'III. Echoes of the Forgotten',
    caption: 'Ancient basalt arches standing beneath quiet crescent moons.',
    image: COSMIC_IMAGES.forgotten,
    imageAlt: 'Circular ancient alien stone gate under crescent moons',
  },
  {
    id: 'reel-4',
    title: 'IV. Into the Expanse',
    caption: 'Atmospheric descent above twin-horizon alien canyons.',
    image: COSMIC_IMAGES.expedition,
    imageAlt: 'Reconnaissance spaceship gliding over alien canyon toward ocean',
  },
  {
    id: 'reel-5',
    title: 'V. The Edge of Silence',
    caption: 'Drifting past fractured silhouettes near a void anomaly.',
    image: COSMIC_IMAGES.void,
    imageAlt: 'Dark gravitational anomaly ringed with cyan starlight',
    imageScaleClass: 'scale-[1.14]',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Universe', href: '#universe' },
  { label: 'Guardians', href: '#guardians' },
  { label: 'Gameplay', href: '#gameplay' },
  { label: 'Media', href: '#media' },
  { label: 'About', href: '#about' },
] as const;

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated December 2026',
    paragraphs: [
      'This promotional showcase for The Cosmic Guardians by COSMIC is designed to present visual concepts and creative direction without tracking invasive personal telemetry.',
      'If you choose to enter an email address in the Journey Updates form on this preview site, it is validated and stored strictly in your own browser localStorage for demonstration purposes and is not transmitted to any third-party advertising network.',
      'When official launch platforms and backend services are announced, this policy will be updated to reflect the applicable data collection, storage, and deletion rights.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated December 2026',
    paragraphs: [
      'All artwork, typographic layouts, conceptual world descriptions, and placeholder Guardian studies presented on this website are provided for promotional and illustrative purposes.',
      'Visual scenes, character archetypes, and gameplay themes represent early creative exploration and do not constitute finalized product specifications, release schedules, or availability commitments.',
      'COSMIC and The Cosmic Guardians are brand identities featured within this official concept showcase. All rights reserved.',
    ],
  },
} as const;
