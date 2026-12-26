'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { pageIdle } from '@/lib/page-idle';
import { cn } from '@/lib/utils';

/** `section` is the part of the home page that lights the link up while you scroll past it. */
const items = [
  { label: 'Work', href: '/work', section: 'work' },
  { label: 'Career', href: '/#career', section: 'career' },
  { label: 'About', href: '/about' },
  { label: 'Listening', href: '/#listening', section: 'listening' },
  { label: 'Contact', href: '/contact', section: 'contact' },
];

/** The section in view on the home page. Sections come in page order, so the last one passed wins. */
function useSection(active: boolean) {
  const [section, setSection] = useState<string>();
  useEffect(() => {
    if (!active) {
      return;
    }
    const mark = () => {
      const passed = [...document.querySelectorAll('main [data-nav]')].filter(el => el.getBoundingClientRect().top < innerHeight * 0.45);
      setSection(passed.at(-1)?.getAttribute('data-nav') ?? undefined);
    };
    mark();
    addEventListener('scroll', mark, { passive: true });
    return () => removeEventListener('scroll', mark);
  }, [active]);
  return active ? section : undefined;
}

/** True while the page moves down, so the bar does not cover the text. The pinned stages keep room for it, so it stays there. */
function useAway() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const mark = () => {
      const pinned = [...document.querySelectorAll<HTMLElement>('[data-stage]')].some(el => el.offsetHeight > 0 && Math.abs(el.getBoundingClientRect().top) < 1);
      if (pinned || scrollY < 80) {
        setAway(false);
      } else if (Math.abs(scrollY - last) > 4) {
        setAway(scrollY > last);
      }
      last = scrollY;
    };
    addEventListener('scroll', mark, { passive: true });
    return () => removeEventListener('scroll', mark);
  }, []);
  return away;
}

export default function Nav() {
  const pathname = usePathname();
  const home = pathname === '/';
  const section = useSection(home);
  const away = useAway();
  // The other pages load ahead only when this one is finished.
  const [idle, setIdle] = useState(false);
  useEffect(() => void pageIdle().then(() => setIdle(true)), []);
  const current = (item: typeof items[number]) => {
    if (home) {
      return item.section && item.section === section ? 'true' : undefined;
    }
    return pathname === item.href ? 'page' : pathname.startsWith(`${item.href}/`) ? 'true' : undefined;
  };

  return (
    <header>
      <nav
        aria-label="Main"
        className={cn(
          'on-dark ring-1 ring-white/30 fixed bottom-[max(10px,env(safe-area-inset-bottom))] right-1/2 z-50 translate-x-1/2 rounded-lg bg-ink px-1 text-base font-semibold transition-transform duration-300 has-[:focus-visible]:translate-y-0 md:bottom-auto md:right-[var(--gutter)] md:top-4 md:translate-x-0 md:px-2',
          away && 'translate-y-[calc(100%+40px)] md:translate-y-[calc(-100%-20px)]',
        )}
      >
        <ul className="flex">
          {items.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={idle ? undefined : false}
                aria-current={current(item)}
                className="flex min-h-12 items-center whitespace-nowrap px-[clamp(5px,1.7vw,12px)] hover:text-yellow focus-visible:outline-offset-[-6px] aria-[current]:text-yellow"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
