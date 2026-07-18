"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { useImmersive } from "./store";
import { worlds } from "./worlds";
import { useCursor } from "./useCursor";
import { armRmcTransition } from "@/rmc/transition";
import { Loader } from "./scenes/Loader";
import { Intro } from "./scenes/Intro";
import { WorldScene } from "./scenes/WorldScene";
import { TopBar } from "./ui/TopBar";
import { BottomBar } from "./ui/BottomBar";
import { MenuOverlay } from "./ui/MenuOverlay";

export function ImmersiveRoot({ debug = false }: { debug?: boolean }) {
  const router = useRouter();
  const phase = useImmersive((s) => s.phase);
  const setPhase = useImmersive((s) => s.setPhase);
  const setProgress = useImmersive((s) => s.setProgress);
  const activeWorld = useImmersive((s) => s.activeWorld);
  const setWorld = useImmersive((s) => s.setWorld);
  const nextWorld = useImmersive((s) => s.nextWorld);
  const prevWorld = useImmersive((s) => s.prevWorld);
  const introSeen = useImmersive((s) => s.introSeen);
  const menuOpen = useImmersive((s) => s.menuOpen);

  const rootRef = useRef<HTMLDivElement>(null);
  const cursor = useCursor();
  const [fps, setFps] = useState(0);

  // ---- asset preload → real loader progress ----
  useEffect(() => {
    let mounted = true;
    const critical = [worlds[0].hero, worlds[0].support, worlds[0].poster].filter(
      Boolean,
    ) as string[];
    let loaded = 0;
    const bump = () => {
      loaded += 1;
      if (mounted) setProgress(loaded / critical.length);
    };
    critical.forEach((src) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });
    // safety: ensure progress completes even if events stall
    const t = setTimeout(() => mounted && setProgress(1), 2500);
    return () => {
      mounted = false;
      clearTimeout(t);
    };
  }, [setProgress]);

  const finishLoader = useCallback(() => {
    setPhase(introSeen ? "world" : "intro");
  }, [introSeen, setPhase]);

  const finishIntro = useCallback(() => setPhase("world"), [setPhase]);

  // ---- palette interpolation onto root CSS vars ----
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const p = worlds[activeWorld].palette;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (k: string, v: string) => el.style.setProperty(k, v);
    if (reduced) {
      set("--im-bg1", p.bg1); set("--im-bg2", p.bg2); set("--im-accent", p.accent);
      set("--im-accent-bright", p.accentBright); set("--im-fog", p.fog);
      return;
    }
    const obj = {
      bg1: getVar(el, "--im-bg1"), bg2: getVar(el, "--im-bg2"),
      accent: getVar(el, "--im-accent"), accentBright: getVar(el, "--im-accent-bright"),
      fog: getVar(el, "--im-fog"),
    };
    const tw = gsap.to(obj, {
      bg1: p.bg1, bg2: p.bg2, accent: p.accent, accentBright: p.accentBright, fog: p.fog,
      duration: 0.9, ease: "power2.inOut",
      onUpdate: () => {
        set("--im-bg1", obj.bg1); set("--im-bg2", obj.bg2); set("--im-accent", obj.accent);
        set("--im-accent-bright", obj.accentBright); set("--im-fog", obj.fog);
      },
    });
    return () => { tw.kill(); };
  }, [activeWorld]);

  // ---- Discover transition: animate hero aside, then navigate (history-safe) ----
  const discover = useCallback(() => {
    const world = worlds[activeWorld];
    // Arm the shared page transition when heading into the RMC product world,
    // so that route continues the mixer instead of cold-loading (no white flash).
    if (world.cta.href === "/ready-mixed-concrete") armRmcTransition();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { router.push(world.cta.href); return; }
    const scene = rootRef.current?.querySelector("[data-world-scene]");
    if (!scene) { router.push(world.cta.href); return; }
    // Move the mixer toward the lower-left foreground as the bg expands — the
    // RMC entry timeline picks up from a matching position.
    gsap.to(scene, {
      x: -120, y: 40, scale: 1.04, opacity: 0, duration: 0.6, ease: "power2.inOut",
      onComplete: () => router.push(world.cta.href),
    });
  }, [activeWorld, router]);

  // ---- keyboard: arrows switch worlds, Enter = discover (when not in menu) ----
  useEffect(() => {
    if (phase !== "world" || menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); nextWorld(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prevWorld(); }
      else if (e.key === "Enter") { e.preventDefault(); discover(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, menuOpen, nextWorld, prevWorld, discover]);

  // ---- swipe / drag to change worlds ----
  useEffect(() => {
    if (phase !== "world") return;
    const el = rootRef.current;
    if (!el) return;
    let startX = 0;
    let active = false;
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button,a,[role=tab]")) return;
      active = true; startX = e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 70) (dx < 0 ? nextWorld : prevWorld)();
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [phase, nextWorld, prevWorld]);

  // ---- FPS meter (debug only) ----
  useEffect(() => {
    if (!debug) return;
    let raf = 0, frames = 0, t = performance.now();
    const loop = () => {
      frames++;
      const now = performance.now();
      if (now - t >= 500) { setFps(Math.round((frames * 1000) / (now - t))); frames = 0; t = now; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [debug]);

  return (
    <div ref={rootRef} className="rdc-im im-grain">
      {phase === "loading" && <Loader onDone={finishLoader} />}
      {phase === "intro" && <Intro onDone={finishIntro} />}

      {phase === "world" && (
        <>
          <div data-world-scene className="absolute inset-0">
            <WorldScene cursor={cursor} />
          </div>
          <TopBar />
          <BottomBar onDiscover={discover} />
        </>
      )}

      <MenuOverlay />

      {debug && phase === "world" && (
        <div className="absolute left-4 top-20 z-[70] rounded bg-black/70 p-2 font-mono text-[11px] text-white/80">
          <div>fps {fps}</div>
          <div>world {activeWorld} · {worlds[activeWorld].id}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {worlds.map((w, i) => (
              <button key={w.id} onClick={() => setWorld(i)} className={"rounded px-1 " + (i === activeWorld ? "bg-emerald-600" : "bg-white/10")}>{i}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getVar(el: HTMLElement, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}
