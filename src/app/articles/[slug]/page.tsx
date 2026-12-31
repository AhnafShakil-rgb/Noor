import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User } from 'lucide-react';
import { getArticle, getArticles } from '@/lib/data';
import { absUrl, breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareBar from '@/components/ShareBar';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return makeMetadata({
    title: a.metaTitle || a.title,
    description: a.metaDescription,
    path: `/articles/${a.slug}`,
    type: 'article',
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt || a.publishedAt,
  });
}

function refToLink(ref: string) {
  const m = ref.match(/^(\d{1,3}):(\d{1,3})/);
  if (m) return <Link href={`/quran/${m[1]}/${m[2]}`} className="chip">{ref}</Link>;
  return <span className="chip">{ref}</span>;
}

export default async function ArticlePage({ params }: Params) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const all = getArticles();
  const related = (a.related || []).map(s => all.find(x => x.slug === s)).filter(Boolean).slice(0, 3) as typeof all;
  const hasFaq = Boolean(a.faq?.length);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbLd([{ name: 'Articles', path: '/articles' }, { name: a.title }]),
      {
        '@type': 'Article',
        headline: a.title,
        description: a.metaDescription,
        image: absUrl('/og-image.svg'),
        datePublished: a.publishedAt,
        dateModified: a.updatedAt || a.publishedAt,
        author: { '@type': 'Person', name: a.author.name, jobTitle: a.author.role },
        publisher: { '@type': 'Organization', name: 'Noor al-Quran', url: absUrl('/') },
        mainEntityOfPage: absUrl(`/articles/${a.slug}`),
        articleSection: a.category,
      },
      ...(hasFaq ? [{ '@type': 'FAQPage', mainEntity: a.faq!.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] : []),
    ],
  };

  return <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    {jsonLd(ld)}
    <Breadcrumbs items={[{ name: 'Articles', path: '/articles' }, { name: a.title }]} />
    <article>
      <header className="mb-8">
        <span className="chip mb-4">{a.category}</span>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{a.title}</h1>
        <p className="mt-4 text-base leading-relaxed muted sm:text-lg">{a.metaDescription}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-subtle py-3 text-xs muted">
          <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {a.author.name} · {a.author.role}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {a.publishedAt}{a.updatedAt ? ` (updated ${a.updatedAt})` : ''}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {a.readingMinutes} min read</span>
        </div>
      </header>

      <div className="card p-6 sm:p-10">
        {/* Table of contents */}
        <nav aria-label="Table of contents" className="surface-2 rounded-xl p-5 mb-9">
          <div className="text-xs font-bold uppercase tracking-widest muted mb-2">In this article</div>
          <ol className="space-y-1.5 text-sm">
            {a.sections.map((s, i) => <li key={i}><a href={`#section-${i + 1}`} className="hover:underline">{s.heading}</a></li>)}
            {hasFaq && <li><a href="#faq" className="hover:underline">Frequently Asked Questions</a></li>}
          </ol>
        </nav>

        <div className="prose-islamic">
          {a.sections.map((s, i) => <section key={i} id={`section-${i + 1}`} className="scroll-mt-24">
            {s.level === 3 ? <h3>{s.heading}</h3> : <h2>{s.heading}</h2>}
            {s.paragraphs?.map((p, pi) => <p key={pi}>{p}</p>)}
            {s.bullets && s.bullets.length > 0 && <ul>{s.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul>}
            {s.quote && <blockquote className="my-6 rounded-2xl border border-gold-500/40 p-5 sm:p-6" style={{ background: 'var(--surface-2)' }}>
              <p className="arabic text-right text-2xl mb-3" dir="rtl" lang="ar">{s.quote.arabic}</p>
              <p className="text-sm leading-relaxed mb-1">{s.quote.translation}</p>
              <footer className="text-xs font-bold text-emerald-800 dark:text-gold-300">{s.quote.reference}</footer>
            </blockquote>}
          </section>)}

          {hasFaq && <section id="faq" className="mt-10 scroll-mt-24">
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-4">
              {a.faq!.map((f, i) => <div key={i} className="surface-2 rounded-xl p-4">
                <h3 className="font-bold text-base mb-1">{f.question}</h3>
                <p className="!mb-0 text-sm">{f.answer}</p>
              </div>)}
            </div>
          </section>}
        </div>

        {(a.quranReferences?.length > 0 || a.hadithReferences?.length > 0) && <section className="mt-10 border-t border-subtle pt-6">
          <h2 className="font-bold text-lg mb-3">References &amp; Further Reading</h2>
          {a.quranReferences?.length > 0 && <div className="mb-3">
            <div className="text-xs font-bold uppercase tracking-widest muted mb-2">Quran verses</div>
            <div className="flex flex-wrap gap-1.5">{a.quranReferences.map(r => <span key={r}>{refToLink(r)}</span>)}</div>
          </div>}
          {a.hadithReferences?.length > 0 && <div>
            <div className="text-xs font-bold uppercase tracking-widest muted mb-2">Hadith references</div>
            <div className="flex flex-wrap gap-1.5">{a.hadithReferences.map(r => <span key={r} className="chip">{r}</span>)}</div>
          </div>}
        </section>}

        <div className="mt-8 border-t border-subtle pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs muted">Free to read and share · No login required</div>
          <ShareBar text={`${a.title} — Noor al-Quran`} path={`/articles/${a.slug}`} />
        </div>
      </div>
    </article>

    {related.length > 0 && <section className="mt-12">
      <h2 className="section-title mb-4">Related Articles</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {related.map(x => <Link key={x.slug} href={`/articles/${x.slug}`} className="card card-hover p-5">
          <span className="chip mb-2">{x.category}</span>
          <h3 className="font-bold text-sm leading-snug">{x.title}</h3>
          <p className="text-xs muted mt-2 line-clamp-3">{x.metaDescription}</p>
        </Link>)}
      </div>
    </section>}
  </div>;
}
