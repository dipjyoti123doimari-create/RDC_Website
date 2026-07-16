"use client";

import { create } from "zustand";

export type Stage = "loading" | "intro" | "hero" | "supercrete";

type ExperienceState = {
  stage: Stage;
  progress: number; // 0..1 asset/preload progress
  soundOn: boolean;
  lowPower: boolean;
  forcedReducedMotion: boolean; // debug override
  showFps: boolean;
  introSeen: boolean;

  setStage: (s: Stage) => void;
  setProgress: (p: number) => void;
  toggleSound: () => void;
  toggleLowPower: () => void;
  toggleForcedReducedMotion: () => void;
  toggleFps: () => void;
  markIntroSeen: () => void;
  replayIntro: () => void;
};

const SESSION_KEY = "rdc-xp-intro-seen";

function readIntroSeen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export const useExperience = create<ExperienceState>((set, get) => ({
  stage: "loading",
  progress: 0,
  soundOn: false,
  lowPower: false,
  forcedReducedMotion: false,
  showFps: false,
  introSeen: readIntroSeen(),

  setStage: (stage) => set({ stage }),
  setProgress: (progress) => set({ progress: Math.min(1, Math.max(0, progress)) }),
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  toggleLowPower: () => set((s) => ({ lowPower: !s.lowPower })),
  toggleForcedReducedMotion: () =>
    set((s) => ({ forcedReducedMotion: !s.forcedReducedMotion })),
  toggleFps: () => set((s) => ({ showFps: !s.showFps })),

  markIntroSeen: () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    set({ introSeen: true });
  },

  replayIntro: () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    set({ introSeen: false, stage: "intro" });
    // progress unaffected; intro re-runs
    void get();
  },
}));
