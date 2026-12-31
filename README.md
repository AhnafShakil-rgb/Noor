# Noor al-Quran — Free Quran & Islamic Knowledge Platform

A premium, **100% free, no-login, ad-free** Islamic website built with Next.js (App Router), TypeScript and Tailwind CSS. Read the complete Quran in Arabic, English and Bengali, discover verified Quran quotes with shareable images, explore authentic Hadith, Duas and educational articles, and use daily Islamic tools.

## Features

- **Complete Quran**: 114 Surahs, 30 Juz, 604 Mushaf pages, 6,236 verses — Uthmani Arabic, Saheeh International (EN), Muhiuddin Khan (BN), word-by-word meanings, Tafsir al-Muyassar, verse/surah audio by 4 reciters, repeat & playback controls, adjustable font sizes, light/dark reading mode, copy/share, localStorage bookmarks & reading progress, full-text search, and individual SEO pages for every Surah and Ayah.
- **Quran Quotes** (`/quran-quotes`): 40 verified verses across 18 topics, daily & random quote, search & topic filters, copy, WhatsApp/X/Facebook/Telegram share, **free PNG quote image download**, exact references with links to the original ayah, and individual SEO pages for each topic and quote.
- **Hadith** (`/hadith`): 132 curated trilingual narrations from the six canonical collections (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah) with collection/topic filters, grading notes, references, copy/share and individual SEO pages.
- **Duas** (`/duas`): 28 authentic supplications across 12 categories, Arabic + transliteration + English + Bengali + exact references.
- **Articles** (`/articles`): 10 long-form, well-sourced educational articles with H2/H3 hierarchy, TOC, author, dates, Quran/Hadith references, FAQ and social sharing.
- **Tools & Extras**: Prayer times (Aladhan API, multiple calculation methods, city/geolocation), Qibla compass, Hijri calendar (English & Bengali), Tasbih counter with local persistence, 99 Names of Allah, Islamic glossary.
- **Accessibility & Privacy**: RTL Arabic layout, Bengali font support, ARIA labels, semantic landmarks, keyboard-friendly controls, responsive mobile design, no accounts or ad tracking.

## Tech Stack

Next.js 16 (SSG) · React 19 · TypeScript · Tailwind CSS 4 · Lucide icons · verified static JSON data snapshots · `localStorage` for user preferences.

## Getting Started

```bash
npm install
npm run dev          # http://localhost:3200
```

Build and serve production:

```bash
npm run build
npm run start
```

Re-fetch verified source datasets (requires internet):

```bash
npm run data
node scripts/build-duas.mjs
npm run verify:data   # add via package.json or run node scripts/verify-data.mjs
```

## Configuration

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, canonical links, JSON-LD, sitemap & robots (e.g. `https://yourdomain.com`) |
| `NEXT_PUBLIC_GA_ID` | Optional GA4 Measurement ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console HTML tag token |
| `NEXT_PUBLIC_BING_VERIFICATION` | Optional Bing Webmaster Tools token |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Your real contact email for correction reports |

No API keys are needed for core content: Quran, quotes, Hadith, Duas, names, glossary and articles are bundled as verified static snapshots.

## Source Attribution

- Quran Arabic (Uthmani), word-by-word, Tafsir al-Muyassar, Juz/page metadata: [api.alquran.cloud](https://api.alquran.cloud)
- English translation: Saheeh International · Bengali translation: Muhiuddin Khan
- Hadith: [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api)
- Audio: [Islamic Network CDN](https://cdn.islamic.network)
- Prayer times & Qibla: [Aladhan API](https://aladhan.com/prayer-times-api)
- Hijri calendar: Unicode CLDR / `Intl` Umm al-Qura calendar

**No Quranic Arabic or Hadith text is generated with AI.** All scripture is copied verbatim from verified public sources; `scripts/verify-data.mjs` checks curated quotes and article quotations against the Quran snapshot.

## SEO

Unique titles, meta descriptions, canonical URLs, Open Graph/Twitter tags, BreadcrumbList, Organization, WebSite, Article, FAQPage (only on pages with visible FAQs), `sitemap.xml` (7,200+ URLs), `robots.txt`, SSG for all content pages, and optional GSC/GA4/Bing hooks. See `DEPLOYMENT.md` for launch checklist.
