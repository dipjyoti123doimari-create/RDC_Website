"use client";

/* WebGL / R3F graphics module. Geometry/matrices are built once in useMemo. */

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * SuperCrete visual metaphor: a tall, compressed concrete monolith rising from
 * a dense mass — stacked blocks under vertical load, with a bright load-line
 * of RDC green tracing the compression. Not a card: a physical object with
 * light, contact shadow and slow idle motion.
 *
 * Built from instanced blocks (single draw call) plus a ground contact shadow.
 */
export function SuperCreteForm({
  active,
  pointer,
}: {
  active: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const glowRef = useRef<THREE.InstancedMesh>(null);

  const COUNT = 26;

  const { matrices, glowMatrices } = useMemo(() => {
    const dummy = new THREE.Object3D();
    const matrices: THREE.Matrix4[] = [];
    const glowMatrices: THREE.Matrix4[] = [];
    let y = -1.7;
    for (let i = 0; i < COUNT; i++) {
      // Blocks get slimmer and slightly rotated as they rise (compression taper)
      const t = i / COUNT;
      const w = 1.5 - t * 0.7;
      const h = 0.12 + (1 - t) * 0.05;
      const d = 1.2 - t * 0.55;
      dummy.position.set(0, y, 0);
      dummy.rotation.set(0, (t - 0.5) * 0.5, 0);
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());

      // Thin green load-line slab every few blocks
      dummy.scale.set(w * 1.02, 0.02, d * 1.02);
      dummy.updateMatrix();
      glowMatrices.push(dummy.matrix.clone());

      y += h + 0.16 - t * 0.03;
    }
    return { matrices, glowMatrices };
  }, []);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    // Slow idle rotation + pointer parallax on the whole monolith
    const targetRotY = pointer.current.x * 0.5 + state.clock.elapsedTime * 0.05;
    const targetRotX = -pointer.current.y * 0.2;
    g.rotation.y += (targetRotY - g.rotation.y) * Math.min(1, delta * 2);
    g.rotation.x += (targetRotX - g.rotation.x) * Math.min(1, delta * 2);

    // Compression breathing
    const breathe = active ? 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.012 : 1;
    g.scale.y = breathe;
  });

  // Populate instance matrices after mount (refs available here, not in render).
  useEffect(() => {
    const m = meshRef.current;
    const gm = glowRef.current;
    if (!m || !gm) return;
    matrices.forEach((mat, i) => m.setMatrixAt(i, mat));
    glowMatrices.forEach((mat, i) => gm.setMatrixAt(i, mat));
    m.instanceMatrix.needsUpdate = true;
    gm.instanceMatrix.needsUpdate = true;
  }, [matrices, glowMatrices]);

  return (
    <group ref={groupRef}>
      {/* Contact shadow */}
      <mesh position={[0, -1.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 48]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.5} />
      </mesh>

      {/* Concrete blocks */}
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, COUNT]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#3a3d38"
          roughness={0.85}
          metalness={0.05}
        />
      </instancedMesh>

      {/* Green load lines */}
      <instancedMesh ref={glowRef} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#00b51a"
          emissive="#00b51a"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}
