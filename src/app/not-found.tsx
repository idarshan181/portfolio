import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/general/Footer';
import Nav from '@/components/general/Nav';
import Page from '@/components/general/Page';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found' };

/** It stands outside the (portfolio) layout, so it brings its own navigation and footer. */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main>
        <Page title="There is no page at this address" lead="The address may have a typing mistake, or the page has moved." className="min-h-[80svh]">
          <Button asChild className="mt-8"><Link href="/">Go to the home page</Link></Button>
          <p className="mt-6 flex flex-wrap gap-x-6 text-lead">
            <Link href="/work" className="link inline-flex min-h-11 items-center">See my work</Link>
            <Link href="/contact" className="link inline-flex min-h-11 items-center">Contact me</Link>
          </p>
        </Page>
      </main>
      <Footer />
    </>
  );
}
