export type Quote = {
  id: string;
  surah: number;
  ayah: number;
  surahNameEn: string;
  surahNameAr: string;
  arabic: string;
  translationEn: string;
  translationBn: string;
  topics: string[];
  reference: string;
};

export type SurahMeta = {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
};

export type Ayah = {
  n: number;
  ar: string;
  en: string;
  bn: string;
  tafsir: string;
  wbw: { ar: string; en: string }[];
  juz: number;
  page: number;
  manzil: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
};

export type Surah = SurahMeta & { ayahs: Ayah[] };

export type QuranIndex = {
  surahs: SurahMeta[];
  juz: { number: number; start: { surah: number; ayah: number; global: number } | null; end: { surah: number; ayah: number; global: number } | null }[];
  pages: { number: number; start: { surah: number; ayah: number; global: number } | null; end: { surah: number; ayah: number; global: number } | null }[];
};

export type Hadith = {
  id: string;
  collection: string;
  collectionName: string;
  collectionArabic: string;
  number: number;
  arabic: string;
  english: string;
  bengali: string;
  grade: string | null;
  gradeNote: string;
  topics: string[];
  reference: string;
  arabicNumber: number;
};

export type Dua = {
  id: string;
  category: string;
  titleEn: string;
  titleBn?: string;
  arabic: string;
  transliteration: string;
  english: string;
  bengali: string;
  reference: string;
  sourceType: string;
  notes?: string;
};

export type ArticleSection = {
  heading: string;
  level?: number;
  paragraphs?: string[];
  bullets?: string[];
  quote?: { arabic: string; translation: string; reference: string };
};

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  author: { name: string; role: string };
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  quranReferences: string[];
  hadithReferences: string[];
  sections: ArticleSection[];
  faq?: { question: string; answer: string }[];
  related?: string[];
};

export type NameOfAllah = {
  number: number;
  arabic: string;
  transliteration: string;
  english: string;
  bengali: string;
  reference?: string;
};

export type GlossaryTerm = {
  term: string;
  arabic: string;
  definition: string;
  bengali: string;
  category: string;
};
