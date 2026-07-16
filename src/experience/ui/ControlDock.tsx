"use client";

import { useExperience } from "../store";

/** Discreet persistent controls: sound toggle + replay intro. */
export function ControlDock() {
  const soundOn = useExperience((s) => s.soundOn);
  const toggleSound = useExperience((s) => s.toggleSound);
  const replayIntro = useExperience((s) => s.replayIntro);

  return (
    <div className="fixed left-8 top-8 z-30 flex items-center gap-2">
      <button
        type="button"
        className="xp-chip"
        aria-pressed={soundOn}
        onClick={toggleSound}
        title={soundOn ? "Mute" : "Enable sound"}
      >
        {soundOn ? "Sound on" : "Sound off"}
      </button>
      <button
        type="button"
        className="xp-chip"
        onClick={replayIntro}
        title="Replay the intro"
      >
        Replay intro
      </button>
    </div>
  );
}
