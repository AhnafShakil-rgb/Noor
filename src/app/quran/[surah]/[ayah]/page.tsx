import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getQuranIndex, getQuotes, getSurah, globalAyahNumber } from '@/lib/data';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareBar from '@/components/ShareBar';

type Params = { params: Promise<{ surah: string; ayah: string }> };

export function generateStaticParams() {
  return getQuranIndex().surahs.flatMap(s =>
    Array.from({ length: s.numberOfAyahs }, (_, i) => ({ surah: String(s.number), ayah: String(i + 1) }))
  );
}

export async function generateMetadata({ params }: Params) {
  const { surah, ayah } = await params;
  const s = getSurah(Number(surah));
  const a = s?.ayahs[Number(ayah) - 1];
  if (!s || !a) return {};
  const snippet = a.en.length > 155 ? `${a.en.slice(0, 152)}…` : a.en;
  return makeMetadata({
    title: `Qur'an ${s.number}:${a.n} — Surah ${s.englishName} Verse ${a.n}`,
    description: `${snippet} — Read Qur'an ${s.number}:${a.n} with Uthmani Arabic, Saheeh International English and Bengali translation, word-by-word meanings and audio.`,
    path: `/quran/${s.number}/${a.n}`,
  });
}

export default async function AyahPage({ params }: Params) {
  const { surah, ayah } = await params;
  const s = getSurah(Number(surah));
  const a = s?.ayahs[Number(ayah) - 1];
  if (!s || !a) notFound();
  const index = getQuranIndex();
  const g = globalAyahNumber(s.number, a.n);
  const quote = getQuotes().find(q => q.surah === s.number && q.ayah === a.n);

  // Previous / next global ayah
  let prev: { surah: number; ayah: number } | null = null;
  let next: { surah: number; ayah: number } | null = null;
  for (const meta of index.surahs) {
    const start = globalAyahNumber(meta.number, 1);
    const end = start + meta.numberOfAyahs - 1;
    if (g - 1 >= start && g - 1 <= end) prev = { surah: meta.number, ayah: g - 1 - start + 1 };
    if (g + 1 >= start && g + 1 <= end) next = { surah: meta.number, ayah: g + 1 - start + 1 };
  }

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbLd([{ name: 'Quran', path: '/quran' }, { name: `Surah ${s.englishName}`, path: `/quran/${s.number}` }, { name: `Verse ${a.n}` }]),
      { '@type': 'WebPage', name: `Qur'an ${s.number}:${a.n}`, url: absUrl(`/quran/${s.number}/${a.n}`), inLanguage: ['ar', 'en', 'bn'] },
    ],
  };

  return <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    {jsonLd(ld)}
    <Breadcrumbs items={[{ name: 'Quran', path: '/quran' }, { name: s.englishName, path: `/quran/${s.number}` }, { name: `Verse ${a.n}` }]} />
    <header className="mb-6">
      <div className="kicker">Qur'an {s.number}:{a.n} · Juz {a.juz} · Page {a.page}</div>
      <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Surah {s.englishName}, Verse {a.n}</h1>
      <p className="text-sm muted mt-1">{s.name} · {s.englishNameTranslation}</p>
    </header>

    <article className="card p-6 sm:p-9">
      <p className="arabic reader-ar text-right text-3xl sm:text-4xl mb-7" lang="ar" dir="rtl">{a.ar}</p>
      <div className="border-t border-subtle pt-6">
        <div className="kicker mb-2">Saheeh International (English)</div>
        <p className="text-lg leading-relaxed">{a.en}</p>
      </div>
      <div className="border-t border-subtle pt-6 mt-6">
        <div className="kicker mb-2">মুহিউদ্দীন খান (Bengali)</div>
        <p className="bn text-base leading-relaxed">{a.bn}</p>
      </div>
      {a.wbw.length > 0 && <div className="border-t border-subtle pt-6 mt-6">
        <div className="kicker mb-3">Word-by-Word Meaning</div>
        <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
          {a.wbw.map((w, i) => <span key={i} className="inline-flex flex-col items-center rounded-lg border border-subtle px-2.5 py-1.5 surface-2">
            <span className="arabic text-xl">{w.ar}</span><span className="text-[11px] muted" dir="ltr">{w.en}</span>
          </span>)}
        </div>
      </div>}
      {a.tafsir && <div className="border-t border-subtle pt-6 mt-6">
        <div className="kicker mb-2">Tafsir al-Muyassar (Arabic)</div>
        <p className="arabic text-right text-xl" lang="ar" dir="rtl">{a.tafsir}</p>
      </div>}
      <div className="border-t border-subtle pt-5 mt-7 flex flex-wrap items-center justify-between gap-3">
        <ShareBar text={`${a.en} — Qur'an ${s.number}:${a.n}`} path={`/quran/${s.number}/${a.n}`} />
        <Link href={`/quran/${s.number}#ayah-${a.n}`} className="text-sm font-semibold text-emerald-800 dark:text-gold-300 hover:underline">Read full Surah →</Link>
      </div>
    </article>

    {quote && <div className="mt-5 card p-5 flex flex-wrap items-center justify-between gap-3">
      <div><div className="kicker">Featured Quote</div><p className="text-sm mt-1">This verse is in our curated Quran Quotes collection.</p></div>
      <Link href={`/quran-quotes/quote/${quote.id}`} className="btn btn-sm btn-primary">View Quote Page &amp; Image →</Link>
    </div>}

    <nav className="mt-7 flex items-center justify-between gap-3">
      {prev ? <Link href={`/quran/${prev.surah}/${prev.ayah}`} className="btn btn-sm"><ChevronLeft className="h-4 w-4" /> {prev.surah}:{prev.ayah}</Link> : <span />}
      {next ? <Link href={`/quran/${next.surah}/${next.ayah}`} className="btn btn-sm ml-auto">{next.surah}:{next.ayah} <ChevronRight className="h-4 w-4" /></Link> : <span />}
    </nav>
  </div>;
}
