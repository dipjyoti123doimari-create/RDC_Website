/**
 * Curated "product worlds" for the homepage interactive selector.
 *
 * A hand-picked subset of flagship solutions, each with a scene accent color
 * used to tint the immersive backdrop as the visitor switches between them.
 * Colors are chosen for sufficient contrast against white foreground text.
 */

export type ProductWorld = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  /** Scene tint (used as a gradient base behind the selector). */
  color: string;
};

export const productWorlds: ProductWorld[] = [
  {
    slug: "supercrete",
    name: "SuperCrete",
    tagline: "High-strength concrete",
    blurb:
      "Engineered compressive strength for tall towers and heavily loaded structures.",
    color: "#c23320",
  },
  {
    slug: "greencrete",
    name: "GreenCrete",
    tagline: "Lower-carbon concrete",
    blurb:
      "Reduced embodied emissions through optimised binders and supplementary materials.",
    color: "#2f6b4f",
  },
  {
    slug: "selfcrete",
    name: "SelfCrete",
    tagline: "Self-compacting concrete",
    blurb:
      "Flows into congested reinforcement and complex formwork — no vibration needed.",
    color: "#2b5d84",
  },
  {
    slug: "expresscrete",
    name: "ExpressCrete",
    tagline: "Rapid road repair",
    blurb:
      "High early strength that returns roads and pavements to service fast.",
    color: "#9a6a1e",
  },
  {
    slug: "waterproofcrete",
    name: "WaterproofCrete",
    tagline: "Water-resistant concrete",
    blurb:
      "Integral water resistance for basements and water-retaining structures.",
    color: "#345a6b",
  },
];
