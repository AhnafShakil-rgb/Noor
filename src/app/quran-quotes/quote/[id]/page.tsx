import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getQuotes } from '@/lib/data';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCard from '@/components/QuoteCard';

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getQuotes().map(q => ({ id: q.id }));
}

export async function generateMetadata({ params }: Params) {
  const id = (await params).id;
  const q = getQuotes().find(x => x.id === id);
  if (!q) return {};
  return makeMetadata({
    title: `Quran Quote ${q.reference} — ${q.surahNameEn} | Arabic, English & Bengali`,
    description: `“${q.translationEn.slice(0, 130)}${q.translationEn.length > 130 ? '…' : ''}” — Verified Quran quote ${q.reference} with Arabic, English and Bengali translation, shareable image and link to the original verse.`,
    path: `/quran-quotes/quote/${q.id}`,
  });
}

export default async function QuotePage({ params }: Params) {
  const id = (await params).id;
  const q = getQuotes().find(x => x.id === id);
  if (!q) notFound();
  const related = getQuotes().filter(x => x.id !== q.id && x.topics.some(tp => q.topics.includes(tp))).slice(0, 4);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbLd([{ name: 'Quran Quotes', path: '/quran-quotes' }, { name: q.reference }]),
      { '@type': 'CreativeWork', name: `Quran Quote ${q.reference}`, url: absUrl(`/quran-quotes/quote/${q.id}`), inLanguage: ['ar', 'en', 'bn'], text: q.translationEn, isPartOf: { '@type': 'Book', name: 'The Quran' } },
    ],
  };
  return <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    {jsonLd(ld)}
    <Breadcrumbs items={[{ name: 'Quran Quotes', path: '/quran-quotes' }, { name: q.reference }]} />
    <header className="mb-6">
      <div className="kicker">Verified Quran Quote · {q.reference}</div>
      <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Surah {q.surahNameEn}, Verse {q.ayah}</h1>
      <div className="mt-2 flex flex-wrap gap-1.5">{q.topics.map(tp => <Link key={tp} href={`/quran-quotes/${tp}`} className="chip capitalize">{tp}</Link>)}</div>
    </header>
    <QuoteCard quote={q} featured />
    <div className="mt-5 flex flex-wrap gap-2">
      <Link href={`/quran/${q.surah}/${q.ayah}`} className="btn btn-primary btn-sm">Read Verse {q.surah}:{q.ayah} in Context →</Link>
      <Link href={`/quran/${q.surah}`} className="btn btn-sm">Full Surah {q.surahNameEn}</Link>
      <Link href="/quran-quotes" className="btn btn-sm">All Quran Quotes</Link>
    </div>
    {related.length > 0 && <section className="mt-12">
      <h2 className="section-title mb-4">Related Quran Quotes</h2>
      <div className="grid gap-5 md:grid-cols-2">{related.map(x => <QuoteCard key={x.id} quote={x} />)}</div>
    </section>}
  </div>;
}
