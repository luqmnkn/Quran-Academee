import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { DUAS } from '@/lib/quranData';
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildNotFoundMetadata,
  buildPageMetadata,
  serializeJsonLd,
  truncateSnippet,
} from '@/lib/seo';
import ResourceFooter from '@/components/ResourceFooter';
import DuaDetailClient from '@/components/DuaDetailClient';

interface DuaDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return DUAS.map((d) => ({
    id: d.slug,
  }));
}

export async function generateMetadata({ params }: DuaDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const rawId = resolvedParams.id;
  const currentDua = DUAS.find((d) => d.slug === rawId || String(d.id) === String(rawId));

  if (!currentDua) {
    return buildNotFoundMetadata(
      'Dua Not Found',
      'The requested Masnoon Dua card could not be found.'
    );
  }

  const hasBrandPrefix = currentDua.title.toLowerCase().includes('quran academee');
  const withSuffix = `${currentDua.title} (Masnoon Dua)`;
  const useSuffix = !hasBrandPrefix && `${withSuffix} | Quran Academee`.length <= 60;
  const titleConfig: Metadata['title'] = hasBrandPrefix
    ? { absolute: `${currentDua.title} — Masnoon Duas` }
    : useSuffix
      ? withSuffix
      : currentDua.title;
  const fullTitle = hasBrandPrefix
    ? `${currentDua.title} — Masnoon Duas`
    : useSuffix
      ? `${withSuffix} | Quran Academee`
      : `${currentDua.title} | Quran Academee`;
  const rawDescription = currentDua.description.replace(/\s+/g, ' ').trim();
  const longCandidate = `${rawDescription} Free printable Arabic & English Dua card.`;
  const shortCandidate = `${rawDescription} Printable Arabic & English card.`;
  const firstClause = rawDescription.split(' to help ')[0].replace(/[.,;:\s]+$/, '');
  const pageDescription =
    longCandidate.length <= 150
      ? longCandidate
      : shortCandidate.length <= 150
        ? shortCandidate
        : rawDescription.length <= 150
          ? rawDescription
          : firstClause.length >= 60 && firstClause.length <= 118
            ? `${firstClause}. Free printable Dua card.`
            : truncateSnippet(rawDescription, 150);
  const canonicalUrl = `${SITE_URL}/resources/downloads/dua/${currentDua.slug}`;
  const encodedImage = encodeURI(currentDua.imagePath);

  return buildPageMetadata({
    title: titleConfig,
    description: pageDescription,
    canonicalUrl,
    keywords: [
      currentDua.title,
      `${currentDua.category} Dua`,
      'Daily Masnoon Duas',
      'Islamic supplications',
      'Dua card download',
      'Quran Academee Duas',
    ],
    ogTitle: fullTitle,
    ogType: 'website',
    imageUrl: encodedImage,
    imageWidth: 3780,
    imageHeight: 945,
    imageAlt: currentDua.title,
  });
}

export default async function DuaDetailPage({ params }: DuaDetailPageProps) {
  const resolvedParams = await params;
  const rawId = resolvedParams.id;
  const currentDua = DUAS.find((d) => d.slug === rawId || String(d.id) === String(rawId));

  if (!currentDua) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/resources/downloads/dua/${currentDua.slug}`;
  const documentId = `${canonicalUrl}#document`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const hasBrandPrefix = currentDua.title.toLowerCase().includes('quran academee');
  const withSuffix = `${currentDua.title} (Masnoon Dua)`;
  const useSuffix = !hasBrandPrefix && `${withSuffix} | Quran Academee`.length <= 60;
  const schemaTitle = hasBrandPrefix
    ? `${currentDua.title} — Masnoon Duas`
    : useSuffix
      ? `${withSuffix} | Quran Academee`
      : `${currentDua.title} | Quran Academee`;

  const duaGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: schemaTitle,
        description: currentDua.description,
        inLanguage: ['ar', 'en'],
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: { '@id': documentId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': 'DigitalDocument',
        '@id': documentId,
        name: `${currentDua.title} - ${currentDua.category}`,
        description: currentDua.description,
        url: canonicalUrl,
        image: `${SITE_URL}${encodeURI(currentDua.imagePath)}`,
        inLanguage: ['ar', 'en'],
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: 'Resources', url: `${SITE_URL}/resources` },
          { name: 'Downloads', url: `${SITE_URL}/resources/downloads` },
          { name: currentDua.title, url: canonicalUrl },
        ],
        breadcrumbId,
        false
      ),
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f0f9ff] to-[#d7effa] text-slate-800 pt-24 pb-16 overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(duaGraphSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/resources/downloads"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1081b7] hover:text-[#116c9c] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Download Index
          </Link>
          <span className="text-xs text-slate-500 font-medium">
            Daily Masnoon Duas &bull; Dua {currentDua.id} of {DUAS.length}
          </span>
        </div>

        {/* Client Interactive Dua Card */}
        <DuaDetailClient currentDua={currentDua} allDuas={DUAS} />
      </div>

      {/* CTA Footer */}
      <ResourceFooter />
    </div>
  );
}
