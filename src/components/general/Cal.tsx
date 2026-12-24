'use client';

import CalEmbed, { getCalApi } from '@calcom/embed-react';
import { useInView } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const NAMESPACE = '30min';
const CAL_LINK = 'idarshan18/30min';
const SLOW_AFTER_MS = 15_000;

const calLink = (
  <a href={`https://cal.com/${CAL_LINK}`} target="_blank" rel="noopener noreferrer" className="rounded-sm text-foreground underline underline-offset-4">Open the calendar on cal.com</a>
);

// The site tokens from globals.css, for the page inside the Cal.com iframe.
const cssVarsPerTheme = {
  light: {
    'cal-brand': '#ff4d1a',
    'cal-brand-emphasis': '#ff6a3d',
    'cal-brand-text': '#07080d',
    'cal-bg': '#ffffff',
    'cal-bg-muted': '#ffffff',
    'cal-bg-subtle': '#eceff4',
    'cal-bg-emphasis': '#eceff4',
    'cal-text': '#4b5565',
    'cal-text-emphasis': '#111827',
    'cal-text-subtle': '#4b5565',
    'cal-text-muted': '#666f82',
    'cal-border': '#dcdfe5',
    'cal-border-subtle': '#e7e9ed',
    'cal-border-booker': 'transparent',
  },
  dark: {
    'cal-brand': '#ff4d1a',
    'cal-brand-emphasis': '#ff6a3d',
    'cal-brand-text': '#07080d',
    'cal-bg': '#11141c',
    'cal-bg-muted': '#11141c',
    'cal-bg-subtle': '#1a1e28',
    'cal-bg-emphasis': '#1a1e28',
    'cal-text': '#a3a9b8',
    'cal-text-emphasis': '#eef0f5',
    'cal-text-subtle': '#a3a9b8',
    'cal-text-muted': '#7a8296',
    'cal-border': '#30343f',
    'cal-border-subtle': '#22252e',
    'cal-border-booker': 'transparent',
  },
};

/** Inline Cal.com calendar. Loads when it is near the viewport. Always pair it with a plain link to cal.com. */
export default function Cal({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '200px' });
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === 'light' ? 'light' : 'dark';
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    if (!near) {
      return;
    }
    let active = true;
    const slow = setTimeout(() => setStatus(now => now === 'loading' ? 'failed' : now), SLOW_AFTER_MS);
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (!active) {
        return;
      }
      cal('on', { action: 'linkReady', callback: () => active && setStatus('ready') });
      cal('on', { action: 'linkFailed', callback: () => active && setStatus('failed') });
    });
    return () => {
      active = false;
      clearTimeout(slow);
    };
  }, [near]);

  useEffect(() => {
    if (near) {
      getCalApi({ namespace: NAMESPACE }).then(cal => cal('ui', { theme, cssVarsPerTheme, layout: 'month_view' }));
    }
  }, [near, theme]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden rounded-2xl border bg-card', status !== 'failed' && 'min-h-[560px] [@media(scripting:none)]:min-h-0', className)}>
      <noscript>
        <p className="p-6 text-[15px] text-muted-foreground">
          The calendar needs JavaScript.
          {' '}
          {calLink}
        </p>
      </noscript>
      {near && status !== 'ready' && (
        <p role="status" className={cn('p-6 text-[15px] text-muted-foreground', status === 'loading' && 'absolute inset-x-0 top-0')}>
          {status === 'loading'
            ? 'Loading the calendar…'
            : (
                <>
                  The calendar did not load here.
                  {' '}
                  {calLink}
                </>
              )}
        </p>
      )}
      {near && (
        // The iframe keeps the theme it was opened with, so a theme change opens it again.
        <CalEmbed
          key={theme}
          namespace={NAMESPACE}
          calLink={CAL_LINK}
          config={{ layout: 'month_view', theme }}
          className={cn('w-full', status === 'loading' && 'invisible', status === 'failed' && 'hidden')}
        />
      )}
    </div>
  );
}
