import React from 'react';
import DownloadsClient from '@/components/DownloadsClient';
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  serializeJsonLd,
} from '@/lib/seo';

const PAGE_URL = `${SITE_URL}/resources/downloads`;
const breadcrumbId = `${PAGE_URL}#breadcrumb`;

const downloadsPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${PAGE_URL}#collection`,
      url: PAGE_URL,
      name: 'Download Holy Quran & Daily Masnoon Duas PDFs | Quran Academee',
      description:
        'Download clean, printable simple-text PDFs for all 114 Surahs, 30 Juz (Paras), and 28 authentic Masnoon Duas for offline reading, memorization, and revision.',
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
        { name: 'Downloads', url: PAGE_URL },
      ],
      breadcrumbId,
      false
    ),
  ],
};

export default function DownloadableResourcesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(downloadsPageSchema),
        }}
      />
      <DownloadsClient />
    </>
  );
}
