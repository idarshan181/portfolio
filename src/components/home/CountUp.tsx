'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

// Server HTML and screen readers get the final figure; only the visible digits count.
export default function CountUp({ value, prefix = '', suffix = '', duration = 1.8 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(value);

  useLayoutEffect(() => {
    if (reduceMotion) {
      setShown(value);
      return;
    }
    if (!inView) {
      setShown(0);
      return;
    }
    const controls = animate(0, value, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setShown });
    return () => controls.stop();
  }, [duration, inView, reduceMotion, value]);

  const format = (n: number) => `${prefix}${Math.round(n).toLocaleString('en-CA')}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
