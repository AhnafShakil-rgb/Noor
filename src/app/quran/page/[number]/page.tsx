import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getQuranIndex } from '@/lib/data';
import { rangeReaderAyahs } from '@/lib/reader';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuranReader from '@/components/QuranReader';

type Params = { params: Promise<{ number: string }> };

export function generateStaticParams() {
  return Array.from({ length: 604 }, (_, i) => ({ number: String(i + 1) }));
}

export async function generateMetadata({ params }: Params) {
  const num = Number((await params).number);
  const p = getQuranIndex().pages[num - 1];
  if (!p) return {};
  return makeMetadata({
    title: `Quran Page ${num} — Mushaf Page ${num} with Translation & Audio`,
    description: `Read Mushaf page ${num} of the Quran (${p.start?.surah}:${p.start?.ayah} to ${p.end?.surah}:${p.end?.ayah}) with Uthmani Arabic, English and Bengali translations.`,
    path: `/quran/page/${num}`,
  });
}

export default async function MushafPage({ params }: Params) {
  const num = Number((await params).number);
  const index = getQuranIndex();
  const p = index.pages[num - 1];
  if (!p?.start || !p.end) notFound();
  const ayahs = rangeReaderAyahs(p.start.global, p.end.global);
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Quran', path: '/quran' }, { name: `Page ${num}` }]))}
    <Breadcrumbs items={[{ name: 'Quran', path: '/quran' }, { name: `Page ${num}` }]} />
    <header className="mb-7">
      <div className="kicker">604 Mushaf Pages</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Quran Page {num}</h1>
      <p className="text-sm muted mt-2">From {p.start.surah}:{p.start.ayah} to {p.end.surah}:{p.end.ayah} · {ayahs.length} verses</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {num > 1 && <Link href={`/quran/page/${num - 1}`} className="chip">← Page {num - 1}</Link>}
        {num < 604 && <Link href={`/quran/page/${num + 1}`} className="chip">Page {num + 1} →</Link>}
        <Link href={`/quran/${p.start.surah}`} className="chip">Surah {p.start.surah}</Link>
      </div>
    </header>
    <QuranReader ayahs={ayahs} />
  </div>;
}
