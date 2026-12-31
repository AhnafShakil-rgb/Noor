import { getQuranIndex, getSurah, globalAyahNumber } from './data';
import type { ReaderAyah } from '@/components/QuranReader';

export function surahReaderAyahs(surahNumber: number): ReaderAyah[] {
  const s = getSurah(surahNumber);
  if (!s) return [];
  return s.ayahs.map(a => ({
    surah: s.number,
    surahName: s.englishName,
    global: globalAyahNumber(s.number, a.n),
    n: a.n,
    ar: a.ar,
    en: a.en,
    bn: a.bn,
    tafsir: '',
    wbw: [],
    sajda: a.sajda,
  }));
}

export function rangeReaderAyahs(startGlobal: number, endGlobal: number): ReaderAyah[] {
  const index = getQuranIndex();
  const out: ReaderAyah[] = [];
  for (const s of index.surahs) {
    const sGlobalStart = globalAyahNumber(s.number, 1);
    const sGlobalEnd = sGlobalStart + s.numberOfAyahs - 1;
    if (sGlobalEnd < startGlobal || sGlobalStart > endGlobal) continue;
    const full = getSurah(s.number)!;
    for (const a of full.ayahs) {
      const g = sGlobalStart + a.n - 1;
      if (g >= startGlobal && g <= endGlobal) {
        out.push({
          surah: s.number, surahName: s.englishName, global: g, n: a.n,
          ar: a.ar, en: a.en, bn: a.bn, tafsir: a.tafsir, wbw: a.wbw, sajda: a.sajda,
        });
      }
    }
  }
  return out;
}
