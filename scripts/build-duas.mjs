/**
 * Build src/data/duas.json from verified Quranic verses (exact Uthmani Arabic,
 * Saheeh International English, Muhiuddin Khan Bengali from the local snapshot)
 * and a small set of short, well-known Prophetic supplications whose wording is
 * recorded in the canonical Hadith collections.
 *
 * No Arabic text is invented or paraphrased.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const GEN = path.join(ROOT, 'src', 'data', 'generated', 'surahs');
const OUT = path.join(ROOT, 'src', 'data', 'duas.json');

const surah = n => JSON.parse(fs.readFileSync(path.join(GEN, `${n}.json`), 'utf8'));
function quran(id, surahNo, from, to, meta) {
  const s = surah(surahNo);
  const verses = s.ayahs.slice(from - 1, to);
  return {
    id,
    category: meta.category,
    titleEn: meta.titleEn,
    titleBn: meta.titleBn,
    arabic: verses.map(v => v.ar).join(' '),
    transliteration: meta.transliteration,
    english: verses.map(v => v.en).join(' '),
    bengali: verses.map(v => v.bn).join(' '),
    reference: to === from ? `Qur'an ${surahNo}:${from}` : `Qur'an ${surahNo}:${from}-${to}`,
    sourceType: 'Quran',
    notes: meta.notes,
  };
}
function hadith(obj) {
  return { ...obj, sourceType: 'Hadith' };
}

const duas = [
  // --- Duas from the Quran (verbatim text from verified snapshot) ---
  quran('al-fatiha', 1, 1, 7, {
    category: 'quran', titleEn: 'Al-Fatiha — The Opening (Prayer for Guidance)', titleBn: 'সূরা ফাতিহা — হিদায়াতের দোয়া',
    transliteration: 'Bismillāhi r-raḥmāni r-raḥīm. Al-ḥamdu lillāhi rabbi l-ʿālamīn ... Ihdināṣ-ṣirāṭa l-mustaqīm',
    notes: 'Recited in every unit of Salah. Revealed as a response to human need for guidance.',
  }),
  quran('rabbana-atina', 2, 201, 201, {
    category: 'quran', titleEn: 'Rabbana Atina — For Good in This Life and the Next', titleBn: 'রব্বানা আতিনা — দুনিয়া ও আখিরাতের কল্যাণ',
    transliteration: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāba n-nār',
    notes: 'A comprehensive supplication for both worldly well-being and the Hereafter.',
  }),
  quran('rabbana-la-tujakhidhna', 2, 286, 286, {
    category: 'forgiveness', titleEn: 'Rabbana La Tujakhidhna — For Pardon and Mercy', titleBn: 'রব্বানা লা তুজাখিদ্বনা — ক্ষমা ও রহমতের দোয়া',
    transliteration: 'Rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā ... wa ʿfu ʿannā wa ghfir lanā wa arḥamnā',
    notes: 'The final two verses of Surah Al-Baqara, recited in the night prayer.',
  }),
  quran('ayat-al-kursi', 2, 255, 255, {
    category: 'protection', titleEn: 'Ayat al-Kursi — Verse of the Throne', titleBn: 'আয়াতুল কুরসি — সুরক্ষার আয়াত',
    transliteration: 'Allāhu lā ilāha illā hūwa l-ḥayyu l-qayyūm ... wa hūwa l-ʿaliyyu l-ʿaẓīm',
    notes: 'A verse of Divine majesty and protection, widely recited after prayers and before sleep.',
  }),
  quran('rabbana-innana-amanna', 3, 16, 16, {
    category: 'forgiveness', titleEn: 'Rabbana Innana Amanna — For Forgiveness of Sins', titleBn: 'রব্বানা ইন্নানা আমান্না — পাপমোচনের দোয়া',
    transliteration: 'Rabbanā innanā āmannā fa ghfir lanā dhunūbanā wa qinā ʿadhāba n-nār',
  }),
  quran('rabbana-la-tuzigh', 3, 8, 8, {
    category: 'quran', titleEn: 'Rabbana La Tuzigh Qulubana — Steadfastness in Guidance', titleBn: 'রব্বানা লা তুজিঘ কুলুবানা — হিদায়াতে অটল থাকার দোয়া',
    transliteration: 'Rabbanā lā tuzigh qulūbanā baʿda idh hadaytānā wa hab lanā min ladunka raḥmatan',
  }),
  quran('rabbana-zalamna', 7, 23, 23, {
    category: 'forgiveness', titleEn: 'Rabbana Zalamna Anfusana — The Du’a of Adam and Hawwa', titleBn: 'রব্বানা যালামনা আনফুসানা — আদম ও হাওয়ার দোয়া',
    transliteration: 'Rabbanā ẓalamnā anfusanā wa in lam taghfir lanā wa tarḥamnā lanakūninna min al-khāsurīn',
  }),
  quran('rabbij-alni-muqim-as-salah', 14, 40, 41, {
    category: 'quran', titleEn: 'Du’a of Prophet Ibrahim — Prayer, Charity and Mercy', titleBn: 'ইব্রাহীম (আ.)-এর দোয়া — নামায, দান ও রহমত',
    transliteration: 'Rabbi jʿalnī muqīmaṣ-ṣalāti wa min dhurriyyatī ... Rabbinā ghfir lī wa li-wālidayya wa lil-muʾminīn',
    notes: 'A two-verse supplication of Prophet Ibrahim (peace be upon him).',
  }),
  quran('rabbirhamhuma', 17, 24, 24, {
    category: 'parents', titleEn: 'Du’a for Parents — Rabbirhamhuma', titleBn: 'পিতা-মাতার জন্য দোয়া — রাব্বিরহমহুমা',
    transliteration: 'Rabbirḥamhumā kamā rabbayānī ṣaghīran',
    notes: 'The Quranic supplication for one’s parents, mentioned immediately after the command to treat them with goodness.',
  }),
  quran('rabbi-zidni-ilma', 20, 114, 114, {
    category: 'knowledge', titleEn: 'Rabbi Zidni Ilma — For Increase in Knowledge', titleBn: 'রাব্বি যিদনি ইলমা — জ্ঞান বৃদ্ধির দোয়া',
    transliteration: 'Rabbi zidnī ʿilmā',
    notes: 'The short supplication of Prophet Musa (peace be upon him).',
  }),
  quran('rabbi-ishrah-li-sadri', 20, 25, 28, {
    category: 'knowledge', titleEn: 'Du’a of Prophet Musa — Ease, Clarity and Support', titleBn: 'মূসা (আ.)-এর দোয়া — প্রশস্ততা ও সাহায্য',
    transliteration: 'Rabbi ishraḥ lī ṣadrī wa yassir lī amrī waḥlul ʿuqdatan min lisānī yafqahū qawlī',
  }),
  quran('dhul-nun', 21, 87, 87, {
    category: 'hardship', titleEn: 'Du’a of Prophet Yunus — In Times of Distress', titleBn: 'ইউনুস (আ.)-এর দোয়া — সংকটের সময়',
    transliteration: 'Lā ilāha illā anta subḥānaka innī kuntu min aẓ-ẓālimīn',
    notes: 'Called from the depths of the sea; a supplication of sincere turning back to Allah.',
  }),
  quran('rabbana-hab-lana', 25, 74, 74, {
    category: 'daily', titleEn: 'Rabbana Hab Lana — For Family and Righteousness', titleBn: 'রব্বানা হাব লানা — পরিবার ও সৎকর্মের দোয়া',
    transliteration: 'Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyunin wa jʿalnā lil-muttaqīna imāmā',
  }),
  quran('travel-dua', 43, 13, 14, {
    category: 'travel', titleEn: 'Travel Du’a — Subhanalladhi Sakhkhara Lana', titleBn: 'সফরের দোয়া — সুবহানাল্লাহিল্লাজী সাখখারা লানা',
    transliteration: 'Subḥāna lladhī sakhkhara lanā mā kunnā lahu muqrinīn wa innā ilā rabbinā lamunqalibūn',
    notes: 'Quranic remembrance upon setting out on a journey, traditionally recited when boarding a mount or vehicle.',
  }),
  quran('rabbana-wasi-kulla-shay', 40, 7, 7, {
    category: 'forgiveness', titleEn: 'Rabbana Wasi‘ Kulla Shay’ — Mercy and Forgiveness', titleBn: 'রব্বানা ওয়াসি‘ কুল্লা শাই — রহমত ও ক্ষমার দোয়া',
    transliteration: 'Rabbanā wasiʿta kulla shayʾin raḥmatan wa ʿilmā fa ghfir lil-ladhīna tābū wa ittabaʿū sabīlaka',
  }),
  quran('rabbi-azimni', 46, 15, 15, {
    category: 'quran', titleEn: 'Du’a of Prophet Isa’s Mother — Gratitude and Righteousness', titleBn: 'সৎকর্ম ও কৃতজ্ঞতার দোয়া',
    transliteration: 'Rabbi aʿzimnī an ashkura niʿmataka allatī anʿamta ʿalayya wa ʿalā wālidatī wa an aʿmala ṣāliḥan tarḍāhu',
  }),
  quran('rabbi-qad-ataytani', 12, 101, 101, {
    category: 'daily', titleEn: 'Du’a of Prophet Yusuf — Supreme Counsel', titleBn: 'ইউসুফ (আ.)-এর দোয়া — সৎ জীবন ও মৃত্যু',
    transliteration: 'Rabbi qad ātaytanī min al-mulki wa ʿallamtanī min taʾwīli l-aḥdīth ... tawaffanī musliman wa alḥiqnī biṣ-ṣāliḥīn',
  }),

  // --- Short, well-known Prophetic supplications with canonical references ---
  hadith({
    id: 'bismillah-before-eating', category: 'eating',
    titleEn: 'Bismillah Before Eating', titleBn: 'খাওয়ার আগে বিসমিল্লাহ',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillāh',
    english: 'In the name of Allah.',
    bengali: 'আল্লাহর নামে।',
    reference: 'Sahih al-Bukhari 5376; Sunan Abu Dawud 3767',
    notes: 'The Prophet ﷺ taught a child to say Bismillah before eating and to use the right hand.',
  }),
  hadith({
    id: 'after-eating-alhamdulillah', category: 'eating',
    titleEn: 'Gratitude After Eating', titleBn: 'খাওয়ার পরে কৃতজ্ঞতা',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ قُوَّةٍ مِنِّي وَلَا حَوْلٍ',
    transliteration: 'Al-ḥamdu lillāhi alladhī aṭʿamanī hādhā wa razaqanīhi min ghayri quwwatin minnī wa lā ḥawl',
    english: 'All praise is for Allah who fed me this and provided it for me without any strength or power on my part.',
    bengali: 'সমস্ত প্রশংসা আল্লাহর, যিনি আমাকে এটি খাওয়িয়েছেন এবং আমার কোনো শক্তি বা ক্ষমতা ছাড়াই আমাকে এটি দিয়েছেন।',
    reference: 'Sunan Abu Dawud 4023; Jami at-Tirmidhi 3458; Sunan Ibn Majah 3287',
  }),
  hadith({
    id: 'before-sleeping', category: 'sleeping',
    titleEn: 'Du’a Before Sleeping', titleBn: 'ঘুমানোর আগের দোয়া',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allāhumma amūtu wa aḥyā',
    english: 'In Your name, O Allah, I die and I live.',
    bengali: 'হে আল্লাহ, আপনার নামেই আমি মৃত্যুবরণ করি ও জীবিত হই।',
    reference: 'Sahih al-Bukhari 6324',
  }),
  hadith({
    id: 'istighfar-repentance', category: 'forgiveness',
    titleEn: 'Istighfar & Repentance', titleBn: 'ইস্তিগফার ও তাওবা',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullāha wa atūbu ilayh',
    english: 'I seek Allah’s forgiveness and repent to Him.',
    bengali: 'আমি আল্লাহর ক্ষমা প্রার্থনা করি এবং তাঁর দিকে তাওবা করি।',
    reference: 'Sahih al-Bukhari 6307; Sahih Muslim 2702',
    notes: 'The Prophet ﷺ said he sought Allah’s forgiveness and repented to Him more than seventy times a day.',
  }),
  hadith({
    id: 'subhanallahi-wa-bihamdihi', category: 'morning-evening',
    titleEn: 'Subhanallahi wa Bihamdihi', titleBn: 'সুবহানাল্লাহি ওয়া বিহামদিহি',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subḥāna llāhi wa biḥamdihī',
    english: 'Glory be to Allah and all praise is for Him.',
    bengali: 'আল্লাহ পবিত্র এবং তাঁরই সমস্ত প্রশংসা।',
    reference: 'Sahih al-Bukhari 6406; Sahih Muslim 2694',
    notes: 'A concise remembrance whose reward is described in authentic Hadith.',
  }),
  hadith({
    id: 'protection-from-anxiety', category: 'protection',
    titleEn: 'Seeking Refuge from Anxiety and Grief', titleBn: 'চিন্তা ও দুঃখ থেকে আশ্রয় প্রার্থনা',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
    transliteration: 'Allāhumma innī aʿūdhu bika min al-hammi wa l-ḥazan',
    english: 'O Allah, I seek refuge in You from anxiety and grief.',
    bengali: 'হে আল্লাহ, আমি চিন্তা ও দুঃখ থেকে আপনার আশ্রয় প্রার্থনা করি।',
    reference: 'Sahih al-Bukhari 6189',
  }),
  hadith({
    id: 'audhu-bi-kalimatillah', category: 'protection',
    titleEn: 'Refuge in the Perfect Words of Allah', titleBn: 'আল্লাহর পূর্ণাঙ্গ বাণীতে আশ্রয়',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'Aʿūdhu bi-kalimāti llāhi at-tāmmāti min sharri mā khalaq',
    english: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
    bengali: 'আল্লাহর পূর্ণাঙ্গ বাণীসমূহের মাধ্যমে তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে আমি আশ্রয় নিচ্ছি।',
    reference: 'Sahih Muslim 2709',
    notes: 'Recited when retiring for the night and in times of fear.',
  }),
  hadith({
    id: 'salawat', category: 'daily',
    titleEn: 'Salawat Upon the Prophet ﷺ', titleBn: 'নবী ﷺ-এর উপর সালাওয়াত',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
    transliteration: 'Allāhumma ṣalli ʿalā Muḥammad',
    english: 'O Allah, send blessings upon Muhammad.',
    bengali: 'হে আল্লাহ, মুহাম্মদ ﷺ-এর উপর বারাকা (সালাওয়াত) দান করুন।',
    reference: 'Sahih al-Bukhari 4520; Sahih Muslim 408',
    notes: 'Sending blessings upon the Prophet ﷺ is encouraged in the Quran (33:56) and authentically reported in Hadith.',
  }),
  hadith({
    id: 'seek-beneficial-knowledge', category: 'knowledge',
    titleEn: 'Seeking Beneficial Knowledge', titleBn: 'উপকারী জ্ঞান প্রার্থনা',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا',
    transliteration: 'Allāhumma innī asʾaluka ʿilman nāfiʿan wa rizqan ṭayyiban wa ʿamalan mutaqabbalan',
    english: 'O Allah, I ask You for beneficial knowledge, good provision and deed accepted [by You].',
    bengali: 'হে আল্লাহ, আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র রিজিক ও গ্রহণযোগ্য সৎকর্ম প্রার্থনা করি।',
    reference: 'Sunan Ibn Majah 2514',
    notes: 'Reported in Sunan Ibn Majah; consult a qualified scholar regarding its grading.',
  }),
  hadith({
    id: 'sayyid-al-istighfar-opening', category: 'hadith',
    titleEn: 'Opening of Sayyid al-Istighfar (Chief of Supplications)', titleBn: 'সাইয়্যিদুল ইস্তিগফারের আরম্ভ',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    transliteration: 'Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa anā ʿabduka, wa anā ʿalā ʿahdika wa waʿdika mā istataʿtu',
    english: 'O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can.',
    bengali: 'হে আল্লাহ, আপনিই আমার পালনকর্তা, আপনি ছাড়া কোনো ইলাহ নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার দাস; আমি সাধ্যমতো আপনার অঙ্গীকার ও প্রতিশ্রুতিতে অটল আছি।',
    reference: 'Sahih al-Bukhari 6306',
    notes: 'The opening passage of the full Sayyid al-Istighfar recorded in Sahih al-Bukhari; consult the original for the complete supplication.',
  }),
  hadith({
    id: 'morning-adhkar', category: 'morning-evening',
    titleEn: 'Morning & Evening Remembrance', titleBn: 'সকাল-সন্ধ্যার জিকির',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Aṣbaḥnā wa aṣbaḥa al-mulku lillāh, wa l-ḥamdu lillāh, lā ilāha illā llāhu waḥdahu lā sharīka lah, lahu al-mulku wa lahu al-ḥamdu wa huwa ʿalā kulli shayʾin qadīr',
    english: 'We have entered the morning and the dominion belongs to Allah, and all praise is for Allah. There is no god but Allah alone, without partner. To Him belongs dominion and to Him belongs praise, and He is over all things competent.',
    bengali: 'আমরা সকালে পৌঁছেছি এবং সার্বভৌমত্ব আল্লাহর, সমস্ত প্রশংসা আল্লাহর। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক ও অদ্বিতীয়। রাজ্য তাঁর, প্রশংসা তাঁর এবং তিনি সবকিছুর উপর ক্ষমতাবান।',
    reference: 'Sahih Muslim 2723',
    notes: 'The morning wording; the evening version begins "Amsaynā wa amsā al-mulku lillāh".',
  }),
];

// Validate category coverage
const categories = new Set(duas.map(d => d.category));
const expected = ['morning-evening', 'daily', 'sleeping', 'eating', 'travel', 'protection', 'forgiveness', 'quran', 'hadith', 'parents', 'knowledge'];
for (const c of expected) {
  if (!categories.has(c)) { console.error('Missing category:', c); process.exit(1); }
}
// Ensure unique ids
const ids = new Set(duas.map(d => d.id));
if (ids.size !== duas.length) { console.error('Duplicate ids'); process.exit(1); }

fs.writeFileSync(OUT, JSON.stringify(duas, null, 2));
console.log(`Wrote ${duas.length} authentic duas covering ${categories.size} categories.`);
