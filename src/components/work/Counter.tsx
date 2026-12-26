'use client';

import { useState } from 'react';
import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { Button } from '@/components/ui/button';

/** The scanner, the count and the stop button. */
export default function Counter({ className }: { className?: string }) {
  const [playing, setPlaying] = useState(true);
  const [count, setCount] = useState(0);
  return (
    <div className={className}>
      <Scene name="counter" still={stills.counter} options={{ playing, onCount: setCount }} sizes="(min-width: 1000px) 60vw, 100vw" className="mx-auto max-w-[1300px] aspect-[7.2/5.4] md:aspect-[10.6/6.2]" />
      <div className="shell mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 still:hidden">
        <Button type="button" variant="ink" onClick={() => setPlaying(!playing)}>{playing ? 'Stop the count' : 'Start the count'}</Button>
        <p>
          <b className="text-lead">{count.toLocaleString('en-CA')}</b>
          {' at that rate since you got here'}
        </p>
      </div>
    </div>
  );
}
