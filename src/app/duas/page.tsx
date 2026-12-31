import Link from 'next/link';
import { DUAS_CATEGORIES, getDuas } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import DuasExplorer from '@/components/DuasExplorer';

export const metadata = makeMetadata({
  title: 'Authentic Islamic Duas — Arabic, Transliteration, English & Bengali',
  description: 'Authentic Islamic Duas from the Quran and Sunnah, organised into 12 categories with Arabic text, transliteration, English and Bengali meanings, and exact references. Free, no login.',
  path: '/duas',
});

export default function DuasPage() {
  const duas = getDuas();
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Duas' }]))}
    <Breadcrumbs items={[{ name: 'Duas' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Supplications from Quran &amp; Sunnah</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Islamic Duas</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        Turn to Allah with authentic supplications for every moment — morning and evening, before eating, travel, protection, forgiveness, parents and knowledge. Each Dua includes Arabic, careful transliteration, English and Bengali meanings, and its source reference.
      </p>
    </header>

    <section className="mb-8">
      <h2 className="section-title mb-3">Categories</h2>
      <div className="flex flex-wrap gap-2">
        {DUAS_CATEGORIES.map(c => <a key={c.slug} href={`#cat-${c.slug}`} className="chip">{c.name} <span className="arabic text-sm">{c.arabic}</span></a>)}
      </div>
    </section>

    <DuasExplorer duas={duas} />

    <section className="mt-12 card p-6 sm:p-8 text-sm leading-relaxed">
      <h2 className="font-bold text-lg mb-2">The Etiquette of Du'a</h2>
      <p className="muted">
        In Islam, du'a is an act of worship and a personal conversation with Allah. It may be made in any language, at any time, though the Quran and authentic Sunnah teach us specific moments and supplications that carry particular virtue — such as the last third of the night, between the adhan and iqamah, during sujood, and on Fridays. Begin with praise of Allah, send blessings upon the Prophet ﷺ, be sincere and humble, and conclude with "Ameen".
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/articles/dua-in-islam-etiquette-and-authentic-supplications" className="chip">Read: Du'a in Islam →</Link>
        <Link href="/about" className="chip">Our Sources →</Link>
      </div>
    </section>
  </div>;
}
