"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useExperience } from "./store";
import { useDeviceProfile, useReducedMotionEffective } from "./hooks";
import { Loader } from "./ui/Loader";
import { IntroOverlay } from "./ui/IntroOverlay";
import { HeroOverlay } from "./ui/HeroOverlay";
import { SuperCreteOverlay } from "./ui/SuperCreteOverlay";
import { ControlDock } from "./ui/ControlDock";
import { DebugPanel } from "./ui/DebugPanel";
import { StaticFallback } from "./ui/StaticFallback";

// WebGL stage is client-only and lazy — never in the server bundle.
const ExperienceStage = dynamic(
  () => import("./three/ExperienceStage").then((m) => m.ExperienceStage),
  { ssr: false },
);

export function ExperienceRoot() {
  const stage = useExperience((s) => s.stage);
  const setStage = useExperience((s) => s.setStage);
  const setProgress = useExperience((s) => s.setProgress);
  const introSeen = useExperience((s) => s.introSeen);
  const markIntroSeen = useExperience((s) => s.markIntroSeen);

  const reduced = useReducedMotionEffective();
  const { hasWebGL, lowPower, dpr } = useDeviceProfile();

  const formRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const pointerTarget = useRef({ x: 0, y: 0 });
  const introTl = useRef<gsap.core.Timeline | null>(null);
  const [fps, setFps] = useState(0);

  const particleCount = lowPower ? 3500 : 9000;
  const effectiveDpr = lowPower ? Math.min(dpr, 1.5) : dpr;

  // Smooth pointer follow (rAF); disabled under reduced motion.
  useEffect(() => {
    if (reduced) {
      pointer.current = { x: 0, y: 0 };
      return;
    }
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerTarget.current.x = e.clientX / window.innerWidth - 0.5;
      pointerTarget.current.y = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      pointer.current.x += (pointerTarget.current.x - pointer.current.x) * 0.06;
      pointer.current.y += (pointerTarget.current.y - pointer.current.y) * 0.06;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  // Simulated asset preload → loader progress, then advance to intro/hero.
  useEffect(() => {
    let mounted = true;
    const start = performance.now();
    const DURATION = 900;
    const tick = () => {
      if (!mounted) return;
      const p = Math.min(1, (performance.now() - start) / DURATION);
      setProgress(p);
      if (p < 1) requestAnimationFrame(tick);
      else {
        // Skip intro if already seen this session, or reduced motion.
        if (introSeen || reduced) {
          formRef.current = 1;
          setStage("hero");
        } else {
          setStage("intro");
        }
      }
    };
    const id = requestAnimationFrame(tick);
    return () => {
      mounted = false;
      cancelAnimationFrame(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Intro timeline: drive formRef 0 → 1 over ~6.5s, then hand off to hero.
  const runIntro = useCallback(() => {
    introTl.current?.kill();
    const state = { v: 0 };
    formRef.current = 0;
    const tl = gsap.timeline({
      onUpdate: () => {
        formRef.current = state.v;
      },
      onComplete: () => {
        markIntroSeen();
        setStage("hero");
      },
    });
    // material gathers, spirals, then settles into the object
    tl.to(state, { v: 0.25, duration: 1.6, ease: "power1.in" })
      .to(state, { v: 0.7, duration: 2.4, ease: "power2.inOut" })
      .to(state, { v: 1, duration: 2.2, ease: "power3.out" });
    introTl.current = tl;
  }, [markIntroSeen, setStage]);

  useEffect(() => {
    if (stage === "intro") runIntro();
    return () => {
      if (stage === "intro") introTl.current?.kill();
    };
  }, [stage, runIntro]);

  const skipIntro = useCallback(() => {
    introTl.current?.kill();
    gsap.to(formRef, {
      current: 1,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => {
        markIntroSeen();
        setStage("hero");
      },
    });
  }, [markIntroSeen, setStage]);

  // Scroll wheel / touch advances hero → supercrete and back (continuous scene).
  useEffect(() => {
    if (stage !== "hero" && stage !== "supercrete") return;
    let lastSwitch = 0;
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      if (now - lastSwitch < 700) return;
      if (e.deltaY > 24 && stage === "hero") {
        lastSwitch = now;
        setStage("supercrete");
      } else if (e.deltaY < -24 && stage === "supercrete") {
        lastSwitch = now;
        setStage("hero");
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [stage, setStage]);

  // WebGL stage never hard-pauses here (frameloop always) — the R3F canvas is
  // already fixed and cheap when idle; viewport pausing is handled by the
  // capability profile (particle count / dpr) instead.
  const paused = false;

  // WebGL unsupported → static fallback (still on-brand, content preserved).
  if (!hasWebGL) {
    return <StaticFallback />;
  }

  return (
    <div className="rdc-xp xp-grain xp-vignette relative min-h-screen w-full overflow-hidden">
      {/* Persistent WebGL stage */}
      <div className="fixed inset-0 -z-0">
        <ExperienceStage
          stage={stage}
          formRef={formRef}
          pointer={pointer}
          particleCount={particleCount}
          dpr={effectiveDpr}
          paused={paused}
          onFps={setFps}
        />
      </div>

      {/* DOM overlays per stage */}
      <div className="relative z-10">
        {stage === "loading" && <Loader />}
        {stage === "intro" && <IntroOverlay onSkip={skipIntro} />}
        {stage === "hero" && <HeroOverlay />}
        {stage === "supercrete" && <SuperCreteOverlay />}
      </div>

      {/* Persistent discreet controls */}
      {stage !== "loading" && <ControlDock />}

      {/* Dev-only debug panel */}
      {process.env.NODE_ENV !== "production" && <DebugPanel fps={fps} />}
    </div>
  );
}
