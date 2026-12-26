/**
 * One renderer, many canvases. Each scene owns a plain 2D canvas in the page flow, so it scrolls natively with its
 * text and keeps its last picture. A single hidden WebGL renderer draws the scenes that are on screen and changed,
 * then copies them across. <Scene> loads this file late; nothing else on the page may import it.
 *
 * How to add a scene
 * 1. Add its name and what the page tells it to SceneOptions in types.ts (`undefined` when it needs nothing).
 * 2. Write scenes/<name>.ts. It default-exports a SceneFactory: build once, return { scene, pose, tick }.
 *    Start with workshop() from machine.ts, then add studio() for the light. x to the right, y up, fronts face +z.
 *    pose() places the camera with frame(). tick(dt) returns true only when something moved, or it costs battery.
 *    Scroll-driven scenes read the page in tick. Never listen for the wheel.
 *    Set stage.shadow = true when something that casts a shadow moved.
 * 3. Add one line to `scenes` below.
 * 4. Put <Scene name="<name>" still={stills.<name>} className="size..." /> on the page. The section sets the size.
 * 5. Save its canvas as the still in public/scenes/ and list it in stills.ts, so that the swap cannot be seen.
 */
import type { SceneFactory, SceneName, SceneOptions, Stage } from './types';
import * as THREE from 'three';
import { displayFont, P } from './paint';
import { planKey } from './plans';
import { AO_FRAG, OUT_FRAG } from './shaders';

type AnyStage = Stage<any> & {
  make: SceneFactory<any>;
  /** The graphics card has its programs, so the first drawing does not stop the page. */
  ready: boolean;
};

const scenes: {
  [N in SceneName]: () => Promise<{ default: SceneFactory<N> }>;
} = {
  rack: () => import('./scenes/rack'),
  strengths: () => import('./scenes/strengths'),
  keys: () => import('./scenes/keys'),
  counter: () => import('./scenes/counter'),
  arm: () => import('./scenes/arm'),
  deck: () => import('./scenes/deck'),
};

let renderer: THREE.WebGLRenderer | null = null;
/** This browser cannot draw, or lost its graphics context. Do not try again on this visit. */
let broken = false;
let colorTarget: THREE.WebGLRenderTarget | null = null;
let aoTarget: THREE.WebGLRenderTarget | null = null;
let W = 0;
let H = 0;
let quality = 1;
const stages: AnyStage[] = [];

/** The pointer: x and y from -1 to 1, cx and cy in page pixels. Touch never moves it. */
export const pointer = { x: 0, y: 0, cx: -1, cy: -1 };

export function getRenderer() {
  if (!renderer) {
    throw new Error('There is no renderer');
  }
  return renderer;
}

/* drawing */
const uniform = <V>(value: V) => ({ value });
const scale = uniform(new THREE.Vector2());
const texel = uniform(new THREE.Vector2());
const vertexShader
  = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const flat = { vertexShader, depthTest: false, depthWrite: false };
const ao = {
  tDepth: uniform<THREE.Texture | null>(null),
  uPI: uniform(new THREE.Matrix4()),
  uScale: scale,
  uPx: texel,
  uR: uniform(0.6),
  uProj: uniform(1),
};
const out = {
  tColor: uniform<THREE.Texture | null>(null),
  tAO: uniform<THREE.Texture | null>(null),
  tDepth: ao.tDepth,
  uScale: scale,
  uPx: texel,
  uShade: uniform(P.shade),
  uAO: uniform(1),
};
const aoMaterial = new THREE.ShaderMaterial({
  ...flat,
  fragmentShader: AO_FRAG,
  uniforms: ao,
});
const outMaterial = new THREE.ShaderMaterial({
  ...flat,
  fragmentShader: OUT_FRAG,
  uniforms: out,
  blending: THREE.NoBlending,
});
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), aoMaterial);
quad.frustumCulled = false;
const quadCamera = new THREE.Camera();

function startRenderer() {
  // A software renderer would crawl, so those visitors keep the stills.
  const r = new THREE.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
    failIfMajorPerformanceCaveat: true,
  });
  r.setPixelRatio(1);
  r.setClearColor(0, 0);
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  r.shadowMap.autoUpdate = false;
  r.toneMapping = THREE.NoToneMapping;
  r.outputColorSpace = THREE.LinearSRGBColorSpace;
  r.domElement.addEventListener('webglcontextlost', () => {
    renderer = null;
    broken = true;
    document.documentElement.classList.add('scenes-off');
  });
  return r;
}

const drawingBudget = () => (innerWidth < 700 ? 1.7e6 : 3.2e6) * quality;

/** Reads the size of every canvas, and grows or shrinks the shared targets to the largest one. */
function measure() {
  let mw = 0;
  let mh = 0;
  for (const s of stages) {
    const r = s.canvas.getBoundingClientRect();
    const w = Math.round(r.width);
    const h = Math.round(r.height);
    const k
      = w && h
        ? Math.min(
            devicePixelRatio || 1,
            2,
            Math.sqrt(drawingBudget() / (w * h)),
          )
        : 0;
    if (w !== s.w || h !== s.h || k !== s.k) {
      Object.assign(s, {
        w,
        h,
        k,
        pw: Math.round(w * k),
        ph: Math.round(h * k),
        sized: false,
        dirty: true,
        shadow: true,
      });
    }
    mw = Math.max(mw, s.pw);
    mh = Math.max(mh, s.ph);
  }
  if (renderer && mw && mh && (mw !== W || mh !== H)) {
    W = mw;
    H = mh;
    renderer.setSize(W, H, false);
    colorTarget?.depthTexture?.dispose();
    colorTarget?.dispose();
    aoTarget?.dispose();
    colorTarget = new THREE.WebGLRenderTarget(W, H, {
      type: THREE.HalfFloatType,
      samples: 4,
      depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType),
    });
    aoTarget = new THREE.WebGLRenderTarget(W >> 1, H >> 1, {
      depthBuffer: false,
    });
  }
  wake();
}

const part = (target: THREE.WebGLRenderTarget, w: number, h: number) => {
  target.viewport.set(0, 0, w, h);
  target.scissor.set(0, 0, w, h);
  target.scissorTest = true;
};

function draw(s: AnyStage) {
  if (!renderer || !colorTarget || !aoTarget || !s.parts || !s.ready) {
    return;
  }
  const { parts, camera, pw, ph } = s;
  const { scene } = parts;
  if (!s.sized) {
    s.canvas.width = pw;
    s.canvas.height = ph;
    s.sized = true;
    s.pose();
  }
  parts.before?.();
  // The shadow map belongs to the light of each scene, so it stays valid while others are drawn.
  renderer.shadowMap.needsUpdate = s.shadow;
  s.shadow = false;

  part(colorTarget, pw, ph);
  part(aoTarget, pw >> 1, ph >> 1);
  renderer.setRenderTarget(colorTarget);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.shadowMap.needsUpdate = false;

  ao.tDepth.value = colorTarget.depthTexture;
  ao.uPI.value.copy(camera.projectionMatrixInverse);
  scale.value.set(pw / W, ph / H);
  texel.value.set(1 / pw, 1 / ph);
  ao.uR.value = parts.aoR ?? 0.6;
  ao.uProj.value = camera.projectionMatrix.elements[5] / 2;
  quad.material = aoMaterial;
  renderer.setRenderTarget(aoTarget);
  renderer.render(quad, quadCamera);

  out.tColor.value = colorTarget.texture;
  out.tAO.value = aoTarget.texture;
  quad.material = outMaterial;
  renderer.setRenderTarget(null);
  renderer.setViewport(0, 0, pw, ph);
  renderer.setScissor(0, 0, pw, ph);
  renderer.setScissorTest(true);
  renderer.clear();
  renderer.render(quad, quadCamera);
  renderer.setScissorTest(false);

  parts.after?.();
  s.ctx.clearRect(0, 0, pw, ph);
  s.ctx.drawImage(renderer.domElement, 0, H - ph, pw, ph, 0, 0, pw, ph);
  s.canvas.dataset.on = '';
}

/* the loop runs only while a scene is on screen */
let frameId = 0;
let lastTime = 0;
let slow = 0;
let seen = 0;

function wake() {
  if (!frameId && renderer && stages.some(s => s.visible)) {
    frameId = requestAnimationFrame(loop);
  }
}

function loop(now: number) {
  frameId = 0;
  const gap = now - lastTime;
  const dt = Math.min(0.05, gap / 1000);
  lastTime = now;
  let drew = false;
  for (const s of stages) {
    if (!s.visible || !s.w || !s.ready) {
      continue;
    }
    if (s.parts?.tick?.(dt)) {
      s.dirty = true;
    }
    if (s.dirty && s.parts) {
      s.dirty = false;
      draw(s);
      drew = true;
    }
  }
  // Fewer pixels when the frames come late.
  if (drew && ++seen > 30 && gap < 200) {
    slow = slow * 0.95 + gap * 0.05;
    if (slow > 25 && quality > 0.45) {
      quality *= 0.72;
      slow = 0;
      seen = 0;
      measure();
    }
  }
  wake();
}

/* building and freeing */
export function freeScene(scene: THREE.Scene) {
  scene.traverse((o) => {
    if (o instanceof THREE.Light) {
      o.dispose();
    }
    if (!(o instanceof THREE.Mesh)) {
      return;
    }
    o.geometry.dispose();
    o.customDepthMaterial?.dispose();
    if (o instanceof THREE.InstancedMesh) {
      o.dispose();
    }
    for (const material of [o.material].flat()) {
      material.map?.dispose();
      material.dispose();
    }
  });
}

/** Lets the browser answer the visitor in the middle of a long build. */
const breathe = () => new Promise<void>(resolve => setTimeout(resolve));

const idle = () =>
  new Promise<void>((resolve) => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => resolve(), { timeout: 1500 });
    } else {
      setTimeout(resolve, 100);
    }
  });

let building = false;
/** Changes when the screen crosses a breakpoint. */
let plan = planKey();

async function build(s: AnyStage) {
  const builtFor = plan;
  s.parts = await s.make(s);
  if (stages.includes(s) && renderer) {
    await breathe();
    await renderer.compileAsync(s.parts.scene, s.camera);
  }
  if (!stages.includes(s) || (s.parts.replan && plan !== builtFor)) {
    free(s);
    return;
  }
  s.dirty = s.shadow = s.ready = true;
  s.sized = false;
  wake();
}

/** Builds the scenes that wait, one at a time and between other work. Those on screen go first. */
async function buildNext() {
  const s = stages.find(q => !q.parts && q.visible) ?? stages.find(q => !q.parts);
  if (building || !s || !renderer) {
    return;
  }
  building = true;
  try {
    await (s.visible ? breathe() : idle());
    if (stages.includes(s)) {
      await build(s);
    }
  } catch (error) {
    console.warn('The scene stays still:', error);
    document.documentElement.classList.add('scenes-off');
    return;
  } finally {
    building = false;
  }
  buildNext();
}

function free(s: AnyStage) {
  if (!s.parts) {
    return;
  }
  s.parts.dispose?.();
  freeScene(s.parts.scene);
  s.parts = null;
  s.ready = false;
}

/* watching the page */
const onScreen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const s = stages.find(q => q.canvas === e.target);
    if (s) {
      s.visible = e.isIntersecting;
      s.dirty ||= e.isIntersecting;
    }
  }
  wake();
});

let resizeTimer: ReturnType<typeof setTimeout>;
const onSize = new ResizeObserver(() => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(measure, 120);
});

const onWindowResize = () => {
  if (planKey() === plan) {
    return;
  }
  plan = planKey();
  for (const s of stages) {
    if (s.ready && s.parts?.replan) {
      free(s);
    }
  }
  buildNext();
};
const onPointerMove = (e: PointerEvent) => {
  if (e.pointerType !== 'touch') {
    Object.assign(pointer, {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: (e.clientY / innerHeight) * 2 - 1,
      cx: e.clientX,
      cy: e.clientY,
    });
  }
};

/** Starts a scene on a canvas. Rejects when this browser cannot draw it. */
export async function mount<N extends SceneName>(
  name: N,
  canvas: HTMLCanvasElement,
  options: SceneOptions[N],
) {
  const [{ default: make }] = await Promise.all([
    scenes[name](),
    // The lettering on the machines is painted once, so the lettering must be here first.
    document.fonts.load(displayFont(100)),
    document.fonts.load(displayFont(100, 650)),
  ]);
  if (!renderer) {
    if (broken) {
      throw new Error('No WebGL here');
    }
    broken = true;
    renderer = startRenderer();
    broken = false;
  }

  const s: AnyStage = {
    canvas,
    ctx: canvas.getContext('2d')!,
    camera: new THREE.PerspectiveCamera(20, 1, 0.1, 200),
    options,
    make: make as SceneFactory<any>,
    parts: null,
    dirty: true,
    shadow: true,
    visible: false,
    ready: false,
    pose: () => s.parts?.pose(s.camera, s.w, s.h),
    w: 0,
    h: 0,
    k: 0,
    pw: 0,
    ph: 0,
    sized: false,
  };
  if (!stages.length) {
    addEventListener('resize', onWindowResize);
    addEventListener('pointermove', onPointerMove, { passive: true });
  }
  stages.push(s);
  const onClick = (e: MouseEvent) => s.parts?.click?.(e.clientX, e.clientY);
  canvas.addEventListener('click', onClick);
  measure();
  onScreen.observe(canvas);
  onSize.observe(canvas);
  buildNext();

  return {
    update(next: SceneOptions[N]) {
      s.options = next;
    },
    unmount() {
      onScreen.unobserve(canvas);
      onSize.unobserve(canvas);
      canvas.removeEventListener('click', onClick);
      delete canvas.dataset.on;
      stages.splice(stages.indexOf(s), 1);
      free(s);
      // The renderer stays for the next page. It is idle, and starting a new one is slow.
      if (!stages.length) {
        removeEventListener('resize', onWindowResize);
        removeEventListener('pointermove', onPointerMove);
      }
    },
  };
}

/* pointing at things */
const caster = new THREE.Raycaster();

/** The ray from the camera through a point on the page. */
export function pick(stage: Stage<any>, x: number, y: number) {
  const r = stage.canvas.getBoundingClientRect();
  caster.setFromCamera(
    new THREE.Vector2(
      ((x - r.left) / r.width) * 2 - 1,
      1 - ((y - r.top) / r.height) * 2,
    ),
    stage.camera,
  );
  return caster.ray;
}

/** True when the pointer is over the element. */
export const pointerOver = (el: Element) => {
  const r = el.getBoundingClientRect();
  return (
    pointer.cx >= r.left
    && pointer.cx <= r.right
    && pointer.cy >= r.top
    && pointer.cy <= r.bottom
  );
};
