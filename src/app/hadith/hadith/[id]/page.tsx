import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHadith, getHadiths } from '@/lib/data';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareBar from '@/components/ShareBar';

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getHadiths().map(h => ({ id: h.id }));
}

export async function generateMetadata({ params }: Params) {
  const h = getHadith((await params).id);
  if (!h) return {};
  return makeMetadata({
    title: `${h.reference} — ${h.collectionName} | Arabic, English & Bengali`,
    description: `${h.english.slice(0, 150)}${h.english.length > 150 ? '…' : ''} — Read ${h.reference} with Arabic, English and Bengali text and source details.`,
    path: `/hadith/hadith/${h.id}`,
  });
}

export default async function HadithDetailPage({ params }: Params) {
  const h = getHadith((await params).id);
  if (!h) notFound();
  const related = getHadiths().filter(x => x.id !== h.id && (x.collection === h.collection || x.topics.some(t => h.topics.includes(t)))).slice(0, 4);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbLd([{ name: 'Hadith', path: '/hadith' }, { name: h.collectionName, path: `/hadith/${h.collection}` }, { name: h.reference }]),
      { '@type': 'WebPage', name: h.reference, url: absUrl(`/hadith/hadith/${h.id}`), inLanguage: ['ar', 'en', 'bn'] },
    ],
  };
  return <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    {jsonLd(ld)}
    <Breadcrumbs items={[{ name: 'Hadith', path: '/hadith' }, { name: h.collectionName, path: `/hadith/${h.collection}` }, { name: h.reference }]} />
    <header className="mb-6">
      <div className="kicker">{h.collectionArabic} · {h.collectionName}</div>
      <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Hadith {h.reference}</h1>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="chip">{h.reference}</span>
        {h.grade && <span className="chip">{h.grade}</span>}
        {h.topics.map(t => <span key={t} className="chip capitalize">{t}</span>)}
      </div>
    </header>
    <article className="card p-6 sm:p-9">
      <div className="kicker mb-2">Arabic</div>
      <p className="arabic text-right text-2xl leading-[2.15] mb-7" dir="rtl" lang="ar">{h.arabic}</p>
      <div className="border-t border-subtle pt-6">
        <div className="kicker mb-2">English Translation</div>
        <p className="text-base leading-relaxed">{h.english}</p>
      </div>
      <div className="border-t border-subtle pt-6 mt-6">
        <div className="kicker mb-2">বাংলা অনুবাদ</div>
        <p className="bn text-base leading-relaxed">{h.bengali}</p>
      </div>
      <div className="border-t border-subtle pt-5 mt-7">
        <div className="text-xs muted leading-relaxed">
          <strong>Reference:</strong> {h.reference} (Arabic numbering: {h.arabicNumber}) · <strong>Authenticity note:</strong> {h.gradeNote}
        </div>
        <div className="mt-4"><ShareBar text={`${h.english.slice(0, 220)}… — ${h.reference}`} path={`/hadith/hadith/${h.id}`} /></div>
      </div>
    </article>
    {related.length > 0 && <section className="mt-10">
      <h2 className="section-title mb-4">Related Hadith</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {related.map(x => <Link key={x.id} href={`/hadith/hadith/${x.id}`} className="card card-hover p-4 block">
          <div className="text-xs font-bold text-emerald-800 dark:text-gold-300 mb-1">{x.reference}</div>
          <p className="text-sm line-clamp-3">{x.english}</p>
        </Link>)}
      </div>
    </section>}
  </div>;
}
