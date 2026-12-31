import { notFound } from 'next/navigation';
import { getQuranIndex, getSurah } from '@/lib/data';
import { surahReaderAyahs } from '@/lib/reader';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuranReader from '@/components/QuranReader';

type Params = { params: Promise<{ surah: string }> };

export function generateStaticParams() {
  return getQuranIndex().surahs.map(s => ({ surah: String(s.number) }));
}

export async function generateMetadata({ params }: Params) {
  const num = Number((await params).surah);
  const s = getSurah(num);
  if (!s) return {};
  return makeMetadata({
    title: `Surah ${s.englishName} (${s.number}) — Full Arabic, English & Bengali Translation`,
    description: `Read Surah ${s.englishName} (${s.name}, ${s.englishNameTranslation}) with Uthmani Arabic, Saheeh International English and Muhiuddin Khan Bengali translation, word-by-word meanings, Tafsir and audio. ${s.numberOfAyahs} verses.`,
    path: `/quran/${s.number}`,
  });
}

export default async function SurahPage({ params }: Params) {
  const num = Number((await params).surah);
  const s = getSurah(num);
  if (!s) notFound();
  const ayahs = surahReaderAyahs(num);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbLd([{ name: 'Quran', path: '/quran' }, { name: `Surah ${s.englishName}` }]),
      { '@type': 'WebPage', name: `Surah ${s.englishName}`, url: absUrl(`/quran/${s.number}`), inLanguage: ['ar', 'en', 'bn'] },
    ],
  };
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    {jsonLd(ld)}
    <Breadcrumbs items={[{ name: 'Quran', path: '/quran' }, { name: `Surah ${s.englishName}` }]} />
    <header className="mb-7">
      <div className="kicker">Surah {s.number} · {s.revelationType}</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">{s.englishName} <span className="text-lg font-semibold muted">({s.englishNameTranslation})</span></h1>
      <p className="arabic mt-3 text-right text-3xl text-emerald-900 dark:text-gold-300" dir="rtl">{s.name}</p>
      <p className="text-sm muted mt-2">{s.numberOfAyahs} verses · Uthmani Arabic · Saheeh International (EN) · Muhiuddin Khan (BN)</p>
    </header>
    <QuranReader ayahs={ayahs} surahNav={{
      prev: num > 1 ? num - 1 : undefined,
      next: num < 114 ? num + 1 : undefined,
      prevName: num > 1 ? getSurah(num - 1)?.englishName : undefined,
      nextName: num < 114 ? getSurah(num + 1)?.englishName : undefined,
    }} />
    <section className="mt-10 card p-6 text-sm leading-relaxed">
      <h2 className="font-bold text-lg mb-2">About Surah {s.englishName}</h2>
      <p className="muted">Surah {s.englishName} is chapter {s.number} of the Quran, revealed in {s.revelationType.toLowerCase()} period, comprising {s.numberOfAyahs} verses. Use the display toolbar to switch translations, show word-by-word meanings, read Tafsir al-Muyassar, adjust font sizes, select a reciter and bookmark verses locally on your device.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href="#top" className="chip">Back to top</a>
        <a href="/quran" className="chip">All 114 Surahs</a>
        <a href="/quran-quotes" className="chip">Quran Quotes</a>
      </div>
    </section>
  </div>;
}
