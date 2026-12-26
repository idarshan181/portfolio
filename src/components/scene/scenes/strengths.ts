import type { Object3D } from 'three';
import type { Workshop } from '../machine';
import type { SceneFactory } from '../types';
import type { Paint } from '@/resources/profile';
import * as THREE from 'three';
import { strengths as parts } from '@/resources/profile';
import { frame } from '../camera';
import { studio } from '../light';
import { codeRoll, workshop, write } from '../machine';
import { damp, deg } from '../math';
import { narrow } from '../plans';

const W = 1.5;
const H = 2.7;
const PITCH = 1.56;
const FACE = 0.33;

/** The controls of each module, in the order of `strengths`. The words are in the text beside it. */
const modules: [Paint, (s: Workshop, g: Object3D) => void][] = [
  // Solve: services, and the cables between them
  ['white', ({ box, rod, add, paint }, g) => {
    const at = [[0, 0.5], [-0.42, -0.2], [0.42, -0.2], [-0.42, -0.9], [0.42, -0.9]];
    at.forEach(([x, y], i) => {
      box(g, i ? paint.ink : paint.yellow, [0.5, 0.36, 0.2], [x, y, FACE + 0.06], 0.05);
      rod(g, paint.chrome, 0.07, 0.05, [x, y, FACE + 0.17]);
    });
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 4]]) {
      const [x0, y0] = at[a];
      const [x1, y1] = at[b];
      const z = FACE + 0.18;
      const curve = new THREE.CatmullRomCurve3([[x0, y0, z], [x0 + (x1 - x0) * 0.25, y0 - 0.12, z + 0.2], [x1 - (x1 - x0) * 0.1, y1 + 0.25, z + 0.2], [x1, y1, z]].map(v => new THREE.Vector3(...v)));
      add(g, new THREE.TubeGeometry(curve, 28, 0.036, 10), paint.chrome, 0, 0, 0);
    }
  }],
  // Deliver: several projects on their way to production
  ['ink', ({ box, lamp, moving, paint }, g) => {
    [paint.yellow, paint.white, paint.white, paint.yellow, paint.white].forEach((material, i) => {
      const y = 0.52 - i * 0.36;
      box(g, paint.dark, [1.14, 0.06, 0.02], [0, y, FACE], 0);
      const knob = box(g, material, [0.2, 0.26, 0.18], [0, y, FACE + 0.08], 0.03);
      lamp(g, 'yellow', [0.62, y, FACE], t => (t * (0.12 + i * 0.023) + i * 0.27) % 1 > 0.8, 0.045);
      moving.push((t) => {
        const k = (t * (0.12 + i * 0.023) + i * 0.27) % 1;
        knob.position.x = -0.46 + 0.86 * (k < 0.8 ? 1 - (1 - k / 0.8) ** 2 : Math.max(0, 1 - ((k - 0.92) / 0.08) ** 2 * (k > 0.92 ? 1 : 0)));
      });
    });
  }],
  // Protect: a key, and one lamp each for who you are, what you see and what you change
  ['yellow', ({ rod, box, lamp, moving, paint }, g) => {
    rod(g, paint.chrome, 0.44, 0.08, [0, 0.15, FACE + 0.02]);
    const barrel = new THREE.Group();
    barrel.position.set(0, 0.15, FACE + 0.08);
    g.add(barrel);
    rod(barrel, paint.ink, 0.32, 0.1, [0, 0, 0]);
    box(barrel, paint.chrome, [0.07, 0.34, 0.3], [0, 0, 0.18], 0.02);
    box(barrel, paint.white, [0.12, 0.5, 0.4], [0, 0, 0.42], 0.05);
    const turn = (t: number) => Math.min(1, Math.max(0, Math.sin(t * 0.8) * 2.2 + 0.5));
    moving.push(t => (barrel.rotation.z = -turn(t) * Math.PI / 2));
    [-0.4, 0, 0.4].forEach((x, i) => {
      box(g, paint.dark, [0.26, 0.26, 0.04], [x, -0.78, FACE], 0.03);
      lamp(g, 'yellow', [x, -0.78, FACE + 0.03], t => turn(t) > 0.3 + i * 0.3, 0.075);
    });
  }],
  // Teach: ten people
  ['white', ({ rod, add, moving, paint }, g) => {
    for (let i = 0; i < 10; i++) {
      const x = (i % 2 ? 0.34 : -0.34);
      const y = 0.58 - Math.floor(i / 2) * 0.4;
      const person = new THREE.Group();
      person.position.set(x, y, FACE);
      g.add(person);
      const material = paint.ink;
      rod(person, material, 0.13, 0.18, [0, 0, 0.08], 0.17);
      add(person, new THREE.SphereGeometry(0.115, 24, 18), material, 0, 0, 0.27);
      moving.push(t => (person.position.z = FACE + Math.max(0, Math.sin(t * 1.6 - i * 0.63)) ** 6 * 0.14));
    }
  }],
  // Build: code
  ['ink', ({ display, box, lamp, paint }, g) => {
    display(g, [1.14, 1.3], [0, 0.05, FACE], codeRoll);
    for (let i = 0; i < 4; i++) {
      box(g, i ? paint.steel : paint.yellow, [0.24, 0.2, 0.12], [-0.45 + i * 0.3, -0.98, FACE + 0.03], 0.03);
      lamp(g, 'yellow', [-0.45 + i * 0.3, -0.78, FACE], t => Math.floor(t * 2) % 4 === i, 0.03);
    }
  }],
];

/** What I bring, as five modules in one case. The one in use comes forward. */
const strengths: SceneFactory<'strengths'> = (stage) => {
  const shop = workshop();
  const { scene, paint, box, front, screw, moving } = shop;
  const m = narrow();
  const across = PITCH * 5;
  box(scene, paint.ink, [across + 0.5, 0.2, 1.7], [0, H / 2 + 0.15, -0.35], 0.05);
  box(scene, paint.ink, [across + 0.5, 0.2, 1.7], [0, -H / 2 - 0.15, -0.35], 0.05);
  box(scene, paint.dark, [across + 0.2, H + 0.2, 0.1], [0, 0, -1.1], 0);
  for (const x of [-1, 1]) {
    box(scene, paint.ink, [0.2, H + 0.5, 1.7], [x * (across / 2 + 0.15), 0, -0.35], 0.05);
  }
  const groups = modules.map(([color, build], i) => {
    const g = new THREE.Group();
    g.position.x = (i - 2) * PITCH;
    scene.add(g);
    box(g, paint[color], [W, H, 0.66], [0, 0, -0.02], 0.035);
    front(g, color, [W - 0.07, H - 0.07], [0, 0, FACE - 0.018], 260, (x) => {
      write(x, parts[i].title, 26, 104, 47);
    });
    for (const x of [-0.62, 0.62]) {
      screw(g, x, -1.23, FACE);
    }
    build(shop, g);
    return g;
  });
  studio(scene, { from: [-5, 8, 11], span: 5.4 });
  let time = 2;
  let at = 0;
  return {
    scene,
    aoR: 0.35,
    replan: true,
    pose(cam, w, h) {
      frame(cam, w, h, m
        ? { width: 2.5, height: 3.7, at: [(at - 2) * PITCH, 0, 0], yaw: -12 * deg, pitch: 5 * deg, fov: 24 }
        : { width: across + 0.95, height: 3.6, at: [0, 0, 0], yaw: 0, pitch: 7 * deg, fov: 18 });
    },
    tick(dt) {
      time += dt;
      const { at: on } = stage.options;
      groups.forEach((g, i) => {
        const z = damp(g.position.z, i === on ? 0.42 : 0, 9, dt);
        if (Math.abs(z - g.position.z) > 0.0005) {
          g.position.z = z;
          stage.shadow = true;
        }
      });
      if (m && Math.abs(Math.max(0, on) - at) > 0.001) {
        at = damp(at, Math.max(0, on), 7, dt);
        stage.pose();
      }
      moving.forEach(move => move(time));
      stage.shadow = true;
      return true;
    },
  };
};
export default strengths;
