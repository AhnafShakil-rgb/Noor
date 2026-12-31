/**
 * Fetch verified Islamic datasets from public, well-known sources and write
 * static JSON snapshots used by the Next.js SSG site.
 *
 * Sources (no AI-generated religious text):
 *  - Quran Arabic (Uthmani), English (Saheeh International), Bengali
 *    (Muhiuddin Khan), word-by-word (Quran.com), Tafsir al-Muyassar:
 *    https://api.alquran.cloud
 *  - Hadith (ara/eng/ben editions of the six canonical collections):
 *    https://github.com/fawazahmed0/hadith-api
 *
 * Run: npm run data
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'src', 'data', 'generated');
const SURAHS_DIR = path.join(OUT, 'surahs');
fs.mkdirSync(SURAHS_DIR, { recursive: true });

const QURAN_API = 'https://api.alquran.cloud/v1';
const HADITH_BASE = 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions';

async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.json();
    } catch (err) {
      if (i === tries - 1) throw err;
      await new Promise(r => setTimeout(r, 800 * (i + 1)));
    }
  }
}

function clean(str) {
  return String(str || '').replace(/^\uFEFF/, '').trim();
}

function parseWordByWord(text) {
  return clean(text).split('$').filter(Boolean).map(part => {
    const [ar, en] = part.split('|');
    return { ar: clean(ar), en: clean(en) };
  }).filter(w => w.ar);
}

async function buildQuran() {
  console.log('Fetching Quran editions from api.alquran.cloud ...');
  const editions = ['quran-uthmani', 'en.sahih', 'bn.bengali', 'ar.muyassar', 'quran-wordbyword'];
  const data = {};
  for (const ed of editions) {
    process.stdout.write(`  ${ed} ... `);
    const json = await getJson(`${QURAN_API}/quran/${ed}`);
    if (json.code !== 200 || !json.data?.surahs) throw new Error(`Failed ${ed}`);
    data[ed] = json.data;
    console.log(`${json.data.surahs.length} surahs`);
  }

  const meta = data['quran-uthmani'].surahs.map(s => ({
    number: s.number,
    name: clean(s.name),
    englishName: s.englishName,
    englishNameTranslation: s.englishNameTranslation,
    revelationType: s.revelationType,
    numberOfAyahs: s.numberOfAyahs,
  }));

  const index = {
    surahs: meta,
    juz: Array.from({ length: 30 }, (_, i) => ({
      number: i + 1,
      start: null,
      end: null,
    })),
    pages: Array.from({ length: 604 }, (_, i) => ({
      number: i + 1,
      start: null,
      end: null,
    })),
  };

  const search = [];

  for (let s = 0; s < 114; s++) {
    const ar = data['quran-uthmani'].surahs[s];
    const en = data['en.sahih'].surahs[s];
    const bn = data['bn.bengali'].surahs[s];
    const tafsir = data['ar.muyassar'].surahs[s];
    const wbw = data['quran-wordbyword'].surahs[s];

    const ayahs = ar.ayahs.map((a, i) => {
      const ref = { surah: ar.number, ayah: a.numberInSurah, global: a.number };
      for (const bucket of [index.juz[a.juz - 1], index.pages[a.page - 1]]) {
        if (!bucket.start) bucket.start = ref;
        bucket.end = ref;
      }
      const row = {
        n: a.numberInSurah,
        ar: clean(a.text),
        en: clean(en.ayahs[i]?.text),
        bn: clean(bn.ayahs[i]?.text),
        tafsir: clean(tafsir.ayahs[i]?.text),
        wbw: parseWordByWord(wbw.ayahs[i]?.text),
        juz: a.juz,
        page: a.page,
        manzil: a.manzil,
        ruku: a.ruku,
        hizbQuarter: a.hizbQuarter,
        sajda: Boolean(a.sajda),
      };
      search.push([ar.number, row.n, row.ar, row.en, row.bn]);
      return row;
    });

    const surah = { ...meta[s], ayahs };
    fs.writeFileSync(path.join(SURAHS_DIR, `${ar.number}.json`), JSON.stringify(surah));
  }

  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
  fs.writeFileSync(path.join(OUT, 'search.json'), JSON.stringify(search));
  console.log(`  Wrote 114 surahs, 30 juz, 604 pages, ${search.length} ayahs`);
}

const COLLECTIONS = [
  { id: 'bukhari', name: 'Sahih al-Bukhari', arabic: 'صحيح البخاري', grade: 'Sahih' },
  { id: 'muslim', name: 'Sahih Muslim', arabic: 'صحيح مسلم', grade: 'Sahih' },
  { id: 'abudawud', name: 'Sunan Abu Dawud', arabic: 'سنن أبي داود', grade: null },
  { id: 'tirmidhi', name: 'Jami at-Tirmidhi', arabic: 'جامع الترمذي', grade: null },
  { id: 'nasai', name: "Sunan an-Nasa'i", arabic: 'سنن النسائي', grade: null },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', arabic: 'سنن ابن ماجه', grade: null },
];

const TOPIC_KEYWORDS = {
  faith: /\bbeliev(e|ing|ers?)\b|\bfaith\b|\bislam\b|\btaqwa\b/i,
  prayer: /\bprayer\b|\bsalah\b|\bpray(ing)?\b|\bmosque\b/i,
  patience: /\bpatient\b|\bpatience\b|\bsabr\b|\btrial|affliction|hardship\b/i,
  charity: /\bcharity\b|\bsadaqah\b|\bgive|giving|poor|needy\b/i,
  knowledge: /\bknowledge\b|\blearn(ing)?\b|\bscholar|\bteach(ing)?\b/i,
  mercy: /\bmercy\b|\bmerciful\b|\bforgiv(e|eness)\b/i,
  parents: /\bparent|mother|father\b|\bkindness to\b/i,
  fasting: /\bfast(ing)?\b|\bramadan\b|\bsawm\b/i,
  etiquette: /\bmanner|etiquette|greeting|salam|speech|tongue\b/i,
  remembrance: /\bremember|remembrance|dhikr|tasbih|praise\b/i,
};

function detectTopics(text) {
  return Object.entries(TOPIC_KEYWORDS)
    .filter(([, re]) => re.test(text))
    .map(([topic]) => topic)
    .slice(0, 3);
}

async function buildHadith() {
  console.log('Fetching Hadith collections from fawazahmed0/hadith-api ...');
  const hadiths = [];
  for (const col of COLLECTIONS) {
    process.stdout.write(`  ${col.id} ... `);
    const [ara, eng, ben] = await Promise.all(
      ['ara', 'eng', 'ben'].map(lang => getJson(`${HADITH_BASE}/${lang}-${col.id}.json`))
    );
    const keys = Object.keys(eng.hadiths);
    const valid = keys.filter(k =>
      clean(eng.hadiths[k]?.text) && clean(ara.hadiths[k]?.text) && clean(ben.hadiths[k]?.text)
    );
    const chosen = new Set(valid.slice(0, 14).map(Number));
    // Add a few spread through the collection for variety.
    for (let i = 1; i <= 8; i++) {
      const k = valid[Math.floor((valid.length - 1) * (i / 9))];
      if (k) chosen.add(Number(k));
    }
    let added = 0;
    for (const num of [...chosen].sort((a, b) => a - b)) {
      const e = eng.hadiths[num];
      const a = ara.hadiths[num];
      const b = ben.hadiths[num];
      const textEn = clean(e.text);
      const grades = Array.isArray(e.grades) ? e.grades : [];
      const grade = col.grade || grades.map(g => g.grade || g).filter(Boolean).join(', ') || null;
      hadiths.push({
        id: `${col.id}-${num}`,
        collection: col.id,
        collectionName: col.name,
        collectionArabic: col.arabic,
        number: num,
        arabic: clean(a.text),
        english: textEn,
        bengali: clean(b.text),
        grade,
        gradeNote: col.grade
          ? 'Authenticity of the collection; consult a qualified scholar for detailed grading.'
          : grades.length
            ? 'Grading as recorded in the Hadith Encyclopedia dataset.'
            : 'Consult classical scholarly grading for this individual narration.',
        topics: detectTopics(textEn),
        reference: `${col.name} ${num}`,
        arabicNumber: e.arabicnumber || num,
      });
      added++;
    }
    console.log(`${added} curated hadith`);
  }
  fs.writeFileSync(path.join(OUT, 'hadith.json'), JSON.stringify(hadiths));
  console.log(`  Wrote ${hadiths.length} trilingual hadith`);
}

async function main() {
  await buildQuran();
  await buildHadith();
  console.log('Data build complete.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
