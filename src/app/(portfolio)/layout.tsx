import Footer from '@/components/general/Footer';
import Nav from '@/components/general/Nav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="fixed left-4 top-[-80px] z-[60] bg-ink px-4 py-3 text-white focus:top-4">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </>
  );
}
