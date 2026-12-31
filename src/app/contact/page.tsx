import Link from 'next/link';
import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = makeMetadata({
  title: 'Contact & Report a Correction',
  description: 'Report a Quranic text, translation, Hadith reference or broken link correction on Noor al-Quran, or send feedback. Every report is reviewed against verified sources.',
  path: '/contact',
});

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@nooralquran.example';
  return <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Contact' }]))}
    <Breadcrumbs items={[{ name: 'Contact' }]} />
    <header className="mb-8">
      <div className="kicker">Feedback &amp; Corrections</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Contact &amp; Report a Correction</h1>
      <p className="mt-2 text-sm leading-relaxed muted sm:text-base">
        Accuracy matters. If you notice any error in a verse, translation, Hadith reference, grading note or article, please let us know so we can verify and fix it.
      </p>
    </header>

    <div className="card p-6 sm:p-8 prose-islamic">
      <h2>How to Report an Issue</h2>
      <p>Send an email to <a href={`mailto:${email}`} className="font-semibold text-emerald-800 dark:text-gold-300 underline">{email}</a> with:</p>
      <ul>
        <li>The exact page URL and the Surah:Ayah or Hadith reference</li>
        <li>What appears on the site and what you believe is correct</li>
        <li>The reliable printed or scholarly source you are referring to, if available</li>
      </ul>
      <h2>What We Can and Cannot Help With</h2>
      <p>We can review textual accuracy, references, translations, broken links and accessibility issues. We cannot issue fatwas or personal religious rulings — please consult a qualified scholar or your local mosque for those questions.</p>
      <h2>Set Your Own Contact Address</h2>
      <p>If you deploy this site, set <code className="rounded bg-emerald-900/10 px-1.5 py-0.5 text-sm">NEXT_PUBLIC_CONTACT_EMAIL</code> in your environment variables so all contact links point to your real inbox.</p>
      <div className="mt-6 flex flex-wrap gap-2 not-prose">
        <Link href="/about" className="btn btn-primary btn-sm">View Our Sources</Link>
        <Link href="/quran" className="btn btn-sm">Read Quran</Link>
      </div>
    </div>
  </div>;
}
