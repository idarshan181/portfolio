import type { PerspectiveCamera, Scene } from 'three';

/** The angle of each joint of the arm, in degrees. */
export type ArmPose = { shoulder: number; elbow: number; wrist: number; fingers: number };

/** What the page tells each scene. Scenes read `stage.options` on every tick, so a change needs no restart. */
export type SceneOptions = {
  rack: undefined;
  /** The module in use, or -1. */
  strengths: { at: number };
  keys: undefined;
  counter: { playing: boolean; onCount: (count: number) => void };
  /** Without a pose the arm follows the scroll. */
  arm: { pose?: ArmPose; joint?: keyof ArmPose };
  deck: { playing: boolean; /** The cover on the record. */ cover?: string };
};
export type SceneName = keyof SceneOptions;

export type SceneParts = {
  scene: Scene;
  /** Places the camera. Runs again after every resize and whenever you call stage.pose(). */
  pose: (camera: PerspectiveCamera, w: number, h: number) => void;
  /** Runs on every frame while the scene is on screen. Return true when something moved, so that it is drawn. */
  tick?: (dt: number) => boolean;
  before?: () => void;
  after?: () => void;
  click?: (x: number, y: number) => void;
  /** Only for listeners. The engine frees geometry, materials and textures. */
  dispose?: () => void;
  /** Radius of the contact shadows, in metres. */
  aoR?: number;
  /** Set it when the scene has a different plan on narrow screens. It is built again when the screen crosses a breakpoint. */
  replan?: boolean;
};

export type Stage<O = unknown> = {
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly camera: PerspectiveCamera;
  options: O;
  parts: SceneParts | null;
  /** Ask for one more drawing. */
  dirty: boolean;
  /** Set it when something that casts a shadow moved. */
  shadow: boolean;
  visible: boolean;
  pose: () => void;
  /** Size on the page, then in canvas pixels. */
  w: number;
  h: number;
  k: number;
  pw: number;
  ph: number;
  sized: boolean;
};

export type SceneFactory<N extends SceneName> = (
  stage: Stage<SceneOptions[N]>,
) => SceneParts | Promise<SceneParts>;
