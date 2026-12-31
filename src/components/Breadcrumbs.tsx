import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { breadcrumbLd, jsonLd } from '@/lib/seo';

export default function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return <>
    {jsonLd(breadcrumbLd(items.map(i => ({ name: i.name, path: i.path || '/' }))))}
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs muted">
      <Link href="/" className="hover:text-emerald-800">Home</Link>
      {items.map((item, i) => <span key={i} className="inline-flex items-center gap-1.5">
        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        {item.path && i < items.length - 1 ? <Link href={item.path} className="hover:text-emerald-800">{item.name}</Link> : <span className="font-semibold" style={{ color: 'var(--text)' }}>{item.name}</span>}
      </span>)}
    </nav>
  </>;
}
