'use client';

import type { ArmPose } from '@/components/scene/types';
import { useState } from 'react';
import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { cn } from '@/lib/utils';

/** How far each joint of the model can turn, in degrees. */
const joints: { id: keyof ArmPose; label: string; min: number; max: number }[] = [
  { id: 'shoulder', label: 'Shoulder', min: 10, max: 95 },
  { id: 'elbow', label: 'Elbow', min: 5, max: 130 },
  { id: 'wrist', label: 'Wrist', min: -45, max: 45 },
  { id: 'fingers', label: 'Fingers', min: 0, max: 85 },
];

/** The arm goes through its exercises as you scroll, until you choose a joint and move it yourself. */
export default function Arm({ className }: { className?: string }) {
  const [joint, setJoint] = useState(1);
  const [pose, setPose] = useState<ArmPose>({ shoulder: 50, elbow: 60, wrist: 0, fingers: 15 });
  const [mine, setMine] = useState(false);
  const { id, label, min, max } = joints[joint];

  return (
    <div className={className}>
      <Scene
        name="arm"
        still={stills.arm}
        options={mine ? { pose, joint: id } : {}}
        sizes="(min-width: 1000px) 55vw, 100vw"
        className="mx-auto aspect-[6.3/6] max-w-[760px] md:aspect-[6.8/6.4]"
      />
      <div className="shell mx-auto mt-4 max-w-[640px] still:hidden">
        <p className="font-bold">Move a joint</p>
        <div role="group" aria-label="Joint" className="mt-2.5 grid grid-cols-4 gap-1.5">
          {joints.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mine && i === joint}
              onClick={() => {
                setJoint(i);
                setMine(true);
              }}
              className="min-h-11 rounded-md bg-white px-1 font-semibold max-sm:text-[.9375rem] transition-colors hover:bg-ink hover:text-white aria-pressed:bg-yellow aria-pressed:text-ink"
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="mt-4 grid grid-cols-[1fr_auto] items-center gap-x-5">
          <span className="sr-only">{`${label} angle`}</span>
          <input
            type="range"
            min={min}
            max={max}
            value={pose[id]}
            aria-valuetext={`${pose[id]} degrees`}
            onChange={(e) => {
              setPose({ ...pose, [id]: e.target.valueAsNumber });
              setMine(true);
            }}
            className="slider"
          />
          <output className={cn('w-[3.2em] text-right font-display text-title font-black', !mine && 'invisible')}>{`${pose[id]}°`}</output>
        </label>
        <p className="mt-2 text-muted-foreground">A model to play with. The angles are not results.</p>
      </div>
    </div>
  );
}
