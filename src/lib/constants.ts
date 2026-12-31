export const QUOTE_TOPICS = [
  { slug: 'allah', name: 'Allah', arabic: 'الله', description: 'Quranic verses about the Oneness, majesty and attributes of Allah.' },
  { slug: 'patience', name: 'Patience (Sabr)', arabic: 'الصبر', description: 'Quran quotes about patience, perseverance and remaining steadfast in trials.' },
  { slug: 'gratitude', name: 'Gratitude (Shukr)', arabic: 'الشكر', description: 'Verses reminding us to give thanks to Allah in every circumstance.' },
  { slug: 'forgiveness', name: 'Forgiveness', arabic: 'المغفرة', description: 'Quranic verses on seeking Allah’s forgiveness and His vast mercy.' },
  { slug: 'mercy', name: 'Mercy', arabic: 'الرحمة', description: 'Verses about the mercy of Allah that encompasses all things.' },
  { slug: 'love', name: 'Love', arabic: 'المحبة', description: 'Quranic verses on love, devotion and closeness to Allah.' },
  { slug: 'life', name: 'Life', arabic: 'الحياة', description: 'Reflections on the purpose, fleeting nature and blessings of life.' },
  { slug: 'death', name: 'Death & the Hereafter', arabic: 'الموت والآخرة', description: 'Verses about mortality, accountability and the life to come.' },
  { slug: 'prayer', name: 'Prayer (Salah)', arabic: 'الصلاة', description: 'Quran quotes about establishing prayer and turning to Allah.' },
  { slug: 'knowledge', name: 'Knowledge', arabic: 'العلم', description: 'Verses that honour knowledge, reflection and understanding.' },
  { slug: 'success', name: 'Success', arabic: 'الفلاح', description: 'What the Quran teaches about true success in this life and the next.' },
  { slug: 'hardship', name: 'Hardship', arabic: 'الشدة', description: 'Verses of comfort for times of difficulty, fear and grief.' },
  { slug: 'hope', name: 'Hope', arabic: 'الرجاء', description: 'Quran quotes about hope in Allah’s mercy and never despairing.' },
  { slug: 'faith', name: 'Faith (Iman)', arabic: 'الإيمان', description: 'Verses strengthening faith, trust and conviction.' },
  { slug: 'parents', name: 'Parents', arabic: 'الوالدان', description: 'Quranic guidance on honouring and supplicating for one’s parents.' },
  { slug: 'paradise', name: 'Paradise (Jannah)', arabic: 'الجنة', description: 'Descriptions of Jannah and the promised reward for the righteous.' },
  { slug: 'guidance', name: 'Guidance (Hidayah)', arabic: 'الهداية', description: 'Verses about seeking and following Allah’s guidance.' },
  { slug: 'kindness', name: 'Kindness', arabic: 'الإحسان', description: 'Quranic teachings on kindness, compassion and good character.' },
] as const;

export const HADITH_COLLECTIONS = [
  { id: 'bukhari', name: 'Sahih al-Bukhari', arabic: 'صحيح البخاري', compiler: 'Imam Muhammad ibn Isma‘il al-Bukhari (d. 256 AH)', description: 'Compiled over 16 years, widely regarded as the most authentic collection of Prophetic narrations.', grade: 'Sahih' },
  { id: 'muslim', name: 'Sahih Muslim', arabic: 'صحيح مسلم', compiler: 'Imam Muslim ibn al-Hajjaj (d. 261 AH)', description: 'The second most authentic Hadith collection, organised by topic with meticulous chain verification.', grade: 'Sahih' },
  { id: 'abudawud', name: 'Sunan Abu Dawud', arabic: 'سنن أبي داود', compiler: 'Imam Sulayman ibn al-Ash‘ath Abu Dawud (d. 275 AH)', description: 'A major Sunan collection focusing on legal and practical narrations, including graded reports.', grade: null },
  { id: 'tirmidhi', name: 'Jami at-Tirmidhi', arabic: 'جامع الترمذي', compiler: 'Imam Abu ‘Isa at-Tirmidhi (d. 279 AH)', description: 'Renowned for recording authenticity grades and noting the opinions of earlier scholars.', grade: null },
  { id: 'nasai', name: "Sunan an-Nasa'i", arabic: 'سنن النسائي', compiler: 'Imam Ahmad ibn Shu‘ayb an-Nasa’i (d. 303 AH)', description: 'A rigorous collection noted for its strict standards in narrator criticism.', grade: null },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', arabic: 'سنن ابن ماجه', compiler: 'Imam Muhammad ibn Yazid Ibn Majah (d. 273 AH)', description: 'The sixth of the canonical Sunan collections, covering worship, transactions and etiquette.', grade: null },
] as const;

export const DUAS_CATEGORIES = [
  { slug: 'morning-evening', name: 'Morning & Evening', arabic: 'أذكار الصباح والمساء' },
  { slug: 'daily', name: 'Daily Duas', arabic: 'أدعية يومية' },
  { slug: 'sleeping', name: 'Sleeping', arabic: 'أدعية النوم' },
  { slug: 'eating', name: 'Eating', arabic: 'أدعية الطعام' },
  { slug: 'travel', name: 'Travel', arabic: 'أدعية السفر' },
  { slug: 'protection', name: 'Protection', arabic: 'أدعية الحماية' },
  { slug: 'forgiveness', name: 'Forgiveness', arabic: 'أدعية المغفرة' },
  { slug: 'quran', name: 'Duas from the Quran', arabic: 'أدعية من القرآن' },
  { slug: 'hadith', name: 'Duas from Authentic Hadith', arabic: 'أدعية من السنة' },
  { slug: 'parents', name: 'For Parents', arabic: 'أدعية الوالدين' },
  { slug: 'knowledge', name: 'For Knowledge', arabic: 'أدعية العلم' },
  { slug: 'hardship', name: 'In Hardship', arabic: 'أدعية الشدة' },
] as const;

export const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', arabic: 'مشاري راشد العفاسي', surahAudio: true },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', arabic: 'محمود خليل الحصري', surahAudio: false },
  { id: 'ar.minshawi', name: 'Mohamed Siddiq El-Minshawi', arabic: 'محمد صديق المنشاوي', surahAudio: false },
  { id: 'ar.shaatree', name: 'Abu Bakr al-Shatri', arabic: 'أبو بكر الشاطري', surahAudio: false },
] as const;

export function verseAudio(reciter: string, globalAyahNumber: number) {
  return `https://cdn.islamic.network/quran/audio/128/${reciter}/${globalAyahNumber}.mp3`;
}

export function surahAudio(reciter: string, surahNumber: number) {
  return `https://cdn.islamic.network/quran/audio-surah/128/${reciter}/${surahNumber}.mp3`;
}
