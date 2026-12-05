import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Online Quran & Islamic Education Courses',
    template: '%s | Quran Academee',
  },
  description:
    'Explore 1-on-1 online Islamic education & Quran courses for kids, teens & adults: Qaida, Quran reading, Tajweed, Hifz, basics of Islam & Arabic.',
  keywords: [
    'online Islamic education',
    'online quran reading',
    'online quran teacher',
    'quran academy',
    'tajweed teacher',
    'basics of islam',
    'islamic courses for teens',
    'online Quran courses',
  ],
  alternates: {
    canonical: 'https://www.quranacademee.com/courses',
  },
  openGraph: {
    title: 'Online Quran & Islamic Courses for Kids, Teens & Adults | Quran Academee',
    description:
      'Explore 1-on-1 online Islamic education & Quran courses for kids, teens & adults: Qaida, Quran reading, Tajweed, Hifz, basics of Islam & Arabic.',
    url: 'https://www.quranacademee.com/courses',
    siteName: 'Quran Academee',
    images: [
      {
        url: '/images/link.png',
        width: 1200,
        height: 630,
        alt: 'Quran Academee Online Quran & Islamic Courses',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Quran & Islamic Courses for Kids, Teens & Adults | Quran Academee',
    description:
      'Explore 1-on-1 online Islamic education & Quran courses for kids, teens & adults: Qaida, Quran reading, Tajweed, Hifz, basics of Islam & Arabic.',
    images: [
      {
        url: '/images/link.png',
        alt: 'Quran Academee Online Quran & Islamic Courses',
      },
    ],
  },
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
