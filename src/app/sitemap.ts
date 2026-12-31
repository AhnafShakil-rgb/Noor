import type { MetadataRoute } from 'next';
import { getArticles, getHadiths, getQuranIndex, getQuotes, HADITH_COLLECTIONS, QUOTE_TOPICS } from '@/lib/data';
import { absUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const out: MetadataRoute.Sitemap = [];
  const add = (path: string, priority = 0.6, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly') =>
    out.push({ url: absUrl(path), lastModified: now, changeFrequency, priority });

  ['', '/quran', '/quran-quotes', '/hadith', '/duas', '/articles', '/prayer-times', '/tasbih', '/names-of-allah', '/glossary', '/calendar', '/search', '/about', '/contact']
    .forEach(p => add(p, p === '' ? 1 : 0.9, 'weekly'));

  const index = getQuranIndex();
  index.surahs.forEach(s => add(`/quran/${s.number}`, 0.85, 'monthly'));
  index.juz.forEach(j => add(`/quran/juz/${j.number}`, 0.7));
  index.pages.forEach(p => add(`/quran/page/${p.number}`, 0.5));
  index.surahs.forEach(s => {
    for (let a = 1; a <= s.numberOfAyahs; a++) add(`/quran/${s.number}/${a}`, 0.55);
  });

  QUOTE_TOPICS.forEach(t => add(`/quran-quotes/${t.slug}`, 0.8, 'weekly'));
  const quotes = getQuotes();
  quotes.forEach(q => add(`/quran-quotes/quote/${q.id}`, 0.75, 'monthly'));

  HADITH_COLLECTIONS.forEach(c => add(`/hadith/${c.id}`, 0.8));
  getHadiths().forEach(h => add(`/hadith/hadith/${h.id}`, 0.6));

  getArticles().forEach(a => out.push({
    url: absUrl(`/articles/${a.slug}`),
    lastModified: new Date(a.updatedAt || a.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return out;
}
