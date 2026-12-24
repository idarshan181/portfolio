import type { CaseStudy } from '@/resources/profile';
import { cn } from '@/lib/utils';

type FigureProps = { className?: string };

// Repeatable scatter in 0..1, so the drawing is the same on every render.
const scatter = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 1;

const looseSheets = Array.from({ length: 34 }, (_, i) => ({
  x: Math.round(16 + scatter(i + 1) * 186),
  y: Math.round(28 + scatter(i + 51) * 232),
  angle: Math.round(scatter(i + 101) * 180),
}));
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function PipelineFigure({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 480 300" aria-hidden className={className}>
      {looseSheets.map(s => (
        <rect key={`${s.x}-${s.y}`} x={s.x} y={s.y} width="11" height="15" transform={`rotate(${s.angle} ${s.x + 5.5} ${s.y + 7.5})`} className="fill-faint/50" />
      ))}
      <path d="M240 24V276" className="stroke-primary" strokeWidth="2" />
      {range(6).flatMap(row => range(9).map(col => (
        <rect key={`${row}-${col}`} x={268 + col * 22} y={58 + row * 34} width="11" height="15" className="fill-foreground/80" />
      )))}
    </svg>
  );
}

// 20 organizations on top. Most of their traffic is reads, which go to a separate service.
function PlatformFigure({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 480 300" aria-hidden className={className}>
      {range(20).map((i) => {
        const x = 40 + i * 21;
        const toCore = i % 5 === 2;
        return (
          <g key={i}>
            <path
              d={`M${x} 64C${x} 150 ${toCore ? 128 : 336} 120 ${toCore ? 128 : 336} 204`}
              fill="none"
              className={toCore ? 'stroke-foreground/50' : 'stroke-foreground/15'}
            />
            <rect x={x - 6} y="48" width="12" height="16" rx="2" className="fill-foreground/80" />
          </g>
        );
      })}
      <rect x="64" y="204" width="128" height="48" rx="6" className="fill-card stroke-foreground/30" />
      <text x="128" y="234" textAnchor="middle" fontSize="16" className="fill-foreground">Core API</text>
      <rect x="256" y="204" width="160" height="48" rx="6" className="fill-primary" />
      <text x="336" y="234" textAnchor="middle" fontSize="16" className="fill-primary-foreground">Read services</text>
    </svg>
  );
}

const WRIST = [240, 272];
const FINGERS = [
  [[196, 240], [160, 206], [134, 174], [114, 146]],
  [[205, 164], [196, 116], [190, 84], [186, 56]],
  [[238, 154], [238, 102], [238, 66], [238, 36]],
  [[270, 162], [277, 114], [282, 80], [285, 52]],
  [[299, 180], [313, 144], [322, 118], [329, 94]],
];

function HandFigure({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 480 300" aria-hidden className={className}>
      {FINGERS.map(joints => (
        <polyline key={joints.join()} points={[WRIST, ...joints].join(' ')} fill="none" className="stroke-foreground/25" strokeWidth="2" />
      ))}
      <polyline points={FINGERS.slice(1).map(joints => joints[0]).join(' ')} fill="none" className="stroke-foreground/25" strokeWidth="2" />
      {[WRIST, ...FINGERS.flat()].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="fill-foreground/80" />
      ))}
      <circle cx="196" cy="116" r="6" className="fill-primary" />
      <circle cx="196" cy="116" r="15" fill="none" className="stroke-primary" strokeWidth="2" />
    </svg>
  );
}

const figures: Record<CaseStudy['slug'], React.ComponentType<FigureProps>> = {
  'document-pipeline': PipelineFigure,
  'multi-tenant-platform': PlatformFigure,
  'applied-ai': HandFigure,
};

export default function CaseFigure({ slug, className }: FigureProps & { slug: CaseStudy['slug'] }) {
  const Figure = figures[slug];
  return (
    <div className={cn('flex items-center justify-center bg-raised', className)}>
      <Figure className="w-full max-w-[560px]" />
    </div>
  );
}
