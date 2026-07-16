"use client";

import Image from "next/image";

/**
 * Four-frame intro-continuity storyboard. Frame 4's object is the SAME mixer
 * used in the hero — proving the intro resolves into the actual homepage
 * object (not one thing that then reveals an unrelated hero).
 */

type FrameProps = { n: number; title: string; children: React.ReactNode };

function Frame({ n, title, children }: FrameProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border" style={{ borderColor: "var(--ad-charcoal-700)", background: "var(--ad-black)" }}>
      <div className="relative aspect-[4/3]">{children}</div>
      <div className="flex items-center gap-2 border-t px-3 py-2" style={{ borderColor: "var(--ad-charcoal-700)" }}>
        <span className="ad-frame-num">{n}</span>
        <span className="text-xs" style={{ color: "var(--ad-concrete-300)" }}>{title}</span>
      </div>
    </div>
  );
}

function Dots({ spread, color, size = 3, count = 30 }: { spread: number; color: string; size?: number; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const seed = (i * 61) % 100;
        const cx = 50 + (seed - 50) * spread;
        const cy = 50 + ((seed * 1.7) % 100 - 50) * spread;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{ left: `${cx}%`, top: `${cy}%`, width: size, height: size, background: color, opacity: 0.5 }}
          />
        );
      })}
    </>
  );
}

export function Storyboard({ concept }: { concept: "mixer" | "material" | "plant" }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Frame n={1} title="Raw materials enter">
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, var(--ad-charcoal-800), var(--ad-black))" }}>
          <Dots spread={1.4} color="var(--ad-concrete-400)" />
          <Dots spread={1.4} color="var(--ad-mineral-brown-light)" size={4} count={16} />
          <Dots spread={1.4} color="var(--ad-red)" size={3} count={6} />
        </div>
      </Frame>

      <Frame n={2} title="Materials combine">
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 55%, var(--ad-charcoal-800), var(--ad-black))" }}>
          <Dots spread={0.7} color="var(--ad-concrete-400)" />
          <Dots spread={0.7} color="var(--ad-mineral-brown-light)" size={4} count={16} />
          <div className="absolute inset-x-1/4 bottom-1/4 top-1/4 rounded-full" style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--ad-red) 25%, transparent), transparent)" }} />
        </div>
      </Frame>

      <Frame n={3} title="RDC object forms">
        <div className="absolute inset-0 grid place-items-center" style={{ background: "radial-gradient(circle at 50% 50%, var(--ad-charcoal-800), var(--ad-black))" }}>
          <Image src="/assets/rdc/mixer-hero.webp" alt="" width={700} height={368} className="w-[78%] opacity-60 blur-[1px]" />
          <Dots spread={0.35} color="var(--ad-concrete-300)" count={18} />
        </div>
      </Frame>

      <Frame n={4} title="Becomes the hero">
        <div className="absolute inset-0 grid place-items-center" style={{ background: "linear-gradient(180deg, var(--ad-charcoal-800), var(--ad-black))" }}>
          <Image src="/assets/rdc/mixer-hero.webp" alt="RDC mixer hero object" width={700} height={368} className="w-[86%] drop-shadow-[0_16px_18px_rgba(0,0,0,0.5)]" />
          <div className="absolute bottom-2 left-3 text-[9px] font-semibold uppercase tracking-wider" style={{ color: "var(--ad-red-bright)" }}>
            {concept} hero
          </div>
        </div>
      </Frame>
    </div>
  );
}
