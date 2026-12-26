import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { cn } from '@/lib/utils';

export default function ArmScene({ className }: { className?: string }) {
  return <Scene name="arm" still={stills.arm} sizes="(min-width: 1000px) 60vw, 100vw" className={cn('mx-auto aspect-[6.3/6] max-w-[900px] md:aspect-[6.8/6.4]', className)} />;
}
