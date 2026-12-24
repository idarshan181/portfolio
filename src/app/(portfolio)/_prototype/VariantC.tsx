// PROTOTYPE C: bold personal. Oversized type, one loud accent, photo, big image-led project rows.
import { Bricolage_Grotesque } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';

import { draft } from './data';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['400', '600', '800'] });

export const name = 'Bold personal';

export default function VariantC() {
  return (
    <div className={`${display.className} proto fixed inset-0 z-[60] text-base overflow-y-auto bg-[#fafaf7] text-[#111]`}>
      <header className="flex items-center justify-between px-6 py-5 text-sm font-semibold sm:px-10">
        <span>DP</span>
        <nav className="flex gap-6">
          <Link href="/projects" className="hover:text-[#e8431f]">Work</Link>
          <Link href="/about" className="hover:text-[#e8431f]">About</Link>
          <Link href="/contact" className="rounded-full bg-[#111] px-4 py-1.5 text-white hover:bg-[#e8431f]">Say hi</Link>
        </nav>
      </header>

      <section className="grid gap-10 px-6 pb-20 pt-6 sm:px-10 md:grid-cols-[1fr_300px] md:items-end">
        <div>
          <h1 className="text-[17vw] font-extrabold leading-[0.82] tracking-[-0.045em] md:text-[11vw]">
            Darshan
            <br />
            <span className="text-[#e8431f]">Patel.</span>
          </h1>
          <p className="mt-10 max-w-[30ch] text-3xl font-semibold leading-tight sm:text-4xl">
            I make backends fast and frontends feel obvious.
          </p>
        </div>
        <div className="overflow-hidden rounded-[2rem] bg-[#e8431f]">
          <Image src="/images/avatar_main.webp" alt="Darshan Patel" width={300} height={340} className="aspect-[30/34] w-full object-cover object-top grayscale" priority />
        </div>
      </section>

      <section className="bg-[#111] px-6 py-16 text-white sm:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          {draft.proof.map(p => (
            <div key={p.figure}>
              <p className="text-7xl font-extrabold tracking-tight text-[#e8431f]">{p.figure}</p>
              <p className="mt-3 max-w-[28ch] text-lg text-white/70">{p.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[#e8431f]">Things I built</h2>
        <div className="mt-10 space-y-20">
          {draft.projects.map((p, i) => (
            <a key={p.id} href={p.demo || p.github} className={`group grid items-center gap-8 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="overflow-hidden rounded-2xl bg-[#ecebe6]">
                <Image src={p.image} alt="" width={800} height={500} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <div>
                <h3 className="text-4xl font-extrabold leading-none tracking-tight group-hover:text-[#e8431f]">{p.title.split(' - ')[0]}</h3>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-[#111]/70">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.slice(0, 4).map(t => (
                    <span key={t} className="rounded-full border border-[#111]/20 px-3 py-1 text-sm">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="bg-[#e8431f] px-6 pb-32 pt-16 text-[#111] sm:px-10">
        <p className="text-5xl font-extrabold tracking-tight sm:text-7xl">Let&apos;s build something.</p>
        <a href={`mailto:${draft.email}`} className="mt-6 inline-block text-xl font-semibold underline underline-offset-4">{draft.email}</a>
        <div className="mt-10 flex gap-6 font-semibold">
          {draft.links.map(l => <a key={l.label} href={l.href} className="hover:underline">{l.label}</a>)}
        </div>
      </footer>
    </div>
  );
}
