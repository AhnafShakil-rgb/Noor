/** Verify that every curated quote and article Quran quotation exactly matches the verified Quran snapshot. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'src', 'data');
const GEN = path.join(DATA, 'generated');
const surah = n => JSON.parse(fs.readFileSync(path.join(GEN, 'surahs', `${n}.json`), 'utf8'));

let errors = 0;
function check(label, s, a, field, value) {
  const actual = surah(s)?.ayahs[a - 1]?.[field];
  if (actual !== value) {
    errors++;
    console.error(`MISMATCH ${label} ${s}:${a} (${field})`);
  }
}

const quotes = JSON.parse(fs.readFileSync(path.join(DATA, 'quotes.json'), 'utf8'));
for (const q of quotes) {
  check(`quote ${q.id}`, q.surah, q.ayah, 'ar', q.arabic);
  check(`quote ${q.id}`, q.surah, q.ayah, 'en', q.translationEn);
  check(`quote ${q.id}`, q.surah, q.ayah, 'bn', q.translationBn);
}

const articles = JSON.parse(fs.readFileSync(path.join(DATA, 'articles.json'), 'utf8'));
for (const a of articles) {
  for (const s of a.sections) {
    if (!s.quote) continue;
    const m = String(s.quote.reference).match(/(\d{1,3}):(\d{1,3})/);
    if (!m) continue;
    check(`article ${a.slug}`, Number(m[1]), Number(m[2]), 'ar', s.quote.arabic);
    check(`article ${a.slug}`, Number(m[1]), Number(m[2]), 'en', s.quote.translation);
  }
}

const hadith = JSON.parse(fs.readFileSync(path.join(GEN, 'hadith.json'), 'utf8'));
const duas = fs.existsSync(path.join(DATA, 'duas.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'duas.json'), 'utf8')) : [];
const names = fs.existsSync(path.join(DATA, 'names.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'names.json'), 'utf8')) : [];
const glossary = fs.existsSync(path.join(DATA, 'glossary.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'glossary.json'), 'utf8')) : [];
const index = JSON.parse(fs.readFileSync(path.join(GEN, 'index.json'), 'utf8'));

console.log({
  surahs: index.surahs.length,
  ayahs: index.surahs.reduce((n, s) => n + s.numberOfAyahs, 0),
  juz: index.juz.filter(j => j.start).length,
  pages: index.pages.filter(p => p.start).length,
  quotes: quotes.length,
  hadith: hadith.length,
  articles: articles.length,
  duas: duas.length,
  names: names.length,
  glossary: glossary.length,
  mismatches: errors,
});
if (errors) process.exit(1);
