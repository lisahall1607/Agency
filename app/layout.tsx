import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { DEFAULT_THEME, themeInitScript } from '@/lib/theme';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const title =
  'Modulr — Fort Lauderdale Web Design for Contractors, Startups & Small Businesses';
const description =
  'Web design and Shopify/Wix builds for contractors, startups and small businesses in South Florida. Fort Lauderdale studio led by Heloisa. Get a free website audit by email. No calls needed.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.modulrus.com'),
  title,
  description,
  keywords: [
    'web design',
    'Shopify',
    'Wix',
    'contractors',
    'startups',
    'small businesses',
    'South Florida',
    'Fort Lauderdale',
  ],
  applicationName: 'Modulr',
  authors: [{ name: 'Heloisa', url: 'https://www.modulrus.com' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.modulrus.com',
    siteName: 'Modulr',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme={DEFAULT_THEME} style={{ colorScheme: DEFAULT_THEME }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={inter.className} id="top">
        {children}
      </body>
    </html>
  );
}
