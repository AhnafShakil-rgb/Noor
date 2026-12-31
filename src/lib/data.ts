import fs from 'node:fs';
import path from 'node:path';
import type { Article, Dua, GlossaryTerm, Hadith, NameOfAllah, QuranIndex, Quote, Surah, SurahMeta } from './types';

export type { Article, ArticleSection, Ayah, Dua, GlossaryTerm, Hadith, NameOfAllah, QuranIndex, Quote, Surah, SurahMeta } from './types';
export { DUAS_CATEGORIES, HADITH_COLLECTIONS, QUOTE_TOPICS, RECITERS, surahAudio, verseAudio } from './constants';

const DATA = path.join(process.cwd(), 'src', 'data');
const GEN = path.join(DATA, 'generated');
const cache = new Map<string, unknown>();

function readJson<T>(file: string): T {
  if (cache.has(file)) return cache.get(file) as T;
  const data = JSON.parse(fs.readFileSync(file, 'utf8')) as T;
  cache.set(file, data);
  return data;
}

export function getQuranIndex(): QuranIndex {
  return readJson<QuranIndex>(path.join(GEN, 'index.json'));
}

export function globalAyahNumber(surah: number, ayah: number): number {
  const list = getQuranIndex().surahs;
  let total = 0;
  for (const s of list) {
    if (s.number === surah) return total + ayah;
    total += s.numberOfAyahs;
  }
  return ayah;
}

export function getSurah(number: number): Surah | null {
  if (number < 1 || number > 114) return null;
  return readJson<Surah>(path.join(GEN, 'surahs', `${number}.json`));
}

export function getAllSurahs(): Surah[] {
  return getQuranIndex().surahs.map(s => getSurah(s.number)!);
}

export function getQuotes(): Quote[] {
  return readJson<Quote[]>(path.join(DATA, 'quotes.json'));
}

export function getQuote(id: string): Quote | undefined {
  return getQuotes().find(q => q.id === id);
}

export function getHadiths(): Hadith[] {
  return readJson<Hadith[]>(path.join(GEN, 'hadith.json'));
}

export function getHadith(id: string): Hadith | undefined {
  return getHadiths().find(h => h.id === id);
}

export function getDuas(): Dua[] {
  const file = path.join(DATA, 'duas.json');
  return fs.existsSync(file) ? readJson<Dua[]>(file) : [];
}

export function getArticles(): Article[] {
  const file = path.join(DATA, 'articles.json');
  return fs.existsSync(file) ? readJson<Article[]>(file) : [];
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find(a => a.slug === slug);
}

export function getNames(): NameOfAllah[] {
  const file = path.join(DATA, 'names.json');
  return fs.existsSync(file) ? readJson<NameOfAllah[]>(file) : [];
}

export function getGlossary(): GlossaryTerm[] {
  const file = path.join(DATA, 'glossary.json');
  return fs.existsSync(file) ? readJson<GlossaryTerm[]>(file) : [];
}
