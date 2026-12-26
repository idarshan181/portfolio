import Link from 'next/link';
import { profile } from '@/resources/profile';

/** A d, and the same shape turned upside down for the p. */
const LETTER = 'M38 2h18v30L31 76.7A27 27 0 1 1 38 25.35zM38.5 50a11.5 11.5 0 1 0-23 0 11.5 11.5 0 1 0 23 0z';

/** My mark and my name, at the top left of every page. */
export default function Brand() {
  return (
    <Link href="/" prefetch={false} className="absolute left-[var(--gutter)] top-4 z-10 flex min-h-12 items-center gap-3 font-display text-xl font-black tracking-[-.02em] md:text-2xl">
      <svg viewBox="0 0 100 100" aria-hidden fill="currentColor" fillRule="evenodd" className="size-10 md:size-11">
        <path d={LETTER} />
        <path d={LETTER} transform="rotate(180 50 50)" />
      </svg>
      {profile.name}
    </Link>
  );
}
