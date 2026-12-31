import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import PrayerTimesTool from '@/components/PrayerTimesTool';

export const metadata = makeMetadata({
  title: 'Prayer Times & Qibla Direction — Free Salah Schedule & Compass',
  description: 'Find today’s five daily prayer times and the Qibla direction for your city or location. Choose from recognised calculation methods, use a live compass, and confirm with your local mosque. Free, no login.',
  path: '/prayer-times',
});

export default function PrayerTimesPage() {
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Prayer Times & Qibla' }]))}
    <Breadcrumbs items={[{ name: 'Prayer Times & Qibla' }]} />
    <header className="mb-8">
      <div className="kicker">Salah &amp; Direction</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Prayer Times &amp; Qibla</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed muted sm:text-base">
        "Indeed, prayer has been decreed upon the believers a decree of specified times." (Qur'an 4:103) Check the prayer schedule for your location and find the direction of the Qibla.
      </p>
    </header>
    <PrayerTimesTool />
  </div>;
}
