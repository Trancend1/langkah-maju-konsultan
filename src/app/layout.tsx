import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { SITE_CONFIG } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Konsultan HR & Pengembangan SDM Surabaya`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    'Langkah Maju Konsultan — firma konsultansi HR & SDM Surabaya dengan 25+ tahun pengalaman gabungan. Rekrutmen, pelatihan, SOP HR, struktur organisasi, dan assessment karyawan.',
  keywords: [
    'konsultan HR Surabaya',
    'konsultansi SDM',
    'rekrutmen manajemen',
    'pelatihan karyawan',
    'SOP HR',
    'KPI karyawan',
    'struktur organisasi',
    'assessment karyawan',
    'Langkah Maju Konsultan',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Konsultan HR & Pengembangan SDM Surabaya`,
    description:
      'Firma konsultansi HR & SDM Surabaya dengan 25+ tahun pengalaman. Membantu perusahaan membangun sistem HR yang efektif, terukur, dan berkelanjutan.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Konsultan HR & Pengembangan SDM Surabaya`,
    description:
      'Firma konsultansi HR & SDM Surabaya dengan 25+ tahun pengalaman. Membantu perusahaan membangun sistem HR yang efektif, terukur, dan berkelanjutan.',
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
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body>
        {children}
        <Analytics />
      </body>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </html>
  );
}
