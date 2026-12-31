'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookOpen, Trash2 } from 'lucide-react';
import type { SurahMeta } from '@/lib/types';

type Progress = { surah: number; ayah: number; at: number };
type Bookmark = { surah: number; ayah: number; text: string };

export default function ContinueReading({ surahs }: { surahs: SurahMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem('noor-progress') || 'null');
      if (p?.surah) setProgress(p);
      setBookmarks(JSON.parse(localStorage.getItem('noor-bookmarks') || '[]'));
    } catch { /* ignore */ }
  }, []);
  const remove = (b: Bookmark) => {
    const next = bookmarks.filter(x => !(x.surah === b.surah && x.ayah === b.ayah));
    setBookmarks(next);
    localStorage.setItem('noor-bookmarks', JSON.stringify(next));
  };
  const meta = progress ? surahs.find(s => s.number === progress.surah) : null;

  return <div className="grid gap-4 sm:grid-cols-2">
    <div className="card p-5">
      <div className="flex items-center gap-2 font-bold mb-2"><BookOpen className="h-4 w-4 text-emerald-800" /> Continue Reading</div>
      {progress && meta ? (
        <div>
          <p className="text-sm">Last read: <Link href={`/quran/${progress.surah}#ayah-${progress.ayah}`} className="font-bold text-emerald-800 dark:text-gold-300 hover:underline">{meta.englishName} {progress.surah}:{progress.ayah}</Link></p>
          <p className="text-xs muted mt-1">{meta.name} · Saved on this device</p>
          <Link href={`/quran/${progress.surah}#ayah-${progress.ayah}`} className="btn btn-primary btn-sm mt-3">Resume</Link>
        </div>
      ) : <p className="text-sm muted leading-relaxed">Start reading any Surah — your place is saved automatically on this device, with no account needed.</p>}
    </div>
    <div className="card p-5">
      <div className="flex items-center gap-2 font-bold mb-2"><Bookmark className="h-4 w-4 text-emerald-800" /> Your Bookmarks ({bookmarks.length})</div>
      {bookmarks.length ? <ul className="space-y-2 max-h-40 overflow-auto">
        {bookmarks.slice(0, 8).map(b => <li key={`${b.surah}-${b.ayah}`} className="flex items-center justify-between gap-2 text-sm">
          <Link href={`/quran/${b.surah}#ayah-${b.ayah}`} className="truncate hover:underline">{surahs.find(s => s.number === b.surah)?.englishName} {b.surah}:{b.ayah}</Link>
          <button type="button" onClick={() => remove(b)} className="muted hover:text-red-600" aria-label="Remove bookmark"><Trash2 className="h-3.5 w-3.5" /></button>
        </li>)}
      </ul> : <p className="text-sm muted">Tap the bookmark icon beside any verse to save it locally.</p>}
    </div>
  </div>;
}
