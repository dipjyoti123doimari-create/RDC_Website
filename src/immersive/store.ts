"use client";

import { create } from "zustand";
import { worlds } from "./worlds";

export type Phase = "loading" | "intro" | "world";

type ImmersiveState = {
  phase: Phase;
  progress: number;
  activeWorld: number;
  menuOpen: boolean;
  soundOn: boolean;
  introSeen: boolean;

  setPhase: (p: Phase) => void;
  setProgress: (n: number) => void;
  setWorld: (i: number) => void;
  nextWorld: () => void;
  prevWorld: () => void;
  toggleMenu: (open?: boolean) => void;
  toggleSound: () => void;
  markIntroSeen: () => void;
  replayIntro: () => void;
};

const KEY = "rdc-immersive-intro-seen";
function seen() {
  if (typeof window === "undefined") return false;
  try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; }
}

export const useImmersive = create<ImmersiveState>((set, get) => ({
  phase: "loading",
  progress: 0,
  activeWorld: 0,
  menuOpen: false,
  soundOn: false,
  introSeen: seen(),

  setPhase: (phase) => set({ phase }),
  setProgress: (progress) => set({ progress: Math.min(1, Math.max(0, progress)) }),
  setWorld: (i) => set({ activeWorld: ((i % worlds.length) + worlds.length) % worlds.length }),
  nextWorld: () => set((s) => ({ activeWorld: (s.activeWorld + 1) % worlds.length })),
  prevWorld: () => set((s) => ({ activeWorld: (s.activeWorld - 1 + worlds.length) % worlds.length })),
  toggleMenu: (open) => set((s) => ({ menuOpen: open ?? !s.menuOpen })),
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  markIntroSeen: () => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    set({ introSeen: true });
  },
  replayIntro: () => {
    try { sessionStorage.removeItem(KEY); } catch {}
    set({ introSeen: false, phase: "intro", activeWorld: 0 });
    void get();
  },
}));
