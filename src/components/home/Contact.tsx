import Link from 'next/link';
import CopyEmail from '@/components/general/CopyEmail';
import OpenTimes from '@/components/general/OpenTimes';

export default function Contact() {
  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="shell bg-steel py-20 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-32">
      <div>
        <h2 id="contact-title">Pick a time to talk</h2>
        <p className="mt-6 text-lead">Choose a time for a 30 minute call, or email me.</p>
        <CopyEmail className="mt-4" />
        <p className="mt-4">
          <Link href="/contact#message" className="link inline-flex min-h-11 items-center">Send a message with the form</Link>
        </p>
      </div>
      <OpenTimes className="mt-10 md:mt-2" />
    </section>
  );
}
