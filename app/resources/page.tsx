import React from 'react';
import ResourcesHubClient from '@/components/ResourcesHubClient';

const resourcesHubSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.quranacademee.com/resources#collection',
      url: 'https://www.quranacademee.com/resources',
      name: 'Free Quran & Islamic Learning Resources Hub',
      description:
        'Central repository for free Quran PDFs, 28 Masnoon Duas, interactive digital Quran reader, and authentic educational materials.',
      inLanguage: ['ar', 'en'],
      publisher: {
        '@id': 'https://www.quranacademee.com/#organization',
        '@type': 'EducationalOrganization',
        name: 'Quran Academee',
        url: 'https://www.quranacademee.com',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.quranacademee.com/resources#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.quranacademee.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Resources',
          item: 'https://www.quranacademee.com/resources',
        },
      ],
    },
  ],
};

export default function ResourcesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(resourcesHubSchema).replace(/</g, '\\u003c'),
        }}
      />
      <ResourcesHubClient />
    </>
  );
}
