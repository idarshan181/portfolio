'use client';
// PROTOTYPE G: "Telemetry". Ink + infrared, 3D pipeline hero, every number carries its source.
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { draft } from './data';

const PipelineScene = dynamic(() => import('./PipelineScene'), { ssr: false });

export const name = 'Telemetry';

const proof = [
  { value: 13_000_000, show: (n: number) => `${(n / 1e6).toFixed(n >= 13e6 ? 0 : 1)}M`, label: 'documents processed in 3 days', src: 'Document processing pipeline' },
  { value: 30_000, show: (n: number) => `${Math.round(n).toLocaleString()}`, label: 'concurrent scans at peak', src: 'Same pipeline, live traffic' },
  { value: 70, show: (n: number) => `${Math.round(n)}+`, label: 'organizations on platforms I built or lead', src: 'Multi-tenant SaaS, combined' },
  { value: 30, show: (n: number) => `~${Math.round(n)}%`, label: 'cut in cloud cost, and again in CI build time', src: 'Infrastructure and build pipeline work' },
];

const roles = [
  { when: 'Sep 2026 – now', what: 'Head of Technology', where: 'Focus FS', live: true },
  { when: 'Jun 2025 – now', what: 'Research assistant, hand joint assessment', where: 'Western University', live: true },
  { when: 'Certified', what: 'AWS Cloud Practitioner', where: 'Amazon Web Services', live: false },
];

function useCount(target: number, ms: number, run: boolean) {
  const [n, setN] = useState(run ? 0 : target);
  useEffect(() => {
    if (!run) {
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / ms, 1);
      setN(target * (1 - (1 - p) ** 3));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, run]);
  return n;
}

function Proof({ p, run }: { p: (typeof proof)[number]; run: boolean }) {
  const n = useCount(p.value, 1800, run);
  return (
    <div className="border-t border-white/10 pt-4">
      <p className="font-mono text-4xl tabular-nums text-[#eef0f5] md:text-5xl">{p.show(n)}</p>
      <p className="mt-2 text-[15px] text-[#a3a9b8]">{p.label}</p>
      <p className="mt-1 font-mono text-xs text-[#7a8296]">{p.src}</p>
    </div>
  );
}

export default function VariantG() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  const sheets = useCount(13_000_000, 4200, !still);

  return (
    <div className="proto fixed inset-0 z-[60] overflow-y-auto bg-[#07080d] font-[family-name:var(--font-geist-sans)] text-base text-[#eef0f5] antialiased">
      <header className="sticky top-0 z-10 border-b border-white/[0.06] bg-[#07080d]/90">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-6 md:px-10">
          <span className="text-[15px] font-medium">Darshan Patel</span>
          <nav className="flex items-center gap-6 text-sm text-[#a3a9b8]">
            <Link href="/projects" className="hover:text-[#eef0f5]">Work</Link>
            <Link href="/about" className="hidden hover:text-[#eef0f5] sm:inline">About</Link>
            <Link href="/dashboard" className="hidden hover:text-[#eef0f5] sm:inline">Now</Link>
            <Link href="/contact" className="rounded-lg bg-[#eef0f5] px-3.5 py-1.5 font-medium text-[#07080d] hover:bg-white">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-56px)] max-w-[1280px] items-center px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:px-10">
        <div className="relative z-10 py-16">
          <div className="flex items-center gap-4">
            <Image src="/images/avatar_main.webp" alt="Darshan Patel" width={128} height={128} priority className="size-16 rounded-full bg-[#1a1e28] object-cover object-top ring-1 ring-white/10" />
            <div>
              <p className="text-[15px] font-medium">Darshan Patel</p>
              <p className="mt-0.5 font-mono text-xs text-[#7a8296]">Head of Technology, Focus FS · St. John&apos;s</p>
            </div>
          </div>
          <h1 className="mt-5 max-w-[15ch] text-5xl font-medium leading-[1.04] tracking-[-0.03em] md:text-[64px]">
            I lead the platform and still build the hard parts
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-[1.6] text-[#a3a9b8]">
            Architecture, delivery and the team behind a multi-tenant platform for 20+ organizations. Before that, a pipeline that processed 13 million documents in 3 days.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/projects" className="rounded-lg bg-[#ff4d1a] px-5 py-3 text-[15px] font-medium text-[#07080d] hover:bg-[#ff6a3d]">See the work</Link>
            <Link href="/about" className="rounded-lg border border-white/10 px-5 py-3 text-[15px] text-[#eef0f5] hover:bg-white/[0.04]">About me</Link>
          </div>
        </div>
        <div className="relative h-[420px] md:h-[640px]">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"><PipelineScene still={still} /></div>
          <div className="pointer-events-none absolute bottom-6 right-0 text-right">
            <p className="font-mono text-3xl tabular-nums text-[#eef0f5]">{Math.round(sheets).toLocaleString()}</p>
            <p className="mt-1 font-mono text-xs text-[#7a8296]">documents through the pipeline · 3 days</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10">
        <h2 className="text-sm text-[#7a8296]">Measured results</h2>
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map(p => <Proof key={p.label} p={p} run={!still} />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-3xl font-medium tracking-[-0.02em]">Case studies</h2>
          <Link href="/projects" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5]">All work</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-[3fr_2fr]">
          {draft.projects.slice(0, 2).map((p, i) => (
            <a key={p.id} href={p.demo || p.github} className={`group rounded-2xl border border-white/[0.08] bg-[#11141c] p-3 hover:border-white/20 ${i === 1 ? 'md:mt-16' : ''}`}>
              <div className="overflow-hidden rounded-xl bg-[#1a1e28]">
                <Image src={p.image} alt="" width={900} height={560} className="aspect-[16/10] w-full object-cover object-top" />
              </div>
              <div className="px-2 pb-2 pt-5">
                <h3 className="text-xl font-medium">{p.title.split(' - ')[0]}</h3>
                <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-[#a3a9b8]">{p.description}</p>
                <p className="mt-4 font-mono text-xs text-[#7a8296]">{p.tags.slice(0, 4).join(' · ')}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-12 px-6 py-24 md:grid-cols-[1fr_1fr] md:px-10">
        <div>
          <h2 className="text-3xl font-medium tracking-[-0.02em]">Now</h2>
          <ul className="mt-8 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {roles.map(r => (
              <li key={r.where} className="grid grid-cols-[16px_1fr_auto] items-baseline gap-3 py-4">
                <span className={`size-2 rounded-full ${r.live ? 'bg-[#4cc38a]' : 'bg-white/15'}`} aria-hidden />
                <span>
                  {r.what}
                  {' '}
                  <span className="text-[#7a8296]">
                    ·
                    {r.where}
                  </span>
                </span>
                <span className="font-mono text-xs text-[#7a8296]">{r.when}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6">
          <p className="flex items-center gap-2 font-mono text-xs text-[#7a8296]">
            <span className="size-2 rounded-full bg-[#4cc38a]" aria-hidden />
            Live from Spotify
          </p>
          <p className="mt-6 text-lg">Now playing appears here</p>
          <p className="mt-1 text-sm text-[#a3a9b8]">Wired to the existing Spotify integration in the real build</p>
        </div>
      </section>

      <footer className="mx-auto max-w-[1280px] px-6 pb-32 pt-24 md:px-10">
        <h2 className="max-w-[18ch] text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">Have a system that needs to hold up?</h2>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/contact" className="rounded-lg bg-[#ff4d1a] px-5 py-3 text-[15px] font-medium text-[#07080d] hover:bg-[#ff6a3d]">Book a call</Link>
          <a href={`mailto:${draft.email}`} className="text-[15px] text-[#a3a9b8] hover:text-[#eef0f5]">{draft.email}</a>
        </div>
      </footer>
    </div>
  );
}
