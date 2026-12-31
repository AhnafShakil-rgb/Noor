import type { Metadata } from 'next';

export const SITE_NAME = 'Noor al-Quran';
export const SITE_TAGLINE = 'Quran, Authentic Hadith, Duas & Islamic Knowledge — Free for Everyone';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://asweb.bond').replace(/\/$/, '');
export const SITE_DESCRIPTION =
  'Read the Quran online with Arabic, English and Bengali translations, word-by-word meanings, audio recitation, verified Quran quotes, authentic Hadith, Duas and Islamic articles. 100% free, no login required.';

export function absUrl(path = '/'): string {
  let p = path.startsWith('/') ? path : `/${path}`;
  // Pages are exported as folders, so their real address ends in "/". Files (with a dot) don't.
  if (!/[.#?]/.test(p) && !p.endsWith('/')) p += '/';
  return `${SITE_URL}${p}`;
}

export function makeMetadata(opts: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}): Metadata {
  const url = absUrl(opts.path);
  const title = opts.title.includes(SITE_NAME) ? opts.title : `${opts.title} | ${SITE_NAME}`;
  return {
    title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: opts.type || 'website',
      title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      images: [{ url: opts.image || absUrl('/og-image.svg'), width: 1200, height: 630, alt: title }],
      ...(opts.publishedTime ? { publishedTime: opts.modifiedTime ? opts.modifiedTime : opts.publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: opts.description,
      images: [opts.image || absUrl('/og-image.svg')],
    },
  };
}

export function jsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function breadcrumbLd(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absUrl(item.path || '/'),
    })),
  };
}
