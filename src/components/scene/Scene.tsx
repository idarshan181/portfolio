'use client';

import type { Still } from './stills';
import type { SceneName, SceneOptions } from './types';
import { getImageProps } from 'next/image';
import { useEffect, useRef } from 'react';
import { pageIdle } from '@/lib/page-idle';
import { useNear } from '@/lib/use-near';
import { cn } from '@/lib/utils';

type Props<N extends SceneName> = {
  name: N;
  /** The picture that shows at once, and for good when the scene cannot run. See stills.ts. */
  still: Still;
  /** Sets the size. The still and the canvas fill it. */
  className?: string;
  /** For CSS variables that className uses. */
  style?: Record<`--${string}`, string>;
  /** How the still fills its box, when that is not the whole of it. */
  stillClassName?: string;
  /** The width of the still, for the image optimizer. */
  sizes?: string;
  /** Only for the picture at the top of the page. */
  priority?: boolean;
} & (SceneOptions[N] extends undefined ? { options?: undefined } : { options: SceneOptions[N] });

/** Reduced motion, data saving and very small machines keep the stills. The engine turns down software renderers itself. */
function wantsStills() {
  const { deviceMemory = 8, connection } = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData) || deviceMemory < 2;
}

/** A picture of a machine that comes alive when it is near. Decorative: say everything it shows in text next to it. */
export default function Scene<N extends SceneName>({ name, still, className, style, stillClassName, sizes = '100vw', priority, options }: Props<N>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const near = useNear(canvasRef, '900px');
  const optionsRef = useRef(options as SceneOptions[N]);
  const sceneRef = useRef<{ update: (options: SceneOptions[N]) => void } | null>(null);

  useEffect(() => {
    optionsRef.current = options as SceneOptions[N];
    sceneRef.current?.update(optionsRef.current);
  }, [options]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!near || !canvas) {
      return;
    }
    if (wantsStills()) {
      document.documentElement.classList.add('scenes-off');
      return;
    }
    let gone = false;
    let unmount: (() => void) | undefined;
    pageIdle()
      .then(() => gone ? null : import('./engine'))
      .then(engine => gone ? null : engine?.mount(name, canvas, optionsRef.current))
      .then((scene) => {
        if (!scene) {
          return;
        }
        if (gone) {
          scene.unmount();
          return;
        }
        sceneRef.current = scene;
        unmount = scene.unmount;
        scene.update(optionsRef.current);
      })
      .catch((error) => {
        console.warn('The scene stays still:', error);
        document.documentElement.classList.add('scenes-off');
      });
    return () => {
      gone = true;
      sceneRef.current = null;
      unmount?.();
    };
  }, [near, name]);

  const pictures = still.map(({ src, media }) => ({ media, props: getImageProps({ src, alt: '', sizes, priority }).props }));
  const { props: { srcSet, ...img } } = pictures[pictures.length - 1];

  return (
    <div aria-hidden className={cn('relative', className)} style={style}>
      <picture>
        {pictures.slice(0, -1).map(({ media, props }) => <source key={media} media={media} srcSet={props.srcSet} sizes={props.sizes} />)}
        <img {...img} srcSet={srcSet} alt="" className={cn('scene-still absolute inset-0 size-full object-cover', stillClassName)} />
      </picture>
      <canvas ref={canvasRef} data-scene={name} className="scene-canvas absolute inset-0 size-full" />
    </div>
  );
}
