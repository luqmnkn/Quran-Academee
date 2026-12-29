import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Download, ArrowLeft, Layers, CheckCircle2, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { JUZ_LIST, getJuzSlug, getJuzParaName } from '@/lib/quranData';
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildNotFoundMetadata,
  buildPageMetadata,
  serializeJsonLd,
  truncateSnippet,
} from '@/lib/seo';
import ResourceFooter from '@/components/ResourceFooter';
import ResourceTrialCta from '@/components/ResourceTrialCta';
import QuranPdfViewer from '@/components/QuranPdfViewerWrapper';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return JUZ_LIST.map((juz) => ({
    id: getJuzSlug(juz),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const juz = JUZ_LIST.find((j) => getJuzSlug(j) === id || String(j.id) === String(id));

  if (!juz) {
    return buildNotFoundMetadata(
      'Juz Not Found',
      'The requested Juz PDF could not be found.'
    );
  }

  const paraName = getJuzParaName(juz);

  const pageTitle = `Para ${juz.id} (${paraName}) PDF Download`;
  const fullTitle = `${pageTitle} | Quran Academee`;
  const pageDescription = truncateSnippet(
    `Free printable PDF for Para ${juz.id} (${paraName}), covering ${juz.startSurah}. Clear Arabic script for Quran reading, Tajweed & Hifz.`,
    150
  );
  const canonicalUrl = `${SITE_URL}/resources/downloads/juz/${getJuzSlug(juz)}`;

  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    canonicalUrl,
    keywords: [
      `Para ${juz.id} PDF`,
      `Juz ${juz.id} PDF download`,
      `Para ${juz.id} ${paraName} PDF`,
      `${paraName} pdf download`,
      `Juz ${juz.name} simple text pdf`,
      `Quran Para ${juz.id} text`,
      `Quran Academee Para ${juz.id}`,
    ],
    ogTitle: fullTitle,
    ogType: 'website',
    imageAlt: fullTitle,
  });
}

export default async function JuzDownloadDetailPage({ params }: Props) {
  const { id } = await params;
  const juz = JUZ_LIST.find((j) => getJuzSlug(j) === id || String(j.id) === String(id));

  if (!juz) {
    notFound();
  }

  const paraName = getJuzParaName(juz);

  const prevJuz = JUZ_LIST.find((j) => j.id === (juz.id > 1 ? juz.id - 1 : 30)) || JUZ_LIST[0];
  const nextJuz = JUZ_LIST.find((j) => j.id === (juz.id < 30 ? juz.id + 1 : 1)) || JUZ_LIST[0];

  const canonicalUrl = `${SITE_URL}/resources/downloads/juz/${getJuzSlug(juz)}`;
  const documentId = `${canonicalUrl}#document`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const faqId = `${canonicalUrl}#faq`;
  const pageDescription = `High-quality simple text PDF document for Para ${juz.id} (${paraName}), covering ${juz.startSurah} of the Holy Quran.`;

  const faqs = [
    {
      question: `What Surahs are in Para ${juz.id}?`,
      answer: `Para ${juz.id} covers ${juz.startSurah}.`,
    },
    {
      question: `What is the Arabic name of Para ${juz.id}?`,
      answer: `It is titled ${juz.arabic} (${paraName}).`,
    },
    {
      question: 'Is this Para PDF free?',
      answer: 'Yes, 100% free for all students, parents, and teachers.',
    },
  ];

  const juzGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `Para ${juz.id} (${paraName}) PDF Download | Quran Academee`,
        description: pageDescription,
        inLanguage: ['en', 'ar'],
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: { '@id': documentId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': 'DigitalDocument',
        '@id': documentId,
        name: `Para ${juz.id} ${paraName} (${juz.name}) PDF`,
        description: pageDescription,
        url: canonicalUrl,
        encodingFormat: 'application/pdf',
        inLanguage: 'ar',
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: 'Resources', url: `${SITE_URL}/resources` },
          { name: 'Downloads', url: `${SITE_URL}/resources/downloads` },
          { name: `Para ${juz.id} (${paraName})`, url: canonicalUrl },
        ],
        breadcrumbId,
        false
      ),
      buildFaqSchema(faqs, faqId, false),
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f0f9ff] to-[#d7effa] text-slate-800 pt-24 pb-16 overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(juzGraphSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/resources/downloads"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1081b7] hover:text-[#116c9c] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Download Index
          </Link>
          <span className="text-xs text-slate-500 font-medium">
            Juz / Para Library &bull; Para {juz.id}: {paraName}
          </span>
        </div>

        {/* Main Card */}
        <div className="bg-[#f0f9ff] rounded-none p-6 sm:p-10 shadow-xl border border-[#38aae3]/25 space-y-8">
          {/* Header Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#38aae3]/20">
            <div className="flex items-center gap-4">
              <span className="w-14 h-14 rounded-none bg-gradient-to-br from-[#1081b7] to-[#0e94d3] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                J{juz.id}
              </span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  Para {juz.id}: {paraName} ({juz.name}) PDF
                </h1>
                <p className="text-xs text-slate-600 font-semibold mt-0.5">
                  Spans {juz.startSurah} &bull; Quran Juz {juz.id}
                </p>
              </div>
            </div>

            <span className="text-3xl font-arabic font-bold text-[#116c9c]">{juz.arabic}</span>
          </div>

          {/* 2 Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Column */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-xs font-extrabold text-[#116c9c] uppercase tracking-wider">
                  Para Overview &amp; Core Themes
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  <strong>Para {juz.id} ({paraName})</strong> covers {juz.startSurah}. Main Focus: {juz.theme}.
                </p>

                <div className="bg-white rounded-none p-5 border border-[#38aae3]/20 space-y-3 shadow-sm">
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#1081b7]" /> Key Attributes
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span><strong>Surah Range:</strong> {juz.startSurah}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span><strong>Content Focus:</strong> {juz.versesSpan}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span><strong>Format:</strong> High Quality Simple Black &amp; White Text PDF</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <ResourceTrialCta
                  title={`Study & Memorize Para ${juz.id} (${paraName}) 1-on-1`}
                  description={`Build steady recitation fluency and structured Hifz retention for Para ${juz.id} with live feedback from a certified Quran teacher in 3 free trial classes.`}
                  courseName="Quran Memorization (Hifz)"
                />
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1081b7]" />
                  <span>Verified Quranic Script &bull; Direct Download</span>
                </div>
              </div>
            </div>

            {/* Right Column: PDF Preview Frame & Download CTA */}
            <div className="bg-white rounded-none p-5 border border-[#38aae3]/20 flex flex-col justify-between space-y-5 shadow-sm min-h-[420px]">
              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1081b7] uppercase tracking-wider">
                    First Page PDF Preview
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    PDF Document
                  </span>
                </div>

                <div className="flex-1 w-full min-h-[300px] rounded-none overflow-hidden border border-slate-200 bg-slate-50 relative flex items-center justify-center">
                  <QuranPdfViewer
                    src={juz.filePath}
                    title={`Para ${juz.id} PDF Preview`}
                  />
                </div>
              </div>

              <a
                href={juz.filePath}
                download
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-none bg-gradient-to-r from-[#1081b7] to-[#116c9c] hover:from-[#116c9c] hover:to-[#1081b7] text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>Download Para {juz.id} PDF</span>
              </a>
            </div>
          </div>

          {/* SEO Content Section */}
          <div className="bg-white rounded-none p-6 sm:p-8 border border-[#38aae3]/20 space-y-6">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#116c9c]">
                About Para {juz.id}: {paraName} ({juz.arabic}) — Recitation &amp; Hifz
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reading Para {juz.id} ({paraName}) daily helps build steady Quranic recitation speed and strong retention for Huffaz. The simple black &amp; white text PDF ensures clear font readability without eye strain or printing issues.
              </p>
            </div>

            {/* FAQ Section */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#1081b7]" /> Frequently Asked Questions (FAQ)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-[#f0f9ff] p-4 rounded-none border border-[#38aae3]/15 space-y-1"
                  >
                    <h4 className="text-xs font-bold text-slate-900">{faq.question}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev / Next Para Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-100 text-xs font-bold">
              <Link
                href={`/resources/downloads/juz/${getJuzSlug(prevJuz)}`}
                className="inline-flex items-center gap-1.5 text-[#1081b7] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: Para {prevJuz.id} ({getJuzParaName(prevJuz)})</span>
              </Link>

              <Link
                href={`/resources/downloads/juz/${getJuzSlug(nextJuz)}`}
                className="inline-flex items-center gap-1.5 text-[#1081b7] hover:underline"
              >
                <span>Next: Para {nextJuz.id} ({getJuzParaName(nextJuz)})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ResourceFooter />
    </div>
  );
}
