import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/src/components/providers';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Event IQ | Customer Selection',
  description: 'Sysco Event IQ onboarding workflow',
  openGraph: {
    title: 'Event IQ',
    description: 'Customer onboarding workflow',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Event IQ customer onboarding workflow' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Event IQ',
    description: 'Customer onboarding workflow',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
