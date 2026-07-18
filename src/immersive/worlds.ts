/**
 * The five RDC product/capability worlds.
 *
 * Copy is deliberately short and uses NO invented statistics (per brief §25) —
 * only qualitative, defensible language. Each world defines its palette, hero
 * object, supporting art, headline, copy, CTA and (optional) video slot.
 *
 * Video `src` is intentionally set for the slots the brief specifies; the files
 * live under /assets/rdc-immersive/videos/ and are wired to load ONLY when
 * present (the <VideoLayer> degrades gracefully to the poster/art when a file
 * 404s), so the experience is complete on the PNG pack alone today.
 */

export type World = {
  id: string;
  nav: string;
  eyebrow: string;
  headline: [string, string, string];
  copy: string;
  cta: { label: string; href: string };
  /** primary hero object image */
  hero: string;
  /** optional supporting object image */
  support?: string;
  /** optional cinematic video slot (loads only if the file exists) */
  video?: string;
  poster: string;
  /** scene palette (CSS custom-property values) */
  palette: {
    bg1: string;
    bg2: string;
    accent: string;
    accentBright: string;
    fog: string;
  };
};

const A = "/assets/rdc-immersive";

export const worlds: World[] = [
  {
    id: "ready-mixed",
    nav: "Ready-Mixed Concrete",
    eyebrow: "RDC Concrete",
    headline: ["CONCRETE,", "ENGINEERED TO", "MOVE INDIA."],
    copy: "India's independent ready-mixed concrete specialist — engineered quality, delivered on time.",
    cta: { label: "Discover RDC", href: "/ready-mixed-concrete" },
    hero: `${A}/mixers/mixer-primary.webp`,
    support: `${A}/plants/plant-geo.webp`,
    video: `${A}/videos/rdc_hero_mixer_plant_loop.mp4`,
    poster: `${A}/posters/hero-poster.webp`,
    palette: {
      bg1: "#12211a",
      bg2: "#0a1310",
      accent: "#1f7a44",
      accentBright: "#33a862",
      fog: "#0e3d22",
    },
  },
  {
    id: "special",
    nav: "Special Solutions",
    eyebrow: "Special concrete",
    headline: ["CONCRETE FOR", "BIGGER ENGINEERING", "AMBITIONS."],
    copy: "A portfolio of specialty solutions for demanding structures — strength, durability and performance by design.",
    cta: { label: "Explore Solutions", href: "/ready-mixed-concrete" },
    hero: `${A}/quality/cubes-primary.webp`,
    support: `${A}/materials/materials-cluster.webp`,
    poster: `${A}/posters/cubes-poster.webp`,
    palette: {
      bg1: "#241d16",
      bg2: "#120d09",
      accent: "#9a6a1e",
      accentBright: "#c98f2e",
      fog: "#3a2a12",
    },
  },
  {
    id: "plant-network",
    nav: "Plant Network",
    eyebrow: "Pan-India operations",
    headline: ["A NETWORK BUILT", "TO DELIVER", "AT SCALE."],
    copy: "Automated batching plants and a tracked fleet, coordinated to deliver across the country.",
    cta: { label: "See Plant Network", href: "/contact" },
    hero: `${A}/plants/plant-primary.webp`,
    support: `${A}/mixers/mixer-alt.webp`,
    video: `${A}/videos/rdc_batching_plant_world_loop.mp4`,
    poster: `${A}/posters/hero-poster.webp`,
    palette: {
      bg1: "#151d24",
      bg2: "#0a0f13",
      accent: "#2b6d84",
      accentBright: "#3f97b4",
      fog: "#123240",
    },
  },
  {
    id: "quality",
    nav: "Quality & Testing",
    eyebrow: "Quality assurance",
    headline: ["QUALITY TESTED.", "PERFORMANCE", "PROVEN."],
    copy: "Mixes designed to Indian Standards and validated in RDC laboratories — quality you can build on.",
    cta: { label: "Our Quality", href: "/quality" },
    hero: `${A}/quality/cubes-floating.webp`,
    support: `${A}/materials/materials-debris.webp`,
    video: `${A}/videos/rdc_strength_cubes_loop.mp4`,
    poster: `${A}/posters/cubes-poster.webp`,
    palette: {
      bg1: "#1c2320",
      bg2: "#0c100e",
      accent: "#3a7d5a",
      accentBright: "#4fa578",
      fog: "#173a2a",
    },
  },
  {
    id: "sustainable",
    nav: "Sustainable Concrete",
    eyebrow: "Building responsibly",
    headline: ["BUILDING STRONGER", "WITH LESS", "IMPACT."],
    copy: "Concrete solutions and operations designed with resource efficiency and the environment in mind.",
    cta: { label: "Our Approach", href: "/digitization" },
    hero: `${A}/materials/materials-cluster.webp`,
    support: `${A}/plants/plant-iso.webp`,
    poster: `${A}/posters/hero-poster.webp`,
    palette: {
      bg1: "#132218",
      bg2: "#08120c",
      accent: "#2f8a4e",
      accentBright: "#45b06a",
      fog: "#0e3d22",
    },
  },
];

export const worldIds = worlds.map((w) => w.id);
