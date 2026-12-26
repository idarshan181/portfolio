import type { V3 } from './math';
import * as THREE from 'three';
import { freeScene, getRenderer } from './engine';

let environment: THREE.Texture | undefined;
/** A white room with two bright panels, used as the light that comes from everywhere. */
function room() {
  if (environment) {
    return environment;
  }
  const pm = new THREE.PMREMGenerator(getRenderer());
  const scene = new THREE.Scene();
  const walls = new THREE.SphereGeometry(10, 32, 24);
  const colors: number[] = [];
  const at = walls.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const y = at.getY(i) / 10;
    const k = y > 0 ? 0.62 + 0.38 * y : 0.62 + 0.36 * y;
    colors.push(k, k, k * 1.02);
  }
  walls.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(walls, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, h, k] of [[-6, 5, 4, 3, 4, 5], [6, 3, 5, 1.2, 5, 3]]) {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }),
    );
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    scene.add(panel);
  }
  environment = pm.fromScene(scene, 0.03).texture;
  pm.dispose();
  freeScene(scene);
  return environment;
}

type Studio = {
  /** Where the lamp stands. */ from: V3;
  target?: V3;
  /** Half the width of what can cast a shadow, in units. */ span?: number;
  soft?: number;
  lamp?: number;
};
/** One soft lamp from the upper left and a white room, for every machine. */
export function studio(scene: THREE.Scene, { from, target = [0, 0, 0], span = 8, soft = 4, lamp = 2.9 }: Studio) {
  scene.environment = room();
  scene.environmentIntensity = 0.74;
  const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.96, 0.9), lamp);
  sun.position.set(...from);
  sun.target.position.set(...target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera;
  c.left = c.bottom = -span;
  c.right = c.top = span;
  c.near = 0.1;
  c.far = new THREE.Vector3(...from).distanceTo(new THREE.Vector3(...target)) + span * 2;
  sun.shadow.radius = soft;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.025;
  scene.add(sun, sun.target);
}
