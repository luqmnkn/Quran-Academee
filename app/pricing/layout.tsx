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

const PAGE_URL = `${SITE_URL}/pricing`;
const PAGE_DESCRIPTION =
  'Affordable 1-on-1 online Quran class pricing from $35/month for Quran reading, Tajweed, Hifz & Islamic courses. Book a 3-day free trial today.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Online Quran Classes Pricing from $35/mo',
  description: PAGE_DESCRIPTION,
  canonicalUrl: PAGE_URL,
  keywords: [
    'online Quran classes pricing',
    'online quran teacher',
    'quran teacher',
    'tajweed teacher',
    'online quran reading',
    'quran academy',
    'online Islamic education',
    'basics of islam',
    'islamic courses for teens',
  ],
  imageAlt: 'Quran Academee Pricing Plans',
});

const breadcrumbId = `${PAGE_URL}#breadcrumb`;

const pricingPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Online Quran Classes Pricing Plans from $35/month | Quran Academee',
      description:
        'Explore flexible, affordable online Quran class pricing plans starting from $35/month for Tajweed, Hifz, and Recitation with certified teachers.',
      inLanguage: 'en-US',
      isPartOf: { '@id': WEBSITE_ID },
      publisher: {
        '@id': ORGANIZATION_ID,
      },
      breadcrumb: { '@id': breadcrumbId },
      mainEntity: {
        '@type': 'OfferCatalog',
        name: 'Online Quran Class Tuition Plans',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Plan 1: 2 Days/Week',
            price: '35.00',
            priceCurrency: 'USD',
            category: 'Paid',
            description: '8 one-on-one live interactive sessions per month (30 minutes each).',
            availability: 'https://schema.org/InStock',
            url: PAGE_URL,
          },
          {
            '@type': 'Offer',
            name: 'Plan 2: 3 Days/Week (Recommended)',
            price: '50.00',
            priceCurrency: 'USD',
            category: 'Paid',
            description: '12 one-on-one live interactive sessions per month (30 minutes each).',
            availability: 'https://schema.org/InStock',
            url: PAGE_URL,
          },
          {
            '@type': 'Offer',
            name: 'Plan 3: 5 Days/Week (Intensive)',
            price: '70.00',
            priceCurrency: 'USD',
            category: 'Paid',
            description: '20 one-on-one live interactive sessions per month (30 minutes each).',
            availability: 'https://schema.org/InStock',
            url: PAGE_URL,
          },
        ],
      },
    },
    buildBreadcrumbSchema(
      [
        { name: 'Home', url: SITE_URL },
        { name: 'Pricing', url: PAGE_URL },
      ],
      breadcrumbId,
      false
    ),
  ],
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingPageSchema) }}
      />
      {children}
    </>
  );
}
