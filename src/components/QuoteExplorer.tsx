'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Shuffle, Search } from 'lucide-react';
import QuoteCard from './QuoteCard';
import { dailyIndex } from '@/lib/daily';
import type { Quote } from '@/lib/types';

export default function QuoteExplorer({ quotes, topics }: { quotes: Quote[]; topics: readonly { slug: string; name: string }[] }) {
  const [topic, setTopic] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [randomId, setRandomId] = useState<string | null>(null);

  const daily = quotes[dailyIndex(quotes.length)];
  const random = randomId ? quotes.find(q => q.id === randomId) : null;
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return quotes.filter(item => {
      if (topic !== 'all' && !item.topics.includes(topic)) return false;
      if (!q) return true;
      return `${item.arabic} ${item.translationEn} ${item.translationBn} ${item.reference} ${item.surahNameEn} ${item.topics.join(' ')}`.toLowerCase().includes(q);
    });
  }, [quotes, topic, query]);

  return <div>
    <div className="grid gap-4 lg:grid-cols-2 mb-8">
      <div>
        <div className="kicker mb-2">Daily Quran Quote</div>
        <QuoteCard quote={daily} featured />
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="kicker">Random Quran Quote</div>
          <button type="button" onClick={() => {
            const others = quotes.filter(q => q.id !== randomId);
            setRandomId(others[Math.floor(Math.random() * others.length)].id);
          }} className="btn btn-sm btn-primary"><Shuffle className="h-3.5 w-3.5" /> New quote</button>
        </div>
        <QuoteCard quote={random || daily} />
      </div>
    </div>

    <div className="card p-4 sm:p-5 mb-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 muted" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search quotes by keyword, reference or surah…" className="input pl-9" aria-label="Search Quran quotes" />
        </div>
        <div className="text-xs muted">{shown.length} quotes</div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setTopic('all')} className={`chip ${topic === 'all' ? '!bg-emerald-900 !text-white' : ''}`}>All topics</button>
        {topics.map(tp => <button key={tp.slug} type="button" onClick={() => setTopic(tp.slug)} className={`chip ${topic === tp.slug ? '!bg-emerald-900 !text-white' : ''}`}>{tp.name}</button>)}
      </div>
    </div>

    <div className="grid gap-5 md:grid-cols-2">
      {shown.map(q => <QuoteCard key={q.id} quote={q} />)}
    </div>
    {!shown.length && <p className="text-center muted py-12">No quotes matched your search. Try another keyword or topic.</p>}

    <section className="mt-12">
      <h2 className="section-title mb-4">Explore Quotes by Topic</h2>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {topics.map(tp => <Link key={tp.slug} href={`/quran-quotes/${tp.slug}`} className="card card-hover p-4">
          <div className="font-bold">{tp.name}</div>
          <div className="text-xs muted mt-1">{quotes.filter(q => q.topics.includes(tp.slug)).length} verified verses</div>
        </Link>)}
      </div>
    </section>
  </div>;
}
