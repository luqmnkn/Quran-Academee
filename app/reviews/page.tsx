import React from 'react';
import type { Metadata } from 'next';
import { VIDEO_TESTIMONIALS, TESTIMONIALS } from '@/data';
import TrustCredibility from '@/components/TrustCredibility';
import Testimonials from '@/components/Testimonials';
import CourseCtaCard from '@/components/CourseCtaCard';
import {
  DEFAULT_OG_IMAGE_PATH,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const PAGE_URL = `${SITE_URL}/reviews`;
const PAGE_DESCRIPTION =
  'Watch student video recitations and read verified parent reviews for Quran Academee. 98% satisfaction in Tajweed, Hifz & online Quran reading.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Verified Student & Parent Reviews',
  description: PAGE_DESCRIPTION,
  canonicalUrl: PAGE_URL,
  keywords: [
    'Quran Academee reviews',
    'online Quran academy reviews',
    'online quran teacher reviews',
    'tajweed student testimonials',
    'quran academy',
    'tajweed teacher',
    'online Islamic education',
  ],
  imageAlt: 'Quran Academee Student Reviews and Video Testimonials',
});

export default function ReviewsPage() {
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;

  // Unified @graph structured data for VideoObject testimonials, Review collection, and BreadcrumbList
  const reviewsGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Verified Student & Parent Reviews | Quran Academee',
        description: PAGE_DESCRIPTION,
        inLanguage: 'en-US',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        about: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': breadcrumbId },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: TESTIMONIALS.length,
          itemListElement: TESTIMONIALS.map((t, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Review',
              itemReviewed: {
                '@id': ORGANIZATION_ID,
              },
              author: {
                '@type': 'Person',
                name: t.name,
              },
              reviewRating: {
                '@type': 'Rating',
                ratingValue: t.rating.toString(),
                bestRating: '5',
                worstRating: '1',
              },
              reviewBody: t.feedback,
            },
          })),
        },
      },
      ...VIDEO_TESTIMONIALS.map((video) => ({
        '@type': 'VideoObject',
        '@id': `${PAGE_URL}#video-${video.id}`,
        name: `${video.studentName} — ${video.courseName} Student Recitation Review`,
        description: video.snippet,
        thumbnailUrl: `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`,
        uploadDate: '2026-01-15T08:00:00+00:00',
        contentUrl: `${SITE_URL}${encodeURI(video.videoUrl)}`,
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      })),
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: 'Reviews', url: PAGE_URL },
        ],
        breadcrumbId,
        false
      ),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-[#0B3951] pt-24 sm:pt-28 pb-20 relative overflow-hidden">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(reviewsGraphSchema) }}
      />

      {/* Background Glow Accents */}
      <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#1C8DC8]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-[#116c9c]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8 sm:mb-12">
        <h1 className="font-display font-[900] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0B3951] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
          Real Results, Real Recitation:{' '}
          <span className="font-allura inline-block py-1 text-transparent bg-clip-text bg-gradient-to-r from-[#1C8DC8] via-[#146299] to-[#0B3951]">
            Verified Student Reviews
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Hear directly from parents and adult students experiencing the difference of 1-on-1 scholarly instruction. Watch real recitation progress videos and read unedited testimonials.
        </p>
      </section>

      {/* 1. AN INTERNATIONAL ACADEMY BUILT ON FAITH & PURPOSE (HOMEPAGE SECTION) */}
      <TrustCredibility />

      {/* 2 & 3. WATCH OUR STUDENTS RECITE IN REAL-TIME & HEAR FROM OUR QURAN LEARNERS */}
      <Testimonials videoFirst={true} />

      {/* 4. UNIFIED CONVERSION CTA CARD */}
      <CourseCtaCard className="mt-12 mb-8" />
    </div>
  );
}
