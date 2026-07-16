/**
 * RDC concrete product solutions.
 *
 * Sourced from the current rdc.in "Ready Mixed Concrete" page (see
 * AUDIT_REPORT.md, Section 5). Descriptions are concise summaries of each
 * product's purpose — final marketing copy and spec-sheet PDFs to be supplied
 * by the business and linked via `brochure` when available.
 */

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Optional path to the product spec-sheet PDF once assets are provided. */
  brochure?: string;
};

export const products: Product[] = [
  {
    slug: "selfcrete",
    name: "RDC SelfCrete",
    tagline: "Self-compacting concrete",
    description:
      "Flows and consolidates under its own weight, filling formwork and encasing reinforcement without mechanical vibration — ideal for congested or complex sections.",
  },
  {
    slug: "fibrecrete",
    name: "RDC FibreCrete",
    tagline: "Fibre-reinforced concrete",
    description:
      "Engineered with dispersed fibres to control shrinkage cracking and improve toughness, impact and fatigue resistance.",
  },
  {
    slug: "litecrete",
    name: "RDC LiteCrete",
    tagline: "Lightweight concrete",
    description:
      "Reduced density concrete that lowers dead loads on the structure while maintaining required performance.",
  },
  {
    slug: "imprecrete",
    name: "RDC ImpreCrete",
    tagline: "Decorative concrete",
    description:
      "Architectural and decorative finishes that combine aesthetics with structural performance for exposed surfaces.",
  },
  {
    slug: "tempcrete",
    name: "RDC TempCrete",
    tagline: "Temperature-controlled concrete",
    description:
      "Mix designs that manage the heat of hydration for mass pours, reducing the risk of thermal cracking.",
  },
  {
    slug: "bagcrete",
    name: "RDC BagCrete",
    tagline: "Bagged concrete",
    description:
      "Ready-mix quality delivered in bagged form for small-quantity, hard-to-access, or spot-application requirements.",
  },
  {
    slug: "greencrete",
    name: "RDC GreenCrete",
    tagline: "Environmentally friendly concrete",
    description:
      "Lower-carbon mixes that reduce embodied emissions by optimising binder content and using supplementary materials.",
  },
  {
    slug: "naturecrete",
    name: "RDC NatureCrete",
    tagline: "Pervious concrete",
    description:
      "Permeable concrete that lets water pass through, supporting groundwater recharge and stormwater management in paving.",
  },
  {
    slug: "waterproofcrete",
    name: "RDC WaterproofCrete",
    tagline: "Water-resistant concrete",
    description:
      "Integral water-resisting concrete for basements, water-retaining structures and exposure to moisture ingress.",
  },
  {
    slug: "supercrete",
    name: "RDC SuperCrete",
    tagline: "High-strength concrete",
    description:
      "High compressive-strength concrete for demanding structural applications and tall or heavily loaded elements.",
  },
  {
    slug: "fasttrackcrete",
    name: "RDC FasttrackCrete",
    tagline: "High early-strength concrete",
    description:
      "Rapid strength gain to accelerate formwork cycles and construction schedules without compromising quality.",
  },
  {
    slug: "crackfreecrete",
    name: "RDC Crackfreecrete",
    tagline: "Crack-resistant concrete",
    description:
      "Formulated to minimise shrinkage and thermal cracking for improved durability and appearance.",
  },
  {
    slug: "toughcrete",
    name: "RDC ToughCrete",
    tagline: "Durable concrete",
    description:
      "Enhanced durability against abrasion and wear for industrial floors and high-traffic surfaces.",
  },
  {
    slug: "expresscrete",
    name: "RDC ExpressCrete",
    tagline: "High early-strength for roads",
    description:
      "Fast-setting concrete that returns roads and pavements to service quickly, reducing traffic disruption.",
  },
  {
    slug: "steelfibrecrete",
    name: "RDC SteelfibreCrete",
    tagline: "Steel fibre-reinforced concrete",
    description:
      "Steel-fibre reinforcement for superior load capacity and crack control in floors, tunnels and precast.",
  },
  {
    slug: "corrodresistcrete",
    name: "RDC Corrodresistcrete",
    tagline: "Corrosion-resisting concrete",
    description:
      "Protects embedded reinforcement against corrosion in aggressive and chloride-rich environments.",
  },
  {
    slug: "passivecrete",
    name: "RDC PassiveCrete",
    tagline: "Acid-resistant concrete",
    description:
      "Resists chemical and acid attack for structures exposed to aggressive industrial conditions.",
  },
  {
    slug: "procrete",
    name: "RDC ProCrete",
    tagline: "Workability-retaining concrete",
    description:
      "Retains workability over extended haul and placement times, ideal for long transit distances.",
  },
];
