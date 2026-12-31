'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Loader2 } from 'lucide-react';
import type { Article, Dua, Hadith, Quote } from '@/lib/types';

type Result = {
  query: string;
  verses: { surah: number; ayah: number; ar: string; en: string; bn: string; surahName: string }[];
  quotes: { id: string; translationEn: string; reference: string; topics: string[] }[];
  hadith: { id: string; english: string; reference: string }[];
  duas: { id: string; titleEn: string; reference: string }[];
  articles: { slug: string; title: string; category: string }[];
};

type Index = {
  quran: [number, number, string, string, string][];
  surahNames: string[];
  quotes: Quote[];
  hadith: Hadith[];
  duas: Dua[];
  articles: Article[];
};

let indexPromise: Promise<Index> | null = null;
function loadIndex(): Promise<Index> {
  indexPromise ??= fetch('/api/search')
    .then(r => { if (!r.ok) throw new Error('Search index not found'); return r.json() as Promise<Index>; })
    .catch(e => { indexPromise = null; throw e; });
  return indexPromise;
}

function search(index: Index, query: string): Result {
  const q = query.toLowerCase();
  const has = (text: string) => text.toLowerCase().includes(q);
  const ref = q.match(/^(\d{1,3}):(\d{1,3})$/);
  return {
    query: q,
    verses: index.quran
      .filter(r => (ref && r[0] === Number(ref[1]) && r[1] === Number(ref[2])) || has(`${r[2]} ${r[3]} ${r[4]} ${r[0]}:${r[1]}`))
      .slice(0, 40)
      .map(r => ({ surah: r[0], ayah: r[1], ar: r[2], en: r[3], bn: r[4], surahName: index.surahNames[r[0] - 1] || '' })),
    quotes: index.quotes.filter(x => has(`${x.arabic} ${x.translationEn} ${x.translationBn} ${x.topics.join(' ')}`)).slice(0, 12),
    hadith: index.hadith.filter(x => has(`${x.arabic} ${x.english} ${x.bengali} ${x.collectionName}`)).slice(0, 12),
    duas: index.duas.filter(x => has(`${x.arabic} ${x.english} ${x.bengali} ${x.titleEn} ${x.reference}`)).slice(0, 12),
    articles: index.articles
      .filter(x => has(`${x.title} ${x.metaDescription} ${x.category} ${x.sections.map(s => s.paragraphs?.join(' ') || '').join(' ')}`))
      .slice(0, 10),
  };
}

export default function SearchBox({ initial = '', autoFocus = false }: { initial?: string; autoFocus?: boolean }) {
  const [q, setQ] = useState(initial);
  const [data, setData] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('q');
    if (fromUrl) setQ(fromUrl);
  }, []);

  useEffect(() => {
    if (q.trim().length < 2) { setData(null); setLoading(false); return; }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const index = await loadIndex();
        if (!cancelled) setData(search(index, q.trim()));
      } catch { /* index could not be loaded; the next keystroke retries */ }
      finally { if (!cancelled) setLoading(false); }
    }, 250);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [q]);

  const total = data ? data.verses.length + data.quotes.length + data.hadith.length + data.duas.length + data.articles.length : 0;

  return <div>
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 muted" />
      <input value={q} onChange={e => setQ(e.target.value)} autoFocus={autoFocus}
        placeholder="Search Quran verses, quotes, Hadith, Duas, articles… (English, Arabic or Bengali)"
        className="input pl-12 py-3.5 text-base" aria-label="Search all content" />
      {loading && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin muted" />}
    </div>

    {data && <div className="mt-6">
      <p className="text-sm muted mb-4">Found results for <strong>“{data.query}”</strong> ({total} shown)</p>
      {total === 0 && <p className="card p-6 muted">No matches. Try a different word, a surah name, or a reference like “2:255”.</p>}

      {data.verses.length > 0 && <section className="mb-8">
        <h2 className="section-title text-xl mb-3">Quran Verses</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {data.verses.map(v => <Link key={`${v.surah}-${v.ayah}`} href={`/quran/${v.surah}/${v.ayah}`} className="card card-hover p-4 block">
            <div className="text-xs font-bold text-emerald-800 dark:text-gold-300 mb-2">{v.surahName} {v.surah}:{v.ayah}</div>
            <p className="arabic text-right text-lg mb-2">{v.ar}</p>
            <p className="text-sm line-clamp-3">{v.en}</p>
          </Link>)}
        </div>
      </section>}

      {data.quotes.length > 0 && <section className="mb-8">
        <h2 className="section-title text-xl mb-3">Quran Quotes</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.quotes.map(x => <Link key={x.id} href={`/quran-quotes/quote/${x.id}`} className="card card-hover p-4 block">
            <div className="text-xs font-bold text-emerald-800 dark:text-gold-300 mb-1">{x.reference}</div>
            <p className="text-sm">{x.translationEn}</p>
          </Link>)}
        </div>
      </section>}

      {data.hadith.length > 0 && <section className="mb-8">
        <h2 className="section-title text-xl mb-3">Hadith</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.hadith.map(x => <Link key={x.id} href={`/hadith/hadith/${x.id}`} className="card card-hover p-4 block">
            <div className="text-xs font-bold text-emerald-800 dark:text-gold-300 mb-1">{x.reference}</div>
            <p className="text-sm line-clamp-3">{x.english}</p>
          </Link>)}
        </div>
      </section>}

      {data.duas.length > 0 && <section className="mb-8">
        <h2 className="section-title text-xl mb-3">Duas</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.duas.map(x => <Link key={x.id} href="/duas" className="card card-hover p-4 block">
            <div className="font-bold text-sm">{x.titleEn}</div>
            <div className="text-xs muted mt-1">{x.reference}</div>
          </Link>)}
        </div>
      </section>}

      {data.articles.length > 0 && <section>
        <h2 className="section-title text-xl mb-3">Articles</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.articles.map(x => <Link key={x.slug} href={`/articles/${x.slug}`} className="card card-hover p-4 block">
            <div className="font-bold text-sm">{x.title}</div>
            <div className="text-xs muted mt-1">{x.category}</div>
          </Link>)}
        </div>
      </section>}
    </div>}
  </div>;
}
