import React from 'react';
import ResourcesHubClient from '@/components/ResourcesHubClient';
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  serializeJsonLd,
} from '@/lib/seo';

const PAGE_URL = `${SITE_URL}/resources`;
const breadcrumbId = `${PAGE_URL}#breadcrumb`;

const resourcesHubSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${PAGE_URL}#collection`,
      url: PAGE_URL,
      name: 'Free Quran & Islamic Learning Resources Hub | Quran Academee',
      description:
        'Central repository for free Quran PDFs, 28 Masnoon Duas, interactive digital Quran reader, and authentic educational materials.',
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
        { name: 'Resources', url: PAGE_URL },
      ],
      breadcrumbId,
      false
    ),
  ],
};

export default function ResourcesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(resourcesHubSchema),
        }}
      />
      <ResourcesHubClient />
    </>
  );
}
