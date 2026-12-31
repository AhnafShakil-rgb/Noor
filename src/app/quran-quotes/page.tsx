import Link from 'next/link';
import { getQuotes, QUOTE_TOPICS } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteExplorer from '@/components/QuoteExplorer';

export const metadata = makeMetadata({
  title: 'Quran Quotes — Verses About Allah, Patience, Mercy & More',
  description: 'Explore verified Quran quotes in Arabic, English and Bengali with exact Surah:Ayah references. Search, filter by 18 topics, copy, share, or download beautiful quote images. Free, no login.',
  path: '/quran-quotes',
});

export default function QuotesIndex() {
  const quotes = getQuotes();
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Are these Quran quotes authentic?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every quote is a real Quranic verse from the verified Uthmani text (api.alquran.cloud), translated by Saheeh International and Muhiuddin Khan, with its exact Surah and Ayah reference and a direct link to the verse.' } },
      { '@type': 'Question', name: 'Can I download Quran quote images?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Each quote includes a free image download button and one-click sharing to WhatsApp, X, Facebook and Telegram, with no registration required.' } },
    ],
  };
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd([breadcrumbLd([{ name: 'Quran Quotes' }]), faqLd])}
    <Breadcrumbs items={[{ name: 'Quran Quotes' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Verified Verses · Exact References</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Quran Quotes</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        Share the beauty and guidance of the Quran. Every quote is a real verse in Uthmani Arabic with Saheeh International English and Muhiuddin Khan Bengali translations, an exact reference, and a link back to the original ayah.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-gold-300">
        <span className="rounded-full border border-gold-300/40 px-3 py-1">{quotes.length} curated verses</span>
        <span className="rounded-full border border-gold-300/40 px-3 py-1">{QUOTE_TOPICS.length} topics</span>
        <span className="rounded-full border border-gold-300/40 px-3 py-1">Free shareable images</span>
      </div>
    </header>
    <QuoteExplorer quotes={quotes} topics={QUOTE_TOPICS} />
    <section className="mt-14 card p-6 sm:p-8">
      <h2 className="section-title mb-3">About Our Quran Quotes</h2>
      <p className="text-sm leading-relaxed muted max-w-3xl">
        Quotes are selected from the complete Quran data snapshot and never paraphrased or rewritten. Each quotation preserves the Uthmani Arabic script and its published translation. Click any reference to read the surrounding verses, word-by-word meanings, Tafsir and audio recitation. For precise legal or theological understanding, please consult a qualified scholar and read the verse in context.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/quran" className="chip">Read the Full Quran →</Link>
        <Link href="/about" className="chip">Sources &amp; Verification →</Link>
      </div>
    </section>
  </div>;
}
