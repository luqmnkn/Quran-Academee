import React from 'react';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, buildPageMetadata } from '@/lib/seo';

const RESOURCES_DESCRIPTION =
  'Read the Quran online and download free Quran PDFs, 28 Masnoon Duas, and Tajweed study guides across all 114 Surahs and 30 Juz.';

export const metadata: Metadata = buildPageMetadata({
  title: {
    default: 'Free Quran & Masnoon Duas Resources',
    template: `%s | ${SITE_NAME}`,
  },
  description: RESOURCES_DESCRIPTION,
  canonicalUrl: `${SITE_URL}/resources`,
  keywords: [
    'online quran reading',
    'free Quran PDFs',
    'Masnoon Duas',
    'basics of islam',
    'online Islamic education resources',
  ],
  ogTitle: 'Free Quran & Masnoon Duas Resources | Quran Academee',
  imageAlt: 'Quran Academee Free Islamic & Quran Resources',
});

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
