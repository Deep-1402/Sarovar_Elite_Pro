import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-creative';
import 'swiper/css/effect-cards';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import './globals.css';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MainContent from '@/components/layout/MainContent';
import PageLoader from '@/components/layout/PageLoader';
import WhatsAppFab from '@/components/layout/WhatsAppFab';
import { WhatsAppProvider } from '@/contexts/WhatsAppContext';
import siteConfig from '@/data/site.json';
import pagesConfig from '@/data/pages.json';

// ── Zero-rerender self-hosted Google Fonts (CLS = 0, loaded in Server Layout) ──
const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#18120e',
};

export const metadata: Metadata = {
  title: {
    default: pagesConfig.home.meta.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: pagesConfig.home.meta.description,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    title: pagesConfig.home.meta.title,
    description: pagesConfig.home.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#f6f1e8] font-sans text-[#1b1511]">
        <WhatsAppProvider>
          <PageLoader />
          <Header />
          <MainContent>{children}</MainContent>
          <WhatsAppFab />
          <Footer />
        </WhatsAppProvider>
      </body>
    </html>
  );
}
