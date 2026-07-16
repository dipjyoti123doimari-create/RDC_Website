"use client";

/*
 * WebGL / R3F stage. useFrame intentionally mutates the camera each frame —
 * the standard R3F imperative pattern that the react-hooks immutability rules
 * don't model. Disabled for this file.
 */
/* eslint-disable react-hooks/immutability */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MaterialParticles } from "./MaterialParticles";
import { SuperCreteForm } from "./SuperCreteForm";
import type { Stage } from "@/experience/store";

/**
 * Single persistent WebGL stage shared across intro → hero → SuperCrete.
 * Because the scene never unmounts between stages, transitions are continuous
 * (camera + form interpolation), with no page swap / white flash.
 */
export function ExperienceStage({
  stage,
  formRef,
  pointer,
  particleCount,
  dpr,
  paused,
  onFps,
}: {
  stage: Stage;
  formRef: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  dpr: number;
  paused: boolean;
  onFps?: (fps: number) => void;
}) {
  return (
    <Canvas
      dpr={dpr}
      frameloop={paused ? "never" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 42, near: 0.1, far: 100 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <SceneContents
        stage={stage}
        formRef={formRef}
        pointer={pointer}
        particleCount={particleCount}
        onFps={onFps}
      />
    </Canvas>
  );
}

function SceneContents({
  stage,
  formRef,
  pointer,
  particleCount,
  onFps,
}: {
  stage: Stage;
  formRef: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  onFps?: (fps: number) => void;
}) {
  const { camera } = useThree();
  const targetCam = useRef(new THREE.Vector3(0, 0, 6));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const fpsAcc = useRef({ t: 0, frames: 0 });

  // Particles visible during loading/intro/hero; fade out for supercrete.
  const particlesActive = stage !== "supercrete";
  const superActive = stage === "supercrete";

  // Choreograph camera per stage.
  useEffect(() => {
    switch (stage) {
      case "loading":
      case "intro":
        targetCam.current.set(0, 0, 6);
        targetLook.current.set(0, 0, 0);
        break;
      case "hero":
        targetCam.current.set(0.4, 0.1, 5.2);
        targetLook.current.set(0, 0, 0);
        break;
      case "supercrete":
        targetCam.current.set(0.2, 0.3, 5.6);
        targetLook.current.set(0, 0.2, 0);
        break;
    }
  }, [stage]);

  useFrame((state, delta) => {
    // Smooth camera glide (continuous transitions between stages)
    const k = Math.min(1, delta * 1.6);
    camera.position.lerp(targetCam.current, k);
    // small pointer camera parallax
    const px = pointer.current.x * 0.5;
    const py = pointer.current.y * 0.35;
    camera.position.x += (targetCam.current.x + px - camera.position.x) * 0.02;
    camera.position.y += (targetCam.current.y - py - camera.position.y) * 0.02;
    camera.lookAt(targetLook.current);

    if (onFps) {
      const f = fpsAcc.current;
      f.t += delta;
      f.frames += 1;
      if (f.t >= 0.5) {
        onFps(Math.round(f.frames / f.t));
        f.t = 0;
        f.frames = 0;
      }
    }
  });

  return (
    <>
      {/* Lighting — strong directional key + cool green fill */}
      <ambientLight intensity={0.25} color="#bfd8c6" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={2.2}
        color="#fff4e6"
        castShadow
      />
      <pointLight position={[-3, 1, 2]} intensity={20} color="#00b51a" distance={12} />

      {/* Deep atmospheric fog toward the abyss green */}
      <fog attach="fog" args={["#041a0e", 8, 18]} />

      <group visible={particlesActive}>
        <MaterialParticles count={particleCount} formRef={formRef} pointer={pointer} />
      </group>

      {superActive && <SuperCreteForm active={superActive} pointer={pointer} />}
    </>
  );
}
