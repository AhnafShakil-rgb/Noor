import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HADITH_COLLECTIONS, getHadiths } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import HadithExplorer from '@/components/HadithExplorer';

type Params = { params: Promise<{ collection: string }> };

export function generateStaticParams() {
  return HADITH_COLLECTIONS.map(c => ({ collection: c.id }));
}

export async function generateMetadata({ params }: Params) {
  const id = (await params).collection;
  const c = HADITH_COLLECTIONS.find(x => x.id === id);
  if (!c) return {};
  return makeMetadata({
    title: `${c.name} — Authentic Hadith in Arabic, English & Bengali`,
    description: `Browse curated narrations from ${c.name} (${c.arabic}), compiled by ${c.compiler}, with Arabic, English and Bengali texts, exact reference numbers and grading notes.`,
    path: `/hadith/${c.id}`,
  });
}

export default async function CollectionPage({ params }: Params) {
  const id = (await params).collection;
  const c = HADITH_COLLECTIONS.find(x => x.id === id);
  if (!c) notFound();
  const hadiths = getHadiths().filter(h => h.collection === id);
  const others = HADITH_COLLECTIONS.filter(x => x.id !== id);
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Hadith', path: '/hadith' }, { name: c.name }]))}
    <Breadcrumbs items={[{ name: 'Hadith', path: '/hadith' }, { name: c.name }]} />
    <header className="mb-8">
      <div className="kicker">Canonical Hadith Collection</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">{c.name}</h1>
      <p className="arabic mt-2 text-right text-3xl text-emerald-900 dark:text-gold-300" dir="rtl">{c.arabic}</p>
      <p className="text-sm muted mt-3">{c.compiler}</p>
      <p className="text-sm leading-relaxed mt-2 max-w-3xl">{c.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {c.grade && <span className="chip">{c.grade} collection</span>}
        {others.map(o => <Link key={o.id} href={`/hadith/${o.id}`} className="chip">{o.name}</Link>)}
      </div>
    </header>
    <HadithExplorer hadiths={hadiths} />
  </div>;
}
