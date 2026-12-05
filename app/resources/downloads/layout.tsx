import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Download Holy Quran & Daily Masnoon Duas PDFs',
    template: '%s | Quran Academee',
  },
  description:
    'Download clean, printable PDFs for all 114 Surahs, 30 Juz (Paras), and 28 Masnoon Duas for offline Quran reading, memorization, and revision.',
  keywords: [
    'Quran PDF download',
    'Surah PDF download',
    'Para Juz PDF',
    'Masnoon Duas PDF',
    'online quran reading',
  ],
  alternates: {
    canonical: 'https://www.quranacademee.com/resources/downloads',
  },
  openGraph: {
    title: 'Download Holy Quran & Daily Masnoon Duas PDFs | Quran Academee',
    description:
      'Download clean, printable PDFs for all 114 Surahs, 30 Juz (Paras), and 28 Masnoon Duas for offline Quran reading, memorization, and revision.',
    url: 'https://www.quranacademee.com/resources/downloads',
    siteName: 'Quran Academee',
    images: [
      {
        url: '/images/link.png',
        width: 1200,
        height: 630,
        alt: 'Download Holy Quran and Duas PDFs — Quran Academee',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Download Holy Quran & Daily Masnoon Duas PDFs | Quran Academee',
    description:
      'Download clean, printable PDFs for all 114 Surahs, 30 Juz (Paras), and 28 Masnoon Duas for offline Quran reading, memorization, and revision.',
    images: [
      {
        url: '/images/link.png',
        alt: 'Download Holy Quran and Duas PDFs — Quran Academee',
      },
    ],
  },
};

export default function DownloadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
