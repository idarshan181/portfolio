import type { Material, Object3D } from 'three';
import type { PaintName } from './paint';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { css, displayFont, P } from './paint';

const metal = (paint: PaintName, roughness = 0.45, metalness = 0.08) =>
  new THREE.MeshStandardMaterial({ color: P[paint], roughness, metalness });

/** A 2D canvas as a texture. */
export function drawTex(width: number, height: number, draw: (x: CanvasRenderingContext2D) => void) {
  const c = Object.assign(document.createElement('canvas'), { width, height });
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 12;
  return t;
}

export type Draw = (x: CanvasRenderingContext2D, w: number, h: number, time: number) => void;

/** The parts every machine is made of. Fronts face +z. */
export function workshop() {
  const scene = new THREE.Scene();
  const paint = {
    ink: metal('graphite', 0.5),
    dark: metal('dark', 0.8),
    steel: metal('steel', 0.42, 0.15),
    white: metal('white', 0.4),
    red: metal('red', 0.4),
    yellow: metal('yellow', 0.42),
    chrome: metal('chrome', 0.24, 0.92),
  };
  const moving: ((time: number) => void)[] = [];
  const add = (parent: Object3D, geometry: THREE.BufferGeometry, material: Material, x: number, y: number, z: number) => {
    const o = new THREE.Mesh(geometry, material);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  /** Sized w, h, d, with its centre at x, y, z. */
  const box = (parent: Object3D, material: Material, [w, h, d]: number[], [x, y, z]: number[], round = 0.03) =>
    add(parent, round ? new RoundedBoxGeometry(w, h, d, 3, round) : new THREE.BoxGeometry(w, h, d), material, x, y, z);
  /** A round part that points at you. */
  const rod = (parent: Object3D, material: Material, radius: number, length: number, [x, y, z]: number[], foot = radius) => {
    const o = add(parent, new THREE.CylinderGeometry(radius, foot, length, 36), material, x, y, z);
    o.rotation.x = Math.PI / 2;
    return o;
  };
  return {
    scene,
    paint,
    add,
    box,
    rod,
    /** Runs on every drawing of the scene, with the time in seconds. */
    moving,
    /** A small lamp. `lit` says when it is on. */
    lamp(parent: Object3D, color: PaintName, [x, y, z]: number[], lit?: (time: number) => boolean, radius = 0.036) {
      const material = new THREE.MeshBasicMaterial({ color: P[color] });
      const o = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 10), material);
      o.position.set(x, y, z);
      parent.add(o);
      if (lit) {
        moving.push(time => material.color.copy(P[color]).multiplyScalar(lit(time) ? 1 : 0.2));
      }
    },
    /** A dark display that draws itself. */
    display(parent: Object3D, [w, h]: number[], [x, y, z]: number[], draw: Draw) {
      box(parent, paint.dark, [w + 0.1, h + 0.1, 0.06], [x, y, z + 0.01]);
      const map = drawTex(Math.round(w * 220), Math.round(h * 220), () => {});
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }));
      face.position.set(x, y, z + 0.045);
      parent.add(face);
      const canvas = map.image as HTMLCanvasElement;
      const x2 = canvas.getContext('2d')!;
      let last = -1;
      moving.push((time) => {
        // 25 pictures a second are enough for a small display.
        if (Math.abs(time - last) < 0.04) {
          return;
        }
        last = time;
        x2.fillStyle = css('dark');
        x2.fillRect(0, 0, canvas.width, canvas.height);
        draw(x2, canvas.width, canvas.height, time);
        map.needsUpdate = true;
      });
    },
    /** A painted front with words on it. `size` is its width and height, `px` is how many pixels one unit gets. */
    front(parent: Object3D, color: PaintName, [w, h]: number[], [x, y, z]: number[], px: number, write: (x: CanvasRenderingContext2D, ink: string) => void) {
      const map = drawTex(Math.round(w * px), Math.round(h * px), (c) => {
        c.fillStyle = css(color === 'ink' ? 'graphite' : color);
        c.fillRect(0, 0, c.canvas.width, c.canvas.height);
        c.fillStyle = color === 'steel' || color === 'yellow' || color === 'white' ? css('ink') : css('white');
        write(c, c.fillStyle);
      });
      const o = add(parent, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.42, metalness: 0.08 }), x, y, z);
      o.castShadow = false;
      return o;
    },
    screw(parent: Object3D, x: number, y: number, z: number) {
      const o = rod(parent, paint.chrome, 0.055, 0.03, [x, y, z]);
      box(o, paint.dark, [0.07, 0.01, 0.012], [0, 0.016, 0], 0);
    },
  };
}
export type Workshop = ReturnType<typeof workshop>;

/** Writes text in the wide cut. */
export function write(x: CanvasRenderingContext2D, text: string, left: number, base: number, size: number, weight = 850) {
  x.font = displayFont(size, weight);
  x.letterSpacing = `${-0.02 * size}px`;
  x.fillText(text, left, base);
}

/** Lines of code that roll by. */
export const codeRoll: Draw = (x, w, h, time) => {
  const lines: [number, number, PaintName][] = [
    [0, 0.3, 'yellow'],
    [0.35, 0.4, 'white'],
    [1, 0.5, 'white'],
    [1, 0.22, 'chrome'],
    [2, 0.6, 'white'],
    [2, 0.35, 'yellow'],
    [1, 0.15, 'chrome'],
    [0, 0.2, 'white'],
    [0, 0.55, 'white'],
    [1, 0.4, 'white'],
    [1, 0.6, 'chrome'],
    [0, 0.12, 'white'],
  ];
  const gap = 27;
  const off = (time * 20) % (gap * lines.length);
  const rows = Math.ceil(h / gap) + lines.length + 1;
  for (let i = 0; i < rows; i++) {
    const y = i * gap - off + 6;
    if (y < -gap || y > h) {
      continue;
    }
    const [indent, length, color] = lines[i % lines.length];
    x.fillStyle = css(color);
    x.beginPath();
    x.roundRect(20 + indent * 34, y, length * w * 0.62, 13, 6);
    x.fill();
    if (i % 3 === 1) {
      x.fillStyle = '#69707f';
      x.beginPath();
      x.roundRect(34 + indent * 34 + length * w * 0.62, y, w * 0.16, 13, 6);
      x.fill();
    }
  }
};
