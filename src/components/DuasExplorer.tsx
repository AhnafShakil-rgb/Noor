'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { DUAS_CATEGORIES } from '@/lib/constants';
import type { Dua } from '@/lib/types';
import ShareBar from './ShareBar';

export default function DuasExplorer({ duas }: { duas: Dua[] }) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const apply = () => {
      const m = window.location.hash.match(/^#cat-([a-z-]+)$/);
      if (m && DUAS_CATEGORIES.some(c => c.slug === m[1])) setCategory(m[1]);
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const shown = duas.filter(d => {
    if (category !== 'all' && d.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${d.titleEn} ${d.arabic} ${d.transliteration} ${d.english} ${d.bengali} ${d.reference}`.toLowerCase().includes(q);
  });

  const copyDua = async (d: Dua) => {
    try {
      await navigator.clipboard.writeText(`${d.arabic}\n\n${d.transliteration}\n\n${d.english}\n\n${d.bengali}\n\n— ${d.reference}`);
      setCopied(d.id);
      setTimeout(() => setCopied(null), 1600);
    } catch { /* ignore */ }
  };

  return <div>
    <div className="card p-4 sm:p-5 mb-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 muted" />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Duas by title, Arabic, transliteration, meaning or reference…" className="input pl-9" aria-label="Search Duas" />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setCategory('all')} className={`chip ${category === 'all' ? '!bg-emerald-900 !text-white' : ''}`}>All categories ({duas.length})</button>
        {DUAS_CATEGORIES.map(c => <button key={c.slug} id={`cat-${c.slug}`} type="button" onClick={() => setCategory(c.slug)} className={`chip scroll-mt-24 ${category === c.slug ? '!bg-emerald-900 !text-white' : ''}`}>{c.name}</button>)}
      </div>
      <div className="mt-3 text-xs muted">{shown.length} supplications shown</div>
    </div>

    <div className="grid gap-5 lg:grid-cols-2">
      {shown.map(d => <article key={d.id} id={d.id} className="card card-hover p-5 sm:p-6 scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-bold text-base">{d.titleEn}</h3>
            {d.titleBn && <div className="bn text-xs muted">{d.titleBn}</div>}
          </div>
          <span className="chip">{d.sourceType}</span>
        </div>
        <p className="arabic text-right text-2xl leading-[2.2] mb-4" dir="rtl" lang="ar">{d.arabic}</p>
        <p className="text-xs italic muted mb-3">{d.transliteration}</p>
        <p className="text-sm leading-relaxed mb-2">{d.english}</p>
        <p className="bn text-xs leading-relaxed muted mb-4">{d.bengali}</p>
        {d.notes && <p className="text-xs muted mb-3">{d.notes}</p>}
        <div className="border-t border-subtle pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-semibold text-emerald-800 dark:text-gold-300">{d.reference}</div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={() => copyDua(d)} className="btn btn-sm" aria-label="Copy Dua"><span>{copied === d.id ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}</span></button>
            <ShareBar text={`${d.arabic}\n\n${d.english} — ${d.reference}`} compact />
          </div>
        </div>
      </article>)}
    </div>
    {!shown.length && <p className="card p-8 text-center muted">No supplications matched. Try another keyword or category.</p>}
  </div>;
}
