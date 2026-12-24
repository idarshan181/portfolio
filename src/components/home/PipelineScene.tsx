'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Sheets drift in disordered from the left, pass the gate and leave in order on the right.
const COUNT = 1400;
const SPAN = 14;
const STILL_TIME = 6;

const ACCENT = new THREE.Color('#ff4d1a');
const PALETTE = {
  dark: { raw: new THREE.Color('#5b606e'), done: new THREE.Color('#e9ebf1') },
  light: { raw: new THREE.Color('#a3abba'), done: new THREE.Color('#1f2937') },
};

const seeds = Array.from({ length: COUNT }, (_, i) => ({
  offset: (i / COUNT) * SPAN,
  y: (Math.random() - 0.5) * 3.2,
  z: (Math.random() - 0.5) * 3.2,
  rx: Math.random() * Math.PI,
  ry: Math.random() * Math.PI,
  laneY: (Math.floor(Math.random() * 7) - 3) * 0.32,
  laneZ: (Math.floor(Math.random() * 7) - 3) * 0.32,
}));

const dummy = new THREE.Object3D();
const color = new THREE.Color();
const { lerp, smoothstep } = THREE.MathUtils;

type SceneProps = {
  dark: boolean;
  /** Reduced motion: one fixed frame, no pointer parallax. */
  still: boolean;
  /** Paused by the visitor. */
  paused: boolean;
  /** False while scrolled out of view. */
  visible: boolean;
};

function Sheets({ dark, still }: Pick<SceneProps, 'dark' | 'still'>) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const invalidate = useThree(state => state.invalidate);

  // Paused and still scenes only draw on demand, so ask for a frame when the theme changes.
  useEffect(() => invalidate(), [dark, still, invalidate]);

  useFrame(({ pointer, camera }, delta) => {
    const m = mesh.current;
    if (!m) {
      return;
    }
    // Clamped so the scene resumes where it stopped after a pause.
    time.current += Math.min(delta, 0.05);
    const t = still ? STILL_TIME : time.current;
    if (!still) {
      camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.5 + 0.6 - camera.position.y) * 0.04;
    }
    camera.lookAt(0, 0, 0);

    const { raw, done } = dark ? PALETTE.dark : PALETTE.light;
    seeds.forEach((s, i) => {
      const x = ((s.offset + t * 0.9) % SPAN) - SPAN / 2;
      // 0 before the gate, 1 just after it
      const k = smoothstep(x, -0.4, 0.6);
      dummy.position.set(x, lerp(s.y, s.laneY, k), lerp(s.z, s.laneZ, k));
      dummy.rotation.set(lerp(s.rx + t * 0.3, 0, k), lerp(s.ry, Math.PI / 2, k), 0);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      color.copy(raw).lerp(done, k).lerp(ACCENT, 1 - Math.min(Math.abs(x) / 0.6, 1));
      m.setColorAt(i, color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) {
      m.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <planeGeometry args={[0.16, 0.22]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.9} />
    </instancedMesh>
  );
}

export default function PipelineScene({ dark, still, paused, visible }: SceneProps) {
  const frameloop = still || paused ? 'demand' : visible ? 'always' : 'never';

  return (
    <Canvas
      camera={{ position: [0, 0.6, 7.5], fov: 42 }}
      dpr={[1, 2]}
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true }}
      className="touch-pan-y"
    >
      <Sheets dark={dark} still={still} />
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[2.35, 2.38, 4, 1]} />
        <meshBasicMaterial color={ACCENT} side={THREE.DoubleSide} />
      </mesh>
    </Canvas>
  );
}
