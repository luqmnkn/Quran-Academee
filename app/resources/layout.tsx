import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Free Quran & Masnoon Duas Resources',
    template: '%s | Quran Academee',
  },
  description:
    'Read the Quran online and download free Quran PDFs, 28 Masnoon Duas, and Tajweed study guides across all 114 Surahs and 30 Juz.',
  keywords: [
    'online quran reading',
    'free Quran PDFs',
    'Masnoon Duas',
    'basics of islam',
    'online Islamic education resources',
  ],
  alternates: {
    canonical: 'https://www.quranacademee.com/resources',
  },
  openGraph: {
    title: 'Free Quran & Masnoon Duas Resources | Quran Academee',
    description:
      'Read the Quran online and download free Quran PDFs, 28 Masnoon Duas, and Tajweed study guides across all 114 Surahs and 30 Juz.',
    url: 'https://www.quranacademee.com/resources',
    siteName: 'Quran Academee',
    images: [
      {
        url: '/images/link.png',
        width: 1200,
        height: 630,
        alt: 'Quran Academee Free Islamic & Quran Resources',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Quran & Masnoon Duas Resources | Quran Academee',
    description:
      'Read the Quran online and download free Quran PDFs, 28 Masnoon Duas, and Tajweed study guides across all 114 Surahs and 30 Juz.',
    images: [
      {
        url: '/images/link.png',
        alt: 'Quran Academee Free Islamic & Quran Resources',
      },
    ],
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
