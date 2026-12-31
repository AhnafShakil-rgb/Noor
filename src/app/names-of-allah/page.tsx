import { getNames } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import NamesExplorer from '@/components/NamesExplorer';

export const metadata = makeMetadata({
  title: '99 Names of Allah (Asma ul-Husna) — Arabic, English & Bengali',
  description: 'Explore the 99 Beautiful Names of Allah (Asma ul-Husna) with Uthmani-style Arabic, transliteration, English and Bengali meanings, and scriptural references where applicable. Free to browse and search.',
  path: '/names-of-allah',
});

export default function NamesPage() {
  const names = getNames();
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: '99 Names of Allah' }]))}
    <Breadcrumbs items={[{ name: '99 Names of Allah' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Asma ul-Husna · الأسماء الحسنى</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">99 Names of Allah</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        "And to Allah belong the best names, so invoke Him by them." (Qur'an 7:180) Browse the well-known 99 Names with Arabic, transliteration, English and Bengali meanings and verified references.
      </p>
    </header>
    <NamesExplorer names={names} />
    <section className="mt-10 card p-6 text-sm leading-relaxed">
      <h2 className="font-bold text-lg mb-2">A Note on the Names of Allah</h2>
      <p className="muted">
        The 99 Names are drawn from the Quran and authentic Sunnah. Meanings in English and Bengali are concise approximations; the Arabic carries deeper linguistic and theological nuance. References are listed where a name or its root appears explicitly in the Quran or the well-known hadith on the ninety-nine names. For careful study, consult qualified scholarly tafsir.
      </p>
    </section>
  </div>;
}
