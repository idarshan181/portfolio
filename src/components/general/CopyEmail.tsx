'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { profile } from '@/resources/profile';

/** The address as a link, with a button that copies it. */
export default function CopyEmail({ className }: { className?: string }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [label, setLabel] = useState('Copy email');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel('Copied');
    } catch {
      if (linkRef.current) {
        getSelection()?.selectAllChildren(linkRef.current);
      }
      setLabel('Selected, copy it now');
    }
    setTimeout(() => setLabel('Copy email'), 2200);
  };

  return (
    <div className={cn('grid justify-items-start gap-3', className)}>
      <a ref={linkRef} href={`mailto:${profile.email}`} className="link inline-flex min-h-11 items-center whitespace-nowrap text-[clamp(1.0625rem,1.55vw,1.375rem)] font-bold">{profile.email}</a>
      <Button type="button" variant="ink" onClick={copy}><span aria-live="polite">{label}</span></Button>
    </div>
  );
}
