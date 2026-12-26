import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

/** Turns true once, when the element comes within `margin` of the screen. */
export function useNear(ref: RefObject<Element | null>, margin = '600px') {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near || !ref.current) {
      return;
    }
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: `${margin} 0px` });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, ref, margin]);
  return near;
}
