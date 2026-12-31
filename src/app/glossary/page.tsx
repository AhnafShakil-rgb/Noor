import { getGlossary } from '@/lib/data';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import GlossaryExplorer from '@/components/GlossaryExplorer';

export const metadata = makeMetadata({
  title: 'Islamic Glossary — Arabic Terms Explained in English & Bengali',
  description: 'A free, clear Islamic glossary explaining essential Arabic terms from the Quran, Hadith, worship, belief and history in English and Bengali, with Arabic script.',
  path: '/glossary',
});

export default function GlossaryPage() {
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Islamic Glossary' }]))}
    <Breadcrumbs items={[{ name: 'Islamic Glossary' }]} />
    <header className="hero-grad rounded-3xl p-7 text-white sm:p-10 mb-8">
      <div className="kicker">Key Concepts · مصطلحات إسلامية</div>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Islamic Glossary</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
        Understand the Arabic words you meet while reading the Quran and Hadith. Searchable definitions in English and Bengali, with the original Arabic script and topic categories.
      </p>
    </header>
    <GlossaryExplorer terms={getGlossary()} />
  </div>;
}
