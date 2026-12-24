// PROTOTYPE A: editorial minimal. Single column, serif, numbered lists, no cards or images.
import { Instrument_Sans, Newsreader } from 'next/font/google';
import Link from 'next/link';

import { draft } from './data';

const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], weight: ['400', '500'] });
const sans = Instrument_Sans({ subsets: ['latin'] });

export const name = 'Editorial minimal';

export default function VariantA() {
  return (
    <div className={`${sans.className} proto fixed inset-0 z-[60] text-base overflow-y-auto bg-[#f5f1ea] text-[#1c1a17]`}>
      <div className="mx-auto max-w-[680px] px-6 pb-32 pt-10">
        <header className="flex items-baseline justify-between border-b border-[#1c1a17]/15 pb-4 text-sm">
          <span className="font-medium">{draft.name}</span>
          <nav className="flex gap-5 text-[#1c1a17]/60">
            <Link href="/about" className="hover:text-[#1c1a17]">About</Link>
            <Link href="/projects" className="hover:text-[#1c1a17]">Work</Link>
            <Link href="/resume" className="hover:text-[#1c1a17]">Resume</Link>
            <Link href="/contact" className="hover:text-[#1c1a17]">Contact</Link>
          </nav>
        </header>

        <section className="pt-24">
          <p className="text-sm text-[#1c1a17]/55">
            Full-stack developer,
            {' '}
            {draft.location}
          </p>
          <h1 className={`${serif.className} mt-4 text-[2.6rem] leading-[1.12] tracking-[-0.01em] sm:text-5xl`}>
            I build the systems behind products: APIs, data pipelines, and the
            {' '}
            <em>interfaces people use every day.</em>
          </h1>
          <p className="mt-8 max-w-[52ch] text-[17px] leading-relaxed text-[#1c1a17]/75">
            Right now I&apos;m a full-stack developer at Focus FS and a part-time research assistant at
            Western University, working on a hand joint assessment platform. Before that, four years at
            PlayPower Labs building education software, including a pipeline that processed 13 million
            assessments in three days.
          </p>
          <p className="mt-6 text-[17px]">
            <a href={`mailto:${draft.email}`} className="underline decoration-[#b4441c] decoration-2 underline-offset-4 hover:text-[#b4441c]">
              {draft.email}
            </a>
          </p>
        </section>

        <section className="pt-24">
          <h2 className="text-xs uppercase tracking-[0.18em] text-[#1c1a17]/50">Selected work</h2>
          <ol className="mt-6">
            {draft.projects.map((p, i) => (
              <li key={p.id} className="group grid grid-cols-[2rem_1fr] gap-x-2 border-t border-[#1c1a17]/15 py-6">
                <span className={`${serif.className} text-[#1c1a17]/40`}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <a href={p.demo || p.github} className={`${serif.className} text-2xl group-hover:text-[#b4441c]`}>
                    {p.title.split(' - ')[0]}
                  </a>
                  <p className="mt-2 max-w-[58ch] leading-relaxed text-[#1c1a17]/70">{p.description}</p>
                  <p className="mt-3 text-sm text-[#1c1a17]/50">{p.tags.slice(0, 4).join(' · ')}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-20">
          <h2 className="text-xs uppercase tracking-[0.18em] text-[#1c1a17]/50">Experience</h2>
          <dl className="mt-6">
            {draft.experience.map(e => (
              <div key={e.role + e.timeframe} className="grid gap-1 border-t border-[#1c1a17]/15 py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="text-sm text-[#1c1a17]/50">{e.timeframe}</dt>
                <dd>
                  <span className="font-medium">{e.company}</span>
                  <span className="text-[#1c1a17]/60">
                    {' — '}
                    {e.role}
                  </span>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#1c1a17]/70">{e.achievements[0]}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="mt-24 flex gap-5 border-t border-[#1c1a17]/15 pt-5 text-sm text-[#1c1a17]/60">
          {draft.links.map(l => (
            <a key={l.label} href={l.href} className="hover:text-[#b4441c]">{l.label}</a>
          ))}
        </footer>
      </div>
    </div>
  );
}
