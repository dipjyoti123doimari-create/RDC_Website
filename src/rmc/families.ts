/**
 * Visual-family system for the Ready-Mixed Concrete product world.
 *
 * Each of the 18 products (names + descriptions come from the shared
 * src/content/products.ts — never duplicated or invented here) is mapped to a
 * visual FAMILY that defines palette, hero asset and metaphor. The five
 * flagships get distinct compositions; the rest inherit their family look.
 *
 * Assets are only ever the approved ones under /assets/rdc-immersive/.
 */

const A = "/assets/rdc-immersive";

export type FamilyId =
  | "flow"
  | "strength"
  | "durability"
  | "specialised"
  | "sustainable";

export type Family = {
  id: FamilyId;
  label: string;
  metaphor: string;
  hero: string;
  support?: string;
  palette: { bg1: string; bg2: string; accent: string; accentBright: string; fog: string };
};

export const families: Record<FamilyId, Family> = {
  flow: {
    id: "flow",
    label: "Flow & workability",
    metaphor: "Concrete that flows and self-levels into congested formwork.",
    hero: `${A}/mixers/mixer-primary.webp`,
    support: `${A}/materials/materials-cluster.webp`,
    palette: { bg1: "#12211a", bg2: "#0a1310", accent: "#1f7a44", accentBright: "#33a862", fog: "#0e3d22" },
  },
  strength: {
    id: "strength",
    label: "Strength & speed",
    metaphor: "High-strength, fast-gaining concrete for structural load.",
    hero: `${A}/quality/cubes-primary.webp`,
    support: `${A}/plants/plant-geo.webp`,
    palette: { bg1: "#231d15", bg2: "#120d08", accent: "#9a6a1e", accentBright: "#c98f2e", fog: "#3a2a12" },
  },
  durability: {
    id: "durability",
    label: "Reinforcement & durability",
    metaphor: "Fibre and protection for toughness in harsh environments.",
    hero: `${A}/materials/materials-debris.webp`,
    support: `${A}/quality/cubes-floating.webp`,
    palette: { bg1: "#20211c", bg2: "#0d0f0c", accent: "#5a6d3a", accentBright: "#7fa04f", fog: "#2a3a17" },
  },
  specialised: {
    id: "specialised",
    label: "Lightweight & specialised",
    metaphor: "Lightweight, decorative, bagged and water-resistant forms.",
    hero: `${A}/plants/plant-iso.webp`,
    support: `${A}/materials/materials-cluster.webp`,
    palette: { bg1: "#151d24", bg2: "#0a0f13", accent: "#2b6d84", accentBright: "#3f97b4", fog: "#123240" },
  },
  sustainable: {
    id: "sustainable",
    label: "Sustainable & water management",
    metaphor: "Lower-impact composition and water permeability.",
    hero: `${A}/materials/materials-cluster.webp`,
    support: `${A}/plants/plant-primary.webp`,
    palette: { bg1: "#132218", bg2: "#08120c", accent: "#2f8a4e", accentBright: "#45b06a", fog: "#0e3d22" },
  },
};

/** product slug → family. (slugs match src/content/products.ts) */
export const productFamily: Record<string, FamilyId> = {
  // flow & workability
  selfcrete: "flow",
  procrete: "flow",
  tempcrete: "flow",
  // strength & speed
  supercrete: "strength",
  fasttrackcrete: "strength",
  expresscrete: "strength",
  // reinforcement & durability
  fibrecrete: "durability",
  steelfibrecrete: "durability",
  toughcrete: "durability",
  crackfreecrete: "durability",
  corrodresistcrete: "durability",
  passivecrete: "durability",
  // lightweight, decorative, specialised
  litecrete: "specialised",
  imprecrete: "specialised",
  bagcrete: "specialised",
  waterproofcrete: "specialised",
  // sustainable & water
  greencrete: "sustainable",
  naturecrete: "sustainable",
};

/** The five flagships get bespoke scene treatments. */
export const flagshipSlugs = [
  "selfcrete",
  "fibrecrete",
  "greencrete",
  "supercrete",
  "waterproofcrete",
] as const;

export type FlagshipSlug = (typeof flagshipSlugs)[number];

/** Per-flagship overrides: hero asset + a short metaphor line. */
export const flagshipScenes: Record<
  FlagshipSlug,
  { hero: string; support?: string; metaphor: string }
> = {
  selfcrete: {
    hero: `${A}/mixers/mixer-primary.webp`,
    support: `${A}/materials/materials-cluster.webp`,
    metaphor: "Flows and consolidates under its own weight — no vibration.",
  },
  fibrecrete: {
    hero: `${A}/materials/materials-debris.webp`,
    support: `${A}/quality/cubes-primary.webp`,
    metaphor: "Dispersed fibres controlling cracking and adding toughness.",
  },
  greencrete: {
    hero: `${A}/materials/materials-cluster.webp`,
    support: `${A}/plants/plant-primary.webp`,
    metaphor: "Optimised, supplementary-material composition.",
  },
  supercrete: {
    hero: `${A}/quality/cubes-primary.webp`,
    support: `${A}/plants/plant-geo.webp`,
    metaphor: "M25 · M35 · M50 rising — compressive strength for vertical load.",
  },
  waterproofcrete: {
    hero: `${A}/plants/plant-iso.webp`,
    support: `${A}/materials/materials-cluster.webp`,
    metaphor: "Integral water resistance for basements and retaining structures.",
  },
};

export function isFlagship(slug: string): slug is FlagshipSlug {
  return (flagshipSlugs as readonly string[]).includes(slug);
}

export function sceneForProduct(slug: string) {
  const fam = families[productFamily[slug] ?? "flow"];
  if (isFlagship(slug)) {
    const fs = flagshipScenes[slug];
    return { ...fam, hero: fs.hero, support: fs.support ?? fam.support, metaphor: fs.metaphor };
  }
  return fam;
}
