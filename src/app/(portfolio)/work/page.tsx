import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <div className="shell py-16 md:py-24">
      <h1 className="text-4xl font-medium tracking-[-0.02em] md:text-5xl">Work</h1>
    </div>
  );
}
