import CaseFigure from '@/components/home/CaseFigures';
import { cn } from '@/lib/utils';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
// Repeatable scatter in 0..1, so the drawing is the same on every render.
const scatter = (n: number) => Math.abs(Math.sin(n * 91.7) * 9631.3) % 1;

function Diagram({ caption, className, children }: { caption: string; className?: string; children: React.ReactNode }) {
  return (
    <figure>
      <div className={cn('rounded-2xl border bg-card p-4 sm:p-8', className)}>{children}</div>
      <figcaption className="mt-3 max-w-[72ch] text-sm leading-relaxed text-faint">{caption}</figcaption>
    </figure>
  );
}

const sheets = range(28).map(i => ({
  x: 8 + (i % 7) * 29 + Math.round(scatter(i + 1) * 14),
  y: 12 + Math.floor(i / 7) * 42 + Math.round(scatter(i + 40) * 18),
  angle: Math.round(scatter(i + 80) * 180),
}));

// 30 x 10 squares, one per 100 scans, as a single path.
const inFlight = range(300).map(i => `M${(i % 30) * 16} ${Math.floor(i / 30) * 18}h10v12h-10z`).join('');

function Stage({ title, note, last, children }: { title: string; note: string; last?: boolean; children: React.ReactNode }) {
  return (
    <li className="relative flex flex-col">
      <div className="flex items-center md:h-24 lg:h-auto lg:grow">{children}</div>
      <p className="mt-6 font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      {!last && (
        <svg viewBox="0 0 32 16" aria-hidden className="absolute -bottom-8 left-0 h-4 w-8 rotate-90 md:-right-10 md:bottom-auto md:left-auto md:top-10 md:rotate-0 lg:-right-12 lg:top-[84px]">
          <path d="M0 8H30M24 2l6 6-6 6" fill="none" strokeWidth="1.5" className="stroke-faint" />
        </svg>
      )}
    </li>
  );
}

export function PipelineDiagram() {
  return (
    <Diagram caption="From scan to structured result. The processing stage is drawn to scale: 300 squares, 100 scans each.">
      <ol className="grid gap-12 md:grid-cols-[1fr_2.25fr_1fr] lg:gap-16">
        <Stage title="Scans in" note="Scanned documents">
          <svg viewBox="0 0 220 180" aria-hidden className="w-full max-w-[220px]">
            {sheets.map(s => (
              <rect key={`${s.x}-${s.y}`} x={s.x} y={s.y} width="10" height="14" transform={`rotate(${s.angle} ${s.x + 5} ${s.y + 7})`} className="fill-faint/70" />
            ))}
          </svg>
        </Stage>
        <Stage title="Processing" note="30,000 scans at the same time">
          <svg viewBox="0 0 474 174" aria-hidden className="w-full">
            <path d={inFlight} className="fill-primary" />
          </svg>
        </Stage>
        <Stage last title="Structured results out" note="13 million in 3 days">
          <svg viewBox="0 0 220 180" aria-hidden className="w-full max-w-[220px]">
            {range(8).map(row => (
              <g key={row} transform={`translate(0 ${6 + row * 22})`}>
                <rect width="10" height="14" className="fill-foreground/80" />
                <rect x="26" y="4" width={72 + Math.round(scatter(row + 5) * 40)} height="6" className="fill-foreground/40" />
                <rect x="156" y="4" width="28" height="6" className="fill-foreground/40" />
                <rect x="200" y="4" width="20" height="6" className="fill-foreground/40" />
              </g>
            ))}
          </svg>
        </Stage>
      </ol>
    </Diagram>
  );
}

const loose = range(120).map(i => ({
  x: 24 + (i % 15) * 38 + Math.round(scatter(i + 200) * 26),
  y: 24 + Math.floor(i / 15) * 32 + Math.round(scatter(i + 340) * 22),
  angle: Math.round(scatter(i + 480) * 180),
}));

// The home page drawing, redrawn for a full-width card.
export function WidePipelineFigure({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 304" aria-hidden className={cn('w-full bg-raised', className)}>
      {loose.map(s => (
        <rect key={`${s.x}-${s.y}`} x={s.x} y={s.y} width="11" height="15" transform={`rotate(${s.angle} ${s.x + 5.5} ${s.y + 7.5})`} className="fill-faint/50" />
      ))}
      <path d="M620 24V280" className="stroke-primary" strokeWidth="2" />
      {range(7).flatMap(row => range(24).map(col => (
        <rect key={`${row}-${col}`} x={650 + col * 22} y={36 + row * 36} width="11" height="15" className="fill-foreground/80" />
      )))}
    </svg>
  );
}

function TrafficPanel({ title, label, split }: { title: string; label: string; split?: boolean }) {
  const core = split ? 92 : 180;
  return (
    <div>
      <p className="font-medium">{title}</p>
      <svg viewBox="0 0 360 232" role="img" aria-label={label} className="mx-auto mt-4 w-full max-w-[460px]">
        <text x="180" y="14" textAnchor="middle" fontSize="16" className="fill-muted-foreground">20+ organizations</text>
        {range(20).map((i) => {
          const x = 18 + i * 17;
          const reads = split ? 268 : core + 20;
          const other = split ? core : core - 20;
          return (
            <g key={i} fill="none">
              <path d={`M${x - 2} 40C${x - 2} 120 ${other} 104 ${other} 176`} className="stroke-foreground/25" />
              <path d={`M${x + 2} 40C${x + 2} 120 ${reads} 104 ${reads} 176`} className="stroke-primary/70" />
              <rect x={x - 5} y="26" width="10" height="14" rx="2" className="fill-foreground/80" />
            </g>
          );
        })}
        <rect x={core - 64} y="176" width="128" height="44" rx="6" className="fill-card stroke-foreground/30" />
        <text x={core} y="203" textAnchor="middle" fontSize="16" className="fill-foreground">Core API</text>
        {split && (
          <>
            <rect x="196" y="176" width="144" height="44" rx="6" className="fill-primary" />
            <text x="268" y="203" textAnchor="middle" fontSize="16" className="fill-primary-foreground">Read services</text>
          </>
        )}
      </svg>
    </div>
  );
}

export function PlatformDiagram() {
  return (
    <Diagram caption="The service design. Lines show where traffic goes, not how much of it there is.">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
        <TrafficPanel title="Before" label="All traffic from 20+ organizations, including the read-heavy part, goes to the core API." />
        <TrafficPanel split title="New design" label="Read-heavy traffic from 20+ organizations goes to separate read services. Everything else goes to the core API." />
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-primary" aria-hidden />
          Read-heavy traffic
        </li>
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-foreground/40" aria-hidden />
          Everything else
        </li>
      </ul>
    </Diagram>
  );
}

const RESEARCH_STEPS = ['Hand joint data', 'Data analytics and machine learning', 'Joint assessment'];

export function ResearchDiagram() {
  return (
    <Diagram
      className="grid overflow-hidden p-0 sm:p-0 lg:grid-cols-2"
      caption="A simplified view of the platform, not its full architecture. The hand is an illustration, not patient data."
    >
      <CaseFigure slug="applied-ai" />
      <div className="flex items-center p-4 sm:p-8">
        <svg
          viewBox="0 0 360 300"
          role="img"
          aria-label="Hand joint data goes through data analytics and machine learning to produce a joint assessment. Performance validation checks the assessment and is used to improve its accuracy and reliability."
          className="mx-auto w-full max-w-[460px]"
        >
          {RESEARCH_STEPS.map((step, i) => (
            <g key={step}>
              <rect x="1" y={1 + i * 80} width="280" height="48" rx="6" className="fill-card stroke-foreground/30" />
              <text x="141" y={30 + i * 80} textAnchor="middle" fontSize="15" className="fill-foreground">{step}</text>
              <path d={`M141 ${50 + i * 80}v28m-5-6l5 6l5-6`} fill="none" strokeWidth="1.5" className="stroke-faint" />
            </g>
          ))}
          <rect x="1" y="241" width="280" height="48" rx="6" className="fill-primary" />
          <text x="141" y="270" textAnchor="middle" fontSize="15" className="fill-primary-foreground">Performance validation</text>
          <path d="M282 265H324a8 8 0 0 0 8-8V193a8 8 0 0 0-8-8H285m6-5l-6 5l6 5" fill="none" strokeWidth="1.5" className="stroke-primary-ink" />
        </svg>
      </div>
    </Diagram>
  );
}

// A video frame with two people. Each face is a mosaic, one carries the detection box.
function Person({ x, y, scale, seed }: { x: number; y: number; scale: number; seed: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-78 170C-78 104 -44 82 0 82S78 104 78 170Z" className="fill-foreground/25" />
      <rect x="-15" y="48" width="30" height="48" className="fill-foreground/25" />
      {range(64).map((i) => {
        const cx = (i % 8) * 14 - 49;
        const cy = Math.floor(i / 8) * 14 - 49;
        return (cx / 46) ** 2 + (cy / 56) ** 2 < 1
          ? <rect key={i} x={cx - 7} y={cy - 7} width="14" height="14" className="fill-foreground" opacity={0.3 + scatter(i + seed) * 0.55} />
          : null;
      })}
    </g>
  );
}

export function FaceBlurFigure({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden className={cn('bg-raised', className)}>
      <Person x={334} y={166} scale={0.8} seed={9} />
      <Person x={170} y={132} scale={1} seed={70} />
      <path d="M104 86V66h20M216 66h20v20M236 178v20h-20M124 198h-20v-20" fill="none" strokeWidth="3" className="stroke-primary" />
    </svg>
  );
}
