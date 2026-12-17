import React from 'react';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, TARGET_KEYWORDS, buildPageMetadata } from '@/lib/seo';

const COURSES_DESCRIPTION =
  'Explore 1-on-1 online Islamic education & Quran courses for kids, teens & adults: Qaida, Quran reading, Tajweed, Hifz, basics of Islam & Arabic.';

const baseMetadata = buildPageMetadata({
  title: {
    default: 'Online Quran & Islamic Education Courses',
    template: `%s | ${SITE_NAME}`,
  },
  description: COURSES_DESCRIPTION,
  canonicalUrl: `${SITE_URL}/courses`,
  keywords: [
    ...TARGET_KEYWORDS,
    'online Quran courses',
  ],
  ogTitle: 'Online Quran & Islamic Courses for Kids, Teens & Adults | Quran Academee',
  imageAlt: 'Quran Academee Online Quran & Islamic Courses',
});

export const metadata: Metadata = baseMetadata;

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
