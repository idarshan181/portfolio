import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import CopyEmail from '@/components/general/CopyEmail';
import OpenTimes from '@/components/general/OpenTimes';
import Page from '@/components/general/Page';
import { shareImages } from '@/lib/share-image';
import { profile } from '@/resources/profile';

const title = `Contact ${profile.name}`;
const description = `Book a 30 minute call with ${profile.name}, ${profile.role} at ${profile.company}, or send a message.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title, description, type: 'website', url: '/contact', siteName: profile.name, images: shareImages },
};

export default function ContactPage() {
  return (
    <>
      {/* The heading and the text stand in the first column, the times in the second. */}
      <Page
        title="Pick a time, or send a message"
        lead={`Tell me what you are building or who you are hiring. I am in ${profile.city}, 90 minutes ahead of Toronto and New York.`}
        className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-16 md:[&>:not(a)]:col-start-1"
      >
        <div className="mt-8">
          <CopyEmail />
          <p className="mt-4"><a href="#message" className="link inline-flex min-h-11 items-center">Send a message with the form</a></p>
        </div>
        <section aria-label="Open times" className="mt-10 md:!col-start-2 md:row-span-3 md:row-start-1 md:mt-2">
          <OpenTimes />
        </section>
      </Page>

      <section id="message" aria-labelledby="message-title" className="shell bg-white py-20 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-28">
        <h2 id="message-title" className="mb-8">Send a message</h2>
        <ContactForm />
      </section>
    </>
  );
}
