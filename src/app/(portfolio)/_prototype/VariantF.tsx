// PROTOTYPE F: answer sheet. One second of the 13M-assessment pipeline drawn at true scale; a filled bubble marks what is selected or current.
import { Public_Sans } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';

import { draft } from './data';

const sans = Public_Sans({ subsets: ['latin'] });

export const name = 'Answer sheet';

const gutter = 'px-5 sm:px-10 xl:px-[max(40px,calc((100vw-1280px)/2))]';
const focus = 'rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14694c]';
const textLink = `${focus} underline decoration-[#17201c]/30 underline-offset-4 transition-colors duration-150 hover:text-[#14694c] hover:decoration-[#14694c]`;
const solid = 'inline-flex h-12 items-center rounded-lg bg-[#17201c] px-5 font-medium text-white transition-colors duration-150 hover:bg-[#14694c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14694c]';

// 13,000,000 / (3 * 86,400 s) = 50.2, so 50 sheets is the average for one second.
const SHEETS = Array.from({ length: 50 }, (_, i) => i);
const ROWS = Array.from({ length: 9 }, (_, i) => i);
const COLUMNS = [8, 34];

const bubbles = COLUMNS.flatMap(x => ROWS.flatMap(r => [0, 1, 2, 3].map(c => `M${x + c * 5} ${27 + r * 5.6}h0`))).join('');

function marks(sheet: number) {
  return COLUMNS.flatMap((x, col) => ROWS.map((r) => {
    const choice = ((sheet + 1) * 7919 + (r + 1) * 104729 + col * 1299709) * (sheet + r + 3) % 101 % 4;
    return `M${x + choice * 5} ${27 + r * 5.6}h0`;
  })).join('');
}

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Listening', href: '/dashboard' },
];

const work = [
  { id: 'faceblur-server', key: 'A', title: 'FaceBlur', short: 'Blurs faces in private video', detail: 'A FastAPI server for private video uploads. It finds and blurs faces, and detects hand landmarks, using OpenCV and YOLO.' },
  { id: 'cognitive-search-backend', key: 'B', title: 'Tax Scout', short: 'Answers Canadian tax law questions', detail: 'Retrieval-augmented search over Canadian tax law. Weaviate finds the relevant documents and an LLM answers from them.' },
  { id: 'linksnip', key: 'C', title: 'LinkSnip', short: 'Shortens and tracks links', detail: 'A URL shortener with accounts and link analytics, built on Next.js and PostgreSQL.' },
  { id: 'expense-tracker-mun', key: 'D', title: 'Expense Tracker MUN', short: 'Sorts income and spending', detail: 'Tracks income and expenses by category. Built with Next.js, Prisma and PostgreSQL.' },
].map((w) => {
  const source = draft.projects.find(p => p.id === w.id);
  return { ...w, image: source?.image ?? '', demo: source?.demo, github: source?.github };
});

// Literal class names so Tailwind can see them.
const showWhen: Record<string, string> = {
  A: 'group-has-[#pick-A:checked]/work:block',
  B: 'group-has-[#pick-B:checked]/work:block',
  C: 'group-has-[#pick-C:checked]/work:block',
  D: 'group-has-[#pick-D:checked]/work:block',
};

const jobs = [
  { org: 'Focus FS', role: 'Full-Stack Developer', time: 'May 2025 to now', current: true, facts: ['Design and build features for web applications, working with product managers and designers.'] },
  { org: 'Western University', role: 'Research Assistant, part-time', time: 'June 2025 to now', current: true, facts: ['Help develop a hand joint assessment platform with machine learning, and validate how accurate it is.'] },
  { org: 'Memorial University', role: 'MASc, Computer Engineering', time: 'August 2023 to May 2025', current: false, facts: [] },
  { org: 'PlayPower Labs', role: 'Full-Stack Developer', time: 'May 2020 to August 2023', current: false, facts: [
    'Built the PDF pipeline that processed 13 million assessments in 3 days.',
    'Built an admin portal for 2,500+ users across 50+ organizations.',
    'Turned textbooks into interactive PDFs, which raised usage by 80%.',
  ] },
];

const HAND: [number, number][] = [
  [640, 462],
  [592, 436],
  [556, 394],
  [532, 352],
  [514, 312],
  [602, 326],
  [590, 262],
  [584, 218],
  [580, 180],
  [640, 318],
  [640, 246],
  [640, 198],
  [640, 156],
  [677, 328],
  [689, 262],
  [696, 218],
  [701, 180],
  [711, 350],
  [733, 300],
  [745, 266],
  [755, 234],
];
const line = (ids: number[]) => `M${ids.map(i => HAND[i]?.join(' ')).join('L')}`;
const fingers = [[0, 1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]].map(line).join('');
const palm = `${line([0, 5, 9, 13, 17])}Z`;

function FaceBlurFrame() {
  return (
    <svg viewBox="0 66 800 434" className="block w-full" role="img" aria-label="Illustration of a video frame. Darshan’s face is pixelated inside a box, and the joints of a raised hand are marked with connected points.">
      <rect y="66" width="800" height="434" fill="#c9d3cd" />
      <image href="/images/avatar_main.webp" x="40" y="0" width="500" height="500" />
      <clipPath id="f-face"><rect x="170" y="98" width="228" height="280" /></clipPath>
      <g clipPath="url(#f-face)">
        <rect x="170" y="98" width="228" height="280" fill="#c9d3cd" />
        <image href="/_next/image?url=%2Fimages%2Favatar_main.webp&w=16&q=75" x="40" y="0" width="500" height="500" style={{ imageRendering: 'pixelated' }} />
      </g>
      <g fill="none" stroke="#7f958a" strokeLinecap="round" strokeLinejoin="round">
        <path d="M642 455V540" strokeWidth="84" />
        <path d={palm} fill="#7f958a" strokeWidth="42" />
        <path d={fingers} strokeWidth="34" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round">
        <path d={palm} />
        <path d={fingers} />
      </g>
      {HAND.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="#0f5540" stroke="#fff" strokeWidth="2" />)}
      <g fill="none" stroke="#f2d94e" strokeWidth="3">
        <rect x="170" y="98" width="228" height="280" />
        <rect x="484" y="128" width="298" height="358" />
      </g>
      <g fill="#f2d94e" className="hidden sm:block">
        <rect x="168.5" y="378" width="104" height="28" />
        <rect x="482.5" y="100" width="132" height="28" />
      </g>
      <g fill="#17201c" fontSize="15" fontWeight="500" className="hidden sm:block">
        <text x="179" y="397">Face blurred</text>
        <text x="493" y="119">Hand landmarks</text>
      </g>
    </svg>
  );
}

export default function VariantF() {
  return (
    <div className={`${sans.className} proto fixed inset-0 z-[60] overflow-y-auto bg-[#f4f6f4] text-base text-[#17201c] [color-scheme:light]`}>
      <style>
        {`@keyframes f-sheet { from { opacity: 0 } }
        .f-sheet { animation: f-sheet 160ms cubic-bezier(.22,1,.36,1) backwards }
        @media (prefers-reduced-motion: reduce) { .f-sheet { animation: none } }`}
      </style>

      <header className={`${gutter} relative flex h-[72px] items-center justify-between`}>
        <Link href="/" className={`${focus} text-lg font-semibold`}>Darshan Patel</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
          {navLinks.map(l => <Link key={l.href} href={l.href} className={`${focus} transition-colors duration-150 hover:text-[#14694c]`}>{l.label}</Link>)}
          <Link href="/contact" className={`${focus} font-medium text-[#14694c] underline decoration-[#14694c]/40 underline-offset-4 transition-colors duration-150 hover:decoration-[#14694c]`}>Book a call</Link>
        </nav>
        <details className="md:hidden">
          <summary className={`${focus} flex h-11 cursor-pointer list-none items-center px-2 font-medium [&::-webkit-details-marker]:hidden`}>Menu</summary>
          <nav aria-label="Mobile" className="absolute inset-x-5 top-16 z-10 rounded-xl border border-[#17201c]/10 bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
            {[...navLinks, { label: 'Book a call', href: '/contact' }].map(l => <Link key={l.href} href={l.href} className={`${focus} flex h-11 items-center px-3 hover:bg-[#f4f6f4]`}>{l.label}</Link>)}
          </nav>
        </details>
      </header>

      <main>
        <section className="grid lg:min-h-[min(calc(100dvh-72px),760px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="flex flex-col justify-center px-5 pb-12 pt-10 sm:px-10 lg:py-16 lg:pr-12 xl:pl-[max(40px,calc((100vw-1280px)/2))]">
            <h1 className="text-[44px] font-medium leading-[1.04] tracking-[-0.025em] sm:text-[64px]">
              13 million assessments in 3&nbsp;days
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-7 text-[#4a5650]">
              I’m Darshan, a full-stack developer in St. John’s, Newfoundland. I built the pipeline that did that at PlayPower Labs. Now I build web applications at Focus FS and research software for assessing hand joints at Western University.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="#work" className={solid}>See my projects</a>
              <a href={`mailto:${draft.email}`} className={`${textLink} font-medium`}>Email me</a>
            </div>
          </div>

          <figure className="flex flex-col justify-center bg-[#14694c] px-5 py-8 sm:px-10 lg:py-10 xl:pr-[max(40px,calc((100vw-1280px)/2))]">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <symbol id="f-form" viewBox="0 0 60 80">
                <rect width="60" height="80" rx="1.5" fill="#fff" />
                <path d="M6 7h20M6 12h14" stroke="#14694c" strokeWidth="1.6" />
                <path d="M6 18.500h48" stroke="#14694c" strokeOpacity=".35" strokeWidth=".6" />
                <path d="M40 6v7M42 6v7M45 6v7M46.500 6v7M49 6v7M52 6v7M53.500 6v7" stroke="#17201c" strokeWidth=".9" />
                <path d={bubbles} stroke="#14694c" strokeOpacity=".3" strokeWidth="3.4" strokeLinecap="round" />
                <path d={bubbles} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
              </symbol>
            </svg>
            <div role="img" aria-label="50 filled-in answer sheets in a grid" className="grid grid-cols-10 gap-1.5 sm:gap-2.5">
              {SHEETS.map(i => (
                <svg key={i} viewBox="0 0 60 80" className="f-sheet block w-full" style={{ animationDelay: `${i * 20}ms` }}>
                  <use href="#f-form" />
                  <path d={marks(i)} stroke="#17201c" strokeWidth="3.6" strokeLinecap="round" />
                </svg>
              ))}
            </div>
            <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[15px] leading-6 text-white">
              <span className="font-medium">This is one second of it</span>
              <span className="text-white/80">50 a second on average, day and night. Sheets are illustrative.</span>
            </figcaption>
          </figure>
        </section>

        <section id="work" className={`${gutter} group/work scroll-mt-4 py-20 lg:py-28`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <fieldset className="min-w-0">
              <legend className="mb-6"><h2 className="text-[32px] font-medium leading-tight tracking-[-0.01em]">Pick a project</h2></legend>
              {work.map((w, i) => (
                <label key={w.key} htmlFor={`pick-${w.key}`} className="group/row flex cursor-pointer touch-manipulation items-start gap-4 border-t border-[#17201c]/10 py-4 last:border-b">
                  <input id={`pick-${w.key}`} type="radio" name="project" defaultChecked={i === 0} className="peer sr-only" />
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] border-[#14694c] text-sm font-medium text-[#14694c] transition-colors duration-150 group-hover/row:bg-[#14694c]/10 peer-checked:border-[#17201c] peer-checked:bg-[#17201c] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#14694c]">
                    {w.key}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-medium leading-8">{w.title}</span>
                    <span className="block text-[15px] leading-6 text-[#4a5650]">{w.short}</span>
                  </span>
                </label>
              ))}
            </fieldset>

            <div className="min-w-0">
              {work.map(w => (
                <article key={w.key} className={`hidden ${showWhen[w.key]}`}>
                  <div className="overflow-hidden rounded-xl border border-[#17201c]/10 bg-white">
                    {w.key === 'A'
                      ? <FaceBlurFrame />
                      : <Image src={w.image} alt={`${w.title} home screen`} width={1600} height={868} sizes="(min-width: 1024px) 800px, 100vw" className="aspect-[800/434] w-full object-cover object-top" />}
                  </div>
                  <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:gap-10">
                    <div>
                      <h3 className="text-xl font-medium">{w.title}</h3>
                      <p className="mt-2 max-w-[54ch] leading-7 text-[#4a5650]">{w.detail}</p>
                    </div>
                    <p className="flex shrink-0 gap-6 font-medium leading-7">
                      {w.demo && <a href={w.demo} aria-label={`Visit ${w.title}`} className={textLink}>Visit site</a>}
                      {w.github && <a href={w.github} aria-label={`${w.title} source code`} className={textLink}>Source</a>}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${gutter} bg-white py-20 lg:py-28`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h2 className="text-[32px] font-medium leading-tight tracking-[-0.01em]">Where I’ve worked and studied</h2>
            <Link href="/resume" className={`${textLink} font-medium`}>Full resume</Link>
          </div>
          <ol className="mt-10">
            {jobs.map(j => (
              <li key={j.org} className="grid gap-x-16 gap-y-3 border-t border-[#17201c]/10 py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <div className="flex gap-4">
                  <span aria-hidden="true" className={`mt-1.5 size-4 shrink-0 rounded-full border-[1.5px] ${j.current ? 'border-[#17201c] bg-[#17201c]' : 'border-[#14694c]'}`} />
                  <div>
                    <h3 className="text-lg font-medium leading-7">{j.org}</h3>
                    <p className="text-[15px] leading-6 text-[#4a5650]">{j.time}</p>
                  </div>
                </div>
                <div className="pl-8 lg:pl-0">
                  <p className="text-lg leading-7">{j.role}</p>
                  {j.facts.map(f => <p key={f} className="mt-2 max-w-[62ch] leading-7 text-[#4a5650]">{f}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={`${gutter} grid items-end gap-x-16 pt-20 md:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]`}>
          <div className="pb-12 md:pb-20">
            <h2 className="max-w-[16ch] text-[36px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[48px]">Have something that needs building?</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-7 text-[#4a5650]">Pick a time on my calendar, or write to me and tell me what you’re working on.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/contact" className={solid}>Book a call</Link>
              <a href={`mailto:${draft.email}`} className={`${textLink} break-all font-medium`}>{draft.email}</a>
            </div>
          </div>
          <Image src="/images/avatar_main.webp" alt="Darshan Patel, wearing round glasses and a blue blazer" width={580} height={580} sizes="400px" className="mx-auto block w-full max-w-[360px]" />
        </section>
      </main>

      <footer className={`${gutter} flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-[#17201c]/10 pb-24 pt-8 text-[15px]`}>
        <p className="text-[#4a5650]">Darshan Patel, St. John’s, Canada</p>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-6">
          {draft.links.map(l => <a key={l.label} href={l.href} className={textLink}>{l.label}</a>)}
          <Link href="/dashboard" className={textLink}>What I’m listening to</Link>
        </nav>
      </footer>
    </div>
  );
}
