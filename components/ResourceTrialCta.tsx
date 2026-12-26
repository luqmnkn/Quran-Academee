import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import TrialModalButton from '@/components/TrialModalButton';

interface ResourceTrialCtaProps {
  title?: string;
  description?: string;
  courseName?: string;
  badge?: string;
  compact?: boolean;
  className?: string;
}

export default function ResourceTrialCta({
  title = 'Learn 1-on-1 with a Certified Quran Teacher',
  description = 'Practice proper Tajweed, pronunciation, and daily recitation live with an experienced male or female scholar. Start with 3 free trial classes, no card required.',
  courseName = 'Quran Recitation & Reading',
  badge = '3-Day Free Trial',
  compact = false,
  className = '',
}: ResourceTrialCtaProps) {
  if (compact) {
    return (
      <div
        className={`bg-gradient-to-r from-[#0B3951] to-[#116c9c] text-white p-4 border border-[#38aae3]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm ${className}`}
      >
        <div className="space-y-0.5 text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
            {badge}
          </span>
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
            {title}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <TrialModalButton
            courseName={courseName}
            variant="white"
            className="py-2.5 px-4 rounded-none text-[11px] font-extrabold"
          >
            <span>Book Free Trial</span>
          </TrialModalButton>
          <Link
            href="/free-trial"
            className="inline-flex items-center gap-1 px-3 py-2 text-[11px] font-bold text-sky-100 hover:text-white hover:underline"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-br from-[#0B3951] via-[#0D4B6C] to-[#116c9c] text-white p-5 sm:p-6 border border-[#38aae3]/30 shadow-md space-y-3.5 ${className}`}
    >
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 border border-white/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
        <Sparkles className="w-3 h-3" />
        <span>{badge}</span>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display font-extrabold text-base sm:text-lg text-white leading-snug">
          {title}
        </h3>
        <p className="text-xs text-slate-200 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <TrialModalButton
          courseName={courseName}
          variant="white"
          className="py-3 px-5 rounded-none text-xs font-extrabold"
        >
          <span>Book 3-Day Free Trial</span>
        </TrialModalButton>
        <Link
          href="/free-trial"
          className="inline-flex items-center gap-1.5 px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
        >
          <span>Free Trial Page</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
