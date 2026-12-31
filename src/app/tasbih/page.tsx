import { breadcrumbLd, jsonLd, makeMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import TasbihCounter from '@/components/TasbihCounter';

export const metadata = makeMetadata({
  title: 'Tasbih Counter — Digital Dhikr & Zikr Beads Online',
  description: 'A calm, free digital Tasbih counter for SubhanAllah, Alhamdulillah, Allahu Akbar, Tahlil, Istighfar and Salawat. Custom round targets, local saving, vibration and optional sound. No login.',
  path: '/tasbih',
});

export default function TasbihPage() {
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    {jsonLd(breadcrumbLd([{ name: 'Tasbih' }]))}
    <Breadcrumbs items={[{ name: 'Tasbih' }]} />
    <header className="mb-8">
      <div className="kicker">Dhikr &amp; Remembrance</div>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Tasbih Counter</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed muted sm:text-base">
        "So remember Me; I will remember you." (Qur'an 2:152) Keep a simple, distraction-free count of your daily adhkar. Everything is saved privately on your device.
      </p>
    </header>
    <TasbihCounter />
  </div>;
}
