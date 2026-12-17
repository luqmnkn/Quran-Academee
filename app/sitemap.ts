import type { MetadataRoute } from 'next';
import { COURSES_DATA } from '@/lib/coursesData';
import { TEACHERS } from '@/lib/teachersData';
import {
  SURAHS,
  JUZ_LIST,
  DUAS,
  DOWNLOADABLE_RESOURCES,
  getSurahSlug,
  getJuzSlug,
} from '@/lib/quranData';
import { SITE_URL } from '@/lib/seo';

export const revalidate = 86400; // Cache and revalidate sitemap every 24 hours

export default function sitemap(): MetadataRoute.Sitemap {
  // Always use the www version as the canonical base
  const baseUrl = SITE_URL;

  const coreLastModified = new Date('2026-12-17T00:00:00.000Z');
  const resourceLastModified = new Date('2026-12-17T00:00:00.000Z');
  const legalLastModified = new Date('2024-10-01T00:00:00.000Z');

  // All 8 core courses
  const courseUrls: MetadataRoute.Sitemap = COURSES_DATA.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: coreLastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // All 114 Surah PDF download pages
  const surahUrls: MetadataRoute.Sitemap = SURAHS.map((surah) => ({
    url: `${baseUrl}/resources/downloads/surah/${getSurahSlug(surah)}`,
    lastModified: resourceLastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // All 30 Para / Juz PDF download pages
  const juzUrls: MetadataRoute.Sitemap = JUZ_LIST.map((juz) => ({
    url: `${baseUrl}/resources/downloads/juz/${getJuzSlug(juz)}`,
    lastModified: resourceLastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // All 28 Daily Masnoon Duas pages
  const duaUrls: MetadataRoute.Sitemap = DUAS.map((dua) => ({
    url: `${baseUrl}/resources/downloads/dua/${dua.slug}`,
    lastModified: resourceLastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
    images: [`${baseUrl}${encodeURI(dua.imagePath)}`],
  }));

  // Downloadable booklet resources (e.g., daily-duas handbook)
  const bookletUrls: MetadataRoute.Sitemap = DOWNLOADABLE_RESOURCES.map((r) => ({
    url: `${baseUrl}/resources/downloads/${r.id}`,
    lastModified: resourceLastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
    images: [`${baseUrl}${encodeURI(r.thumbnail)}`],
  }));

  return [
    // Core pages
    {
      url: baseUrl,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/link.png`,
        `${baseUrl}/images/imghero.png`,
        `${baseUrl}/images/shiekhJawwad.png`,
      ],
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: coreLastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: resourceLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [
        `${baseUrl}/images/readingicon.png`,
        `${baseUrl}/images/dua.jpg`,
      ],
    },
    {
      url: `${baseUrl}/resources/read`,
      lastModified: resourceLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources/downloads`,
      lastModified: resourceLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Dedicated course pages
    ...courseUrls,
    // Trust & Profile pages
    {
      url: `${baseUrl}/about`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [
        `${baseUrl}/images/shiekhJawwad.png`,
        `${baseUrl}/images/footerLogo.png`,
      ],
    },
    {
      url: `${baseUrl}/teachers`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: TEACHERS.map((t) => `${baseUrl}${encodeURI(t.image)}`),
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Dedicated conversion page
    {
      url: `${baseUrl}/free-trial`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Audience pillar pages
    {
      url: `${baseUrl}/online-quran-classes-for-kids`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/learn-quran-online-for-adults`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/female-quran-teacher-online`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Country targeted geo pages
    {
      url: `${baseUrl}/online-quran-classes-uk`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/online-quran-classes-usa`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/online-quran-classes-canada`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/online-quran-classes-australia`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Downloadable Surahs, Juz, Duas and Booklets
    ...surahUrls,
    ...juzUrls,
    ...duaUrls,
    ...bookletUrls,
    // Legal pages
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: legalLastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: legalLastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: legalLastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
