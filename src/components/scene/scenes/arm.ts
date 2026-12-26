import type { ArmPose, SceneFactory } from '../types';
import * as THREE from 'three';
import { frame } from '../camera';
import { pointer, pointerOver } from '../engine';
import { studio } from '../light';
import { drawTex, workshop } from '../machine';
import { clamp, damp, deg, lerp, smooth } from '../math';
import { css, P } from '../paint';
import { narrow } from '../plans';

type Outline = [number, number][];

/** Lengths in metres. */
const UPPER = 1.2;
const FORE = 1.08;
const HAND = 0.64;

/**
 * A jointed arm on a test bench. As you scroll it goes through its exercises: shoulder, elbow, wrist, then fingers.
 * The joint that works turns red, and the dial behind it shows how far it has moved. It also follows the pointer, and the sliders under it.
 */
const arm: SceneFactory<'arm'> = (stage) => {
  const { scene, box, screw, paint } = workshop();
  const m = narrow();
  const y0 = 1.4;
  box(scene, paint.ink, [5.5, 5.1, 0.3], [0.3, 3.75, -0.42], 0.12);
  for (const x of [-2.2, 2.8]) {
    screw(scene, x, 1.45, -0.26);
    screw(scene, x, 6.05, -0.26);
  }
  box(scene, paint.steel, [5.9, 0.24, 1.7], [0.3, 1.24, 0.3], 0.06);
  studio(scene, { from: [-6, 11, 10], target: [0, 3.2, 0], span: 5.6, soft: 5 });
  const { white, ink: dark } = paint;
  const add = (
    p: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
  ) => {
    const q = new THREE.Mesh(geo, mat);
    q.position.set(x, y, z);
    q.castShadow = q.receiveShadow = true;
    p.add(q);
    return q;
  };
  const lath = (p: Outline) =>
    new THREE.LatheGeometry(
      p.map(([a, b]) => new THREE.Vector2(a, b)),
      28,
    );
  /** The same, with a smooth line through the points. */
  const turned = (p: Outline) =>
    new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([a, b]) => new THREE.Vector2(a, b))).getPoints(90), 36);
  const seg = (L: number, r0: number, r1: number) =>
    lath([
      [0.001, -0.0],
      [r0 * 0.72, 0.012],
      [r0, 0.05],
      [lerp(r0, r1, 0.5) * 1.04, L * 0.5],
      [r1, L - 0.05],
      [r1 * 0.7, L - 0.012],
      [0.001, L],
    ]);

  /* the stand */
  const shoulderY = y0 + 1.98;
  const stand = new THREE.Group();
  stand.position.set(-1.38, y0, 0.12);
  scene.add(stand);
  add(stand, lath([[0.001, 0], [0.56, 0], [0.58, 0.04], [0.55, 0.1], [0.4, 0.14], [0.16, 0.18], [0.001, 0.18]]), dark);
  add(stand, turned([[0.12, 0.16], [0.16, 0.24], [0.1, 0.34], [0.09, 0.7], [0.13, 0.86], [0.13, 0.94], [0.08, 1.04], [0.09, 1.4], [0.2, 1.6], [0.3, 1.82], [0.32, 2.06], [0.24, 2.28], [0.08, 2.38], [0.001, 2.39]]), white, -0.08);

  /* the joints */
  const joint = (parent: THREE.Object3D, y: number, r: number, dialSize: number) => {
    const place = new THREE.Group();
    place.position.y = y;
    parent.add(place);
    const paint = dark.clone();
    add(place, new THREE.SphereGeometry(r, 28, 20), paint);
    const face = drawTex(256, 256, () => {});
    const dial = new THREE.Mesh(
      new THREE.PlaneGeometry(dialSize * 2, dialSize * 2),
      new THREE.MeshStandardMaterial({ map: face, roughness: 0.5, transparent: true, alphaTest: 0.5 }),
    );
    dial.receiveShadow = true;
    dial.castShadow = true;
    dial.position.z = -0.5;
    place.add(dial);
    const turn = new THREE.Group();
    place.add(turn);
    let drawn = 9;
    return {
      turn,
      /** `a` is the angle in radians, `busy` is 0 to 1. */
      set(a: number, busy: number) {
        turn.rotation.z = a;
        paint.color.copy(dark.color).lerp(P.yellow, busy);
        if (Math.abs(a - drawn) > 0.004) {
          drawn = a;
          drawDial((face.image as HTMLCanvasElement).getContext('2d')!, a);
          face.needsUpdate = true;
        }
      },
    };
  };
  const root = new THREE.Group();
  root.position.set(-1.38, shoulderY, 0.42);
  /* the arm hangs down, so its frame points down */
  root.rotation.z = Math.PI;
  scene.add(root);
  const shoulder = joint(root, 0, 0.25, 0.62);
  add(shoulder.turn, seg(UPPER - 0.3, 0.235, 0.18), white, 0, 0.15);
  const elbow = joint(shoulder.turn, UPPER, 0.19, 0.54);
  add(elbow.turn, seg(FORE - 0.22, 0.195, 0.14), white, 0, 0.12);
  const wrist = joint(elbow.turn, FORE, 0.14, 0.4);
  const palm = new THREE.Group();
  palm.position.y = 0.06;
  palm.scale.setScalar(HAND);
  wrist.turn.add(palm);
  const knuckle = dark.clone();
  const ps = new THREE.Shape();
  ps.moveTo(-0.3, 0);
  ps.bezierCurveTo(-0.5, 0.25, -0.56, 0.6, -0.53, 0.98);
  ps.quadraticCurveTo(0, 1.16, 0.53, 0.9);
  ps.bezierCurveTo(0.56, 0.5, 0.45, 0.2, 0.3, 0);
  ps.closePath();
  const pg = new THREE.ExtrudeGeometry(ps, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.09,
    bevelSegments: 8,
    curveSegments: 20,
  });
  pg.translate(0, 0, -0.08);
  add(palm, pg, white);
  type Joint = {
    group: THREE.Group;
    /** 0 is the knuckle. */ i: number;
    finger: number;
    thumb: boolean;
  };
  const joints: Joint[] = [];
  const finger = (x: number, y: number, tilt: number, L: number[], r: number) => {
    let g = new THREE.Group();
    g.position.set(x, y, 0);
    g.rotation.z = tilt;
    palm.add(g);
    L.forEach((l, i) => {
      const j = new THREE.Group();
      if (i) {
        j.position.y = L[i - 1] + r * 1.05;
      }
      g.add(j);
      add(j, new THREE.SphereGeometry(r * 0.82, 20, 14), knuckle);
      add(
        j,
        seg(l, r * (1 - i * 0.07), r * (0.93 - i * 0.07)),
        white,
        0,
        r * 0.52,
      );
      joints.push({
        group: j,
        i,
        finger: Math.floor(joints.length / 3),
        thumb: joints.length >= 12,
      });
      g = j;
    });
  };
  finger(-0.45, 1.12, 0.13, [0.5, 0.34, 0.27], 0.125);
  finger(-0.16, 1.2, 0.04, [0.58, 0.4, 0.3], 0.132);
  finger(0.15, 1.17, -0.05, [0.54, 0.37, 0.29], 0.128);
  finger(0.43, 1.06, -0.16, [0.42, 0.28, 0.24], 0.112);
  finger(-0.6, 0.36, 0.95, [0.44, 0.34], 0.135);

  /** Where the arm is. A pose of the visitor starts from here, so nothing jumps. */
  let now: ArmPose = { shoulder: 0, elbow: 0, wrist: 0, fingers: 0 };
  /** Sets every joint: angles in degrees, `curl` from 0 to 1, and how strongly each joint is lit. */
  const set = (angles: { shoulder: number; elbow: number; wrist: number; curl: number }, lit: Record<keyof ArmPose, number>) => {
    shoulder.set(angles.shoulder * deg, lit.shoulder);
    elbow.set(angles.elbow * deg, lit.elbow);
    wrist.set(angles.wrist * deg, lit.wrist);
    knuckle.color.copy(dark.color).lerp(P.yellow, lit.fingers);
    const { curl } = angles;
    now = { shoulder: angles.shoulder, elbow: angles.elbow, wrist: angles.wrist, fingers: curl * 85 };
    for (const { group: j, i, finger: f, thumb } of joints) {
      const w = clamp(curl * 1.5 - f * 0.16);
      j.rotation.x = thumb ? curl * 0.25 : 0.08 + w * [0.72, 1.05, 0.8][i];
      if (thumb) {
        j.rotation.z = -curl * (i ? 0.5 : 0.55);
      }
    }
  };
  /** The exercises. 0 is at rest with the arm down, 1 is the end of the last one. */
  const move = (v: number) => {
    const part = (a: number, b: number) => smooth(a, b, v);
    const busy = (a: number, b: number) => smooth(a - 0.03, a + 0.03, v) * (1 - smooth(b - 0.03, b + 0.03, v));
    set({
      shoulder: lerp(12, 70, part(0, 0.3)),
      elbow: lerp(84, 22, part(0, 0.25)) + 66 * part(0.27, 0.55),
      wrist: lerp(-2, 26, part(0.5, 0.62)) - 44 * part(0.62, 0.76),
      curl: 0.34 * (1 - part(0.1, 0.5)) + part(0.76, 0.98),
    }, { shoulder: busy(0.02, 0.3), elbow: busy(0.28, 0.55), wrist: busy(0.52, 0.76), fingers: busy(0.76, 1) });
  };
  let own = false;
  let lit = { shoulder: 0, elbow: 0, wrist: 0, fingers: 0 };
  let c = 0;
  let key = -1;
  move(0);
  return {
    scene,
    aoR: 0.35,
    replan: true,
    pose(cam, w, h) {
      frame(cam, w, h, {
        width: m ? 6.3 : 6.8,
        height: m ? 6 : 6.4,
        at: [0.3, 3.7, 0],
        yaw: -14 * deg,
        pitch: 8 * deg,
        fov: 22,
      });
    },
    tick(dt) {
      const { pose, joint: chosen } = stage.options;
      if (pose) {
        const from = now;
        const names = ['shoulder', 'elbow', 'wrist', 'fingers'] as const;
        const ease = (a: Record<typeof names[number], number>, to: (name: typeof names[number]) => number) =>
          Object.fromEntries(names.map(name => [name, damp(a[name], to(name), 12, dt)])) as ArmPose;
        const next = ease(from, name => pose[name]);
        const nextLit = ease(lit, name => name === chosen ? 1 : 0);
        const still = own && names.every(name => Math.abs(next[name] - pose[name]) < 0.05 && Math.abs(nextLit[name] - lit[name]) < 0.002);
        own = true;
        lit = nextLit;
        if (still) {
          return false;
        }
        set({ ...next, curl: next.fingers / 85 }, lit);
        stage.shadow = true;
        return true;
      }
      const b = stage.canvas.getBoundingClientRect();
      const share = (innerHeight - b.top) / (innerHeight + b.height);
      const to = pointerOver(stage.canvas)
        ? clamp((pointer.cx - b.left) / b.width)
        : clamp((share - 0.25) / 0.38);
      c = damp(c, to, 4, dt);
      if (Math.abs(c - key) < 0.0008) {
        return false;
      }
      key = c;
      move(c);
      stage.shadow = true;
      return true;
    },
  };
};
export default arm;

/** A dial. The coloured part is the angle between the two bones. */
function drawDial(x: CanvasRenderingContext2D, angle: number) {
  const [c, top] = [128, -Math.PI / 2];
  const disc = (r: number, col: string) => {
    x.fillStyle = col;
    x.beginPath();
    x.arc(c, c, r, 0, 7);
    x.fill();
  };
  x.clearRect(0, 0, 256, 256);
  disc(126, css('ink'));
  disc(117, css('white'));
  x.fillStyle = css('yellow');
  x.beginPath();
  x.moveTo(c, c);
  x.arc(c, c, 92, top, top - angle, angle > 0);
  x.fill();
  x.strokeStyle = css('ink');
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18;
    const long = i % 9 === 0;
    x.lineWidth = long ? 8 : 4;
    x.beginPath();
    x.moveTo(c + Math.cos(a) * 112, c + Math.sin(a) * 112);
    x.lineTo(c + Math.cos(a) * (long ? 90 : 100), c + Math.sin(a) * (long ? 90 : 100));
    x.stroke();
  }
}
