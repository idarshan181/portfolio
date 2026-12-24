import Footer from '@/components/general/Footer';
import Navbar from '@/components/general/Navbar';
import PageTransition from '@/components/general/PageTransition';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="grow outline-none">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
