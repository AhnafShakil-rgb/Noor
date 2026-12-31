import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getArticles, getDuas, getHadiths, getQuranIndex, getQuotes } from '@/lib/data';

export const runtime = 'nodejs';

type SearchRow = [number, number, string, string, string];
let cachedQuran: SearchRow[] | null = null;
function quranRows(): SearchRow[] {
  if (!cachedQuran) {
    cachedQuran = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'generated', 'search.json'), 'utf8'));
  }
  return cachedQuran!;
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q')?.trim().toLowerCase() || '';
  if (q.length < 2) return NextResponse.json({ query: q, verses: [], quotes: [], hadith: [], duas: [], articles: [] });

  const surahs = getQuranIndex().surahs;
  const ref = q.match(/^(\d{1,3}):(\d{1,3})$/);
  const verses = quranRows().filter(r =>
    (ref && r[0] === Number(ref[1]) && r[1] === Number(ref[2])) ||
    `${r[2]} ${r[3]} ${r[4]} ${r[0]}:${r[1]}`.toLowerCase().includes(q)
  ).slice(0, 40).map(r => ({
    surah: r[0], ayah: r[1], ar: r[2], en: r[3], bn: r[4], surahName: surahs[r[0] - 1]?.englishName || '',
  }));
  const quotes = getQuotes().filter(x => `${x.arabic} ${x.translationEn} ${x.translationBn} ${x.topics.join(' ')}`.toLowerCase().includes(q)).slice(0, 12);
  const hadith = getHadiths().filter(x => `${x.arabic} ${x.english} ${x.bengali} ${x.collectionName}`.toLowerCase().includes(q)).slice(0, 12);
  const duas = getDuas().filter(x => `${x.arabic} ${x.english} ${x.bengali} ${x.titleEn} ${x.reference}`.toLowerCase().includes(q)).slice(0, 12);
  const articles = getArticles().filter(x => `${x.title} ${x.metaDescription} ${x.category} ${x.sections.map(s => s.paragraphs?.join(' ') || '').join(' ')}`.toLowerCase().includes(q))
    .slice(0, 10).map(x => ({ slug: x.slug, title: x.title, category: x.category }));

  return NextResponse.json({ query: q, verses, quotes, hadith, duas, articles });
}
