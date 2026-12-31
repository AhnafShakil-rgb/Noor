'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { LANGS } from '@/lib/i18n';
import { useLang } from './Providers';

const NAV = [
  { href: '/quran', key: 'quran' },
  { href: '/quran-quotes', key: 'quotes' },
  { href: '/hadith', key: 'hadith' },
  { href: '/duas', key: 'duas' },
  { href: '/articles', key: 'articles' },
] as const;

const MORE = [
  { href: '/prayer-times', key: 'prayerTimes' },
  { href: '/tasbih', key: 'tasbih' },
  { href: '/names-of-allah', key: 'names' },
  { href: '/glossary', key: 'glossary' },
  { href: '/calendar', key: 'calendar' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const;

export default function Header() {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('noor-theme', next ? 'dark' : 'light');
    setDark(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-subtle" style={{ background: 'color-mix(in srgb, var(--bg) 92%, transparent)', backdropFilter: 'blur(12px)' }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Noor al-Quran home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-gold-300 shadow-sm">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-tight" style={{ color: 'var(--text)' }}>Noor al-Quran</span>
            <span className="block text-[11px] muted">نور القرآن</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV.map(n => <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-emerald-900/5 dark:hover:bg-white/5">{tr[n.key]}</Link>)}
          <div className="relative">
            <button type="button" onClick={() => setMore(v => !v)} className="rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-emerald-900/5 dark:hover:bg-white/5" aria-expanded={more}>
              {tr.more} ▾
            </button>
            {more && <div className="card absolute right-0 top-full mt-2 w-56 p-1.5 shadow-xl">
              {MORE.map(n => <Link key={n.href} href={n.href} onClick={() => setMore(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-emerald-900/5 dark:hover:bg-white/5">{tr[n.key]}</Link>)}
            </div>}
          </div>
        </nav>

        <div className="flex items-center gap-1.5">
          <Link href="/search" className="btn btn-ghost btn-sm" aria-label={tr.search}><Search className="h-4 w-4" /><span className="hidden sm:inline">{tr.search}</span></Link>
          <div className="hidden items-center gap-0.5 rounded-lg border border-subtle p-0.5 sm:flex" role="group" aria-label="Language">
            {LANGS.map(l => <button key={l.id} type="button" onClick={() => setLang(l.id)} title={l.native}
              className={`rounded-md px-2 py-1 text-[11px] font-bold transition ${lang === l.id ? 'bg-emerald-900 text-white' : 'muted hover:text-emerald-800'}`}>{l.label}</button>)}
          </div>
          <button type="button" onClick={toggleTheme} className="btn btn-ghost btn-sm" aria-label="Toggle dark mode">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => setOpen(v => !v)} className="btn btn-ghost btn-sm lg:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && <div className="border-t border-subtle px-4 py-4 lg:hidden" style={{ background: 'var(--surface)' }}>
        <div className="grid grid-cols-2 gap-2">
          {[...NAV, ...MORE].map(n => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold surface">{tr[n.key]}</Link>)}
        </div>
        <div className="mt-3 flex gap-1">
          {LANGS.map(l => <button key={l.id} type="button" onClick={() => setLang(l.id)} className={`chip ${lang === l.id ? '!bg-emerald-900 !text-white' : ''}`}>{l.native}</button>)}
        </div>
      </div>}
    </header>
  );
}
