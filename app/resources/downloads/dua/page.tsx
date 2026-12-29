import { permanentRedirect } from 'next/navigation';
import { DUAS } from '@/lib/quranData';

export default function DuaIndexPage() {
  const defaultSlug = DUAS[0]?.slug || 'dua-when-starting-any-good-task';
  permanentRedirect(`/resources/downloads/dua/${defaultSlug}`);
}
