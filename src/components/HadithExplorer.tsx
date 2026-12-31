'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { Hadith } from '@/lib/types';

export default function HadithExplorer({ hadiths }: { hadiths: Hadith[] }) {
  const [query, setQuery] = useState('');
  const [collection, setCollection] = useState('all');
  const [topic, setTopic] = useState('all');
  const collections = [...new Set(hadiths.map(h => h.collection))];
  const topics = [...new Set(hadiths.flatMap(h => h.topics))].sort();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hadiths.filter(h => {
      if (collection !== 'all' && h.collection !== collection) return false;
      if (topic !== 'all' && !h.topics.includes(topic)) return false;
      if (!q) return true;
      return `${h.arabic} ${h.english} ${h.bengali} ${h.reference} ${h.collectionName}`.toLowerCase().includes(q);
    });
  }, [hadiths, query, collection, topic]);

  return <div>
    <div className="card p-4 sm:p-5 mb-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 muted" />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Hadith by keyword, reference or narrator…" className="input pl-9" aria-label="Search Hadith" />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setCollection('all')} className={`chip ${collection === 'all' ? '!bg-emerald-900 !text-white' : ''}`}>All collections</button>
        {collections.map(c => <button key={c} type="button" onClick={() => setCollection(c)} className={`chip ${collection === c ? '!bg-emerald-900 !text-white' : ''}`}>{hadiths.find(h => h.collection === c)?.collectionName}</button>)}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setTopic('all')} className={`chip ${topic === 'all' ? '!bg-emerald-900 !text-white' : ''}`}>All topics</button>
        {topics.map(t => <button key={t} type="button" onClick={() => setTopic(t)} className={`chip capitalize ${topic === t ? '!bg-emerald-900 !text-white' : ''}`}>{t}</button>)}
      </div>
      <div className="mt-3 text-xs muted">{filtered.length} narrations shown</div>
    </div>

    <div className="grid gap-4 lg:grid-cols-2">
      {filtered.map(h => <article key={h.id} className="card card-hover p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Link href={`/hadith/${h.collection}`} className="text-xs font-bold text-emerald-800 dark:text-gold-300 hover:underline">{h.collectionName} · {h.reference}</Link>
          {h.grade && <span className="chip">{h.grade}</span>}
        </div>
        <p className="arabic text-right text-xl mb-4 leading-[2.1]" dir="rtl" lang="ar">{h.arabic}</p>
        <p className="text-sm leading-relaxed mb-2 line-clamp-5">{h.english}</p>
        <p className="bn text-xs leading-relaxed muted mb-4 line-clamp-4">{h.bengali}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3 text-xs">
          <div className="flex flex-wrap gap-1">{h.topics.map(t => <Link key={t} href={`/hadith?topic=${t}`} className="chip capitalize !text-[11px]">{t}</Link>)}</div>
          <Link href={`/hadith/hadith/${h.id}`} className="font-bold text-emerald-800 dark:text-gold-300 hover:underline">Full hadith →</Link>
        </div>
      </article>)}
    </div>
    {!filtered.length && <p className="card p-8 text-center muted">No narrations matched. Try another keyword or clear the filters.</p>}
  </div>;
}
