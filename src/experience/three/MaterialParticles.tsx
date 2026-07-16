"use client";

/*
 * WebGL / R3F graphics module. Several react-hooks lint rules assume pure React
 * render semantics that do not apply to imperative Three.js code: geometry is
 * built once in useMemo with Math.random (deterministic per-mount buffers), and
 * useFrame intentionally mutates the camera/material each frame. These are the
 * standard R3F patterns, so the affected rules are disabled for this file.
 */
/* eslint-disable react-hooks/purity, react-hooks/immutability */

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * GPU material-formation particle system.
 *
 * Each particle carries two positions — a scattered "raw material" origin and
 * a target position sampled from the RDC mixer silhouette. A uniform `uForm`
 * (0..1), driven by the intro GSAP timeline, interpolates between them with
 * per-particle turbulence so the cloud spirals and settles into the object.
 *
 * Particle color is tinted by a per-particle "material" attribute:
 *   0 = cement dust (bone), 1 = aggregate (concrete grey), 2 = RDC green.
 *
 * Performance: count is passed in (reduced on low-power), additive blending,
 * depthWrite off, and a single draw call. No per-frame allocations.
 */
export type MaterialParticlesHandle = {
  material: THREE.ShaderMaterial;
};

export function MaterialParticles({
  count = 9000,
  formRef,
  pointer,
}: {
  count?: number;
  /** Ref holding current form value 0..1 (set by the intro timeline). */
  formRef: React.MutableRefObject<number>;
  /** Ref holding smoothed pointer {x,y} in -0.5..0.5. */
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    const origin = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const material = new Float32Array(count);
    const size = new Float32Array(count);

    // Silhouette sampling: an implicit "mixer" mass — a rounded body plus an
    // angled drum. We sample points inside this 2D field, given a little depth.
    function insideMixer(x: number, y: number): boolean {
      // body: rounded rectangle centered slightly left
      const bx = x + 0.35;
      const inBody =
        Math.abs(bx) < 0.85 && Math.abs(y) < 0.42 &&
        bx * bx * 0.6 + y * y * 2.2 < 0.55;
      // drum: tilted ellipse to the right
      const dx = x - 0.55;
      const dy = y - 0.02;
      const rx = dx * Math.cos(-0.35) - dy * Math.sin(-0.35);
      const ry = dx * Math.sin(-0.35) + dy * Math.cos(-0.35);
      const inDrum = (rx * rx) / 0.28 + (ry * ry) / 0.16 < 1;
      return inBody || inDrum;
    }

    for (let i = 0; i < count; i++) {
      // Scattered origin: wide cloud, biased to a low "mineral floor"
      const a = Math.random() * Math.PI * 2;
      const r = 2.2 + Math.random() * 3.2;
      origin[i * 3] = Math.cos(a) * r * (0.6 + Math.random() * 0.4);
      origin[i * 3 + 1] = -1.6 + Math.random() * 3.4;
      origin[i * 3 + 2] = (Math.random() - 0.5) * 3.5;

      // Target: rejection-sample inside the mixer silhouette
      let tx = 0,
        ty = 0;
      for (let t = 0; t < 30; t++) {
        const cx = (Math.random() - 0.5) * 3.0;
        const cy = (Math.random() - 0.5) * 1.6;
        if (insideMixer(cx, cy)) {
          tx = cx;
          ty = cy;
          break;
        }
      }
      target[i * 3] = tx;
      target[i * 3 + 1] = ty;
      target[i * 3 + 2] = (Math.random() - 0.5) * 0.25;

      seed[i] = Math.random();

      // Material mix: cement, aggregate, and a smaller share of RDC green
      // concentrated toward the drum (x > 0.2).
      const greenBias = tx > 0.2 ? 0.55 : 0.12;
      const m = Math.random();
      material[i] = m < greenBias ? 2 : m < greenBias + 0.4 ? 1 : 0;
      size[i] = 0.6 + Math.random() * 1.8;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(origin.slice(), 3));
    geo.setAttribute("aOrigin", new THREE.BufferAttribute(origin, 3));
    geo.setAttribute("aTarget", new THREE.BufferAttribute(target, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    geo.setAttribute("aMaterial", new THREE.BufferAttribute(material, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uForm: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorCement: { value: new THREE.Color("#e9e6de") },
        uColorAggregate: { value: new THREE.Color("#8b8d84") },
        uColorGreen: { value: new THREE.Color("#00b51a") },
        uPixelRatio: { value: 1 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aOrigin;
        attribute vec3 aTarget;
        attribute float aSeed;
        attribute float aMaterial;
        attribute float aSize;

        uniform float uTime;
        uniform float uForm;
        uniform vec2 uPointer;
        uniform float uPixelRatio;

        varying float vMaterial;
        varying float vAlpha;

        // cheap curl-ish turbulence
        vec3 swirl(vec3 p, float t){
          float s = sin(t + p.y * 1.5);
          float c = cos(t + p.x * 1.5);
          return vec3(p.x + s * 0.15, p.y + c * 0.12, p.z + s * c * 0.15);
        }

        void main(){
          float form = clamp(uForm, 0.0, 1.0);
          // ease with per-particle delay so formation cascades
          float delay = aSeed * 0.35;
          float f = clamp((form - delay) / (1.0 - delay), 0.0, 1.0);
          f = f * f * (3.0 - 2.0 * f); // smoothstep

          vec3 scattered = swirl(aOrigin, uTime * 0.4 + aSeed * 6.28);
          vec3 pos = mix(scattered, aTarget, f);

          // pointer parallax grows as the object forms
          pos.x += uPointer.x * (0.25 + f * 0.15) * (0.5 + aSeed);
          pos.y += uPointer.y * (0.2 + f * 0.12) * (0.5 + aSeed);

          vMaterial = aMaterial;
          vAlpha = mix(0.35, 0.9, f);

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          float sizeScale = mix(1.0, 1.4, f);
          gl_PointSize = aSize * sizeScale * uPixelRatio * (140.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec3 uColorCement;
        uniform vec3 uColorAggregate;
        uniform vec3 uColorGreen;
        varying float vMaterial;
        varying float vAlpha;

        void main(){
          // soft round sprite
          vec2 uv = gl_PointCoord - 0.5;
          float d = dot(uv, uv);
          if (d > 0.25) discard;
          float soft = smoothstep(0.25, 0.0, d);

          vec3 col = uColorCement;
          if (vMaterial > 1.5) col = uColorGreen;
          else if (vMaterial > 0.5) col = uColorAggregate;

          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uForm.value = formRef.current;
    material.uniforms.uPointer.value.set(pointer.current.x, pointer.current.y);
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
