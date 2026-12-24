// PROTOTYPE D: a painted row, after the row houses of St. John's. Each front opens in place; no client JS (radios + :has).
import type { CSSProperties, ReactNode } from 'react';

import { Plus } from 'lucide-react';
import { Familjen_Grotesk } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';

import { draft } from './data';

const face = Familjen_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export const name = 'Painted row';

const css = `/* Hallmark · custom · idea: the portfolio is a street of painted fronts you open · posture: full palette · display: Familjen Grotesk */
.row-d {
  --fog: oklch(0.925 0.014 225); --ink: oklch(0.23 0.03 235); --ink-soft: oklch(0.41 0.03 235); --trim: oklch(0.99 0.003 225);
  --mustard: oklch(0.81 0.148 84); --blue: oklch(0.45 0.115 248); --red: oklch(0.49 0.165 27); --green: oklch(0.38 0.072 165); --pink: oklch(0.8 0.085 12);
  color-scheme: light; background: var(--fog); color: var(--ink); overflow-x: clip;
}
.row-d ::selection { background: var(--ink); color: var(--trim); }
.row-d :is(a, button):focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
.row-d h1, .row-d h2, .row-d h3 { text-wrap: balance; overflow-wrap: break-word; min-width: 0; }
.row-d .link { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.row-d .link:hover { text-decoration-thickness: 4px; }
.row-d .btn { display: inline-flex; min-height: 48px; align-items: center; padding: 0 22px; background: var(--ink); color: var(--trim); font-weight: 600; }
.row-d .btn:hover { background: var(--trim); color: var(--ink); }
.row-d .btn:active { transform: translateY(1px); }

.row-d .house { position: relative; background: var(--paint); color: var(--on); }
.row-d .house > input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.row-d .house:has(> input:focus-visible) { outline: 3px solid var(--ink); outline-offset: 3px; z-index: 1; }
.row-d .front { display: flex; align-items: center; gap: 16px; min-height: 76px; padding: 12px 20px; cursor: pointer; }
.row-d .front .pane { position: relative; flex: none; width: 44px; height: 52px; overflow: hidden; border: 3px solid var(--trim); background: var(--pane, var(--trim)); }
.row-d .front .sign { flex: 1; font-size: 22px; font-weight: 600; }
.row-d .front:hover .sign { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.row-d .room { display: none; }
.row-d .house > input:checked ~ .front { display: none; }
.row-d .house > input:checked ~ .room { display: flex; flex-direction: column; animation: row-d-in 260ms cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes row-d-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .row-d .room { animation: none !important; } }

@media (min-width: 1024px) {
  .row-d .street { display: flex; align-items: flex-end; height: clamp(600px, calc(100svh - 80px), 780px); }
  .row-d .house { flex: none; width: clamp(84px, 8.4vw, 116px); height: calc(100% - var(--step)); }
  .row-d .house:has(> input:checked) { flex: 1; min-width: 0; height: 100%; }
  .row-d .front { flex-direction: column; height: 100%; padding: 24px 0; gap: 24px; }
  .row-d .front .pane { width: 58px; height: 84px; border-width: 4px; }
  .row-d .front .sign { writing-mode: vertical-rl; font-size: 28px; letter-spacing: -0.01em; }
  .row-d .house > input:checked ~ .room { height: 100%; }
}

.row-d .years { display: grid; gap: 4px; }
.row-d .years > li { background: var(--paint); color: var(--on); padding: 18px 20px; min-height: calc(var(--months) * 5px); }
@media (min-width: 1024px) {
  .row-d .years { grid-template-columns: 12fr 39fr 21fr 19fr; gap: 0; align-items: end; }
  .row-d .years > li { min-width: 0; height: var(--tall); min-height: 0; }
}
`;

const paints = {
  mustard: { '--paint': 'var(--mustard)', '--on': 'var(--ink)' },
  blue: { '--paint': 'var(--blue)', '--on': 'var(--trim)' },
  red: { '--paint': 'var(--red)', '--on': 'var(--trim)' },
  green: { '--paint': 'var(--green)', '--on': 'var(--trim)' },
  pink: { '--paint': 'var(--pink)', '--on': 'var(--ink)' },
};
type Paint = keyof typeof paints;
const paint = (p: Paint, extra: Record<string, string | number> = {}) => ({ ...paints[p], ...extra }) as CSSProperties;

const work: { id: string; title: string; paint: Paint; step: string; line: string; stack: string; alt?: string; pos?: string }[] = [
  { id: 'linksnip', title: 'LinkSnip', paint: 'blue', step: '64px', line: 'A URL shortener with accounts, custom slugs and analytics for every link.', stack: 'Next.js, TypeScript and PostgreSQL', alt: 'LinkSnip home page with a field to paste a long URL', pos: '36% 20%' },
  { id: 'expense-tracker-mun', title: 'Expense Tracker', paint: 'red', step: '28px', line: 'Income, expenses and spending habits, sorted by category on one dashboard.', stack: 'Next.js, Prisma and PostgreSQL', alt: 'Expense Tracker dashboard with balances, transactions and charts', pos: '34% 82%' },
  { id: 'cognitive-search-backend', title: 'Tax Scout', paint: 'green', step: '92px', line: 'Ask a question about Canadian tax law. It finds the documents, then answers from them.', stack: 'Python, FastAPI, Weaviate and an LLM', alt: 'Tax Scout home page, titled Simplifying Canadian Tax Law Search', pos: '13% 0%' },
  { id: 'faceblur-server', title: 'FaceBlur', paint: 'pink', step: '48px', line: 'A private video server that finds faces in uploaded footage and blurs them.', stack: 'FastAPI, OpenCV and YOLO' },
];

// Widths are months, May 2019 to December 2026.
const years: { months: number; tall: string; paint: Paint; when: string; what: string; where: string; note?: string }[] = [
  { months: 12, tall: '190px', paint: 'pink', when: '2019', what: 'Front-end intern', where: 'PlayPower Labs' },
  { months: 39, tall: '270px', paint: 'mustard', when: '2020 to 2023', what: 'Full-stack developer', where: 'PlayPower Labs', note: 'Also mentored junior engineers and guided architecture decisions.' },
  { months: 21, tall: '220px', paint: 'green', when: '2023 to 2025', what: 'MASc, Computer Engineering', where: 'Memorial University' },
  { months: 19, tall: '300px', paint: 'blue', when: '2025 to now', what: 'Full-stack developer', where: 'Focus FS, plus part-time research at Western University' },
];

function Blurred() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--fog)]">
      <div className="absolute bottom-0 left-1/2 aspect-square h-full -translate-x-1/2">
        <Image src="/images/avatar_main.webp" alt="Darshan's portrait with the face blurred out" fill sizes="400px" className="object-cover" />
        <div className="absolute left-[26%] top-[19%] h-[56%] w-[47%] border-[3px] border-[var(--ink)] backdrop-blur-[14px]" />
      </div>
    </div>
  );
}

function House({ id, title, paint: p, step, open, pane, children }: { id: string; title: string; paint: Paint; step: string; open?: boolean; pane: ReactNode; children: ReactNode }) {
  return (
    <article className="house" style={paint(p, { '--step': step })}>
      <input type="radio" name="house" id={`house-${id}`} aria-label={`Open ${title}`} defaultChecked={open} />
      <label htmlFor={`house-${id}`} className="front">
        <span className="pane" aria-hidden>{pane}</span>
        <span className="sign">{title}</span>
        <Plus aria-hidden size={24} strokeWidth={2} />
      </label>
      <div className="room">{children}</div>
    </article>
  );
}

export default function VariantD() {
  return (
    <div className={`${face.className} row-d proto fixed inset-0 z-[60] overflow-y-auto text-base`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="mx-auto flex min-h-20 max-w-[1360px] flex-wrap items-center justify-between gap-x-8 px-5 py-3 lg:px-8">
        <span className="text-xl font-bold">{draft.name}</span>
        <nav aria-label="Main" className="-mx-2 flex text-[17px] font-medium">
          {['About', 'Projects', 'Resume', 'Contact'].map(l => (
            <Link key={l} href={`/${l.toLowerCase()}`} className="px-2 py-2.5 underline-offset-4 hover:underline sm:px-3">{l}</Link>
          ))}
        </nav>
      </header>

      <main>
        <section aria-label="Introduction and projects" className="street mx-auto max-w-[1360px] lg:px-8">
          <House
            id="darshan"
            title="Darshan"
            paint="mustard"
            step="12px"
            open
            pane={<Image src="/images/avatar_main.webp" alt="" fill sizes="120px" className="scale-[1.7] object-cover" />}
          >
            <div className="relative flex h-full flex-col overflow-hidden px-5 pt-8 lg:p-12">
              <h1 className="relative z-10 max-w-[11ch] text-[clamp(2.9rem,6vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.035em]">
                I build the systems behind products.
              </h1>
              <p className="relative z-10 mt-6 max-w-[27ch] text-xl leading-snug">
                Full-stack developer in St. John&apos;s, working at Focus FS.
              </p>
              <div className="relative z-10 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`mailto:${draft.email}`} className="btn">Email me</a>
                <Link href="/resume" className="link py-3 font-semibold">Read my resume</Link>
              </div>
              <Image
                src="/images/avatar_main.webp"
                alt="Darshan Patel"
                width={580}
                height={580}
                priority
                className="-mt-6 ml-auto w-[88%] max-w-[380px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[68%] lg:max-w-[540px]"
              />
            </div>
          </House>

          {work.map((w) => {
            const p = draft.projects.find(x => x.id === w.id)!;
            const shot = w.alt ? p.image : null;
            return (
              <House
                key={w.id}
                id={w.id}
                title={w.title}
                paint={w.paint}
                step={w.step}
                pane={shot
                  ? <Image src={shot} alt="" fill sizes="600px" className="object-cover" style={{ objectPosition: w.pos }} />
                  : <Blurred />}
              >
                <div className="flex h-full flex-col px-5 pt-8 lg:px-12 lg:pt-10">
                  <h2 className="text-[clamp(2.6rem,5vw,4.25rem)] font-bold leading-none tracking-[-0.03em]">{w.title}</h2>
                  <div className="mt-5 grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,1fr)_auto]">
                    <div>
                      <p className="max-w-[44ch] text-xl leading-snug">{w.line}</p>
                      <p className="mt-2">{`Built with ${w.stack}.`}</p>
                    </div>
                    <div className="flex gap-6 self-end font-semibold">
                      {p.demo && <a href={p.demo} className="link py-2">Visit the site</a>}
                      {p.github && <a href={p.github} className="link py-2">Read the code</a>}
                    </div>
                  </div>
                  <div className="relative mt-8 aspect-[1.6] w-full overflow-hidden border-[6px] border-b-0 border-[var(--trim)] lg:aspect-auto lg:min-h-0 lg:flex-1">
                    {shot
                      ? <Image src={shot} alt={w.alt!} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover object-left-top" />
                      : <Blurred />}
                  </div>
                </div>
              </House>
            );
          })}
        </section>

        <section className="bg-[var(--ink)] text-[var(--trim)]">
          <div className="mx-auto max-w-[1360px] px-5 py-20 lg:px-8 lg:py-32">
            <h2 className="max-w-[24ch] text-[clamp(2.75rem,7.4vw,6rem)] font-bold leading-[0.98] tracking-[-0.035em]">
              13 million assessments, processed in three days.
            </h2>
            <div className="mt-10 grid gap-x-16 gap-y-8 text-xl leading-snug lg:mt-16 lg:grid-cols-[5fr_4fr_4fr]">
              <p className="max-w-[34ch]">That was a PDF pipeline I built at PlayPower Labs, where I spent about four years on education software.</p>
              <p className="max-w-[30ch]">I also built the admin portal there. More than 2,500 people across 50+ organizations used it.</p>
              <p className="max-w-[30ch]">And I turned printed textbooks into interactive PDFs. Usage went up 80%.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1360px] px-5 pt-20 lg:px-8 lg:pt-28">
          <h2 className="max-w-[20ch] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.025em]">
            From intern to full-stack, with a master&apos;s in between
          </h2>
          <ol className="years mt-10 lg:mt-4">
            {years.map(y => (
              <li key={y.when} style={paint(y.paint, { '--months': y.months, '--tall': y.tall })}>
                <p className="font-medium">{y.when}</p>
                <h3 className="mt-2 text-xl font-bold leading-tight lg:text-[22px]">{y.what}</h3>
                <p className="mt-1.5 leading-snug">{y.where}</p>
                {y.note && <p className="mt-4 max-w-[34ch] leading-snug">{y.note}</p>}
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="bg-[var(--red)] text-[var(--trim)]">
        <div className="mx-auto max-w-[1360px] px-5 pb-28 pt-20 lg:px-8 lg:pt-28">
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-[-0.035em]">Write, or book a call.</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
            <a href={`mailto:${draft.email}`} className="link break-all py-2 text-[clamp(1.25rem,2.6vw,2rem)] font-medium">{draft.email}</a>
            <Link href="/contact" className="btn">Book a call</Link>
          </div>
          <div className="mt-20 flex flex-wrap justify-between gap-x-10 gap-y-4 text-[17px]">
            <p>
              St. John&apos;s, Newfoundland.
              {' '}
              <Link href="/dashboard" className="link inline-block py-2">See what I&apos;m listening to</Link>
            </p>
            <div className="flex gap-6">
              {draft.links.map(l => <a key={l.label} href={l.href} className="py-2 underline-offset-4 hover:underline">{l.label}</a>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
