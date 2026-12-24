'use client';
// PROTOTYPE G: 3D hero. Sheets drift in disordered from the left, pass the gate, leave in order on the right.
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const COUNT = 1400;
const GATE_X = 0;
const SPAN = 14;
const ACCENT = new THREE.Color('#ff4d1a');
const RAW = new THREE.Color('#5b606e');
const DONE = new THREE.Color('#e9ebf1');

function Sheets({ still }: { still: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        offset: (i / COUNT) * SPAN,
        y: (Math.random() - 0.5) * 3.2,
        z: (Math.random() - 0.5) * 3.2,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        lane: Math.floor(Math.random() * 7),
        row: Math.floor(Math.random() * 7),
      })),
    [],
  );

  useFrame(({ clock, pointer, camera }) => {
    const t = still ? 6 : clock.getElapsedTime();
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.5 + 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    const m = mesh.current;
    if (!m) {
      return;
    }
    seeds.forEach((s, i) => {
      const x = ((s.offset + t * 0.9) % SPAN) - SPAN / 2;
      // 0 before the gate, 1 just after it
      const k = THREE.MathUtils.smoothstep(x, GATE_X - 0.4, GATE_X + 0.6);
      const orderedY = (s.lane - 3) * 0.32;
      const orderedZ = (s.row - 3) * 0.32;
      dummy.position.set(x, THREE.MathUtils.lerp(s.y, orderedY, k), THREE.MathUtils.lerp(s.z, orderedZ, k));
      dummy.rotation.set(THREE.MathUtils.lerp(s.rx + t * 0.3, 0, k), THREE.MathUtils.lerp(s.ry, Math.PI / 2, k), 0);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      const nearGate = 1 - Math.min(Math.abs(x - GATE_X) / 0.6, 1);
      color.copy(RAW).lerp(DONE, k).lerp(ACCENT, nearGate);
      m.setColorAt(i, color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) {
      m.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
      <planeGeometry args={[0.16, 0.22]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.9} />
    </instancedMesh>
  );
}

function Gate() {
  return (
    <group position={[GATE_X, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <ringGeometry args={[2.35, 2.38, 4, 1]} />
        <meshBasicMaterial color="#ff4d1a" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function PipelineScene({ still }: { still: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0.6, 7.5], fov: 42 }} dpr={[1, 2]} frameloop={still ? 'demand' : 'always'} gl={{ antialias: true, alpha: true }}>
      <Sheets still={still} />
      <Gate />
    </Canvas>
  );
}
