'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { queue } from './queue-motion';

const busyText = (busy: number) => busy < 8 ? 'Quiet' : busy < 13 ? 'Normal' : 'Very busy';

/** A line of people behind one big search, and a switch that gives big searches their own line. Stands on ink. */
export default function Queue({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const line = useRef<ReturnType<typeof queue>>(undefined);
  const [split, setSplit] = useState(false);
  const id = useId();
  const [busy, setBusy] = useState(10);
  const [waiting, setWaiting] = useState<number>();

  useEffect(() => {
    const canvas = ref.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = queue(canvas);
    line.current = q;
    q.resize();
    // The line is already there when you arrive.
    q.skip(24);
    let frame = 0;
    let last = 0;
    let told = 0;
    const loop = (now: number) => {
      q.step(Math.min(0.05, (now - last) / 1000));
      last = now;
      q.draw();
      if (now - told > 300) {
        told = now;
        setWaiting(q.waiting());
      }
      frame = requestAnimationFrame(loop);
    };
    const show = () => {
      q.draw();
      setWaiting(q.waiting());
    };
    document.fonts.ready.then(show);
    const size = new ResizeObserver(() => {
      q.resize();
      q.draw();
    });
    size.observe(canvas);
    const screen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    screen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      screen.disconnect();
    };
  }, []);

  const flip = () => {
    const q = line.current;
    setSplit(!split);
    q?.split(!split);
    if (q && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      q.skip(24);
      q.draw();
      setWaiting(q.waiting());
    }
  };

  return (
    <div className={className}>
      <canvas ref={ref} role="img" aria-label={split ? 'Big searches have their own line, and everyone else walks straight through.' : 'One line of people. Someone with a cart full of boxes is at the front, and everyone else waits behind them.'} className="block h-[230px] w-full min-[700px]:[@media(min-height:600px)]:h-[400px] md:h-[clamp(400px,50svh,480px)]" />
      <div className="shell mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 md:mt-9">
        <button type="button" role="switch" aria-checked={split} onClick={flip} className="group flex min-h-14 items-center gap-4 text-left text-lead font-bold">
          <span aria-hidden className="h-[50px] w-[92px] shrink-0 rounded-lg bg-white/25 p-[5px] transition-colors group-aria-checked:bg-yellow">
            <span className={cn('block h-10 w-[42px] rounded-md bg-white transition-transform group-aria-checked:translate-x-10 group-aria-checked:bg-ink')} />
          </span>
          <span className="text-balance">Give big searches their own line</span>
        </button>
        <div className="grid w-full gap-1 md:w-[300px] still:hidden">
          <p className="flex justify-between gap-8 font-bold">
            <label htmlFor={id}>How busy is it?</label>
            <span aria-hidden>{busyText(busy)}</span>
          </p>
          <input
            id={id}
            type="range"
            min={4}
            max={18}
            value={busy}
            aria-valuetext={busyText(busy)}
            onChange={(e) => {
              setBusy(e.target.valueAsNumber);
              line.current?.busy(e.target.valueAsNumber / 10);
            }}
            className="slider"
          />
        </div>
        <p className="min-h-[1lh] text-title md:min-w-[11em] md:text-right font-bold">
          {waiting === undefined ? '' : waiting === 0 ? 'Nobody is waiting' : `${waiting} ${waiting === 1 ? 'person is' : 'people are'} waiting`}
        </p>
      </div>
      <p className="shell mt-6 text-white/75">
        <span className="block max-w-[44em]">In the software, the big searches run on separate services, so the core API stays free for everyone else. This is a drawing of the idea, not live data.</span>
      </p>
    </div>
  );
}
