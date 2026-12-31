import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import SearchBox from '@/components/SearchBox';

export const metadata = makeMetadata({
  title: 'Search the Quran, Quotes, Hadith, Duas & Articles',
  description: 'Search across the complete Quran in Arabic, English and Bengali, plus verified Quran quotes, authentic Hadith, Duas and Islamic articles — free, with no login.',
  path: '/search',
});

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Search' }]))}
    <Breadcrumbs items={[{ name: 'Search' }]} />
    <header className="mb-6">
      <div className="kicker">Find What You Need</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Search</h1>
      <p className="mt-2 text-sm muted">Search all 6,236 verses, curated quotes, Hadith, Duas and articles in Arabic, English or Bengali.</p>
    </header>
    <SearchBox initial={q || ''} autoFocus />
  </div>;
}
