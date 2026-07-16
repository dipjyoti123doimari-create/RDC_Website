"use client";

/**
 * Shared static building blocks for the Phase 4.6 art-direction review.
 * All CSS/SVG — no WebGL — so the static compositions are the honest deliverable
 * (animation cannot hide a weak composition).
 */

/** Procedural batching-plant / silo silhouette for background depth layers. */
export function SiloSilhouette({
  className,
  color = "var(--ad-charcoal-800)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 320"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <g fill={color}>
        {/* Silo cluster */}
        <rect x="40" y="40" width="52" height="240" rx="6" />
        <rect x="96" y="60" width="52" height="220" rx="6" />
        <rect x="152" y="30" width="60" height="250" rx="8" />
        <rect x="214" y="70" width="48" height="210" rx="6" />
        {/* silo tops */}
        <path d="M40 46 q26 -26 52 0 z" />
        <path d="M152 36 q30 -30 60 0 z" />
        {/* Mixing tower + conveyor */}
        <rect x="300" y="120" width="90" height="160" rx="4" />
        <path d="M300 200 L220 260 L232 272 L312 216 Z" />
        {/* Aggregate bins */}
        <path d="M410 150 h150 l-18 70 h-114 z" />
        <rect x="410" y="150" width="150" height="12" />
        {/* ground line */}
        <rect x="0" y="278" width="600" height="42" />
      </g>
    </svg>
  );
}

/** A labelled placeholder for a missing real RDC asset. */
export function AssetRequired({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={
        "flex items-center justify-center rounded border border-dashed p-4 text-center " +
        (className || "")
      }
      style={{
        borderColor: "color-mix(in srgb, var(--ad-red) 55%, transparent)",
        background: "color-mix(in srgb, var(--ad-red) 8%, transparent)",
      }}
    >
      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ad-red-bright)" }}>
        Asset required: {label}
      </span>
    </div>
  );
}

/** Concrete-material particle band (foreground grit) — pure CSS dots. */
export function MaterialGrit({ tone = "cement" }: { tone?: "cement" | "aggregate" | "sand" | "brown" }) {
  const colorMap = {
    cement: "var(--ad-cement)",
    aggregate: "var(--ad-concrete-400)",
    sand: "var(--ad-mineral-brown-light)",
    brown: "var(--ad-mineral-brown)",
  } as const;
  const c = colorMap[tone];
  const dots = Array.from({ length: 26 });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden">
      {dots.map((_, i) => {
        const seed = (i * 97) % 100;
        const size = 2 + (seed % 5);
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 3.8) % 100}%`,
              bottom: `${(seed % 60)}%`,
              width: size,
              height: size,
              background: c,
              opacity: 0.15 + (seed % 40) / 100,
            }}
          />
        );
      })}
    </div>
  );
}
