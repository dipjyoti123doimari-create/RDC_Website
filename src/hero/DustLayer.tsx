"use client";

/**
 * Restrained cement/aggregate dust foreground — a few dozen subtle motes, not
 * a particle storm. Static (very light parallax drift only). No glow.
 */
export function DustLayer({ parallaxX = 0 }: { parallaxX?: number }) {
  const motes = Array.from({ length: 34 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-56 overflow-hidden">
      {motes.map((_, i) => {
        const seed = (i * 71) % 100;
        const size = 1 + (seed % 4);
        const isAggregate = seed % 7 === 0;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 3.1) % 100}%`,
              bottom: `${seed % 70}%`,
              width: isAggregate ? size + 3 : size,
              height: isAggregate ? size + 3 : size,
              background: isAggregate ? "var(--h-concrete-500)" : "var(--h-cement)",
              opacity: 0.08 + (seed % 32) / 100,
              transform: `translateX(${parallaxX * (isAggregate ? 30 : 14)}px)`,
            }}
          />
        );
      })}
    </div>
  );
}
