// PROTOTYPE E: one sentence is the portfolio. Each underlined phrase is a radio; the stage shows the work behind it. CSS only, no client JS.

import type { ReactNode } from 'react';
import { Public_Sans } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';

import { draft } from './data';

const sans = Public_Sans({ subsets: ['latin'] });

export const name = 'One sentence';

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191c]';
const link = `inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] ${focus}`;

const project = (id: string) => draft.projects.find(p => p.id === id)!;

function Sheets() {
  return (
    <svg viewBox="0 0 500 330" className="w-full" role="img" aria-label="Fifty sheets of paper, one second of the pipeline's average output">
      {Array.from({ length: 50 }, (_, i) => (
        <g key={i} transform={`translate(${(i % 10) * 51} ${Math.floor(i / 10) * 67})`}>
          <rect width="41" height="56" fill="#fff" />
          <path d="M7 11h15M7 21h27M7 28h27M7 35h20M7 45h9" stroke="#17191c" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function Organizations() {
  return (
    <svg viewBox="0 0 500 262" className="w-full" role="img" aria-label="Fifty blocks of fifty dots: 2,500 users across 50 organizations">
      <defs>
        <pattern id="e-users" width="4" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3.5" r="1.35" fill="#17191c" />
        </pattern>
      </defs>
      {Array.from({ length: 50 }, (_, i) => (
        <g key={i} transform={`translate(${(i % 10) * 51} ${Math.floor(i / 10) * 54})`}>
          <rect width="41" height="46" fill="#fff" />
          <rect width="40" height="35" x="0.5" y="5.5" fill="url(#e-users)" />
        </g>
      ))}
    </svg>
  );
}

function FaceBlurDemo() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <input id="e-blur" type="checkbox" defaultChecked className="peer sr-only" />
      <label htmlFor="e-blur" className="absolute left-0 top-0 z-10 flex min-h-11 cursor-pointer items-center bg-[#17191c] px-4 text-sm font-medium text-white peer-checked:[&>.off]:hidden peer-[:not(:checked)]:[&>.on]:hidden peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#17191c]">
        <span className="on">Show the face</span>
        <span className="off">Blur the face</span>
      </label>
      <Image src="/images/avatar_main.webp" alt="Darshan Patel" width={580} height={580} className="w-full" />
      <div className="absolute left-[25%] top-[23%] hidden h-[56%] w-[47%] border-2 border-[#17191c] backdrop-blur-lg peer-checked:block" />
    </div>
  );
}

const screen = (src: string, alt: string, w: number, h: number) => (
  <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 54vw, 100vw" className="block h-auto w-full" />
);

type Work = {
  id: string;
  before: string;
  phrase: string;
  title: string;
  text: string;
  visual: ReactNode;
  bleed?: boolean;
  demo?: string;
  code?: string;
};

const work: Work[] = [
  {
    id: 'pipeline',
    before: 'I’ve built ',
    phrase: 'a pipeline for 13 million assessments',
    title: '13 million assessments in 3 days',
    text: 'A PDF processing pipeline at PlayPower Labs. It averaged about 50 assessments a second, so these 50 sheets are one second of the run.',
    visual: <Sheets />,
  },
  {
    id: 'portal',
    before: ', ',
    phrase: 'an admin portal for 50+ organizations',
    title: '2,500+ users, one admin portal',
    text: 'Built at PlayPower Labs to manage organizations and their users. Each block is an organization and each dot is a user, drawn as if they were evenly split.',
    visual: <Organizations />,
  },
  {
    id: 'linksnip',
    before: ', ',
    phrase: 'a URL shortener',
    title: 'LinkSnip',
    text: 'Shorten a URL, choose your own slug and see how the link performs. Next.js and PostgreSQL.',
    visual: screen(project('linksnip').image, 'LinkSnip home page with a form for shortening a URL', 3024, 1640),
    bleed: true,
    demo: project('linksnip').demo,
    code: project('linksnip').github,
  },
  {
    id: 'expense',
    before: ', ',
    phrase: 'an expense tracker',
    title: 'Expense Tracker MUN',
    text: 'Income, spending and categories on one dashboard. Next.js, Prisma and PostgreSQL.',
    visual: screen(project('expense-tracker-mun').image, 'Expense Tracker dashboard with balances, recent transactions and spending charts', 3024, 1954),
    bleed: true,
    demo: project('expense-tracker-mun').demo,
    code: project('expense-tracker-mun').github,
  },
  {
    id: 'tax',
    before: ', ',
    phrase: 'a search tool for Canadian tax law',
    title: 'Tax Scout',
    text: 'Ask a tax law question and get an answer drawn from retrieved documents. Weaviate handles retrieval and an LLM writes the answer.',
    visual: screen(project('cognitive-search-backend').image, 'Tax Scout home page: Simplifying Canadian Tax Law Search', 3024, 1646),
    bleed: true,
    demo: project('cognitive-search-backend').demo,
  },
  {
    id: 'faceblur',
    before: ' and ',
    phrase: 'a server that blurs faces in video',
    title: 'FaceBlur',
    text: 'A FastAPI server that finds and blurs faces in private video uploads, using OpenCV and YOLO. This is a browser sketch of the idea, tried on me.',
    visual: <FaceBlurDemo />,
    code: project('faceblur-server').github,
  },
];

const panelCss = work
  .map(w => `.e-open:has(#e-${w.id}:checked) [data-panel=${w.id}]{display:flex}`)
  .join('');

// Decimal years, read from src/resources/content.tsx. The axis runs 2016 to 2027.
const spans = [
  { org: 'Focus FS', role: 'Full-Stack Developer', dates: 'May 2025 to now', from: 2025.33, to: 2027, kind: 'now', text: 'Building web application features with product managers and designers.' },
  { org: 'Western University', role: 'Research Assistant, part-time', dates: 'June 2025 to now', from: 2025.42, to: 2027, kind: 'now', text: 'Machine learning and validation for a hand joint assessment platform.' },
  { org: 'Memorial University', role: 'MASc, Computer Engineering', dates: 'August 2023 to May 2025', from: 2023.58, to: 2025.33, kind: 'study', text: '' },
  { org: 'PlayPower Labs', role: 'Full-Stack Developer', dates: 'May 2020 to August 2023', from: 2020.33, to: 2023.58, kind: 'work', text: 'The PDF pipeline and admin portal above. Also turned textbooks into interactive PDFs, which raised usage by 80%.' },
  { org: 'PlayPower Labs', role: 'Front End Developer Intern', dates: 'May 2019 to May 2020', from: 2019.33, to: 2020.33, kind: 'work', text: 'Built a content management system with React, TypeScript and AWS.' },
  { org: 'Nirma University', role: 'BTech, Information Technology', dates: 'July 2016 to May 2020', from: 2016.5, to: 2020.33, kind: 'study', text: '' },
];
const pct = (year: number) => `${((year - 2016) / 11) * 100}%`;
const barStyle: Record<string, string> = {
  now: 'bg-[#f4d03f]',
  work: 'bg-[#17191c]',
  study: 'border-2 border-[#17191c]',
};

const index = [
  { id: 'linksnip', label: 'LinkSnip', stack: 'Next.js, TypeScript, PostgreSQL' },
  { id: 'expense-tracker-mun', label: 'Expense Tracker MUN', stack: 'Next.js, Prisma, PostgreSQL, NextAuth' },
  { id: 'cognitive-search-backend', label: 'Tax Scout', stack: 'Python, FastAPI, Weaviate, Docker' },
  { id: 'faceblur-server', label: 'FaceBlur', stack: 'Python, FastAPI, OpenCV, YOLO, Docker' },
];

export default function VariantE() {
  return (
    <div className={`${sans.className} proto fixed inset-0 z-[60] overflow-y-auto bg-white text-base text-[#17191c] [color-scheme:light]`}>
      <style>{panelCss}</style>

      <section className="e-open lg:grid lg:min-h-[max(100dvh,720px)] lg:grid-cols-[46%_54%]">
        <div className="flex flex-col px-5 pb-8 sm:px-10 lg:pb-24">
          <nav aria-label="Main" className="flex gap-6 py-3 font-medium lg:py-6">
            <Link href="/projects" className={link}>Projects</Link>
            <Link href="/about" className={link}>About</Link>
            <Link href="/resume" className={link}>Resume</Link>
            <Link href="/contact" className={link}>Contact</Link>
          </nav>

          <div className="mt-4 text-[1.625rem] font-semibold leading-[1.42] tracking-[-0.015em] lg:my-auto lg:text-[2.125rem]">
            <h1 className="inline">I’m Darshan Patel, a full-stack developer in St. John’s, Canada. </h1>
            <fieldset className="contents">
              <legend className="sr-only">Choose a piece of work to see it</legend>
              {work.map((w, i) => (
                <Fragment key={w.id}>
                  {w.before}
                  <label className="cursor-pointer box-decoration-clone px-0.5 underline decoration-[#d3aa00] decoration-[3px] underline-offset-[6px] hover:bg-[#fbeeb0] has-[:checked]:bg-[#f4d03f] has-[:checked]:no-underline has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#17191c]">
                    <input type="radio" name="e-work" id={`e-${w.id}`} defaultChecked={i === 0} className="sr-only" />
                    {w.phrase}
                  </label>
                </Fragment>
              ))}
              .
            </fieldset>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-0">
            <a href={`mailto:${draft.email}`} className={`inline-flex min-h-12 items-center bg-[#17191c] px-6 font-medium text-white hover:bg-[#3a3e44] ${focus}`}>Email me</a>
            <p className="text-[#565b62]">Pick any underlined phrase to see the work.</p>
          </div>
        </div>

        <div className="bg-[#f4d03f]">
          {work.map(w => (
            <article key={w.id} data-panel={w.id} className="hidden h-full min-h-[560px] flex-col justify-between gap-10 pt-8 lg:pt-20">
              <div className="px-5 sm:px-10 lg:px-14">
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] lg:text-[2.5rem] lg:leading-tight">{w.title}</h2>
                <p className="mt-3 max-w-[54ch] text-pretty text-lg leading-relaxed">{w.text}</p>
                {(w.demo || w.code) && (
                  <p className="mt-2 flex gap-6 font-medium">
                    {w.demo && <a href={w.demo} className={link}>Open the site</a>}
                    {w.code && <a href={w.code} className={link}>Read the code</a>}
                  </p>
                )}
              </div>
              <div className={w.bleed ? 'pl-5 sm:pl-10 lg:pl-14' : w.id === 'faceblur' ? 'px-5' : 'px-5 pb-10 sm:px-10 lg:px-14 lg:pb-24'}>{w.visual}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 lg:py-32">
        <h2 className="max-w-[22ch] text-4xl font-semibold leading-tight tracking-[-0.025em] lg:text-5xl lg:leading-[1.12]">Ten years of learning and shipping, to scale</h2>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[#565b62]">
          <span className="flex items-center gap-2">
            <span className="h-3 w-6 bg-[#f4d03f]" />
            Current work
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-6 bg-[#17191c]" />
            Past work
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-6 border-2 border-[#17191c]" />
            Study
          </span>
        </p>

        <div className="mt-14 hidden grid-cols-[38%_1fr] lg:grid" aria-hidden="true">
          <div className="relative col-start-2 h-8 text-sm tabular-nums text-[#565b62]">
            {[2016, 2018, 2020, 2022, 2024, 2026].map(y => (
              <span key={y} className="absolute" style={{ left: pct(y) }}>{y}</span>
            ))}
          </div>
        </div>
        <ol className="mt-12 space-y-10 lg:mt-2 lg:space-y-9">
          {spans.map(s => (
            <li key={s.org + s.from} className="lg:grid lg:grid-cols-[38%_1fr]">
              <div className="lg:pr-12">
                <h3 className="text-xl font-semibold">{s.org}</h3>
                <p>{s.role}</p>
                <p className="text-[#565b62]">{s.dates}</p>
              </div>
              <div className="mt-3 lg:mt-1">
                <div className="relative h-7 bg-[#f1f2f3] lg:h-9" aria-hidden="true">
                  <div className={`absolute inset-y-0 ${barStyle[s.kind]}`} style={{ left: pct(s.from), width: `${((s.to - s.from) / 11) * 100}%` }} />
                </div>
                {s.text && <p className="mt-3 max-w-[62ch] text-pretty leading-relaxed">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#f1f2f3] px-5 py-16 sm:px-10 lg:grid lg:grid-cols-[38%_1fr] lg:py-24">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.02em]">Project links</h2>
          <p className="mt-3 max-w-[34ch] leading-relaxed text-[#565b62]">Go straight to a running site or its source.</p>
        </div>
        <ul className="mt-10 space-y-8 lg:mt-0">
          {index.map((p) => {
            const { demo, github } = project(p.id);
            return (
              <li key={p.id} className="sm:flex sm:items-baseline sm:justify-between sm:gap-8">
                <div>
                  <h3 className="text-xl font-semibold">{p.label}</h3>
                  <p className="text-[#565b62]">{p.stack}</p>
                </div>
                <p className="flex gap-6 font-medium sm:w-32 sm:shrink-0">
                  {demo && <a href={demo} aria-label={`${p.label} site`} className={link}>Site</a>}
                  {github && <a href={github} aria-label={`${p.label} code`} className={link}>Code</a>}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="overflow-hidden bg-[#f4d03f] px-5 pt-16 sm:px-10 lg:grid lg:grid-cols-[1fr_460px] lg:gap-10 lg:pt-24">
        <div className="lg:pb-28">
          <h2 className="max-w-[16ch] text-4xl font-semibold leading-tight tracking-[-0.025em] lg:text-6xl lg:leading-[1.08]">Tell me what you’re trying to build.</h2>
          <a href={`mailto:${draft.email}`} className={`mt-8 inline-flex min-h-11 items-center text-lg font-medium underline underline-offset-4 hover:decoration-[3px] sm:text-2xl ${focus}`}>{draft.email}</a>
          <p className="mt-2">
            <Link href="/contact" className={link}>Or book a time to talk</Link>
          </p>
        </div>
        <Image src="/images/avatar_main.webp" alt="Darshan Patel in glasses and a blue jacket" width={580} height={580} className="mx-auto mt-8 w-full max-w-[340px] self-end lg:mt-0 lg:max-w-none" />
      </section>

      <footer className="flex flex-wrap gap-x-6 gap-y-1 px-5 pb-24 pt-6 sm:px-10">
        {draft.links.map(l => <a key={l.label} href={l.href} className={link}>{l.label}</a>)}
        <Link href="/dashboard" className={link}>What I’m listening to</Link>
      </footer>
    </div>
  );
}
