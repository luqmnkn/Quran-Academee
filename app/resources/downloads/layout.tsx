import React from 'react';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, buildPageMetadata } from '@/lib/seo';

const DOWNLOADS_DESCRIPTION =
  'Download clean, printable PDFs for all 114 Surahs, 30 Juz (Paras), and 28 Masnoon Duas for offline Quran reading, memorization, and revision.';

export const metadata: Metadata = buildPageMetadata({
  title: {
    default: 'Download Holy Quran & Daily Masnoon Duas PDFs',
    template: `%s | ${SITE_NAME}`,
  },
  description: DOWNLOADS_DESCRIPTION,
  canonicalUrl: `${SITE_URL}/resources/downloads`,
  keywords: [
    'Quran PDF download',
    'Surah PDF download',
    'Para Juz PDF',
    'Masnoon Duas PDF',
    'online quran reading',
  ],
  ogTitle: 'Download Holy Quran & Daily Masnoon Duas PDFs | Quran Academee',
  imageAlt: 'Download Holy Quran and Duas PDFs — Quran Academee',
});

export default function DownloadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
