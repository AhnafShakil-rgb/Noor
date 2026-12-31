import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getArticles, getDuas, getHadiths, getQuranIndex, getQuotes } from '@/lib/data';

// Built once into a static file. The filtering happens in the browser (SearchBox).
export const dynamic = 'force-static';
export const runtime = 'nodejs';

export async function GET() {
  const quran = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'generated', 'search.json'), 'utf8'));
  return NextResponse.json({
    quran,
    surahNames: getQuranIndex().surahs.map(s => s.englishName),
    quotes: getQuotes(),
    hadith: getHadiths(),
    duas: getDuas(),
    articles: getArticles(),
  });
}
