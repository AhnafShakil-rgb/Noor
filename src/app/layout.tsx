import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Providers } from '@/components/Providers';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absUrl, jsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Read Quran Online, Quran Quotes, Hadith & Duas`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: absUrl('/') },
  openGraph: {
    type: 'website', siteName: SITE_NAME, url: absUrl('/'),
    title: `${SITE_NAME} — Free Quran & Islamic Knowledge`,
    description: SITE_DESCRIPTION,
    images: [{ url: absUrl('/og-image.svg'), width: 1200, height: 630, alt: 'Noor al-Quran' }],
  },
  twitter: { card: 'summary_large_image', title: SITE_NAME, description: SITE_DESCRIPTION, images: [absUrl('/og-image.svg')] },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION } }
      : {}),
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b3b2e',
};

const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absUrl('/#organization'),
      name: SITE_NAME,
      url: absUrl('/'),
      description: SITE_DESCRIPTION,
      logo: absUrl('/icon.svg'),
    },
    {
      '@type': 'WebSite',
      '@id': absUrl('/#website'),
      url: absUrl('/'),
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { '@id': absUrl('/#organization') },
      inLanguage: ['en', 'bn', 'ar'],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('noor-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}` }} />
        {jsonLd(orgLd)}
        {ga && <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');` }} />
        </>}
      </head>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
