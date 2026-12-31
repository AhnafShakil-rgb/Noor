'use client';

import Link from 'next/link';
import ShareBar from './ShareBar';
import { makeQuoteImage } from '@/lib/quote-image';
import type { Quote } from '@/lib/types';

export default function QuoteCard({ quote, featured = false }: { quote: Quote; featured?: boolean }) {
  const shareText = `${quote.translationEn} — Qur'an ${quote.surah}:${quote.ayah}`;
  return (
    <article className={`card card-hover p-5 sm:p-7 ${featured ? 'ring-1 ring-gold-500/40' : ''}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {quote.topics.map(tp => <Link key={tp} href={`/quran-quotes/${tp}`} className="chip capitalize">{tp}</Link>)}
        </div>
        <Link href={`/quran/${quote.surah}/${quote.ayah}`} className="text-xs font-semibold text-emerald-800 dark:text-gold-300 hover:underline">
          {quote.reference} ↗
        </Link>
      </div>
      <p className="arabic text-right text-2xl sm:text-3xl mb-5" lang="ar" dir="rtl">{quote.arabic}</p>
      <p className="text-[15px] leading-relaxed mb-2">{quote.translationEn}</p>
      <p className="bn text-sm leading-relaxed muted mb-5">{quote.translationBn}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-4">
        <div className="text-xs muted">
          <Link href={`/quran/${quote.surah}`} className="font-semibold hover:underline">{quote.surahNameEn}</Link>
          <span className="mx-1.5">·</span>
          <Link href={`/quran-quotes/quote/${quote.id}`} className="hover:underline">Quote page</Link>
        </div>
        <ShareBar text={shareText} path={`/quran-quotes/quote/${quote.id}`} imageData={() => makeQuoteImage(quote)} compact />
      </div>
    </article>
  );
}
