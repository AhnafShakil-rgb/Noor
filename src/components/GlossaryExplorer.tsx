'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import type { GlossaryTerm } from '@/lib/types';

export default function GlossaryExplorer({ terms }: { terms: GlossaryTerm[] }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const cats = [...new Set(terms.map(t => t.category))].sort();
  const shown = terms.filter(t => {
    if (cat !== 'all' && t.category !== cat) return false;
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return `${t.term} ${t.arabic} ${t.definition} ${t.bengali}`.toLowerCase().includes(s);
  });
  return <div>
    <div className="card p-4 sm:p-5 mb-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 muted" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search Islamic terms, Arabic words or definitions…" className="input pl-9" aria-label="Search glossary" />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setCat('all')} className={`chip ${cat === 'all' ? '!bg-emerald-900 !text-white' : ''}`}>All ({terms.length})</button>
        {cats.map(c => <button key={c} type="button" onClick={() => setCat(c)} className={`chip ${cat === c ? '!bg-emerald-900 !text-white' : ''}`}>{c}</button>)}
      </div>
    </div>
    <div className="grid gap-3 md:grid-cols-2">
      {shown.map(t => <article key={t.term} className="card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold text-base">{t.term}</h2>
            <span className="chip mt-1 !text-[11px]">{t.category}</span>
          </div>
          <span className="arabic text-2xl text-emerald-900 dark:text-gold-300" dir="rtl" lang="ar">{t.arabic}</span>
        </div>
        <p className="text-sm leading-relaxed mt-3">{t.definition}</p>
        <p className="bn text-xs leading-relaxed muted mt-2">{t.bengali}</p>
      </article>)}
    </div>
    {!shown.length && <p className="card p-8 text-center muted">No terms matched your search.</p>}
  </div>;
}
