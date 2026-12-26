import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { NavigationProgress } from '@/components/ui/NavigationProgress';
import { FixedHeader } from '@/components/layout/FixedHeader';
import { PublicShell } from '@/components/layout/PublicShell';
import { Analytics } from '@/components/Analytics';
import { StructuredData } from '@/components/seo/StructuredData';
import { ToastProvider } from '@/lib/toast';
import { DonorChatbot } from '@/components/ui/DonorChatbot';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sipeda.vercel.app';
const SITE_NAME = 'SIPEDA';
const SITE_DESC = 'Proyek mata kuliah: contoh portal donor darah dengan peta lokasi, stok darah, dan jadwal donor. Bukan layanan resmi.';

const VERIFICATION_META: Record<string, string> = {};
const googleVerif = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION;
const bingVerif = process.env.NEXT_PUBLIC_BING_VERIFICATION;
if (googleVerif) VERIFICATION_META['google-site-verification'] = googleVerif;
if (bingVerif) VERIFICATION_META['msvalidate.01'] = bingVerif;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Sistem Informasi Pendonoran Darah (proyek mata kuliah)`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  keywords: [
    'donor darah', 'Indramayu', 'proyek mata kuliah', 'stok darah',
    'jadwal donor', 'SIPEDA', 'bank darah', 'pendonor',
  ],
  authors: [{ name: 'Dary Ibrahim Akram dan tim' }],
  creator: 'SIPEDA',
  publisher: 'Dary Ibrahim Akram dan tim',
  manifest: '/manifest.json',

  icons: {
    icon: [
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: SITE_NAME,
  },

  formatDetection: {
    telephone: false,
  },

  openGraph: {
    title: `${SITE_NAME} — Proyek Mata Kuliah Donor Darah`,
    description: SITE_DESC,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SIPEDA — Proyek Mata Kuliah Donor Darah' }],
  },

  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Proyek Mata Kuliah Donor Darah`,
    description: SITE_DESC,
    images: ['/opengraph-image'],
  },

  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },

  ...(Object.keys(VERIFICATION_META).length > 0 ? { other: VERIFICATION_META } : {}),
};

export const viewport: Viewport = {
  themeColor: '#C62828',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${inter.variable} font-sans antialiased`}
      >
        <StructuredData data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'SIPEDA',
          url: SITE_URL,
          description: SITE_DESC,
          inLanguage: 'id',
          potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/artikel?q={search_term_string}` },
            'query-input': 'required name=search_term_string',
          },
        }} />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        {/* Skip to main content — accessibility */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-red-600 focus:text-white focus:rounded-xl focus:font-semibold focus:shadow-lg"
        >
          Langsung ke konten
        </a>
        {/* Fixed header: navbar */}
        <FixedHeader />

        {/* Progress bar */}
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        {/*
          PublicShell: Footer + MobileBottomNav hidup di sini — satu instance,
          tidak pernah di-unmount saat navigasi antar halaman.
          Admin routes (/admin/*) otomatis dikecualikan.
        */}
        <ToastProvider>
          <Suspense fallback={null}>
            <PublicShell>
              {children}
            </PublicShell>
          </Suspense>
        </ToastProvider>
        <DonorChatbot />
      </body>
    </html>
  );
}
