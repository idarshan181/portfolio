import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';

/** The opening and the career share one picture. It stays in place while their text moves over it. */
export default function Rack({ children }: { children: React.ReactNode }) {
  return (
    <div data-rack className="relative">
      <div data-stage className="sticky top-0 h-svh overflow-clip flat:absolute flat:inset-x-0 flat:h-[max(720px,100svh)] md:flat:h-[max(640px,100svh)]">
        {/* The scene takes its place from the still, so both are always in the same spot. */}
        <Scene
          name="rack"
          still={stills.rack}
          priority
          sizes="(min-width: 1000px) 60vw, 100vw"
          className="absolute inset-0"
          stillClassName="inset-auto left-[45%] top-[calc(max(720px,100svh)-8px)] h-auto w-[min(100vw,calc((max(720px,100svh)-84px-36vw-262px)*.92))] -translate-x-1/2 -translate-y-full md:left-[60%] md:top-[51%] md:w-[min(52vw,calc(max(640px,100svh)*.86))] md:-translate-y-1/2"
        />
      </div>
      <div className="relative -mt-[100svh] flat:mt-0">{children}</div>
    </div>
  );
}
