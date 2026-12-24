import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Now',
  alternates: { canonical: '/now' },
};

export default function NowPage() {
  return (
    <div className="shell py-16 md:py-24">
      <h1 className="text-4xl font-medium tracking-[-0.02em] md:text-5xl">Now</h1>
    </div>
  );
}
