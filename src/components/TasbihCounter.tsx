'use client';

import { useEffect, useState } from 'react';
import { RotateCcw, Vibrate, Volume2 } from 'lucide-react';

const PHRASES = [
  { id: 'subhanallah', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah', en: 'Glory be to Allah', bn: 'আল্লাহ পবিত্র', target: 33 },
  { id: 'alhamdulillah', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah', en: 'All praise is for Allah', bn: 'সমস্ত প্রশংসা আল্লাহর', target: 33 },
  { id: 'allahuakbar', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar', en: 'Allah is the Greatest', bn: 'আল্লাহ সবচেয়ে বড়', target: 34 },
  { id: 'tahlil', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', tr: 'La ilaha illAllah', en: 'There is no god but Allah', bn: 'আল্লাহ ছাড়া কোনো ইলাহ নেই', target: 100 },
  { id: 'istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullah', en: 'I seek Allah’s forgiveness', bn: 'আমি আল্লাহর ক্ষমা প্রার্থনা করি', target: 100 },
  { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', tr: 'Allahumma salli ‘ala Muhammad', en: 'O Allah, send blessings upon Muhammad ﷺ', bn: 'হে আল্লাহ, মুহাম্মদের উপর বারাকা দান করুন', target: 100 },
];

export default function TasbihCounter() {
  const [phrase, setPhrase] = useState(PHRASES[0].id);
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [target, setTarget] = useState(33);
  const [ vibrate, setVibrate] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('noor-tasbih') || 'null');
      if (s) { setCount(s.count || 0); setTotal(s.total || 0); setTarget(s.target || 33); if (s.phrase) setPhrase(s.phrase); }
    } catch { /* ignore */ }
  }, []);

  const persist = (c: number, t: number, tg: number, p: string) => localStorage.setItem('noor-tasbih', JSON.stringify({ count: c, total: t, target: tg, phrase: p }));

  const press = () => {
    const next = count + 1;
    setCount(next); setTotal(total + 1);
    persist(next, total + 1, target, phrase);
    if (vibrate && typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(18);
    if (sound && typeof Audio !== 'undefined') {
      try { const ctx = new AudioContext(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.connect(g); g.connect(ctx.destination); o.frequency.value = 660; g.gain.value = 0.05; o.start(); o.stop(ctx.currentTime + 0.06); } catch { /* ignore */ }
    }
  };
  const reset = () => { setCount(0); persist(0, total, target, phrase); };
  const resetTotal = () => { setCount(0); setTotal(0); persist(0, 0, target, phrase); };
  const current = PHRASES.find(p => p.id === phrase)!;
  const pct = Math.min(100, (count / target) * 100);

  return <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
    <div className="card p-6 sm:p-10 text-center">
      <div className="kicker">Digital Tasbih · Saved on This Device</div>
      <p className="arabic mt-6 text-4xl sm:text-5xl text-emerald-900 dark:text-gold-300" dir="rtl" lang="ar">{current.ar}</p>
      <p className="mt-3 text-lg font-bold">{current.tr}</p>
      <p className="text-sm muted">{current.en} · <span className="bn">{current.bn}</span></p>

      <div className="my-8">
        <div className="text-6xl sm:text-7xl font-extrabold tabular-nums tracking-tight text-emerald-900 dark:text-gold-300">{count}</div>
        <div className="text-xs muted mt-1">of {target} per round · {total} total today and previously</div>
        <div className="mx-auto mt-4 h-2 max-w-sm overflow-hidden rounded-full surface-2">
          <div className="h-full rounded-full bg-gold-500 transition-all duration-200" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <button type="button" onClick={press} className="btn btn-primary mx-auto flex h-32 w-32 flex-col items-center justify-center rounded-full text-lg shadow-lg sm:h-36 sm:w-36" aria-label="Increment tasbih counter">
        <span className="text-2xl">✦</span><span>Tap to Count</span>
      </button>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={reset} className="btn btn-sm"><RotateCcw className="h-3.5 w-3.5" /> Reset round</button>
        <button type="button" onClick={resetTotal} className="btn btn-sm">Reset total</button>
        <button type="button" onClick={() => setVibrate(v => !v)} className={`btn btn-sm ${vibrate ? 'btn-primary' : ''}`}><Vibrate className="h-3.5 w-3.5" /> Vibrate</button>
        <button type="button" onClick={() => setSound(v => !v)} className={`btn btn-sm ${sound ? 'btn-primary' : ''}`}><Volume2 className="h-3.5 w-3.5" /> Sound</button>
      </div>
    </div>

    <aside className="space-y-4">
      <div className="card p-5">
        <h2 className="font-bold mb-3">Choose Dhikr</h2>
        <div className="space-y-2">
          {PHRASES.map(p => <button key={p.id} type="button" onClick={() => { setPhrase(p.id); setTarget(p.target); setCount(0); persist(0, total, p.target, p.id); }}
            className={`w-full rounded-xl border p-3 text-left transition ${phrase === p.id ? 'border-gold-500 accent-soft' : 'border-subtle hover:border-gold-500/60'}`}>
            <div className="arabic text-right text-xl" dir="rtl">{p.ar}</div>
            <div className="text-xs font-bold mt-1">{p.tr}</div>
            <div className="text-[11px] muted">{p.en}</div>
          </button>)}
        </div>
      </div>
      <div className="card p-5">
        <h2 className="font-bold mb-2">Round Target</h2>
        <div className="flex flex-wrap gap-1.5">
          {[33, 34, 99, 100].map(t => <button key={t} type="button" onClick={() => { setTarget(t); persist(count, total, t, phrase); }} className={`chip ${target === t ? '!bg-emerald-900 !text-white' : ''}`}>{t}</button>)}
        </div>
        <p className="text-xs muted mt-3 leading-relaxed">Your count stays in this browser's local storage. No account, tracking or ads.</p>
      </div>
    </aside>
  </div>;
}
