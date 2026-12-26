import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { cn } from '@/lib/utils';

/** The rack behind the opening, and again behind the career. There it stays in place while the text moves: next to it on wide screens, under it on phones. */
export default function Rack({ children, opening }: { children: React.ReactNode; opening?: boolean }) {
  return (
    <div data-rack className="relative bg-steel">
      <div
        data-stage={opening ? undefined : ''}
        className={opening
          ? 'absolute inset-0 overflow-clip'
          : 'sticky top-0 z-10 h-[50svh] bg-steel after:absolute after:inset-x-0 after:top-full after:h-5 after:bg-gradient-to-b after:from-steel md:z-auto md:h-svh md:overflow-clip md:after:hidden flat:hidden'}
      >
        {/* The scene takes its place from the still, so both are always in the same spot. */}
        <Scene
          name="rack"
          still={stills.rack}
          priority={opening}
          sizes="(min-width: 1000px) 60vw, 100vw"
          className="absolute inset-0"
          stillClassName={cn(
            'inset-auto h-auto -translate-x-1/2 md:left-[63.5%] md:top-[51%] md:w-[min(49vw,calc(var(--hero)*.83))] md:-translate-y-1/2',
            opening ? 'left-[43%] top-[370px] w-[max(76vw,min(100vw,calc((var(--hero)-378px)*.92)))]' : 'left-1/2 top-1/2 w-[min(90vw,43svh)] -translate-y-1/2',
          )}
        />
      </div>
      <div className={cn('relative', !opening && '-mt-[50svh] pb-5 md:-mt-[100svh] md:pb-0 flat:!mt-0')}>{children}</div>
    </div>
  );
}
