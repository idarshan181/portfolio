import type { Object3D } from 'three';
import type { Workshop } from '../machine';
import type { SceneFactory } from '../types';
import * as THREE from 'three';
import { career } from '@/resources/profile';
import { pick, pointer } from '../engine';
import { studio } from '../light';
import { codeRoll, workshop, write } from '../machine';
import { clamp, damp, deg, lerp, smooth } from '../math';
import { css } from '../paint';
import { NARROW } from '../plans';

/** One unit is 6 wide and .88 high, and the next one sits .92 above it. */
const W = 6;
const H = 0.88;
const PITCH = 0.92;
const DEPTH = 2.3;
const FRONT = DEPTH / 2;
const N = career.length;
const TOP = N * PITCH;
/** The front of a unit, where the controls sit. */
const FACE = FRONT + 0.05;
const JACK = 2.72;
const LENS = 22;
/** How the still shows the rack: its width in units, where the middle of the rack is on it, and the turn. Its shape is 8.2 by 8.9. */
const STILL = { width: 8.2, x: 4, y: 4.45, turn: -0.36 };

/** What each step had me doing, as controls. In the order of `career`. */
const controls: ((s: Workshop, g: Object3D) => void)[] = [
  // B.Tech: switches
  ({ rod, lamp, paint }, g) => {
    for (let i = 0; i < 7; i++) {
      const x = 0.45 + i * 0.33;
      const up = i % 3 > 0;
      rod(g, paint.chrome, 0.085, 0.05, [x, -0.03, FACE]);
      rod(g, paint.chrome, 0.032, 0.26, [x, up ? 0.05 : -0.11, FACE + 0.12], 0.045).rotation.x = Math.PI / 2 + (up ? -0.5 : 0.5);
      lamp(g, 'red', [x, 0.27, FACE], () => up);
    }
  },
  // Developer: a drive for each bay
  ({ box, lamp, paint }, g) => {
    for (let i = 0; i < 8; i++) {
      const x = 0.42 + i * 0.285;
      box(g, paint.steel, [0.25, 0.64, 0.08], [x, 0, FACE], 0.02);
      box(g, paint.ink, [0.15, 0.035, 0.03], [x, -0.2, FACE + 0.05], 0);
      box(g, paint.ink, [0.15, 0.035, 0.03], [x, -0.12, FACE + 0.05], 0);
      lamp(g, 'yellow', [x, 0.21, FACE + 0.04], t => Math.sin(t * (5 + i * 1.7) + i * 2) > -0.2);
    }
  },
  // Master's: an oscilloscope
  ({ display, rod, box, paint }, g) => {
    display(g, [1.3, 0.58], [1, 0, FACE], (x, w, h, t) => {
      x.strokeStyle = css('yellow');
      x.lineWidth = 7;
      x.lineJoin = 'round';
      x.beginPath();
      for (let i = 0; i <= w; i += 4) {
        const u = i / w * 12 - t * 2.4;
        x.lineTo(i, h / 2 + Math.sin(u) * h * 0.24 + Math.sin(u * 2.7) * h * 0.1);
      }
      x.stroke();
    });
    for (let i = 0; i < 2; i++) {
      const knob = rod(g, paint.ink, 0.17, 0.18, [1.93 + i * 0.42, 0, FACE + 0.08], 0.18);
      box(knob, paint.white, [0.03, 0.012, 0.14], [0, 0.09, -0.08], 0);
      knob.rotation.y = i ? 0.9 : -0.6;
    }
  },
  // Developer: code
  ({ display }, g) => display(g, [2.25, 0.62], [1.5, 0, FACE], codeRoll),
  // Research: a finger that bends, and the line of its angle
  ({ display }, g) => display(g, [2.25, 0.62], [1.5, 0, FACE], (c, w, h, t) => {
    const bend = 0.45 + Math.sin(t * 1.4) * 0.4;
    let [x, y, a] = [40, h * 0.74, -0.32];
    const joints = [[x, y]];
    for (const bone of [150, 95, 70, 52]) {
      x += Math.cos(a) * bone;
      y += Math.sin(a) * bone;
      joints.push([x, y]);
      a += bend * 0.62;
    }
    c.lineCap = c.lineJoin = 'round';
    c.strokeStyle = css('white');
    c.lineWidth = 11;
    c.beginPath();
    joints.forEach(([jx, jy]) => c.lineTo(jx, jy));
    c.stroke();
    c.fillStyle = css('yellow');
    for (const [jx, jy] of joints) {
      c.beginPath();
      c.arc(jx, jy, 11, 0, 7);
      c.fill();
    }
    c.strokeStyle = css('yellow');
    c.lineWidth = 6;
    c.beginPath();
    for (let i = 0; i < 50; i++) {
      c.lineTo(w * 0.83 + i * 1.5, h * 0.5 - Math.sin((t - (50 - i) * 0.05) * 1.4) * h * 0.3);
    }
    c.stroke();
  }),
  // Tech lead: faders
  ({ box, moving, paint }, g) => {
    for (let i = 0; i < 8; i++) {
      const x = 0.42 + i * 0.285;
      box(g, paint.dark, [0.045, 0.66, 0.02], [x, 0, FACE - 0.015], 0);
      const knob = box(g, i % 3 === 1 ? paint.yellow : paint.white, [0.2, 0.13, 0.14], [x, 0, FACE + 0.06], 0.025);
      moving.push((t) => {
        knob.position.y = Math.sin(t * 0.7 + i * 1.3) * 0.2;
      });
    }
  },
  // Consultant: dials
  ({ rod, box, moving, paint }, g) => {
    for (let i = 0; i < 3; i++) {
      const x = 0.7 + i * 0.78;
      rod(g, paint.ink, 0.35, 0.06, [x, 0, FACE]);
      rod(g, paint.white, 0.31, 0.07, [x, 0, FACE]);
      for (let k = 0; k < 7; k++) {
        const a = -2.1 + k * 0.7;
        const mark = box(g, paint.ink, [0.022, 0.07, 0.01], [x + Math.sin(a) * 0.25, Math.cos(a) * 0.25, FACE + 0.037], 0);
        mark.rotation.z = -a;
        mark.castShadow = false;
      }
      const hand = new THREE.Group();
      hand.position.set(x, 0, FACE + 0.05);
      box(hand, paint.red, [0.03, 0.27, 0.015], [0, 0.1, 0], 0);
      g.add(hand);
      rod(g, paint.ink, 0.045, 0.05, [x, 0, FACE + 0.06]);
      moving.push((t) => {
        hand.rotation.z = Math.sin(t * (0.8 + i * 0.27) + i * 2) * 1.3;
      });
    }
  },
  // Head of Technology: the panel that connects all the others
  ({ rod, lamp, paint }, g) => {
    for (let i = 0; i < N - 1; i++) {
      const x = 0.42 + i * 0.33;
      rod(g, paint.chrome, 0.12, 0.05, [x, -0.08, FACE]);
      rod(g, paint.dark, 0.075, 0.055, [x, -0.08, FACE]);
      lamp(g, 'red', [x, 0.25, FACE], t => Math.sin(t * 3 - i * 0.8) > -0.75);
    }
  },
];

/** The career as a rack. In the opening it stands. In the career section the camera goes from unit to unit while each one slides out. */
const rack: SceneFactory<'rack'> = (stage) => {
  const shop = workshop();
  const { scene, paint, box, rod, front, screw, moving } = shop;
  const place = stage.canvas.closest('[data-rack]') ?? document.body;
  const steps = place.querySelector('[data-steps]');
  const still = stage.canvas.parentElement!.querySelector('.scene-still')!;

  /* the frame */
  for (const side of [-1, 1]) {
    const x = side * (W / 2 + 0.2);
    for (const z of [FRONT - 0.12, 0.12 - FRONT]) {
      box(scene, paint.ink, [0.3, TOP + 0.5, 0.24], [x, TOP / 2, z], 0.04);
    }
    for (let i = 0; i < N * 3; i++) {
      box(scene, paint.dark, [0.09, 0.09, 0.02], [x, 0.2 + i * PITCH / 3, FRONT + 0.005], 0);
    }
    box(scene, paint.ink, [0.06, TOP, DEPTH - 0.4], [x, TOP / 2, 0], 0);
    for (const z of [-0.8, 0.8]) {
      rod(scene, paint.dark, 0.2, 0.2, [side * 2.8, -0.47, z]).rotation.x = 0;
    }
  }
  box(scene, paint.ink, [W + 0.95, 0.24, DEPTH + 0.12], [0, TOP + 0.3, 0], 0.06);
  box(scene, paint.ink, [W + 0.95, 0.3, DEPTH + 0.12], [0, -0.22, 0], 0.06);

  /* the units */
  const units = career.map(({ plate: [start, label], paint: color }, i) => {
    const group = new THREE.Group();
    group.position.y = i * PITCH + PITCH / 2;
    scene.add(group);
    box(group, paint.steel, [W - 0.12, H - 0.06, DEPTH - 0.1], [0, 0, -0.05], 0.02);
    box(group, paint[color], [W, H, 0.1], [0, 0, FRONT - 0.01], 0.035);
    // Reaches the next unit, so a click between two of them still counts.
    const hit = new THREE.Mesh(new THREE.BoxGeometry(W, PITCH, 0.1));
    hit.position.z = FRONT - 0.01;
    hit.visible = false;
    group.add(hit);
    front(group, color, [W - 0.08, H - 0.08], [0, 0, FRONT + 0.0415], 340, (x) => {
      write(x, start, 132, 100, 56, 650);
      write(x, label, 128, 206, 102);
    });
    for (const x of [-2.84, 2.88]) {
      screw(group, x, -0.28, FRONT + 0.05);
      screw(group, x, 0.28, FRONT + 0.05);
    }
    controls[i](shop, group);
    if (i < N - 1) {
      rod(group, paint.chrome, 0.1, 0.05, [JACK, 0, FACE]);
    }
    return { group, hit, out: 0 };
  });

  /* a cable from the top unit to each of the others */
  const colors = [paint.white, paint.yellow, paint.ink, paint.white, paint.yellow, paint.ink, paint.white];
  const cables = colors.map((material, i) => {
    const plug = () => rod(scene, material, 0.085, 0.2, [0, 0, 0]);
    const line = new THREE.Mesh(new THREE.BufferGeometry(), material);
    line.castShadow = true;
    scene.add(line);
    return { line, from: plug(), to: plug(), i, key: Number.NaN };
  });
  const route = (cable: typeof cables[number]) => {
    const a = units[N - 1].group.position;
    const b = units[cable.i].group.position;
    const key = a.z * 100 + b.z;
    if (key === cable.key) {
      return;
    }
    cable.key = key;
    const [x0, y0, z0] = [0.42 + cable.i * 0.33, a.y - 0.08, a.z + FACE + 0.1];
    const [x1, y1, z1] = [JACK, b.y, b.z + FACE + 0.1];
    cable.from.position.set(x0, y0, z0 - 0.02);
    cable.to.position.set(x1, y1, z1 - 0.02);
    const k = cable.i * 0.075;
    const side = 3.02 + k;
    const curve = new THREE.CatmullRomCurve3([
      [x0, y0, z0],
      [x0 + 0.03, y0 - 0.02, z0 + 0.2],
      [(x0 + side) / 2, y0 - 0.42 - k * 0.2, z0 + 0.34 + k * 0.3],
      [side, Math.max(y0 - 0.95, (y0 + y1) / 2 + 0.1), Math.max(z0, z1) - 0.02 + k * 0.4],
      [side + 0.02, y1 + 0.22, z1 + 0.12 + k * 0.3],
      [x1 + 0.12, y1, z1 + 0.22],
      [x1, y1, z1],
    ].map(v => new THREE.Vector3(...v)), false, 'catmullrom', 0.5);
    cable.line.geometry.dispose();
    cable.line.geometry = new THREE.TubeGeometry(curve, 64, 0.048, 10);
  };
  cables.forEach(route);
  studio(scene, { from: [-6, 13, 11], target: [0, 3.5, 0], span: 7.5 });

  /* the camera */
  const view = { u: 0, x: 0, y: 0, at: TOP / 2, turn: 0 };
  /** `u` is how many pixels one unit gets. The point (0, at) of the rack lands on x, y of the screen. */
  const look = () => {
    const { w, h } = stage;
    const phone = w < NARROW;
    // The opening has no steps, so there the rack only stands.
    const r = steps?.getBoundingClientRect();
    // On phones the next text takes over a little before its step reaches the top.
    const p = r ? -r.top / (r.height / N) + (phone ? 0.2 : 0) : -9;
    const step = clamp(p, 0, N - 1);
    const i = Math.floor(step);
    const near = smooth(-1.55, -0.45, p);
    // The still lies where the opening wants the rack, so the scene takes its place from there.
    const screen = stage.canvas.getBoundingClientRect();
    const box = still.getBoundingClientRect();
    const u = box.width / STILL.width;
    const open = { u, x: box.left - screen.left + STILL.x * u, y: box.top - screen.top + STILL.y * u };
    const close = phone ? { u: w / 6.9, x: w * 0.5, y: h * 0.52, turn: -0.12 } : { u: Math.min(w * 0.52 / 6.2, h / 5.4), x: w * 0.685, y: h * 0.5, turn: -0.24 };
    view.u = lerp(open.u, close.u, near);
    view.x = lerp(open.x, close.x, near);
    view.y = lerp(open.y, close.y, near);
    view.at = lerp(TOP / 2, (i + smooth(0.25, 0.75, step - i)) * PITCH + PITCH / 2, near);
    view.turn = lerp(STILL.turn, close.turn, near);
    return p > -0.45 ? Math.round(step) : -1;
  };

  let time = 1.2;
  let over = -1;
  let sway = 0;
  let nod = 0;
  const unitAt = (x: number, y: number) => {
    if (x < 0 || !stage.visible || place.getBoundingClientRect().top < -innerHeight * 0.4 || document.elementFromPoint(x, y)?.closest('a, button, p, h1, h2, h3')) {
      return -1;
    }
    const caster = new THREE.Raycaster();
    caster.ray.copy(pick(stage, x, y));
    const [first] = caster.intersectObjects(units.map(unit => unit.hit));
    return units.findIndex(({ hit }) => hit === first?.object);
  };
  // The text lies over the canvas, so clicks are heard on the whole section.
  const goTo = (e: MouseEvent) => {
    const i = unitAt(e.clientX, e.clientY);
    if (i >= 0) {
      document.querySelector('[data-steps]')?.children[i].scrollIntoView();
    }
  };
  document.addEventListener('click', goTo);
  let lastX = -1;
  return {
    scene,
    aoR: 0.4,
    replan: true,
    pose(cam, w, h) {
      const el = 0.13 + nod * 0.06;
      const a = view.turn + sway * 0.16;
      const d = h / (2 * Math.tan(LENS * deg / 2) * Math.max(1, view.u));
      cam.fov = LENS;
      cam.aspect = w / h;
      cam.near = Math.max(0.5, d - 12);
      cam.far = d + 14;
      cam.position.set(Math.sin(a) * Math.cos(el) * d, view.at + Math.sin(el) * d, FRONT + Math.cos(a) * Math.cos(el) * d);
      cam.lookAt(0, view.at, FRONT);
      cam.setViewOffset(w, h, w / 2 - view.x, h / 2 - view.y, w, h);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
    },
    tick(dt) {
      time += dt;
      const step = look();
      if (pointer.cx >= 0) {
        sway = damp(sway, pointer.x / 2, 4, dt);
        nod = damp(nod, pointer.y / 2, 4, dt);
      }
      if (pointer.cx !== lastX) {
        lastX = pointer.cx;
        over = unitAt(pointer.cx, pointer.cy);
        document.documentElement.style.cursor = over < 0 ? '' : 'pointer';
      }
      units.forEach((unit, i) => {
        const to = step === i ? 0.75 : step < 0 && over === i ? 0.4 : 0;
        if (Math.abs(to - unit.out) > 0.001) {
          unit.out = damp(unit.out, to, 9, dt);
          unit.group.position.z = unit.out;
          stage.shadow = true;
        }
      });
      cables.forEach(route);
      moving.forEach(move => move(time));
      stage.pose();
      return true;
    },
    dispose() {
      document.removeEventListener('click', goTo);
      document.documentElement.style.cursor = '';
    },
  };
};
export default rack;
