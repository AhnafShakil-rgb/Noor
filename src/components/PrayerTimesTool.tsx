'use client';

import { useEffect, useState } from 'react';
import { Compass, LocateFixed, MapPin, Navigation } from 'lucide-react';

const METHODS = [
  { id: 2, name: 'Muslim World League (default)' },
  { id: 1, name: 'University of Islamic Sciences, Karachi' },
  { id: 3, name: 'Umm al-Qura University, Makkah' },
  { id: 4, name: 'Hanafi' },
  { id: 5, name: 'Egyptian General Authority of Survey' },
  { id: 7, name: 'Institute of Geophysics, University of Tehran' },
  { id: 11, name: 'Majlis Ugama Islam Singapura' },
  { id: 12, name: 'Union des Organisations Islamiques de France' },
];

const CITIES = [
  { city: 'Dhaka', country: 'Bangladesh' },
  { city: 'London', country: 'United Kingdom' },
  { city: 'New York', country: 'United States' },
  { city: 'Toronto', country: 'Canada' },
  { city: 'Dubai', country: 'United Arab Emirates' },
  { city: 'Riyadh', country: 'Saudi Arabia' },
  { city: 'Kuala Lumpur', country: 'Malaysia' },
  { city: 'Sydney', country: 'Australia' },
  { city: 'Istanbul', country: 'Turkey' },
  { city: 'Chittagong', country: 'Bangladesh' },
];

type Timings = Record<string, string>;
type ApiResponse = { data?: { timings?: Timings; date?: { readable?: string; hijri?: { date?: string; month?: { en?: string }; year?: string } }; meta?: { timezone?: string } } };

export default function PrayerTimesTool() {
  const [city, setCity] = useState('Dhaka');
  const [country, setCountry] = useState('Bangladesh');
  const [method, setMethod] = useState(2);
  const [timings, setTimings] = useState<Timings | null>(null);
  const [meta, setMeta] = useState<ApiResponse['data'] | null>(null);
  const [qibla, setQibla] = useState<number | null>(null);
  const [deviceAngle, setDeviceAngle] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const load = async (params: { city?: string; country?: string; lat?: number; lng?: number }) => {
    setLoading(true); setError('');
    try {
      const url = params.lat != null && params.lng != null
        ? `https://api.aladhan.com/v1/timings?latitude=${params.lat}&longitude=${params.lng}&method=${method}`
        : `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(params.city || city)}&country=${encodeURIComponent(params.country || country)}&method=${method}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Could not reach the prayer times service.');
      const json = await res.json() as ApiResponse;
      if (!json.data?.timings) throw new Error('No timings returned for this location.');
      setTimings(json.data.timings);
      setMeta(json.data);
      if (params.lat != null && params.lng != null) {
        const qRes = await fetch(`https://api.aladhan.com/v1/qibla/${params.lat}/${params.lng}`);
        if (qRes.ok) { const qJson = await qRes.json(); setQibla(qJson.data?.direction ?? null); }
        setCoords({ lat: params.lat, lng: params.lng });
      } else {
        setQibla(null); setCoords(null);
      }
    } catch (e) { setError(e instanceof Error ? e.message : 'Failed to load prayer times.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load({ city, country }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [method]);

  const useLocation = () => {
    if (!navigator.geolocation) { setError('Geolocation is not supported by this browser.'); return; }
    navigator.geolocation.getCurrentPosition(
      pos => load({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setError('Location permission denied. Select a city instead.'),
      { timeout: 10000 }
    );
  };

  const startCompass = async () => {
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (DOE?.requestPermission) {
      const p = await DOE.requestPermission();
      if (p !== 'granted') { setError('Motion sensor permission denied.'); return; }
    }
    window.addEventListener('deviceorientationabsolute', onOrient);
    window.addEventListener('deviceorientation', onOrient);
  };
  const onOrient = (e: DeviceOrientationEvent) => {
    const compass = e as DeviceOrientationEvent & { webkitCompassHeading?: number };
    if (e.absolute && typeof e.alpha === 'number') setDeviceAngle(e.alpha);
    else if (typeof compass.webkitCompassHeading === 'number') setDeviceAngle(360 - compass.webkitCompassHeading);
  };

  const PRAYERS = [
    { key: 'Fajr', ar: 'الفجر' }, { key: 'Sunrise', ar: 'الشروق' },
    { key: 'Dhuhr', ar: 'الظهر' }, { key: 'Asr', ar: 'العصر' },
    { key: 'Maghrib', ar: 'المغرب' }, { key: 'Isha', ar: 'العشاء' },
  ];

  return <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
    <div className="space-y-5">
      <div className="card p-5 sm:p-6">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><MapPin className="h-5 w-5 text-gold-600" /> Location &amp; Calculation</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold mb-1">City</label><input value={city} onChange={e => setCity(e.target.value)} className="input" placeholder="e.g. Dhaka" /></div>
          <div><label className="block text-xs font-semibold mb-1">Country</label><input value={country} onChange={e => setCountry(e.target.value)} className="input" placeholder="e.g. Bangladesh" /></div>
        </div>
        <div className="mt-3">
          <label className="block text-xs font-semibold mb-1">Calculation method</label>
          <select value={method} onChange={e => setMethod(Number(e.target.value))} className="input">
            {METHODS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => load({ city, country })} className="btn btn-primary btn-sm">Get Prayer Times</button>
          <button type="button" onClick={useLocation} className="btn btn-sm"><LocateFixed className="h-3.5 w-3.5" /> Use my location</button>
        </div>
        <div className="mt-4">
          <div className="text-xs font-semibold muted mb-2">Quick cities</div>
          <div className="flex flex-wrap gap-1.5">
            {CITIES.map(c => <button key={c.city} type="button" onClick={() => { setCity(c.city); setCountry(c.country); load({ city: c.city, country: c.country }); }} className="chip">{c.city}</button>)}
          </div>
        </div>
      </div>

      {error && <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-200">{error}</div>}

      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-bold text-lg">Today's Prayer Schedule</h2>
          {meta?.date?.readable && <span className="text-xs muted">{meta.date.readable} · {meta.date.hijri?.date} {meta.date.hijri?.month?.en} {meta.date.hijri?.year} AH</span>}
        </div>
        {loading && <p className="text-sm muted py-8 text-center">Loading prayer times…</p>}
        {timings && !loading && <div className="grid gap-2 sm:grid-cols-2">
          {PRAYERS.map(p => <div key={p.key} className="surface-2 rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="font-bold">{p.key}</div>
              <div className="arabic text-sm muted" dir="rtl">{p.ar}</div>
            </div>
            <div className="text-xl font-bold tabular-nums text-emerald-900 dark:text-gold-300">{timings[p.key]?.slice(0, 5) || '—'}</div>
          </div>)}
        </div>}
        {!timings && !loading && <p className="text-sm muted py-6 text-center">Choose a city or use your location to see today's times.</p>}
        <p className="text-xs muted mt-4 leading-relaxed">
          Times are calculated astronomically using the Aladhan Prayer Times API and are estimates. Always confirm with your local mosque or community, especially for Fajr and Isha.
        </p>
      </div>
    </div>

    <div className="card p-5 sm:p-6 h-fit">
      <h2 className="font-bold text-lg mb-3 flex items-center gap-2"><Compass className="h-5 w-5 text-gold-600" /> Qibla Direction</h2>
      {qibla != null ? <div className="flex flex-col items-center py-4">
        <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-2 border-gold-500/60 surface-2">
          <span className="absolute top-2 text-[11px] font-bold muted">N</span>
          <span className="absolute right-3 text-[11px] font-bold muted">E</span>
          <span className="absolute bottom-2 text-[11px] font-bold muted">S</span>
          <span className="absolute left-3 text-[11px] font-bold muted">W</span>
          <div className="transition-transform duration-300" style={{ transform: `rotate(${deviceAngle != null ? qibla - deviceAngle : qibla}deg)` }}>
            <Navigation className="h-12 w-12 fill-gold-500 text-gold-600" />
          </div>
        </div>
        <div className="mt-4 text-center">
          <div className="text-2xl font-extrabold">{qibla.toFixed(1)}°</div>
          <div className="text-xs muted">from True North ({coords?.lat.toFixed(3)}, {coords?.lng.toFixed(3)})</div>
        </div>
        <button type="button" onClick={startCompass} className="btn btn-sm btn-primary mt-4">Enable live compass</button>
        {deviceAngle != null && <p className="text-[11px] muted mt-2">Arrow now points to the Qibla relative to your device heading.</p>}
      </div> : <div className="py-8 text-center">
        <Compass className="mx-auto h-10 w-10 text-gold-600 mb-3" />
        <p className="text-sm muted">Click <strong>Use my location</strong> to calculate the exact Qibla bearing from where you are.</p>
      </div>}
      <p className="text-xs muted leading-relaxed mt-3">Qibla bearing is computed by the Aladhan API using the great-circle direction toward the Ka'bah in Makkah.</p>
    </div>
  </div>;
}
