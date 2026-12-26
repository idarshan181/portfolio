import type { Metadata, Viewport } from 'next';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import localFont from 'next/font/local';
import { GROUND } from '@/lib/share-image';
import { profile } from '@/resources/profile';
import './globals.css';

// Mona Sans from Google Fonts, cut down to the weights, widths and Western European letters in use.
const mona = localFont({
  variable: '--font-mona',
  src: '../assets/fonts/Mona-Sans.woff2',
  weight: '450 850',
  declarations: [{ prop: 'font-stretch', value: '100% 118%' }],
});

export const viewport: Viewport = { themeColor: GROUND, colorScheme: 'light' };

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name}, ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.role} at ${profile.company} in ${profile.city}, Canada.`,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    siteName: profile.name,
  },
  // Titles and images are filled in from each page's openGraph.
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      'index': true,
      'follow': true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={mona.variable} suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
