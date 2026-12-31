import Link from 'next/link';
import { SITE_NAME } from '@/lib/seo';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-subtle" style={{ background: 'var(--surface-2)' }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-gold-300 font-arabic text-xl">ن</span>
              <div>
                <div className="font-bold">{SITE_NAME}</div>
                <div className="text-xs muted">Quran &amp; Islamic Knowledge</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed muted">
              A free, ad-free, login-free Islamic learning platform. Read the Quran in Arabic, English and Bengali, explore verified quotes, authentic Hadith, Duas and articles.
            </p>
            <p className="mt-3 text-xs muted">100% free · No registration · No subscriptions</p>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">Quran &amp; Quotes</h3>
            <ul className="space-y-2 text-sm muted">
              <li><Link href="/quran" className="hover:text-emerald-800">Read Quran Online</Link></li>
              <li><Link href="/quran/juz/1" className="hover:text-emerald-800">30 Juz</Link></li>
              <li><Link href="/quran-quotes" className="hover:text-emerald-800">Quran Quotes</Link></li>
              <li><Link href="/quran-quotes/patience" className="hover:text-emerald-800">Quotes on Patience</Link></li>
              <li><Link href="/quran-quotes/mercy" className="hover:text-emerald-800">Quotes on Mercy</Link></li>
              <li><Link href="/names-of-allah" className="hover:text-emerald-800">99 Names of Allah</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">Knowledge Library</h3>
            <ul className="space-y-2 text-sm muted">
              <li><Link href="/hadith" className="hover:text-emerald-800">Authentic Hadith</Link></li>
              <li><Link href="/duas" className="hover:text-emerald-800">Islamic Duas</Link></li>
              <li><Link href="/articles" className="hover:text-emerald-800">Islamic Articles</Link></li>
              <li><Link href="/glossary" className="hover:text-emerald-800">Islamic Glossary</Link></li>
              <li><Link href="/calendar" className="hover:text-emerald-800">Islamic Calendar</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">Tools &amp; Trust</h3>
            <ul className="space-y-2 text-sm muted">
              <li><Link href="/prayer-times" className="hover:text-emerald-800">Prayer Times &amp; Qibla</Link></li>
              <li><Link href="/tasbih" className="hover:text-emerald-800">Tasbih Counter</Link></li>
              <li><Link href="/about" className="hover:text-emerald-800">Sources &amp; Methodology</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-800">Report a Correction</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-emerald-800">Sitemap</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-subtle pt-6 text-xs muted leading-relaxed">
          <p><strong>Source attribution:</strong> Quranic Arabic (Uthmani), word-by-word data and Tafsir al-Muyassar via api.alquran.cloud; English translation: Saheeh International; Bengali translation: Muhiuddin Khan; Hadith texts: fawazahmed0/hadith-api (Six Canonical Collections). Audio recitations streamed from Islamic Network CDN.</p>
          <p className="mt-2">This is an educational resource. For legal or ritual rulings, please consult a qualified local scholar. Every effort is made to verify references; corrections are welcome via our <Link href="/contact" className="underline">contact page</Link>.</p>
          <p className="mt-3">© {new Date().getFullYear()} {SITE_NAME}. Free for all, forever.</p>
        </div>
      </div>
    </footer>
  );
}
