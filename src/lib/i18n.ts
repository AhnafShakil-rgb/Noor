export type Lang = 'en' | 'bn' | 'ar';

export const LANGS: { id: Lang; label: string; native: string }[] = [
  { id: 'en', label: 'EN', native: 'English' },
  { id: 'bn', label: 'বাংলা', native: 'বাংলা' },
  { id: 'ar', label: 'العربية', native: 'العربية' },
];

const dict = {
  en: {
    home: 'Home', quran: 'Quran', quotes: 'Quran Quotes', hadith: 'Hadith', duas: 'Duas',
    articles: 'Articles', more: 'More', prayerTimes: 'Prayer Times', qibla: 'Qibla',
    tasbih: 'Tasbih', names: '99 Names', glossary: 'Glossary', calendar: 'Islamic Calendar',
    about: 'About', contact: 'Contact', search: 'Search', searchPlaceholder: 'Search verses, quotes, hadith, duas…',
    readQuran: 'Read Quran', browseSurahs: 'Browse Surahs', dailyVerse: 'Daily Verse',
    dailyHadith: 'Daily Hadith', dailyQuote: 'Daily Quote', randomQuote: 'Random Quote',
    copy: 'Copy', copied: 'Copied', share: 'Share', download: 'Download image',
    continueReading: 'Continue Reading', bookmarks: 'Bookmarks', noProgress: 'Start reading any Surah — your place is saved automatically on this device, with no account needed.',
    translation: 'Translation', wordByWord: 'Word by word', tafsir: 'Tafsir', audio: 'Audio',
    light: 'Light', dark: 'Dark', arabicSize: 'Arabic font size', translationSize: 'Translation font size',
    repeat: 'Repeat', previous: 'Previous', next: 'Next', all: 'All', topics: 'Topics',
    references: 'References', related: 'Related', source: 'Source',
    disclaimer: 'All Quranic Arabic is sourced from verified Uthmani text. Translations and Hadith are attributed to their published sources.',
  },
  bn: {
    home: 'হোম', quran: 'কুরআন', quotes: 'কুরআনের উদ্ধৃতি', hadith: 'হাদিস', duas: 'দোয়া',
    articles: 'প্রবন্ধ', more: 'আরও', prayerTimes: 'নামাজের সময়', qibla: 'কিবলা',
    tasbih: 'তসবিহ', names: '৯৯ নাম', glossary: 'পরিভাষা', calendar: 'ইসলামি ক্যালেন্ডার',
    about: 'পরিচিতি', contact: 'যোগাযোগ', search: 'অনুসন্ধান', searchPlaceholder: 'আয়াত, উদ্ধৃতি, হাদিস, দোয়া খুঁজুন…',
    readQuran: 'কুরআন পড়ুন', browseSurahs: 'সূরা তালিকা', dailyVerse: 'দৈনিক আয়াত',
    dailyHadith: 'দৈনিক হাদিস', dailyQuote: 'দৈনিক উদ্ধৃতি', randomQuote: 'এলোমেলো উদ্ধৃতি',
    copy: 'কপি', copied: 'কপি হয়েছে', share: 'শেয়ার', download: 'ছবি ডাউনলোড',
    continueReading: 'পড়া চালিয়ে যান', bookmarks: 'বুকমার্ক', noProgress: 'যেকোনো সূরা পড়া শুরু করুন — অ্যাকাউন্ট ছাড়াই আপনার পড়ার অগ্রগতি এই ডিভাইসে সংরক্ষিত থাকবে।',
    translation: 'অনুবাদ', wordByWord: 'শব্দে শব্দে', tafsir: 'তাফসির', audio: 'অডিও',
    light: 'লাইট', dark: 'ডার্ক', arabicSize: 'আরবি ফন্ট আকার', translationSize: 'অনুবাদ ফন্ট আকার',
    repeat: 'পুনরাবৃত্তি', previous: 'পূর্ববর্তী', next: 'পরবর্তী', all: 'সব', topics: 'বিষয়',
    references: 'তথ্যসূত্র', related: 'সম্পর্কিত', source: 'উৎস',
    disclaimer: 'সমস্ত কুরআনি আরবি যাচাইকৃত উসমানি লিপি থেকে নেওয়া। অনুবাদ ও হাদিসের উৎস উল্লেখ করা হয়েছে।',
  },
  ar: {
    home: 'الرئيسية', quran: 'القرآن', quotes: 'اقتباسات قرآنية', hadith: 'الحديث', duas: 'الأدعية',
    articles: 'المقالات', more: 'المزيد', prayerTimes: 'مواقيت الصلاة', qibla: 'القبلة',
    tasbih: 'التسبيح', names: 'الأسماء الحسنى', glossary: 'المصطلحات', calendar: 'التقويم الهجري',
    about: 'عن الموقع', contact: 'اتصل بنا', search: 'بحث', searchPlaceholder: 'ابحث عن آيات، اقتباسات، أحاديث، أدعية…',
    readQuran: 'اقرأ القرآن', browseSurahs: 'تصفح السور', dailyVerse: 'آية اليوم',
    dailyHadith: 'حديث اليوم', dailyQuote: 'اقتباس اليوم', randomQuote: 'اقتباس عشوائي',
    copy: 'نسخ', copied: 'تم النسخ', share: 'مشاركة', download: 'تنزيل صورة',
    continueReading: 'تابع القراءة', bookmarks: 'المفضلة', noProgress: 'ابدأ قراءة أي سورة، وسيُحفظ مكانك تلقائياً على هذا الجهاز دون الحاجة إلى حساب.',
    translation: 'الترجمة', wordByWord: 'كلمة بكلمة', tafsir: 'التفسير', audio: 'الصوت',
    light: 'فاتح', dark: 'داكن', arabicSize: 'حجم خط العربية', translationSize: 'حجم خط الترجمة',
    repeat: 'التكرار', previous: 'السابق', next: 'التالي', all: 'الكل', topics: 'المواضيع',
    references: 'المراجع', related: 'ذو صلة', source: 'المصدر',
    disclaimer: 'جميع النصوص القرآنية العربية مأخوذة من المصحف العثماني الموثق، مع نسب الترجمات والأحاديث إلى مصادرها.',
  },
} as const;

export type Translations = Record<keyof typeof dict.en, string>;

export function t(lang: Lang): Translations {
  return dict[lang];
}

export function dirFor(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}
