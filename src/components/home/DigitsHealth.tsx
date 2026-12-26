import Link from 'next/link';
import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { Button } from '@/components/ui/button';

export default function DigitsHealth() {
  return (
    <section aria-labelledby="digits-title" className="overflow-clip bg-steel py-16 md:grid md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:py-20">
      <Scene name="arm" still={stills.arm} sizes="(min-width: 1000px) 55vw, 100vw" className="aspect-[6.3/6] md:aspect-[6.8/6.4]" />
      <div className="shell mt-8 md:mt-0 md:pl-8">
        <h2 id="digits-title" className="md:text-[clamp(2.25rem,3.7vw,4.25rem)]">Measuring movement, from shoulder to fingertips</h2>
        <p className="mt-6 text-lead">I work part time as a consultant on Digits Health. It assesses the hand, wrist, elbow, shoulder and arm, with different exercises for different joints.</p>
        <p className="mt-4 text-lead">I run its clinical performance validation: checking how accurate and reliable the assessments are. That work is still going. Earlier I researched the same problem at Western University, starting with the hand.</p>
        <Button asChild variant="ink" className="mt-8"><Link href="/work/digits-health">Read about the research</Link></Button>
      </div>
    </section>
  );
}
