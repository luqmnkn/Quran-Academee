import React from 'react';
import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { COURSES_DATA } from '@/lib/coursesData';
import { FAQS } from '@/data';
import {
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_SIZE,
  ORGANIZATION_ID,
  SITE_URL,
  TARGET_KEYWORDS,
  WEBSITE_ID,
  buildFaqSchema,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: {
    absolute: 'Online Quran Classes & Islamic Education | Quran Academee',
  },
  description:
    'Online Islamic education & 1-on-1 Quran reading with certified Quran & Tajweed teachers for kids, teens & adults. 3-day free trial.',
  canonicalUrl: SITE_URL,
  keywords: [
    ...TARGET_KEYWORDS,
    'online Quran classes',
    'Quran Academee',
    'learn Quran online',
    'female Quran teacher',
    'online Hifz program',
  ],
  ogTitle: 'Online Quran Classes & Islamic Education | Quran Academee',
  imageAlt: 'Quran Academee — Online Quran Academy & Islamic Education',
});

const homePageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'Online Quran Classes & Islamic Education | Quran Academee',
      description:
        'International online Quran academy offering live 1-on-1 online Islamic education, online Quran reading, certified Quran and Tajweed teachers, basics of Islam, and Islamic courses for teens, kids, and adults.',
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      about: { '@id': ORGANIZATION_ID },
      mainEntity: { '@id': `${SITE_URL}/#featured-courses` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`,
        width: DEFAULT_OG_IMAGE_SIZE.width,
        height: DEFAULT_OG_IMAGE_SIZE.height,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#featured-courses`,
      name: 'Quran Academee Online Quran & Islamic Education Courses',
      numberOfItems: COURSES_DATA.length,
      itemListElement: COURSES_DATA.map((course, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Course',
          '@id': `${SITE_URL}/courses/${course.slug}#course`,
          name: course.title,
          description: course.answerFirstSummary,
          url: `${SITE_URL}/courses/${course.slug}`,
          provider: { '@id': ORGANIZATION_ID },
        },
      })),
    },
    buildFaqSchema(FAQS, `${SITE_URL}/#faq`, false),
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homePageSchema),
        }}
      />
      <HomeClient />
    </>
  );
}
