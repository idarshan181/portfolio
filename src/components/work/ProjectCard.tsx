import type { Project } from '@/resources/projects';
import Image from 'next/image';

/** A project on a screen, with its text and links under it. */
export default function ProjectCard({ project: { name, line, stack, image, links }, detail }: { project: Project; /** Also says what it is built with. */ detail?: boolean }) {
  return (
    <article className="relative">
      <div className="overflow-hidden rounded-lg border-[10px] border-ink bg-ink">
        {image
          ? <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1000px) 44vw, 92vw" className="aspect-[1.84] w-full rounded-sm object-cover object-top" />
          : (
              <div className="grid aspect-[1.84] place-items-center rounded-sm bg-yellow p-6 text-ink">
                <FaceBlur />
              </div>
            )}
      </div>
      <h3 className="mt-5">{name}</h3>
      <p className="mt-1.5 max-w-[32em] text-lead">{line}</p>
      {detail && <p className="mt-1.5">{`Built with ${stack}.`}</p>}
      <p className="mt-1 flex flex-wrap gap-x-6">
        {links.map(({ label, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center text-lead font-bold">{label}</a>
        ))}
      </p>
    </article>
  );
}

/** What FaceBlur does to a frame of video: three people, and squares over their faces. */
function FaceBlur() {
  const tones = [0.95, 0.55, 0.8, 0.4, 0.7, 0.3, 0.9, 0.5, 0.45, 0.85, 0.35, 0.75, 0.6, 0.4, 0.8, 0.55];
  return (
    <svg viewBox="0 0 460 250" role="img" aria-label="A drawing of three people with their faces blurred into squares" className="h-full w-full">
      {[[90, 78, 1], [230, 62, 1.18], [370, 82, 0.96]].map(([x, y, k], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-74 180c0-62 26-98 74-98s74 36 74 98v30H-74z" fill="currentColor" />
          {tones.map((_, q) => (
            <rect key={q} x={-40 + (q % 4) * 20} y={-42 + Math.floor(q / 4) * 25} width="20.4" height="25.4" fill="currentColor" fillOpacity={tones[(q + i * 5) % 16]} />
          ))}
          <rect x="-46" y="-48" width="92" height="112" fill="none" stroke="currentColor" strokeWidth="4" />
        </g>
      ))}
    </svg>
  );
}
