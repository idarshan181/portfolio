import type { SceneFactory } from '../types';
import * as THREE from 'three';
import { frame } from '../camera';
import { studio } from '../light';
import { drawTex, workshop } from '../machine';
import { damp, deg } from '../math';
import { css, P } from '../paint';

const R = 1.75;

/** A record player seen from above. The cover of the song is the label of the record. */
const deck: SceneFactory<'deck'> = (stage) => {
  const { scene, box, rod, screw, lamp, paint, add } = workshop();
  // Built facing you, like every other machine. The camera looks at it from below, as if it lay on a table.
  box(scene, paint.steel, [5.6, 4.4, 0.5], [0, 0, -0.3], 0.12);
  box(scene, paint.ink, [5.3, 4.1, 0.05], [0, 0, -0.04], 0.02);
  for (const x of [-2.5, 2.5]) {
    screw(scene, x, -1.9, 0);
    screw(scene, x, 1.9, 0);
  }
  const cx = -0.55;
  rod(scene, paint.chrome, R + 0.08, 0.12, [cx, 0, 0.05], R + 0.12);
  for (let i = 0; i < 48; i++) {
    const a = i / 48 * Math.PI * 2;
    rod(scene, paint.ink, 0.018, 0.02, [cx + Math.cos(a) * (R + 0.045), Math.sin(a) * (R + 0.045), 0.108]);
  }
  box(scene, paint.dark, [0.09, 2.2, 0.03], [2.32, -0.5, 0], 0);
  box(scene, paint.yellow, [0.3, 0.2, 0.14], [2.32, -0.35, 0.06], 0.03);
  rod(scene, paint.yellow, 0.17, 0.12, [-2.3, -1.6, 0.04]);
  lamp(scene, 'red', [-2.3, 1.55, 0]);

  const spin = new THREE.Group();
  spin.position.set(cx, 0, 0.14);
  scene.add(spin);
  let v!: CanvasRenderingContext2D;
  const map = drawTex(1024, 1024, x => (v = x));
  const press = (img?: HTMLImageElement) => {
    v.fillStyle = css('dark');
    v.fillRect(0, 0, 1024, 1024);
    for (let q = 505; q > 306; q -= 2.2) {
      const k = Math.floor(q) % 37 < 3 ? 14 : 26 + (Math.floor(q) * 7) % 9;
      v.strokeStyle = `rgb(${k} ${k} ${k + 4})`;
      v.lineWidth = 1.3;
      v.beginPath();
      v.arc(512, 512, q, 0, 7);
      v.stroke();
    }
    v.save();
    v.beginPath();
    v.arc(512, 512, 298, 0, 7);
    v.clip();
    v.fillStyle = css('yellow');
    v.fillRect(0, 0, 1024, 1024);
    if (img) {
      v.drawImage(img, 214, 214, 596, 596);
    }
    v.restore();
    v.fillStyle = css('white');
    v.beginPath();
    v.arc(512, 512, 14, 0, 7);
    v.fill();
    map.needsUpdate = true;
  };
  press();
  const side = new THREE.MeshStandardMaterial({ color: P.dark, roughness: 0.3 });
  const disc = add(spin, new THREE.CylinderGeometry(R, R, 0.035, 96), side, 0, 0, 0);
  disc.material = [side, new THREE.MeshStandardMaterial({ map, roughness: 0.3 }), side] as never;
  disc.rotation.set(Math.PI / 2, Math.PI / 2, 0, 'XYZ');
  rod(scene, paint.chrome, 0.045, 0.2, [cx, 0, 0.2]);

  rod(scene, paint.steel, 0.36, 0.14, [1.85, 1.35, 0.05]);
  rod(scene, paint.chrome, 0.17, 0.34, [1.85, 1.35, 0.15]);
  const arm = new THREE.Group();
  arm.position.set(1.85, 1.35, 0.36);
  scene.add(arm);
  const line = new THREE.CatmullRomCurve3([[0, 0.5, 0], [0, 0, 0], [0, -1.7, 0], [-0.16, -2.2, -0.04]].map(p => new THREE.Vector3(...p)));
  add(arm, new THREE.TubeGeometry(line, 32, 0.04, 12), paint.chrome, 0, 0, 0);
  rod(arm, paint.ink, 0.15, 0.3, [0, 0.52, 0]).rotation.x = 0;
  box(arm, paint.yellow, [0.17, 0.4, 0.1], [-0.2, -2.34, -0.07], 0.03).rotation.z = -0.3;
  studio(scene, { from: [-5, 6, 9], span: 4.2, soft: 5 });

  let speed = 0;
  let shown: string | undefined;
  const change = (url?: string) => {
    shown = url;
    if (!url) {
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (shown === url) {
        press(img);
        stage.dirty = true;
      }
    };
    img.src = url;
  };
  return {
    scene,
    aoR: 0.35,
    pose(cam, w, h) {
      frame(cam, w, h, { width: 6.3, height: 5, at: [0, 0, 0], yaw: 10 * deg, pitch: -24 * deg, fov: 24 });
    },
    tick(dt) {
      const { playing, cover } = stage.options;
      if (cover !== shown) {
        change(cover);
      }
      let moved = false;
      /* 33 and a third turns a minute */
      speed = damp(speed, playing ? 1 : 0, 3, dt);
      if (speed > 0.003) {
        spin.rotation.z -= dt * speed * 3.49;
        moved = true;
      }
      const a = damp(arm.rotation.z, playing ? -0.42 : 0.04, 4, dt);
      if (Math.abs(a - arm.rotation.z) > 0.0005) {
        arm.rotation.z = a;
        stage.shadow = true;
        moved = true;
      }
      return moved;
    },
  };
};
export default deck;
