export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
}

export const BLOG_TOPICS = [
  'Tajweed & Pronunciation',
  'Hifz & Revision Methods',
  'Quran Learning for Kids',
  'Islamic Studies & Character',
] as const;

export const BLOG_POSTS: BlogPost[] = [];
