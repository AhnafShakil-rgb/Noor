'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Check, Copy, Play, Pause, Settings2, Volume2, Sun, Moon, ChevronLeft, ChevronRight } from 'lucide-react';
import { RECITERS, surahAudio, verseAudio } from '@/lib/constants';
import ShareBar from './ShareBar';

export type ReaderAyah = {
  surah: number;
  surahName: string;
  global: number;
  n: number;
  ar: string;
  en: string;
  bn: string;
  tafsir: string;
  wbw: { ar: string; en: string }[];
  sajda: boolean;
};

type Props = {
  ayahs: ReaderAyah[];
  surahNav?: { prev?: number; next?: number; prevName?: string; nextName?: string };
};

export default function QuranReader({ ayahs, surahNav }: Props) {
  const [showEn, setShowEn] = useState(true);
  const [showBn, setShowBn] = useState(false);
  const [showWbw, setShowWbw] = useState(false);
  const [showTafsir, setShowTafsir] = useState(false);
  const [arSize, setArSize] = useState(34);
  const [trSize, setTrSize] = useState(16);
  const [darkReader, setDarkReader] = useState(false);
  const [settings, setSettings] = useState(false);
  const [reciter, setReciter] = useState<string>('ar.alafasy');
  const [repeat, setRepeat] = useState<number>(1);
  const [playingGlobal, setPlayingGlobal] = useState<number | null>(null);
  const [surahPlaying, setSurahPlaying] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const repeatCount = useRef(0);
  const [extras, setExtras] = useState<Record<string, { wbw: { ar: string; en: string }[]; tafsir: string }>>({});
  const loadedSurahs = useRef(new Set<number>());
  const [extrasLoading, setExtrasLoading] = useState(false);

  useEffect(() => {
    if (!showWbw && !showTafsir) return;
    const needed = [...new Set(ayahs.map(a => a.surah))].filter(s => !loadedSurahs.current.has(s));
    if (!needed.length) return;
    let cancelled = false;
    setExtrasLoading(true);
    Promise.all(needed.map(s => fetch(`/api/surah-extras/${s}`).then(r => r.ok ? r.json() : {}).then((d: Record<string, { wbw: { ar: string; en: string }[]; tafsir: string }>) => [s, d] as const)))
      .then(entries => {
        if (cancelled) return;
        const rows: Record<string, { wbw: { ar: string; en: string }[]; tafsir: string }> = {};
        for (const [s, d] of entries) {
          loadedSurahs.current.add(s);
          for (const [n, v] of Object.entries(d)) rows[`${s}-${n}`] = v;
        }
        setExtras(prev => ({ ...prev, ...rows }));
      })
      .finally(() => { if (!cancelled) setExtrasLoading(false); });
    return () => { cancelled = true; };
  }, [showWbw, showTafsir, ayahs]);

  useEffect(() => {
    try {
      const b = JSON.parse(localStorage.getItem('noor-bookmarks') || '[]');
      setBookmarks(b.map((x: { surah: number; ayah: number }) => `${x.surah}-${x.ayah}`));
    } catch { /* ignore */ }
    setDarkReader(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onEnd = () => {
      if (repeat === 0 || repeatCount.current < repeat - 1) { repeatCount.current++; a.currentTime = 0; a.play().catch(() => {}); }
      else { setPlayingGlobal(null); repeatCount.current = 0; }
    };
    a.addEventListener('ended', onEnd);
    return () => a.removeEventListener('ended', onEnd);
  }, [repeat]);

  const playVerse = (a: ReaderAyah) => {
    const el = audioRef.current;
    if (!el) return;
    if (playingGlobal === a.global && !el.paused) { el.pause(); setPlayingGlobal(null); return; }
    setSurahPlaying(false);
    el.src = verseAudio(reciter, a.global);
    repeatCount.current = 0;
    setPlayingGlobal(a.global);
    el.play().catch(() => setPlayingGlobal(null));
    localStorage.setItem('noor-progress', JSON.stringify({ surah: a.surah, ayah: a.n, at: Date.now() }));
  };

  const toggleSurahAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (surahPlaying && !el.paused) { el.pause(); setSurahPlaying(false); return; }
    const first = ayahs[0];
    if (!first) return;
    el.src = surahAudio(reciter, first.surah);
    el.onended = () => setSurahPlaying(false);
    setPlayingGlobal(null);
    setSurahPlaying(true);
    el.play().catch(() => setSurahPlaying(false));
  };

  const toggleBookmark = (a: ReaderAyah) => {
    const key = `${a.surah}-${a.n}`;
    let raw: { surah: number; ayah: number; text: string }[] = [];
    try { raw = JSON.parse(localStorage.getItem('noor-bookmarks') || '[]'); } catch { /* ignore */ }
    const exists = raw.some(x => x.surah === a.surah && x.ayah === a.n);
    const next = exists ? raw.filter(x => !(x.surah === a.surah && x.ayah === a.n)) : [...raw, { surah: a.surah, ayah: a.n, text: a.en.slice(0, 120) }];
    localStorage.setItem('noor-bookmarks', JSON.stringify(next));
    setBookmarks(next.map(x => `${x.surah}-${x.ayah}`));
  };

  const copyAyah = async (a: ReaderAyah) => {
    const text = `${a.ar}\n\n${a.en}${showBn ? `\n\n${a.bn}` : ''}\n\n— Qur'an ${a.surah}:${a.n}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(`${a.surah}-${a.n}`);
      setTimeout(() => setCopied(null), 1600);
    } catch { /* ignore */ }
  };

  return <div className={darkReader ? 'dark' : ''}>
    <audio ref={audioRef} preload="none" />
    <div className="card overflow-hidden" style={darkReader ? { background: '#16211d', color: '#ecf1ec', borderColor: '#2a3a34' } : {}}>
      {/* Toolbar */}
      <div className="border-b border-subtle p-3 sm:p-4" style={{ background: 'var(--surface-2)' }}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setSettings(v => !v)} className="btn btn-sm"><Settings2 className="h-4 w-4" /> Display &amp; Audio</button>
          <div className="flex gap-1">
            <button type="button" onClick={() => setShowEn(v => !v)} className={`chip ${showEn ? '!bg-emerald-900 !text-white' : ''}`}>English</button>
            <button type="button" onClick={() => setShowBn(v => !v)} className={`chip ${showBn ? '!bg-emerald-900 !text-white' : ''}`}>বাংলা</button>
            <button type="button" onClick={() => setShowWbw(v => !v)} className={`chip ${showWbw ? '!bg-emerald-900 !text-white' : ''}`}>Word by word</button>
            <button type="button" onClick={() => setShowTafsir(v => !v)} className={`chip ${showTafsir ? '!bg-emerald-900 !text-white' : ''}`}>Tafsir</button>
          </div>
          {RECITERS.some(r => r.id === reciter && r.surahAudio) && <button type="button" onClick={toggleSurahAudio} className="btn btn-sm btn-primary ml-auto">
            {surahPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />} {surahPlaying ? 'Pause Surah' : 'Play Surah'}
          </button>}
          <button type="button" onClick={() => setDarkReader(v => !v)} className="btn btn-sm" aria-label="Toggle reading mode">
            {darkReader ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {settings && <div className="mt-4 grid gap-4 rounded-xl border border-subtle p-4 sm:grid-cols-3" style={{ background: 'var(--surface)' }}>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Reciter</label>
            <select value={reciter} onChange={e => setReciter(e.target.value)} className="input text-sm">
              {RECITERS.map(r => <option key={r.id} value={r.id}>{r.name} ({r.arabic})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Verse repeat</label>
            <select value={repeat} onChange={e => setRepeat(Number(e.target.value))} className="input text-sm">
              <option value={1}>Once</option><option value={2}>2 times</option><option value={3}>3 times</option><option value={0}>Loop continuously</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Arabic font: {arSize}px</label>
            <input type="range" min={24} max={54} value={arSize} onChange={e => setArSize(Number(e.target.value))} className="w-full accent-emerald-800" />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold mb-1.5">Translation font: {trSize}px</label>
            <input type="range" min={13} max={22} value={trSize} onChange={e => setTrSize(Number(e.target.value))} className="w-full accent-emerald-800" />
          </div>
        </div>}
      </div>

      {/* Ayahs */}
      <div className="divide-y divide-emerald-900/10">
        {ayahs.map(a => {
          const key = `${a.surah}-${a.n}`;
          const bookmarked = bookmarks.includes(key);
          const isPlaying = playingGlobal === a.global && !audioRef.current?.paused;
          const extra = extras[key];
          const wbw = extra?.wbw || a.wbw;
          const tafsir = extra?.tafsir || a.tafsir;
          return <div key={key} id={`ayah-${a.n}`} className="p-5 sm:p-7 scroll-mt-24">
            <div className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-xs font-bold" style={{ color: 'var(--accent)' }} aria-label={`Ayah ${a.n}`}>
                <span className="font-arabic text-sm">{a.n}</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="arabic reader-ar text-right mb-4" lang="ar" dir="rtl" style={{ fontSize: `${arSize}px` }}>{a.ar}</p>

                {(showWbw || showTafsir) && extrasLoading && !extra && <div className="text-xs muted mb-3">Loading meanings…</div>}
                {showWbw && wbw.length > 0 && <div className="mb-4 rounded-xl border border-subtle p-4 surface-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider muted mb-3">Word-by-word (Arabic → English)</div>
                  <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
                    {wbw.map((w, i) => <span key={i} className="inline-flex flex-col items-center rounded-lg border border-subtle px-2.5 py-1.5" style={{ background: 'var(--surface)' }}>
                      <span className="arabic text-xl" style={{ fontSize: `${Math.max(18, arSize - 8)}px` }}>{w.ar}</span>
                      <span className="text-[11px] muted not-italic" dir="ltr">{w.en}</span>
                    </span>)}
                  </div>
                </div>}

                {showEn && <p className="mb-3 leading-relaxed" style={{ fontSize: `${trSize}px` }}>{a.en}</p>}
                {showBn && <p className="bn mb-3 leading-relaxed muted" style={{ fontSize: `${trSize}px` }}>{a.bn}</p>}
                {showTafsir && tafsir && <div className="rounded-xl border border-subtle p-4 mb-3 surface-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider muted mb-1.5">Tafsir al-Muyassar (Arabic)</div>
                  <p className="arabic text-right text-lg" lang="ar" dir="rtl">{tafsir}</p>
                </div>}
                {a.sajda && <div className="text-xs font-semibold text-gold-600 mb-2">﴿ سجدة ﴾ Prostration verse</div>}

                <div className="flex flex-wrap items-center gap-1.5 border-t border-subtle pt-3">
                  <button type="button" onClick={() => playVerse(a)} className="btn btn-sm" aria-label={`Play audio for ${a.surah}:${a.n}`}>
                    {isPlaying ? <Pause className="h-3.5 w-3.5 text-emerald-700" /> : <Volume2 className="h-3.5 w-3.5" />}
                    <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Listen'}</span>
                  </button>
                  <button type="button" onClick={() => toggleBookmark(a)} className="btn btn-sm" aria-label="Bookmark verse">
                    <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-gold-500 text-gold-500' : ''}`} />
                  </button>
                  <button type="button" onClick={() => copyAyah(a)} className="btn btn-sm" aria-label="Copy verse">
                    {copied === key ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                  <ShareBar text={`${a.en} — Qur'an ${a.surah}:${a.n}`} path={`/quran/${a.surah}/${a.n}`} compact />
                  <Link href={`/quran/${a.surah}/${a.n}`} className="ml-auto text-xs font-semibold text-emerald-800 dark:text-gold-300 hover:underline">Verse page ↗</Link>
                </div>
              </div>
            </div>
          </div>;
        })}
      </div>
    </div>

    {surahNav && <div className="mt-6 flex items-center justify-between gap-3">
      {surahNav.prev ? <Link href={`/quran/${surahNav.prev}`} className="btn"><ChevronLeft className="h-4 w-4" /> {surahNav.prevName || `Surah ${surahNav.prev}`}</Link> : <span />}
      {surahNav.next ? <Link href={`/quran/${surahNav.next}`} className="btn ml-auto">{surahNav.nextName || `Surah ${surahNav.next}`} <ChevronRight className="h-4 w-4" /></Link> : <span />}
    </div>}
  </div>;
}
