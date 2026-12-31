import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getQuotes, QUOTE_TOPICS } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCard from '@/components/QuoteCard';

type Params = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return QUOTE_TOPICS.map(t => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Params) {
  const slug = (await params).topic;
  const topic = QUOTE_TOPICS.find(t => t.slug === slug);
  if (!topic) return {};
  const count = getQuotes().filter(q => q.topics.includes(slug)).length;
  return makeMetadata({
    title: `Quran Quotes About ${topic.name} — Arabic, English & Bengali`,
    description: `${count} verified Quran quotes about ${topic.name.toLowerCase()} (${topic.arabic}). Read authentic verses with exact references, translations, copy, share and free quote image downloads.`,
    path: `/quran-quotes/${slug}`,
  });
}

export default async function TopicPage({ params }: Params) {
  const slug = (await params).topic;
  const topic = QUOTE_TOPICS.find(t => t.slug === slug);
  if (!topic) notFound();
  const quotes = getQuotes().filter(q => q.topics.includes(slug));
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Quran Quotes', path: '/quran-quotes' }, { name: topic.name }]))}
    <Breadcrumbs items={[{ name: 'Quran Quotes', path: '/quran-quotes' }, { name: topic.name }]} />
    <header className="mb-8">
      <div className="kicker">Quran Quotes by Topic · {topic.arabic}</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Quran Quotes About {topic.name}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed muted sm:text-base">{topic.description} {quotes.length} verified verses with exact references.</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <Link href="/quran-quotes" className="chip">All topics</Link>
        {QUOTE_TOPICS.filter(t => t.slug !== slug).map(t => <Link key={t.slug} href={`/quran-quotes/${t.slug}`} className="chip">{t.name}</Link>)}
      </div>
    </header>
    <div className="grid gap-5 md:grid-cols-2">
      {quotes.map(q => <QuoteCard key={q.id} quote={q} />)}
    </div>
    {!quotes.length && <p className="card p-8 text-center muted">No curated quotes in this topic yet. <Link href="/quran" className="underline">Search the full Quran</Link>.</p>}
  </div>;
}
