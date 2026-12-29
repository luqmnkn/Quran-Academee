import type { Metadata } from 'next';

export const SITE_URL = 'https://www.quranacademee.com';
export const SITE_NAME = 'Quran Academee';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE_PATH = '/images/link.png';
export const DEFAULT_OG_IMAGE_SIZE = { width: 500, height: 500 } as const;
export const DEFAULT_OG_IMAGE_ALT =
  'Quran Academee — Online Quran Academy & Islamic Education';

export const TARGET_KEYWORDS = [
  'online Islamic education',
  'online quran reading',
  'online quran teacher',
  'quran academy',
  'quran teacher',
  'tajweed teacher',
  'basics of islam',
  'islamic courses for teens',
] as const;

export const REGIONAL_HREFLANG_MAP = {
  'en-US': `${SITE_URL}/online-quran-classes-usa`,
  'en-GB': `${SITE_URL}/online-quran-classes-uk`,
  'en-CA': `${SITE_URL}/online-quran-classes-canada`,
  'en-AU': `${SITE_URL}/online-quran-classes-australia`,
} as const;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageMetadataOptions {
  title: Metadata['title'];
  description: string;
  canonicalUrl: string;
  alternatesLanguages?: Record<string, string>;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  twitterDescription?: string;
  ogLocale?: string;
  ogType?: 'website' | 'article';
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}

/**
 * Safely serializes JSON-LD payloads for inline <script> injection per Next.js XSS guidance.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Truncates text cleanly at a word boundary for search snippets.
 */
export function truncateSnippet(text: string, maxLength = 150): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

/**
 * Builds consistent page metadata with canonical, OpenGraph, and Twitter card fields.
 */
export function buildPageMetadata({
  title,
  description,
  canonicalUrl,
  alternatesLanguages,
  keywords,
  ogTitle,
  ogDescription,
  twitterDescription,
  ogLocale = 'en_US',
  ogType = 'website',
  imageUrl = DEFAULT_OG_IMAGE_PATH,
  imageWidth = DEFAULT_OG_IMAGE_SIZE.width,
  imageHeight = DEFAULT_OG_IMAGE_SIZE.height,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
}: PageMetadataOptions): Metadata {
  const resolvedTitle =
    ogTitle ||
    (typeof title === 'string'
      ? `${title} | ${SITE_NAME}`
      : title && typeof title === 'object' && 'absolute' in title
        ? title.absolute
        : title && typeof title === 'object' && 'default' in title
          ? `${title.default} | ${SITE_NAME}`
          : `${SITE_NAME}`);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      ...(alternatesLanguages ? { languages: alternatesLanguages } : {}),
    },
    openGraph: {
      title: resolvedTitle,
      description: ogDescription || description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
      locale: ogLocale,
      type: ogType,
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: twitterDescription || ogDescription || description,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}

/**
 * Builds a Schema.org BreadcrumbList JSON-LD object.
 */
export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  id?: string,
  includeContext = true
) {
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Builds a Schema.org FAQPage JSON-LD object from visible FAQ items.
 */
export function buildFaqSchema(
  faqs: FaqItem[],
  id?: string,
  includeContext = true
) {
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'FAQPage',
    ...(id ? { '@id': id } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export interface AudienceCourseSchemaOptions {
  url: string;
  name: string;
  description: string;
  audienceType: string[];
  offerPrice: string;
  offerCurrency: string;
  offerCategory: string;
  offerUrl?: string;
  about?: string[];
  educationalLevel?: string;
  areaServedCountry?: string;
}

/**
 * Builds a Schema.org Course JSON-LD object for audience and regional landing pages.
 */
export function buildAudienceCourseSchema(
  {
    url,
    name,
    description,
    audienceType,
    offerPrice,
    offerCurrency,
    offerCategory,
    offerUrl,
    about,
    educationalLevel,
    areaServedCountry,
  }: AudienceCourseSchemaOptions,
  includeContext = true
) {
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'Course',
    '@id': `${url}#course`,
    url,
    name,
    description,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`,
    inLanguage: ['en', 'ar'],
    ...(educationalLevel ? { educationalLevel } : {}),
    ...(about ? { about } : {}),
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'student',
      audienceType,
    },
    provider: {
      '@id': ORGANIZATION_ID,
    },
    offers: {
      '@type': 'Offer',
      name: offerCategory,
      price: offerPrice,
      priceCurrency: offerCurrency,
      category: 'Paid',
      availability: 'https://schema.org/InStock',
      url: offerUrl || url,
      offeredBy: {
        '@id': ORGANIZATION_ID,
      },
      ...(areaServedCountry
        ? {
            areaServed: {
              '@type': 'Country',
              name: areaServedCountry,
            },
          }
        : {}),
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Online',
    },
  };
}

export interface AudienceLandingSchemaOptions {
  url: string;
  pageName: string;
  pageDescription: string;
  breadcrumbName: string;
  inLanguage?: string;
  course: Omit<AudienceCourseSchemaOptions, 'url'>;
  faqs: FaqItem[];
}

/**
 * Builds a unified @graph JSON-LD payload for audience and regional landing pages.
 */
export function buildAudienceLandingSchema({
  url,
  pageName,
  pageDescription,
  breadcrumbName,
  inLanguage = 'en-US',
  course,
  faqs,
}: AudienceLandingSchemaOptions) {
  const courseId = `${url}#course`;
  const faqId = `${url}#faq`;
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: pageName,
        description: pageDescription,
        inLanguage,
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: { '@id': courseId },
        breadcrumb: { '@id': breadcrumbId },
      },
      buildAudienceCourseSchema({ ...course, url }, false),
      buildFaqSchema(faqs, faqId, false),
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: breadcrumbName, url },
        ],
        breadcrumbId,
        false
      ),
    ],
  };
}

/**
 * Standard not-found metadata that suppresses parent canonical, OpenGraph, and Twitter inheritance.
 */
export function buildNotFoundMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: null },
    openGraph: null,
    twitter: null,
    robots: { index: false, follow: true },
  };
}
