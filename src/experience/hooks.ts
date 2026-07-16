"use client";

/*
 * Capability probes read browser-only APIs (matchMedia, WebGL, deviceMemory)
 * that are unavailable during SSR, so they must run in an effect and set state
 * once on mount. The set-state-in-effect rule flags this valid external-system
 * synchronization pattern; disabled here.
 */
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import { useExperience } from "./store";

/** OS reduced-motion preference OR the debug override. */
export function useReducedMotionEffective(): boolean {
  const forced = useExperience((s) => s.forcedReducedMotion);
  const [osReduced, setOsReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOsReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return forced || osReduced;
}

/** Capability probe: WebGL support + a rough device-power heuristic. */
export function useDeviceProfile() {
  const lowPowerForced = useExperience((s) => s.lowPower);
  const [profile, setProfile] = useState({
    hasWebGL: true,
    isCoarse: false,
    lowPower: false,
    dpr: 1,
  });

  useEffect(() => {
    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = !!(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      hasWebGL = false;
    }

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    const cores = navigator.hardwareConcurrency || 4;
    const heuristicLowPower =
      isCoarse || (mem !== undefined && mem <= 4) || cores <= 4;

    setProfile({
      hasWebGL,
      isCoarse,
      lowPower: heuristicLowPower,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
  }, []);

  return { ...profile, lowPower: profile.lowPower || lowPowerForced };
}
