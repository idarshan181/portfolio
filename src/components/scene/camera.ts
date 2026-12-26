import type { PerspectiveCamera } from 'three';
import type { V3 } from './math';

type Shot = {
  /** Metres across the picture. */
  width: number;
  /** Metres that must fit from top to bottom. */
  height?: number;
  at: V3;
  yaw?: number;
  pitch?: number;
  fov?: number;
  shift?: [number, number];
};

/**
 * A long lens placed by what it must show: metres across the frame, a target, a turn and a tilt.
 * With no turn or tilt the plane z = 0 lines up with the HTML.
 */
export function frame(
  cam: PerspectiveCamera,
  w: number,
  h: number,
  { width, height = 0, at, yaw = 0, pitch = 0, fov = 18, shift = [0, 0] }: Shot,
) {
  const visible = Math.max((width * h) / w, height);
  const d = visible / 2 / Math.tan((fov * Math.PI) / 360);
  cam.fov = fov;
  cam.aspect = w / h;
  cam.position.set(
    at[0] + Math.sin(yaw) * Math.cos(pitch) * d,
    at[1] + Math.sin(pitch) * d,
    at[2] + Math.cos(yaw) * Math.cos(pitch) * d,
  );
  cam.lookAt(...at);
  cam.setViewOffset(w, h, shift[0] * w, shift[1] * h, w, h);
  cam.near = Math.max(0.1, d - 60);
  cam.far = d + 70;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}
