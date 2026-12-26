import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Arm from '@/components/work/Arm';

export default function DigitsHealth() {
  return (
    <section aria-labelledby="digits-title" className="overflow-clip bg-white py-16 md:grid md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:py-20">
      <Arm className="[&_button:not([aria-pressed=true]):not(:hover)]:bg-steel" />
      <div className="shell mt-8 md:mt-0 md:pl-8">
        <h2 id="digits-title" className="md:text-[clamp(2.25rem,3.7vw,4.25rem)]">Measuring movement, from shoulder to fingertips</h2>
        <p className="mt-6 text-lead">I work part time as a consultant on Digits Health. It assesses the hand, wrist, elbow, shoulder and arm, with different exercises for different joints.</p>
        <p className="mt-4 text-lead">I run its clinical performance validation: checking how accurate and reliable the assessments are. That work is still going. Earlier I researched the same problem at Western University, starting with the hand.</p>
        <Button asChild variant="ink" className="mt-8"><Link href="/work/digits-health">Read about the research</Link></Button>
      </div>
    </section>
  );
}
