import type { SceneFactory } from '../types';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { frame } from '../camera';
import { pick, pointer, pointerOver } from '../engine';
import { studio } from '../light';
import { workshop } from '../machine';
import { damp, deg } from '../math';
import { P } from '../paint';
import { narrow } from '../plans';

const COUNT = 70;
/** On the platform I lead today. */
const NOW = 20;

/** One key for each organization. They go down under the pointer, and a wave runs through them. */
const keys: SceneFactory<'keys'> = (stage) => {
  const { scene, box, paint } = workshop();
  const m = narrow();
  const cols = m ? 7 : 14;
  const rows = COUNT / cols;
  box(scene, paint.ink, [cols + 0.5, 0.7, rows + 0.5], [0, -0.42, 0], 0.14);
  const cap = new RoundedBoxGeometry(0.9, 0.62, 0.9, 4, 0.13);
  // Narrower at the top, like a real key.
  const at = cap.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const k = 1 - 0.09 * (at.getY(i) / 0.62 + 0.5);
    at.setX(i, at.getX(i) * k);
    at.setZ(i, at.getZ(i) * k);
  }
  const caps = new THREE.InstancedMesh(cap, new THREE.MeshStandardMaterial({ roughness: 0.42 }), COUNT);
  caps.castShadow = caps.receiveShadow = true;
  scene.add(caps);
  const spots = Array.from({ length: COUNT }, (_, i) => {
    // By column on wide screens and by row on phones, so the yellow keys stand together.
    const [c, r] = m ? [i % cols, Math.floor(i / cols)] : [Math.floor(i / rows), i % rows];
    caps.setColorAt(i, i < NOW ? P.yellow : P.white);
    return { x: c - (cols - 1) / 2, z: r - (rows - 1) / 2, y: 0 };
  });
  studio(scene, { from: [-7, 12, 5], span: m ? 7 : 8.5 });
  const place = new THREE.Matrix4();
  const deck = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.4);
  const touch = new THREE.Vector3();
  let time = 0;
  return {
    scene,
    aoR: 0.4,
    replan: true,
    pose(cam, w, h) {
      frame(cam, w, h, m
        ? { width: 9.8, height: 11.3, at: [0, 0, 0.1], yaw: -8 * deg, pitch: 58 * deg, fov: 22 }
        : { width: 16.6, height: 6.6, at: [0, 0, 0], yaw: -9 * deg, pitch: 42 * deg, fov: 20 });
    },
    tick(dt) {
      time += dt;
      const on = pointerOver(stage.canvas) && pick(stage, pointer.cx, pointer.cy).intersectPlane(deck, touch);
      spots.forEach((spot, i) => {
        const wave = Math.max(0, Math.sin(spot.x * 0.42 + spot.z * 0.25 - time * 1.5)) ** 14 * 0.17;
        const far = on ? Math.hypot(spot.x - touch.x, spot.z - touch.z) : 9;
        spot.y = damp(spot.y, -Math.max(wave, 0.32 * Math.max(0, 1 - far / 1.25)), 16, dt);
        caps.setMatrixAt(i, place.makeTranslation(spot.x, 0.2 + spot.y, spot.z));
      });
      caps.instanceMatrix.needsUpdate = true;
      stage.shadow = true;
      return true;
    },
  };
};
export default keys;
