import Link from 'next/link';
import { BookOpen, Search } from 'lucide-react';
import { getQuranIndex, QUOTE_TOPICS } from '@/lib/data';
import { makeMetadata, jsonLd } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import SearchBox from '@/components/SearchBox';

export const metadata = makeMetadata({
  title: 'Read Quran Online — Arabic, English & Bengali Translation, Audio',
  description: 'Read all 114 Surahs of the Quran online with verified Uthmani Arabic, Saheeh International English and Muhiuddin Khan Bengali translations, word-by-word meanings, Tafsir and verse-by-verse audio.',
  path: '/quran',
});

export default function QuranPage() {
  const index = getQuranIndex();
  return <>
    {jsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Read Quran Online', description: metadata.description, url: '/quran' })}
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: 'Quran' }]} />
      <div className="hero-grad rounded-3xl p-7 text-white sm:p-10">
        <div className="kicker">The Holy Quran</div>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Read Quran Online</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
          Verified Uthmani Arabic, English (Saheeh International) and Bengali (Muhiuddin Khan) translations, word-by-word meanings, Tafsir al-Muyassar and recitation by trusted Qaris — completely free, no login.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/quran/1" className="btn btn-gold btn-sm"><BookOpen className="h-3.5 w-3.5" /> Start with Al-Fatiha</Link>
          <Link href="/quran/36" className="btn btn-sm !border-white/30 !bg-white/10 !text-white">Surah Yasin</Link>
          <Link href="/quran/55" className="btn btn-sm !border-white/30 !bg-white/10 !text-white">Surah Ar-Rahman</Link>
          <Link href="/quran/2" className="btn btn-sm !border-white/30 !bg-white/10 !text-white">Surah Al-Baqara</Link>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="section-title mb-4 flex items-center gap-2"><Search className="h-5 w-5" /> Search the Quran</h2>
        <SearchBox />
      </section>

      <section className="mt-12">
        <h2 className="section-title mb-2">All 114 Surahs</h2>
        <p className="text-sm muted mb-5">Select a Surah to read with translations, audio and verse-level tools.</p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {index.surahs.map(s => <Link key={s.number} href={`/quran/${s.number}`} className="card card-hover flex items-center gap-3 p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg accent-soft text-sm font-bold text-accent">{s.number}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold">{s.englishName}</span>
              <span className="block truncate text-[11px] muted">{s.englishNameTranslation} · {s.revelationType} · {s.numberOfAyahs} verses</span>
            </span>
            <span className="arabic text-lg text-emerald-900 dark:text-gold-300 max-w-[45%] truncate" dir="rtl">{s.name}</span>
          </Link>)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title mb-2">Browse by Juz (30 Parts)</h2>
        <p className="text-sm muted mb-5">Read the Quran in its traditional 30 equal sections.</p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
          {index.juz.map(j => <Link key={j.number} href={`/quran/juz/${j.number}`} className="card card-hover p-3.5 text-center">
            <div className="text-lg font-bold text-emerald-900 dark:text-gold-300">Juz {j.number}</div>
            <div className="text-[11px] muted mt-1">{j.start ? `${j.start.surah}:${j.start.ayah} – ${j.end?.surah}:${j.end?.ayah}` : ''}</div>
          </Link>)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title mb-2">Browse by Mushaf Page (604 Pages)</h2>
        <p className="text-sm muted mb-5">Follow the standard 604-page Quran manuscript order.</p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8 md:grid-cols-12">
          {index.pages.map(p => <Link key={p.number} href={`/quran/page/${p.number}`} className="card card-hover p-2 text-center text-xs font-semibold">{p.number}</Link>)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title mb-4">Explore Quran Quotes</h2>
        <div className="flex flex-wrap gap-2">{QUOTE_TOPICS.map(tp => <Link key={tp.slug} href={`/quran-quotes/${tp.slug}`} className="chip">{tp.name}</Link>)}</div>
      </section>
    </div>
  </>;
}
