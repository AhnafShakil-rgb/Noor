import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import IslamicCalendarTool from '@/components/IslamicCalendarTool';

export const metadata = makeMetadata({
  title: 'Islamic Calendar (Hijri) — Today’s Date & 12 Lunar Months',
  description: 'Check today’s Hijri date in English and Bengali, convert any Gregorian date to the Islamic (Umm al-Qura) calendar, and learn the 12 Hijri months and key observances. Free, no login.',
  path: '/calendar',
});

export default function CalendarPage() {
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Islamic Calendar' }]))}
    <Breadcrumbs items={[{ name: 'Islamic Calendar' }]} />
    <header className="mb-8">
      <div className="kicker">Hijri · هجري</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Islamic Calendar</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed muted sm:text-base">
        Follow the lunar Hijri calendar used for Ramadan, Hajj, Eid and the sacred months, with English and Bengali month names.
      </p>
    </header>
    <IslamicCalendarTool />
  </div>;
}
