import type { SceneFactory } from '../types';
import * as THREE from 'three';
import { frame } from '../camera';
import { studio } from '../light';
import { drawTex, workshop } from '../machine';
import { deg, rng } from '../math';
import { css, displayFont, P } from '../paint';
import { narrow } from '../plans';

const LANES = 5;
const GAP = 0.62;
const REACH = 4.1;
const SHEETS = 13;
/** Fifty sheets a second go under the light: the average rate of the pipeline. */
const RATE = 50;
const SPEED = RATE / LANES * GAP;
const DIGITS = 6;

/** An answer sheet with one bubble filled in on every row. */
const sheetTex = () =>
  drawTex(176, 256, (x) => {
    const r = rng(4);
    x.fillStyle = css('white');
    x.fillRect(0, 0, 176, 256);
    x.fillStyle = css('ink');
    x.fillRect(16, 18, 92, 11);
    for (let row = 0; row < 7; row++) {
      const y = 56 + row * 27;
      x.globalAlpha = 0.5;
      x.fillRect(16, y, 30 + r() * 26, 7);
      x.globalAlpha = 1;
      for (let j = 0; j < 4; j++) {
        x.beginPath();
        x.arc(86 + j * 23, y + 3, 8, 0, 7);
        x.lineWidth = 2.5;
        x.strokeStyle = css('ink');
        x.stroke();
        if (j === (row * 7 + 2) % 4) {
          x.fill();
        }
      }
    }
  });

/** Sheets run under a scanner, and the wheels on its front count them. */
const counter: SceneFactory<'counter'> = (stage) => {
  const { scene, add, box, rod, screw, lamp, paint } = workshop();
  const m = narrow();
  box(scene, paint.steel, [6.4, 1.7, 3.5], [0, -0.95, 0], 0.12);
  box(scene, paint.ink, [2 * REACH, 0.16, 3.2], [0, -0.04, 0], 0.05);
  // The sheets come out of one box and go into the other.
  for (const x of [-REACH, REACH]) {
    box(scene, paint.ink, [1, 1, 3.6], [x, 0.1, 0], 0.08);
  }
  for (let i = -12; i <= 12; i++) {
    const roller = rod(scene, paint.chrome, 0.05, 3.2, [i * 0.3, 0.02, 0]);
    roller.castShadow = false;
  }
  // The scanner
  for (const z of [-1.75, 1.75]) {
    box(scene, paint.yellow, [1.1, 1.3, 0.24], [0.4, 0.45, z], 0.05);
  }
  box(scene, paint.yellow, [1.1, 0.42, 3.74], [0.4, 1.02, 0], 0.08);
  const light = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 3.2), new THREE.MeshBasicMaterial({ color: P.red }));
  light.position.set(-0.18, 0.79, 0);
  scene.add(light);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 3.2), new THREE.MeshBasicMaterial({ color: P.red, transparent: true, opacity: 0.75, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(-0.18, 0.13, 0);
  scene.add(glow);

  // The wheels
  const front = 1.76;
  const width = 0.62;
  box(scene, paint.ink, [width * DIGITS + 0.5, 1.12, 0.12], [0, -0.92, front], 0.05);
  const strip = drawTex(200, 2000, (x) => {
    x.fillStyle = css('white');
    x.fillRect(0, 0, 200, 2000);
    x.fillStyle = css('ink');
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = displayFont(150);
    for (let i = 0; i < 10; i++) {
      x.fillText(String(i), 100, 2000 - (i * 200 + 100) + 8);
    }
  });
  strip.wrapT = THREE.RepeatWrapping;
  strip.repeat.set(1, 0.158);
  // Darker above and below, so each one looks round.
  const round = drawTex(4, 128, (x) => {
    const shade = x.createLinearGradient(0, 0, 0, 128);
    [[0, 0.85], [0.28, 0.12], [0.5, 0], [0.72, 0.12], [1, 0.85]].forEach(([at, k]) => shade.addColorStop(at, `rgb(13 14 17 / ${k})`));
    x.fillStyle = shade;
    x.fillRect(0, 0, 4, 128);
  });
  const shadeMaterial = new THREE.MeshBasicMaterial({ map: round, transparent: true, depthWrite: false });
  const wheels = Array.from({ length: DIGITS }, (_, i) => {
    const map = strip.clone();
    const x = (i - (DIGITS - 1) / 2) * width;
    const size = new THREE.PlaneGeometry(width - 0.07, 0.87);
    const wheel = add(scene, size, new THREE.MeshStandardMaterial({ map, roughness: 0.4 }), x, -0.92, front + 0.065);
    wheel.castShadow = false;
    const shade = new THREE.Mesh(size, shadeMaterial);
    shade.position.set(x, -0.92, front + 0.07);
    scene.add(shade);
    return { map };
  });
  for (const x of [-2.95, 2.95]) {
    screw(scene, x, -0.35, front);
    screw(scene, x, -1.55, front);
  }
  [-2.55, 2.55].forEach((x, i) => lamp(scene, i ? 'yellow' : 'red', [x, -0.92, front], t => (Math.floor(t * 6) + i) % 2 === 0, 0.07));
  for (const x of [-2.7, 2.7]) {
    box(scene, paint.ink, [0.5, 0.3, 3], [x, -1.9, 0], 0.05);
  }

  const paper = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.006, 0.54), new THREE.MeshStandardMaterial({ map: sheetTex(), roughness: 0.85 }), LANES * SHEETS);
  paper.castShadow = paper.receiveShadow = true;
  paper.frustumCulled = false;
  scene.add(paper);
  studio(scene, { from: [-6, 11, 9], span: 6.5 });
  const place = new THREE.Matrix4();
  let run = 0;
  let count = 0;
  let sent = -1;
  let since = 0;
  const show = () => {
    for (let lane = 0; lane < LANES; lane++) {
      for (let i = 0; i < SHEETS; i++) {
        const length = SHEETS * GAP;
        const x = (i * GAP + run + lane * GAP * 0.37) % length - length / 2;
        place.makeRotationY(Math.sin(i * 7 + lane * 3) * 0.05);
        place.setPosition(x, 0.09, (lane - 2) * 0.61);
        paper.setMatrixAt(lane * SHEETS + i, place);
      }
    }
    paper.instanceMatrix.needsUpdate = true;
    const n = run / GAP * LANES;
    wheels.forEach(({ map }, i) => {
      const unit = 10 ** (DIGITS - 1 - i);
      // A wheel turns only while the one to its right goes from 9 to 0.
      const whole = Math.floor(n / unit);
      const rest = n / unit - whole;
      const turn = unit === 1 ? rest : Math.max(0, (rest - (1 - 1 / unit)) * unit);
      map.offset.y = ((whole % 10) + turn) / 10 + 0.05 - strip.repeat.y / 2;
    });
  };
  show();
  return {
    scene,
    aoR: 0.35,
    replan: true,
    pose(cam, w, h) {
      frame(cam, w, h, m
        ? { width: 7.2, height: 5.6, at: [0, -0.4, 0], yaw: -16 * deg, pitch: 24 * deg, fov: 26 }
        : { width: 10.6, height: 5.6, at: [0.1, -0.35, 0], yaw: -18 * deg, pitch: 24 * deg, fov: 26 });
    },
    tick(dt) {
      const { playing, onCount } = stage.options;
      if (!playing) {
        return false;
      }
      run += dt * SPEED;
      count = Math.floor(run / GAP * LANES);
      show();
      since += dt;
      if (count !== sent && since > 0.2) {
        since = 0;
        sent = count;
        onCount(count);
      }
      stage.shadow = true;
      return true;
    },
  };
};
export default counter;
