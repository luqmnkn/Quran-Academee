export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  updatedAt?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  targetRegion?: string;
  featuredImage?: string;
  imageAlt?: string;
  sections?: BlogSection[];
  content?: string[];
  body?: string;
  faqs?: BlogFaq[];
  ctaCourse?: string;
  relatedSlugs?: string[];
}

export const BLOG_TOPICS = [
  'Tajweed & Pronunciation',
  'Hifz & Revision Methods',
  'Quran Learning for Kids',
  'Islamic Studies & Character',
] as const;

export const BLOG_POSTS: BlogPost[] = [];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getRelatedBlogPosts(currentPost: BlogPost, limit = 3): BlogPost[] {
  if (BLOG_POSTS.length <= 1) return [];

  if (currentPost.relatedSlugs && currentPost.relatedSlugs.length > 0) {
    const explicit = currentPost.relatedSlugs
      .map((slug) => getBlogPostBySlug(slug))
      .filter((post): post is BlogPost => Boolean(post && post.slug !== currentPost.slug));
    if (explicit.length > 0) {
      return explicit.slice(0, limit);
    }
  }

  const sameCategory = BLOG_POSTS.filter(
    (post) => post.slug !== currentPost.slug && post.category === currentPost.category
  );
  const others = BLOG_POSTS.filter(
    (post) => post.slug !== currentPost.slug && post.category !== currentPost.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}
