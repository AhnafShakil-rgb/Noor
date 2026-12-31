import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Compass, Heart, MoonStar, Quote, Sparkles, Star, Sun, ScrollText } from 'lucide-react';
import { getArticles, getHadiths, getQuranIndex, getQuotes, getSurah } from '@/lib/data';
import { QUOTE_TOPICS } from '@/lib/data';
import { makeMetadata, jsonLd } from '@/lib/seo';
import ContinueReading from '@/components/ContinueReading';
import QuoteCard from '@/components/QuoteCard';
import { dailyIndex } from '@/lib/daily';

export const metadata = makeMetadata({
  title: 'Read Quran Online, Quran Quotes, Hadith & Duas — Free',
  description: 'Read the complete Quran with Arabic, English and Bengali translations, word-by-word meanings, audio and Tafsir. Explore verified Quran quotes by topic, authentic Hadith, Duas and Islamic articles. Free, no login.',
  path: '/',
});

function dayNumber() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

const QUICK = [
  { href: '/quran', icon: BookOpen, title: 'Read Quran', desc: '114 Surahs · 30 Juz · 604 pages', accent: 'emerald' },
  { href: '/quran-quotes', icon: Quote, title: 'Quran Quotes', desc: 'Verified verses by topic, with shareable images', accent: 'gold' },
  { href: '/hadith', icon: ScrollText, title: 'Authentic Hadith', desc: 'Six canonical collections, Arabic · EN · BN', accent: 'emerald' },
  { href: '/duas', icon: Heart, title: 'Islamic Duas', desc: 'Authentic supplications for daily life', accent: 'gold' },
  { href: '/prayer-times', icon: Compass, title: 'Prayer Times & Qibla', desc: 'Local prayer schedule and direction', accent: 'emerald' },
  { href: '/tasbih', icon: Sparkles, title: 'Tasbih Counter', desc: 'Digital dhikr counter, saved locally', accent: 'gold' },
];

export default function Home() {
  const index = getQuranIndex();
  const day = dayNumber();
  const dailyVerseRefs = [[2, 255], [1, 1], [2, 153], [94, 5], [39, 53], [13, 28], [17, 24], [55, 13], [3, 139], [2, 286]];
  const [vs, va] = dailyVerseRefs[day % dailyVerseRefs.length];
  const verse = getSurah(vs)!.ayahs[va - 1];
  const surah = getSurah(vs)!;

  const hadiths = getHadiths();
  const hadith = hadiths[(day * 7) % hadiths.length];
  const quotes = getQuotes();
  const dailyQuote = quotes[dailyIndex(quotes.length)];
  const articles = getArticles().slice(0, 6);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Is Noor al-Quran free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every feature — the complete Quran, translations, audio, quotes, Hadith, Duas, and articles — is completely free with no login, subscription, or ads.' } },
      { '@type': 'Question', name: 'Are the Quranic verses and quotes authentic?', acceptedAnswer: { '@type': 'Answer', text: 'All Quranic Arabic is taken from the verified Uthmani text via api.alquran.cloud, paired with Saheeh International (English) and Muhiuddin Khan (Bengali) translations. Every quote links to its exact Surah and Ayah.' } },
    ],
  };

  return <>
    {jsonLd(faqLd)}

    {/* Hero */}
    <section className="hero-grad geometric-bg relative overflow-hidden text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-300">
              <Sun className="h-3.5 w-3.5" /> 100% Free · No Login · Ad-Free
            </div>
            <p className="arabic mt-6 text-4xl text-gold-300 sm:text-5xl" dir="rtl">نور القرآن</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              Read the Quran. <span className="text-gold-300">Reflect deeply.</span> Share the light.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
              A calm, authentic Islamic library: the complete Quran in Arabic, English and Bengali with audio and word-by-word meanings, verified Quran quotes, authentic Hadith, Duas and educational articles.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/quran" className="btn btn-gold px-6 py-3"><BookOpen className="h-4 w-4" /> Read Quran Online</Link>
              <Link href="/quran-quotes" className="btn px-6 py-3 !border-white/30 !bg-white/10 !text-white hover:!bg-white/20"><Quote className="h-4 w-4" /> Explore Quran Quotes</Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[['114', 'Surahs'], ['30', 'Juz'], ['604', 'Mushaf Pages'], ['6,236', 'Verses']].map(([n, l]) => <div key={l}>
                <div className="text-2xl font-bold text-gold-300">{n}</div>
                <div className="text-xs text-emerald-50/70">{l}</div>
              </div>)}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="rounded-3xl border border-gold-300/25 bg-white/5 p-8 backdrop-blur-sm">
              <div className="text-xs font-bold uppercase tracking-widest text-gold-300"> verse of the day · {surah.englishName} {vs}:{va}</div>
              <p className="arabic mt-5 text-right text-4xl leading-[2.1] text-white" dir="rtl">{verse.ar}</p>
              <p className="mt-5 text-base leading-relaxed text-emerald-50/90">{verse.en}</p>
              <p className="bn mt-3 text-sm text-emerald-100/70">{verse.bn}</p>
              <Link href={`/quran/${vs}/${va}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:underline">Read in context <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* Quick navigation */}
      <section className="-mt-8 relative z-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK.map(q => <Link key={q.href} href={q.href} className="card card-hover flex items-center gap-4 p-4 shadow-sm">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${q.accent === 'gold' ? 'bg-gold-100 text-gold-600' : 'bg-emerald-900 text-gold-300'}`}><q.icon className="h-5 w-5" /></span>
            <span><span className="block font-bold">{q.title}</span><span className="block text-xs muted">{q.desc}</span></span>
            <ArrowRight className="ml-auto h-4 w-4 muted" />
          </Link>)}
        </div>
      </section>

      {/* Daily trio */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div><div className="kicker">For Today</div><h2 className="section-title">Daily Verse, Hadith &amp; Quote</h2></div>
          <Link href="/quran-quotes" className="text-sm font-semibold text-emerald-800 dark:text-gold-300 hover:underline">View all quotes →</Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <article className="card p-6">
            <div className="kicker mb-3">Daily Quran Verse</div>
            <p className="arabic text-right text-2xl mb-4" dir="rtl">{verse.ar}</p>
            <p className="text-sm leading-relaxed mb-3">{verse.en}</p>
            <p className="bn text-xs muted mb-4">{verse.bn}</p>
            <Link href={`/quran/${vs}/${va}`} className="text-xs font-bold text-emerald-800 dark:text-gold-300 hover:underline">{surah.englishName} {vs}:{va} ↗</Link>
          </article>
          <article className="card p-6">
            <div className="kicker mb-3">Daily Hadith</div>
            <p className="arabic text-right text-xl mb-4" dir="rtl">{hadith.arabic}</p>
            <p className="text-sm leading-relaxed mb-3 line-clamp-6">{hadith.english}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-800 dark:text-gold-300">{hadith.reference}</span>
              {hadith.grade && <span className="chip">{hadith.grade}</span>}
            </div>
          </article>
          <QuoteCard quote={dailyQuote} featured />
        </div>
      </section>

      {/* Continue reading */}
      <section className="mt-14">
        <h2 className="section-title mb-4">Continue Reading — No Account Needed</h2>
        <ContinueReading surahs={index.surahs} />
      </section>

      {/* Browse Surahs */}
      <section className="mt-16" id="surahs">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><div className="kicker">The Complete Quran</div><h2 className="section-title">Browse All 114 Surahs</h2></div>
          <div className="flex flex-wrap gap-2">
            {[1, 7, 13, 19, 25, 30].map(j => <Link key={j} href={`/quran/juz/${j}`} className="chip">Juz {j}</Link>)}
            <Link href="/quran" className="chip">All Juz &amp; Pages →</Link>
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {index.surahs.map(s => <Link key={s.number} href={`/quran/${s.number}`} className="card card-hover flex items-center gap-3 p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg accent-soft text-sm font-bold text-accent">{s.number}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold">{s.englishName}</span>
              <span className="block truncate text-[11px] muted">{s.englishNameTranslation} · {s.revelationType} · {s.numberOfAyahs} verses</span>
            </span>
            <span className="arabic text-lg text-emerald-900 dark:text-gold-300 max-w-[45%] truncate" dir="rtl">{s.name}</span>
          </Link>)}
        </div>
      </section>

      {/* Popular quotes */}
      <section className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><div className="kicker">Most Searched</div><h2 className="section-title">Quran Quotes by Topic</h2></div>
          <Link href="/quran-quotes" className="text-sm font-semibold text-emerald-800 dark:text-gold-300 hover:underline">All Quran Quotes →</Link>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {QUOTE_TOPICS.map(tp => <Link key={tp.slug} href={`/quran-quotes/${tp.slug}`} className="chip">{tp.name}</Link>)}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {[quotes[0], quotes[6], quotes[15], quotes[24]].filter(Boolean).map(q => <QuoteCard key={q.id} quote={q} />)}
        </div>
      </section>

      {/* Articles */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div><div className="kicker">Islamic Knowledge</div><h2 className="section-title">Articles &amp; Reflections</h2></div>
          <Link href="/articles" className="text-sm font-semibold text-emerald-800 dark:text-gold-300 hover:underline">All Articles →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(a => <Link key={a.slug} href={`/articles/${a.slug}`} className="card card-hover p-5 flex flex-col">
            <span className="chip w-fit mb-3">{a.category}</span>
            <h3 className="font-bold text-base leading-snug mb-2">{a.title}</h3>
            <p className="text-sm muted line-clamp-3 flex-1">{a.metaDescription}</p>
            <span className="mt-4 text-xs font-semibold text-emerald-800 dark:text-gold-300">{a.readingMinutes} min read · {a.publishedAt} →</span>
          </Link>)}
        </div>
      </section>

      {/* Tools */}
      <section className="mt-16">
        <div className="kicker mb-2">More Free Tools</div>
        <h2 className="section-title mb-6">Daily Practice &amp; Learning</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: '/calendar', icon: Calendar, title: 'Islamic Calendar', desc: 'Today’s Hijri date and upcoming months' },
            { href: '/prayer-times', icon: Compass, title: 'Prayer Times & Qibla', desc: 'Find prayer times for your city and Qibla direction' },
            { href: '/names-of-allah', icon: Star, title: '99 Names of Allah', desc: 'Arabic, transliteration, English & Bengali meanings' },
            { href: '/glossary', icon: MoonStar, title: 'Islamic Glossary', desc: 'Clear definitions of essential Islamic terms' },
          ].map(x => <Link key={x.href} href={x.href} className="card card-hover p-5">
            <x.icon className="h-5 w-5 text-gold-600 mb-3" />
            <div className="font-bold">{x.title}</div>
            <p className="text-xs muted mt-1 leading-relaxed">{x.desc}</p>
          </Link>)}
        </div>
      </section>
    </div>
  </>;
}
