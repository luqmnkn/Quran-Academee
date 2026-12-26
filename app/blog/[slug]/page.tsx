import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  HelpCircle,
  User,
} from 'lucide-react';
import CourseCtaCard from '@/components/CourseCtaCard';
import TrialModalButton from '@/components/TrialModalButton';
import {
  BLOG_POSTS,
  BlogPost,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '@/lib/blogData';
import {
  DEFAULT_OG_IMAGE_PATH,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildNotFoundMetadata,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return buildNotFoundMetadata(
      'Article Not Found',
      'The requested Quran learning article could not be found.'
    );
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const pageTitle = post.metaTitle || post.title;
  const pageDescription = post.metaDescription || post.excerpt;

  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    canonicalUrl,
    keywords: post.keywords,
    ogTitle: `${pageTitle} | ${SITE_NAME}`,
    ogType: 'article',
    imageUrl: post.featuredImage || DEFAULT_OG_IMAGE_PATH,
    imageAlt: post.imageAlt || post.title,
  });
}

function getParagraphBlocks(post: BlogPost): string[] {
  if (post.content && post.content.length > 0) {
    return post.content;
  }
  if (post.body) {
    return post.body
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean);
  }
  return [];
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const articleId = `${canonicalUrl}#article`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const faqId = `${canonicalUrl}#faq`;
  const relatedPosts = getRelatedBlogPosts(post, 3);
  const paragraphBlocks = getParagraphBlocks(post);
  const imageUrl = post.featuredImage
    ? post.featuredImage.startsWith('http')
      ? post.featuredImage
      : `${SITE_URL}${post.featuredImage}`
    : `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `${post.metaTitle || post.title} | ${SITE_NAME}`,
        description: post.metaDescription || post.excerpt,
        inLanguage: 'en-US',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: { '@id': articleId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': 'BlogPosting',
        '@id': articleId,
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        url: canonicalUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        articleSection: post.category,
        ...(post.keywords && post.keywords.length > 0
          ? { keywords: post.keywords.join(', ') }
          : {}),
        image: imageUrl,
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          name: post.author,
        },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
          { name: post.title, url: canonicalUrl },
        ],
        breadcrumbId,
        false
      ),
      ...(post.faqs && post.faqs.length > 0
        ? [buildFaqSchema(post.faqs, faqId, false)]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-[#0B3951] pt-24 sm:pt-28 pb-20 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />

      <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#1C8DC8]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-[#116c9c]/5 rounded-full blur-[140px] pointer-events-none" />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1081b7] hover:text-[#116c9c] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Guides</span>
          </Link>
          {post.targetRegion && (
            <span className="px-3 py-1 rounded-full bg-[#1C8DC8]/10 text-[#116c9c] text-xs font-semibold">
              {post.targetRegion}
            </span>
          )}
        </div>

        {/* Article Header Card */}
        <header className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-sm mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1C8DC8]/10 text-[#116c9c] text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>

          <h1 className="font-display font-[900] text-2xl sm:text-4xl md:text-[42px] text-[#0B3951] tracking-tight leading-[1.15] mb-4">
            {post.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-slate-100 text-xs text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#1C8DC8]" />
              <span>{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#1C8DC8]" />
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#1C8DC8]" />
              <span>{post.readTime}</span>
            </span>
          </div>
        </header>

        {/* Article Body */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8 mb-10">
          {post.sections && post.sections.length > 0 ? (
            post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B3951] leading-snug">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="p-4 sm:p-5 rounded-xl bg-[#f0f9ff] border border-[#38aae3]/25 text-sm text-[#0B3951] font-medium leading-relaxed">
                    {section.callout}
                  </div>
                )}
              </section>
            ))
          ) : paragraphBlocks.length > 0 ? (
            <div className="space-y-5">
              {paragraphBlocks.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <p className="font-sans text-base text-slate-700 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {/* Inline Free Trial Funnel Banner */}
          <div className="p-6 rounded-xl bg-gradient-to-r from-[#f0f9ff] to-white border border-[#1C8DC8]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1081b7] block">
                3-Day Free Trial Class
              </span>
              <h2 className="font-display font-bold text-lg text-[#0B3951]">
                Learn 1-on-1 with Certified Quran &amp; Tajweed Teachers
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Personalized classes for kids, teens, and adults across the US, UK, Canada, and Australia.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <TrialModalButton
                courseName={post.ctaCourse}
                className="py-3 px-5 rounded-xl"
              >
                <span>Book Free Trial</span>
              </TrialModalButton>
              <Link
                href="/free-trial"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1081b7] hover:underline px-2 py-2"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Optional FAQs */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm mb-10 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#0B3951] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#1C8DC8]" />
              <span>Frequently Asked Questions</span>
            </h2>
            <div className="space-y-4">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5"
                >
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#0B3951]">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedPosts.length > 0 && (
          <section className="mb-12 space-y-5">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B3951]">
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:border-[#1C8DC8]/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#1C8DC8] uppercase tracking-wider block mb-2">
                      {related.category}
                    </span>
                    <h3 className="font-display font-bold text-base text-[#0B3951] group-hover:text-[#116c9c] transition-colors mb-2 leading-snug">
                      {related.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-4 border-t border-slate-100 text-xs font-semibold text-[#1081b7]">
                    <span>{related.readTime}</span>
                    <span className="inline-flex items-center gap-1">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-6">
        <CourseCtaCard courseName={post.ctaCourse} />
      </section>
    </div>
  );
}
