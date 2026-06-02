import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';

import './globals.css';
import { siteConfig } from '@/data/site';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700']
});

const body = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${siteConfig.name} | Handcrafted Bridal Accessories`,
  description: siteConfig.description,
  keywords: [
    'bridal accessories',
    'handmade accessories',
    'custom bridal gifts',
    'wedding accessories',
    siteConfig.name
  ],
  openGraph: {
    title: `${siteConfig.name} | Handcrafted Bridal Accessories`,
    description: 'Love and passion handcrafted into bridal accessories for your big day and every occasion.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${display.variable} ${body.variable} bg-ivory font-body text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}