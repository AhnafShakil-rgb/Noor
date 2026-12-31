'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import type { NameOfAllah } from '@/lib/types';

export default function NamesExplorer({ names }: { names: NameOfAllah[] }) {
  const [q, setQ] = useState('');
  const shown = names.filter(n => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return `${n.number} ${n.arabic} ${n.transliteration} ${n.english} ${n.bengali}`.toLowerCase().includes(s);
  });
  return <div>
    <div className="relative mb-6 max-w-xl">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 muted" />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search the 99 Names by meaning, transliteration or number…" className="input pl-9" aria-label="Search 99 Names of Allah" />
    </div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {shown.map(n => <article key={n.number} className="card card-hover p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold muted">#{n.number}</span>
          {n.reference && <span className="text-[10px] muted">{n.reference}</span>}
        </div>
        <div className="arabic text-right text-3xl text-emerald-900 dark:text-gold-300 mt-1 mb-2" dir="rtl" lang="ar">{n.arabic}</div>
        <div className="font-bold text-base">{n.transliteration}</div>
        <div className="text-sm mt-0.5">{n.english}</div>
        <div className="bn text-xs muted mt-1">{n.bengali}</div>
      </article>)}
    </div>
    {!shown.length && <p className="card p-8 text-center muted">No names matched your search.</p>}
  </div>;
}
