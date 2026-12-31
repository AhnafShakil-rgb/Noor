import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getQuranIndex } from '@/lib/data';
import { rangeReaderAyahs } from '@/lib/reader';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuranReader from '@/components/QuranReader';

type Params = { params: Promise<{ number: string }> };

export function generateStaticParams() {
  return Array.from({ length: 30 }, (_, i) => ({ number: String(i + 1) }));
}

export async function generateMetadata({ params }: Params) {
  const num = Number((await params).number);
  const j = getQuranIndex().juz[num - 1];
  if (!j) return {};
  return makeMetadata({
    title: `Juz ${num} of the Quran — Read Online with Translation & Audio`,
    description: `Read Juz ${num} of the Quran (${j.start?.surah}:${j.start?.ayah} to ${j.end?.surah}:${j.end?.ayah}) with Uthmani Arabic, English and Bengali translations, word-by-word meanings and recitation.`,
    path: `/quran/juz/${num}`,
  });
}

export default async function JuzPage({ params }: Params) {
  const num = Number((await params).number);
  const index = getQuranIndex();
  const j = index.juz[num - 1];
  if (!j?.start || !j.end) notFound();
  const ayahs = rangeReaderAyahs(j.start.global, j.end.global);
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Quran', path: '/quran' }, { name: `Juz ${num}` }]))}
    <Breadcrumbs items={[{ name: 'Quran', path: '/quran' }, { name: `Juz ${num}` }]} />
    <header className="mb-7">
      <div className="kicker">30 Parts of the Quran</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Juz {num}</h1>
      <p className="text-sm muted mt-2">From {j.start.surah}:{j.start.ayah} to {j.end.surah}:{j.end.ayah} · {ayahs.length} verses</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {num > 1 && <Link href={`/quran/juz/${num - 1}`} className="chip">← Juz {num - 1}</Link>}
        {num < 30 && <Link href={`/quran/juz/${num + 1}`} className="chip">Juz {num + 1} →</Link>}
      </div>
    </header>
    <QuranReader ayahs={ayahs} />
  </div>;
}
