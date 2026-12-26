import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import CourseCtaCard from '@/components/CourseCtaCard';
import { BLOG_POSTS, BLOG_TOPICS } from '@/lib/blogData';
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const PAGE_URL = `${SITE_URL}/blog`;
const PAGE_TITLE = 'Blog: Quran & Islamic Education Guides | Quran Academee';
const PAGE_DESCRIPTION =
  'Guides on online Quran reading, Tajweed, Hifz, basics of Islam & Islamic courses for teens from our certified Quran academy team.';

export const metadata: Metadata = buildPageMetadata({
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  canonicalUrl: PAGE_URL,
  keywords: [
    'quran learning blog',
    'tajweed guides',
    'hifz tips',
    'online Islamic education',
    'online quran reading',
    'online quran teacher',
    'tajweed teacher',
    'basics of islam',
    'islamic courses for teens',
    'quran academy',
    'Quran Academee blog',
  ],
  ogTitle: PAGE_TITLE,
  imageAlt: 'Quran Academee Blog, Quran Learning Guides and Islamic Education',
});

export default function BlogPage() {
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const blogSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${PAGE_URL}#blog`,
        url: PAGE_URL,
        name: `${SITE_NAME} Blog`,
        description: PAGE_DESCRIPTION,
        inLanguage: 'en-US',
        about: [...BLOG_TOPICS],
        keywords: [
          'online Islamic education',
          'online quran reading',
          'tajweed teacher',
          'basics of islam',
          'islamic courses for teens',
        ].join(', '),
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': breadcrumbId },
        ...(BLOG_POSTS.length > 0
          ? {
              blogPost: BLOG_POSTS.map((post) => ({
                '@type': 'BlogPosting',
                '@id': `${SITE_URL}/blog/${post.slug}#article`,
                headline: post.title,
                description: post.metaDescription || post.excerpt,
                url: `${SITE_URL}/blog/${post.slug}`,
                datePublished: post.publishedAt,
                dateModified: post.updatedAt || post.publishedAt,
                author: {
                  '@type': 'Person',
                  name: post.author,
                },
              })),
            }
          : {}),
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: PAGE_URL },
        ],
        breadcrumbId,
        false
      ),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-[#0B3951] pt-24 sm:pt-28 pb-20 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogSchema) }}
      />

      <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#1C8DC8]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-[#116c9c]/5 rounded-full blur-[140px] pointer-events-none" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C8DC8]/10 text-[#116c9c] text-xs font-semibold uppercase tracking-widest mb-5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Quran Academee Blog</span>
        </div>

        <h1 className="font-display font-[900] text-3xl sm:text-4xl md:text-5xl text-[#0B3951] tracking-tight leading-[1.12] mb-5 max-w-3xl mx-auto">
          Guides for Quran Reading, Tajweed, and Lifelong Learning
        </h1>

        <p className="font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Practical reflections, study methods, and family learning guides from our teachers and scholarly supervisors.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
          {BLOG_TOPICS.map((topic) => (
            <span
              key={topic}
              className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-medium text-[#0B3951] shadow-sm"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 relative z-10">
        {BLOG_POSTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-[#1C8DC8]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-[#1C8DC8] uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#0B3951] group-hover:text-[#116c9c] transition-colors mb-2 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{post.author}</span>
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1081b7] hover:text-[#116c9c] transition-colors"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-10 text-center shadow-sm">
            <h2 className="font-display font-bold text-2xl text-[#0B3951] mb-3">
              New Articles Coming Soon
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              We are preparing structured guides on Tajweed, Hifz revision, and Islamic essentials for kids, teens, and adults. In the meantime, explore our free study materials and 1-on-1 programs.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3951] text-white text-sm font-semibold hover:bg-[#116c9c] transition-colors"
              >
                <span>Browse Free Resources</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-[#0B3951] text-sm font-semibold hover:bg-slate-200 transition-colors"
              >
                <span>View Programs</span>
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <CourseCtaCard />
      </section>
    </div>
  );
}
