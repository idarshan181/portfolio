import type { Metadata } from 'next';

import ContactForm from '@/components/contact/ContactForm';
import Cal from '@/components/general/Cal';
import { shareImages } from '@/lib/share-image';
import { profile } from '@/resources/profile';

const title = 'Contact';
const description = `Book a 30 minute call with ${profile.name}, ${profile.role} at ${profile.company}, or send a message.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/contact',
    siteName: profile.name,
    images: shareImages,
  },
};

const headingClass = 'text-3xl font-medium tracking-[-0.02em]';
const introClass = 'mt-3 text-[15px] leading-relaxed text-muted-foreground';
const linkClass = 'rounded-sm text-foreground underline decoration-input underline-offset-4 transition-colors hover:decoration-foreground';

export default function ContactPage() {
  return (
    <div className="shell pb-24 pt-12 md:pb-32 md:pt-24">
      <h1 className="max-w-[18ch] text-balance text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">
        Book a call or send a message
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
        {`Tell me what you are building or who you are hiring. I am in ${profile.city}, 90 minutes ahead of Toronto and New York.`}
      </p>
      <a href="#message" className={`mt-2 inline-flex h-11 items-center text-[15px] ${linkClass}`}>Go to the message form</a>

      <section aria-labelledby="call-heading" className="mt-10 md:mt-12">
        <h2 id="call-heading" className={headingClass}>Book a call</h2>
        <p className={introClass}>
          Pick a time for a 30 minute call, or
          {' '}
          <a href="https://cal.com/idarshan18/30min" target="_blank" rel="noopener noreferrer" className={linkClass}>open the calendar on cal.com</a>
          .
        </p>
        <Cal className="mt-8" />
      </section>

      <section id="message" aria-labelledby="message-heading" className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="message-heading" className={headingClass}>Send a message</h2>
          <p className={introClass}>
            It goes to my inbox. You can also email
            {' '}
            <a href={`mailto:${profile.email}`} className={linkClass}>{profile.email}</a>
            .
          </p>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
