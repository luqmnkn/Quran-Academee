import type { MetadataRoute } from 'next';
import { COURSES_DATA } from '@/lib/coursesData';
import { BLOG_POSTS } from '@/lib/blogData';
import { TEACHERS } from '@/lib/teachersData';
import { VIDEO_TESTIMONIALS } from '@/data';
import {
  SURAHS,
  JUZ_LIST,
  DUAS,
  DOWNLOADABLE_RESOURCES,
  getSurahSlug,
  getJuzSlug,
} from '@/lib/quranData';
import { DEFAULT_OG_IMAGE_PATH, REGIONAL_HREFLANG_MAP, SITE_URL } from '@/lib/seo';

export const revalidate = 86400; // Cache and revalidate sitemap every 24 hours

export default function sitemap(): MetadataRoute.Sitemap {
  // Always use the www version as the canonical base
  const baseUrl = SITE_URL;

  const updatedTodayLastModified = new Date('2026-12-29T00:00:00.000Z');
  const coreLastModified = new Date('2026-12-21T00:00:00.000Z');
  const stableCoreLastModified = new Date('2026-12-18T00:00:00.000Z');
  const resourceLastModified = new Date('2026-12-21T00:00:00.000Z');
  const resourceHubLastModified = new Date('2026-12-18T00:00:00.000Z');
  const legalLastModified = new Date('2026-12-21T00:00:00.000Z');

  const escapeXml = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const reviewVideos = VIDEO_TESTIMONIALS.map((video) => ({
    title: escapeXml(`${video.studentName} — ${video.courseName} Student Recitation Review`),
    thumbnail_loc: `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`,
    description: escapeXml(video.snippet),
    content_loc: `${baseUrl}${encodeURI(video.videoUrl)}`,
    publication_date: '2026-01-15T08:00:00+00:00',
    family_friendly: 'yes' as const,
  }));

  // All 8 core courses
  const courseUrls: MetadataRoute.Sitemap = COURSES_DATA.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: updatedTodayLastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // All published blog articles
  const blogPostUrls: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const rawDate = post.updatedAt || post.publishedAt;
    const parsedDate = rawDate ? new Date(rawDate) : coreLastModified;
    const lastModified = Number.isNaN(parsedDate.getTime())
      ? coreLastModified
      : parsedDate;

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    };
  });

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
    lastModified:
      !dua.title.toLowerCase().includes('quran academee') &&
      `${dua.title} (Masnoon Dua) | Quran Academee`.length > 60
        ? updatedTodayLastModified
        : resourceLastModified,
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
      videos: reviewVideos,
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
      lastModified: resourceHubLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [
        `${baseUrl}/images/readingicon.png`,
        `${baseUrl}/images/pdficon.png`,
        `${baseUrl}/images/dua.jpg`,
      ],
    },
    {
      url: `${baseUrl}/resources/read`,
      lastModified: resourceHubLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources/downloads`,
      lastModified: resourceLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: coreLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogPostUrls,
    // Dedicated course pages
    ...courseUrls,
    // Trust & Profile pages
    {
      url: `${baseUrl}/about`,
      lastModified: updatedTodayLastModified,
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
      videos: reviewVideos,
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
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/learn-quran-online-for-adults`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/female-quran-teacher-online`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Country targeted geo pages
    {
      url: `${baseUrl}/online-quran-classes-uk`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: { ...REGIONAL_HREFLANG_MAP },
      },
    },
    {
      url: `${baseUrl}/online-quran-classes-usa`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: { ...REGIONAL_HREFLANG_MAP },
      },
    },
    {
      url: `${baseUrl}/online-quran-classes-canada`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: { ...REGIONAL_HREFLANG_MAP },
      },
    },
    {
      url: `${baseUrl}/online-quran-classes-australia`,
      lastModified: updatedTodayLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: { ...REGIONAL_HREFLANG_MAP },
      },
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
      lastModified: stableCoreLastModified,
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
