'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';

const MONTHS = [
  { n: 1, en: 'Muharram', ar: 'محرم', bn: 'মুহররম', note: 'First month of the Hijri year; includes Ashura (10 Muharram).' },
  { n: 2, en: 'Safar', ar: 'صفر', bn: 'সফর', note: 'Second month.' },
  { n: 3, en: 'Rabi al-Awwal', ar: 'ربيع الأول', bn: 'রবিউল আউয়াল', note: 'Includes the Mawlid of the Prophet ﷺ in many traditions (12 Rabi al-Awwal).' },
  { n: 4, en: 'Rabi al-Thani', ar: 'ربيع الآخر', bn: 'রবিউস সানি', note: 'Fourth month.' },
  { n: 5, en: 'Jumada al-Awwal', ar: 'جمادى الأولى', bn: 'জুমাদাল আউয়াল', note: 'Fifth month.' },
  { n: 6, en: 'Jumada al-Thani', ar: 'جمادى الآخرة', bn: 'জুমাদাস সানি', note: 'Sixth month.' },
  { n: 7, en: 'Rajab', ar: 'رجب', bn: 'রজব', note: 'One of the four sacred months; includes Isra and Mi\'raj in many traditions.' },
  { n: 8, en: 'Sha\'ban', ar: 'شعبان', bn: 'শাবান', note: 'Includes Laylat al-Bara\'ah (15 Sha\'ban) in many traditions.' },
  { n: 9, en: 'Ramadan', ar: 'رمضان', bn: 'রমজান', note: 'Month of fasting; Laylat al-Qadr is sought in the last ten nights.' },
  { n: 10, en: 'Shawwal', ar: 'شوال', bn: 'শাওয়াল', note: 'Eid al-Fitr is celebrated on 1 Shawwal.' },
  { n: 11, en: 'Dhu al-Qi\'dah', ar: 'ذو القعدة', bn: 'জুলকাদাহ', note: 'One of the four sacred months.' },
  { n: 12, en: 'Dhu al-Hijjah', ar: 'ذو الحجة', bn: 'জুলহজ্জ', note: 'Month of Hajj; Eid al-Adha on 10 Dhu al-Hijjah.' },
];

function hijriParts(date: Date, locale: string) {
  try {
    const fmt = new Intl.DateTimeFormat(locale, { calendar: 'islamic-umalqura', day: 'numeric', month: 'long', year: 'numeric' });
    return fmt.format(date);
  } catch { return 'Unavailable in this browser'; }
}

export default function IslamicCalendarTool() {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const selected = new Date(`${date}T12:00:00`);
  const valid = !Number.isNaN(selected.getTime());
  return <div className="space-y-6">
    <div className="hero-grad rounded-3xl p-7 text-white sm:p-10">
      <div className="kicker">التقويم الهجري · Hijri Calendar</div>
      <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Today in the Islamic Calendar</h2>
      {valid && <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gold-300/30 bg-white/5 p-5">
          <div className="text-xs text-gold-300">English / Um al-Qura</div>
          <div className="mt-1 text-2xl font-bold">{hijriParts(selected, 'en-u-ca-islamic-umalqura')}</div>
        </div>
        <div className="rounded-2xl border border-gold-300/30 bg-white/5 p-5">
          <div className="text-xs text-gold-300 bn">বাংলা হিজরি তারিখ</div>
          <div className="bn mt-1 text-2xl font-bold">{hijriParts(selected, 'bn-u-ca-islamic-umalqura')}</div>
        </div>
      </div>}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label htmlFor="greg-date" className="text-xs text-emerald-100/80">Gregorian date:</label>
        <input id="greg-date" type="date" value={date} onChange={e => setDate(e.target.value)} className="input max-w-[220px] !bg-white/10 !text-white !border-white/20" />
      </div>
      <p className="mt-4 text-xs text-emerald-100/70 leading-relaxed">
       Calculated using the Umm al-Qura tabular calendar. Hijri months begin with the crescent moon sighting, so local dates may differ by a day — always confirm with your local community.
      </p>
    </div>

    <section className="card p-6 sm:p-8">
      <h2 className="section-title mb-2 flex items-center gap-2"><CalendarDays className="h-5 w-5 text-gold-600" /> The 12 Hijri Months</h2>
      <p className="text-sm muted mb-5">The Islamic year has 12 lunar months and begins with Muharram. Four months are sacred: Muharram, Rajab, Dhu al-Qi'dah and Dhu al-Hijjah.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MONTHS.map(m => <div key={m.n} className="surface-2 rounded-xl p-4">
          <div className="flex items-start justify-between gap-2">
            <div><div className="text-xs font-bold muted">Month {m.n}</div><div className="font-bold">{m.en}</div><div className="bn text-xs muted">{m.bn}</div></div>
            <span className="arabic text-lg text-emerald-900 dark:text-gold-300" dir="rtl">{m.ar}</span>
          </div>
          <p className="text-xs muted mt-2 leading-relaxed">{m.note}</p>
        </div>)}
      </div>
    </section>
  </div>;
}
