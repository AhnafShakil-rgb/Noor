import Link from 'next/link';
import { HADITH_COLLECTIONS, getHadiths } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import HadithExplorer from '@/components/HadithExplorer';

export const metadata = makeMetadata({
  title: 'Authentic Hadith — Bukhari, Muslim & the Six Collections',
  description: 'Explore authentic Hadith from Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami at-Tirmidhi, Sunan an-Nasa\'i and Sunan Ibn Majah in Arabic, English and Bengali with references and grading notes.',
  path: '/hadith',
});

export default function HadithIndex() {
  const hadiths = getHadiths();
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Hadith' }]))}
    <Breadcrumbs items={[{ name: 'Hadith' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Prophetic Teachings · Verified Sources</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Authentic Hadith</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        Read narrations from the six canonical Hadith collections in Arabic, English and Bengali, with exact collection and hadith numbers, authenticity grading notes and clear source attribution.
      </p>
      <p className="mt-4 text-xs text-gold-300">Texts sourced from the open fawazahmed0/hadith-api dataset · Educational reference only</p>
    </header>

    <section className="mb-10">
      <h2 className="section-title mb-2">The Six Canonical Collections</h2>
      <p className="text-sm muted mb-5">Select a collection to browse its curated narrations.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {HADITH_COLLECTIONS.map(c => <Link key={c.id} href={`/hadith/${c.id}`} className="card card-hover p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold">{c.name}</h3>
            {c.grade && <span className="chip">{c.grade}</span>}
          </div>
          <p className="arabic mt-2 text-right text-xl text-emerald-900 dark:text-gold-300" dir="rtl">{c.arabic}</p>
          <p className="text-xs muted mt-2">{c.compiler}</p>
          <p className="text-xs muted mt-2 leading-relaxed">{c.description}</p>
          <div className="mt-3 text-xs font-bold text-emerald-800 dark:text-gold-300">{hadiths.filter(h => h.collection === c.id).length} curated narrations →</div>
        </Link>)}
      </div>
    </section>

    <section>
      <h2 className="section-title mb-4">Search &amp; Browse Curated Hadith</h2>
      <HadithExplorer hadiths={hadiths} />
    </section>

    <section className="mt-12 card p-6 sm:p-8 text-sm leading-relaxed">
      <h2 className="font-bold text-lg mb-2">About Hadith Authenticity</h2>
      <p className="muted">
        Hadith are evaluated by scholars through scrutiny of the chain of transmission (isnad) and the text (matn). Common grades include <strong>Sahih</strong> (authentic), <strong>Hasan</strong> (good) and <strong>Da'if</strong> (weak). Sahih al-Bukhari and Sahih Muslim are widely regarded as the most rigorously authenticated collections; the four Sunan contain a range of grades, so individual grading should be checked. This site displays the grading recorded in its source dataset and does not issue independent religious rulings — please consult a qualified scholar for detailed verification.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/about" className="chip">Sources &amp; Methodology →</Link>
        <Link href="/articles/authentic-hadith-how-grading-works" className="chip">Read: How Hadith Grading Works →</Link>
      </div>
    </section>
  </div>;
}
