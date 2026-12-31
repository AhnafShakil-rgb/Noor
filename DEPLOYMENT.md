# Deployment & SEO Launch Guide

## 1. Deploy on Vercel (recommended, free Hobby tier)

1. Push this `islamic-site/` folder to a GitHub repository.
2. In Vercel → **Add New → Project**, import that repository.
3. Framework preset: **Next.js** (auto-detected). Build command `npm run build`, output `.next`.
4. Add environment variables in **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = your final origin, e.g. `https://nooralquran.com` (no trailing slash)
   - `NEXT_PUBLIC_CONTACT_EMAIL` = your real inbox
   - `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION` (optional)
5. Deploy, then attach your custom domain under **Settings → Domains**.

> Set `NEXT_PUBLIC_SITE_URL` before your first crawl so canonical URLs and the sitemap point to the live domain, not `localhost:3200`.

## 2. Deploy on Render (free web service)

Create a **Web Service** pointing to the repo with:
- Root directory: `islamic-site`
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Environment: `NEXT_PUBLIC_SITE_URL=https://<your-app>.onrender.com` (or your custom domain)

Free-tier Render may cold-start; all content pages are statically generated so responses are fast once warm. Vercel's edge CDN is preferable for Core Web Vitals.

## 3. Self-host (Node 20+)

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run build
NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run start
```
Run behind Nginx/Caddy with HTTPS and gzip/brotli. Note that `NEXT_PUBLIC_*` values are baked at build time, so set them before `npm run build`.

## 4. Search Console & Analytics Setup

1. **Google Search Console** → Add Property (Domain property recommended) → verify via DNS TXT record, or HTML tag using `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
2. Submit sitemap: `https://yourdomain.com/sitemap.xml`.
3. **Bing Webmaster Tools** → verify with `NEXT_PUBLIC_BING_VERIFICATION` or import from GSC → submit `sitemap.xml`.
4. **GA4** → create a property, copy the Measurement ID into `NEXT_PUBLIC_GA_ID`, rebuild.
5. After 1–2 weeks, inspect **Pages** report in GSC for crawl errors or canonical mismatches, and use **URL Inspection** on `/quran`, `/quran-quotes`, and `/quran-quotes/patience`.

## 5. Organic Growth Checklist

- `/quran-quotes` and the 18 topic pages (`/quran-quotes/patience`, `/quran-quotes/mercy`, etc.) are the primary discovery landing pages — build internal links to them from articles and vice versa.
- Every quote has its own indexable page with exact Arabic, translations, reference and image download.
- Every Surah and every one of the 6,236 verses has an indexable page with unique title/description and breadcrumbs.
- Keep the site free of popups/ads, maintain fast LCP by relying on static HTML and preconnected font CDN, and verify with PageSpeed Insights on mobile.
- Add new well-sourced articles under `src/data/articles.json` (schema documented in `README.md`) and they will be statically generated and added to the sitemap automatically.

## 6. Content Verification Before Publishing

```bash
node scripts/verify-data.mjs
```
Must report `mismatches: 0`. This checks all curated quotes and article Quran quotations against the verified Quran snapshot. Review your `NEXT_PUBLIC_CONTACT_EMAIL` and test the correction flow before launch.

## 7. Footer & Legal

The footer attributes every source and states that the site is an educational resource. Update the site name/domain and contact email before launch; no privacy policy is required for a no-login, no-ad, localStorage-only site, but you may add one if you enable analytics.
