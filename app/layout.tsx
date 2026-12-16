import type { Metadata, Viewport } from 'next';
import { Caveat, DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';
import SkyBackdrop from './ui/SkyBackdrop';
import { FOUNDER_LINKEDIN_URL, SITE_URL } from './site';

const serifFont = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const sansFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const handFont = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
  weight: ['500', '600'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#48b5ef',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Yes Help Network — Culturally safe spaces for young people in Western Sydney',
    template: '%s | Yes Help Network',
  },
  description:
    'Breaking cycles. Ending stigma. Empowering growth & safety. Culturally safe spaces, creative workshops, and real conversations for young people in Western Sydney.',
  applicationName: 'Yes Help Network',
  keywords: [
    'yes help network',
    'yeshelp network',
    'yeshelpnetwork',
    'yeshelpnetwork.com',
    'youth empowerment',
    'Western Sydney youth',
    'Parramatta youth workshops',
    'Yeshal Mansoor',
    'Carrying Generations',
    'culturally safe spaces',
    'youth mental wellbeing',
    'domestic violence prevention',
    'trauma informed care',
    'Bashdemy',
    'Bazhena Dementyeva',
  ],
  authors: [
    { name: 'Yes Help Network' },
    { name: 'Yeshal Mansoor', url: FOUNDER_LINKEDIN_URL },
    { name: 'Bazhena Dementyeva', url: 'https://bashdemy.com' },
    { name: 'Bashdemy', url: 'https://bashdemy.com' },
  ],
  creator: 'Yes Help Network',
  generator: 'Bashdemy - Bazhena Dementyeva Software Engineer',
  publisher: 'Yes Help Network',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Yes Help Network — Breaking cycles. Ending stigma. Growing together.',
    description:
      'Culturally safe spaces, creative workshops, and real conversations for young people in Western Sydney.',
    url: '/',
    siteName: 'Yes Help Network',
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: '/images/ig-youth-week.jpg',
        width: 1200,
        height: 630,
        alt: 'Young people gathered at Yes Help Network in Parramatta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yes Help Network — Breaking cycles. Ending stigma. Growing together.',
    description:
      'Culturally safe spaces, creative workshops, and real conversations for young people in Western Sydney.',
    site: '@yeshelpnetwork',
    images: ['/images/ig-youth-week.jpg'],
  },
  category: 'Nonprofit',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${handFont.variable}`}
    >
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="google-site-verification" content="placeholder-for-google-search-console" />
        <link rel="dns-prefetch" href="https://www.instagram.com" />
        <link rel="dns-prefetch" href="https://crowdfunding.startsomegood.com" />
        <link rel="dns-prefetch" href="https://bashdemy.com" />
      </head>
      <body className={sansFont.className}>
        <SkyBackdrop />
        <div className="site-stage">
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
