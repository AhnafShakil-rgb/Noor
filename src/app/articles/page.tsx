import Link from 'next/link';
import { getArticles } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = makeMetadata({
  title: 'Islamic Articles & Reflections — Quran, Hadith, History & Lifestyle',
  description: "Read well-sourced Islamic articles on the Quran, authentic Hadith, the Five Pillars, Ramadan, Du'a, Prophets' stories and gratitude. Clear, practical, free and no login required.",
  path: '/articles',
});

export default function ArticlesIndex() {
  const articles = getArticles();
  const categories = [...new Set(articles.map(a => a.category))].sort();
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Articles' }]))}
    <Breadcrumbs items={[{ name: 'Articles' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Sourced &amp; Edited with Care</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Islamic Articles</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        Thoughtful introductions to Quranic themes, authentic Hadith, Islamic history and daily practice. Every Quranic quotation is copied from verified text with exact references, with no AI-generated religious claims.
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">{categories.map(c => <span key={c} className="rounded-full border border-gold-300/40 px-3 py-1 text-xs text-gold-300">{c}</span>)}</div>
    </header>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map(a => <Link key={a.slug} href={`/articles/${a.slug}`} className="card card-hover p-6 flex flex-col">
        <span className="chip w-fit mb-3">{a.category}</span>
        <h2 className="font-bold text-lg leading-snug mb-3">{a.title}</h2>
        <p className="text-sm muted leading-relaxed flex-1">{a.metaDescription}</p>
        <div className="mt-5 flex items-center justify-between border-t border-subtle pt-3 text-xs muted">
          <span>{a.publishedAt} · {a.readingMinutes} min read</span>
          <span className="font-bold text-emerald-800 dark:text-gold-300">Read →</span>
        </div>
      </Link>)}
    </div>

    <section className="mt-12 card p-6 sm:p-8 text-sm leading-relaxed">
      <h2 className="font-bold text-lg mb-2">Editorial Standards</h2>
      <p className="muted">
        Our articles are educational introductions, not fatwas. Quranic Arabic and English quotations are verified against the Uthmani text and Saheeh International translation; Hadith references are drawn from the canonical collections. Where ritual or legal details vary among schools of thought, we encourage readers to consult a qualified local scholar. Corrections are always welcome through our contact page.
      </p>
    </section>
  </div>;
}
