import React from 'react';
import type { Metadata } from 'next';
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const PAGE_URL = `${SITE_URL}/resources/read`;
const PAGE_DESCRIPTION =
  'Read the Holy Quran online across all 114 Surahs & 30 Juz with audio recitations and interactive digital Mushaf for desktop and mobile.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Read Holy Quran Online (114 Surahs & 30 Juz)',
  description: PAGE_DESCRIPTION,
  canonicalUrl: PAGE_URL,
  keywords: [
    'online quran reading',
    'read Quran online',
    'digital Mushaf',
    '114 Surahs online',
    '30 Juz online',
  ],
  imageAlt: 'Read Holy Quran Online — Quran Academee',
});

const breadcrumbId = `${PAGE_URL}#breadcrumb`;

const readPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Read Holy Quran Online (114 Surahs & 30 Juz) | Quran Academee',
      description:
        'Interactive digital Quran reader featuring complete Arabic script, English translations, and verse-by-verse audio recitations.',
      inLanguage: ['ar', 'en'],
      isPartOf: { '@id': WEBSITE_ID },
      publisher: {
        '@id': ORGANIZATION_ID,
      },
      breadcrumb: { '@id': breadcrumbId },
    },
    buildBreadcrumbSchema(
      [
        { name: 'Home', url: SITE_URL },
        { name: 'Resources', url: `${SITE_URL}/resources` },
        { name: 'Read Quran Online', url: PAGE_URL },
      ],
      breadcrumbId,
      false
    ),
  ],
};

export default function ReadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(readPageSchema) }}
      />
      {children}
    </>
  );
}
