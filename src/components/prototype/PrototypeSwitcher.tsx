'use client';

// PROTOTYPE: throwaway variant switcher for the home redesign. Not for production.
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

type Variant = { key: string; name: string };

export function PrototypeSwitcher({ variants }: { variants: Variant[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = params.get('variant') ?? variants[0]!.key;
  const index = Math.max(0, variants.findIndex(v => v.key === current));

  const go = (step: number) => {
    const next = variants[(index + step + variants.length) % variants.length]!;
    router.replace(`${pathname}?variant=${next.key}`, { scroll: false });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [contenteditable]')) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        go(-1);
      }
      if (e.key === 'ArrowRight') {
        go(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full bg-fuchsia-600 p-1 font-mono text-xs text-white shadow-2xl ring-2 ring-white">
      <button type="button" aria-label="Previous variant" onClick={() => go(-1)} className="rounded-full px-3 py-1.5 hover:bg-white/20">←</button>
      <span className="px-2">
        {variants[index]!.key}
        {' '}
        (
        {variants[index]!.name}
        )
      </span>
      <button type="button" aria-label="Next variant" onClick={() => go(1)} className="rounded-full px-3 py-1.5 hover:bg-white/20">→</button>
    </div>
  );
}
