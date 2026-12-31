"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Search } from "lucide-react";

type TajwidCategory =
  | "Semua"
  | "A. Makhārijul Hurūf"
  | "B. Sifat Hurūf"
  | "C. Ghunnah"
  | "D. Nūn Sukūn & Tanwīn"
  | "E. Mīm Sukūn"
  | "F. Tafkhīm & Tarqīq"
  | "G. Mad"
  | "H. Alif Lām"
  | "I. Idghām"
  | "J. Waqaf"
  | "K. Gharīb"
  | "L. Bacaan Hati-Hati";

interface TajwidItem {
  id: string;
  title: string;
  category: Exclude<TajwidCategory, "Semua">;
  halaman: string;
  huruf?: string;
  harakat?: string;
  penjelasan: string;
  contohArab?: string;
  contohKeterangan?: string;
}

const CATEGORIES: TajwidCategory[] = [
  "Semua",
  "A. Makhārijul Hurūf",
  "B. Sifat Hurūf",
  "C. Ghunnah",
  "D. Nūn Sukūn & Tanwīn",
  "E. Mīm Sukūn",
  "F. Tafkhīm & Tarqīq",
  "G. Mad",
  "H. Alif Lām",
  "I. Idghām",
  "J. Waqaf",
  "K. Gharīb",
  "L. Bacaan Hati-Hati",
];

const TAJWID_DATA: TajwidItem[] = [
  // A. MAKHĀRIJUL HURŪF (hal. 1–2)
  {
    id: "makhraj-pokok",
    title: "Lima Makhraj Pokok",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 1",
    penjelasan:
      "1. Al Jauf (rongga mulut) • 2. Al Halqu (rongga tenggorokan) • 3. Al Lisān (lidah) • 4. Asy Syafatain (dua bibir) • 5. Al Khaisyūm (rongga hidung).",
  },
  {
    id: "makhraj-1-4",
    title: "Makhraj 1–4 (Rongga Mulut & Tenggorokan)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 1",
    huruf: "ـَا  ـِيْ  ـُوْ  |  ء  هـ  |  ع  ح  |  غ  خ",
    penjelasan:
      "1. Rongga mulut: Huruf mad (ـَا، ـِيْ، ـُوْ). 2. Tenggorokan bawah: ء، هـ. 3. Tenggorokan tengah: ع، ح. 4. Tenggorokan atas: غ، خ.",
  },
  {
    id: "makhraj-5-8",
    title: "Makhraj 5–8 (Pangkal, Tengah, & Tepi Lidah)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 1–2",
    huruf: "ق  |  ك  |  ج ش ي  |  ض",
    penjelasan:
      "5. Pangkal lidah naik ke langit-langit atasnya: ق. 6. Pangkal lidah naik depannya ق: ك. 7. Tengah lidah dengan langit-langit atasnya: ج، ش، ي. 8. Tepi lidah dengan gigi geraham: ض.",
  },
  {
    id: "makhraj-9-11",
    title: "Makhraj 9–11 (Ujung Tepi & Ujung Lidah)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    huruf: "ل  |  ن  |  ر",
    penjelasan:
      "9. Ujung tepi lidah bertemu ujung langit-langit: ل. 10. Ujung lidah bertemu langit-langit depannya ل: ن. 11. Ujung lidah bertemu langit-langit depannya ن: ر.",
  },
  {
    id: "makhraj-12-14",
    title: "Makhraj 12–14 (Ujung Lidah & Gigi Seri)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    huruf: "ت د ط  |  ث ذ ظ  |  ز س ص",
    penjelasan:
      "12. Ujung lidah bertemu pangkal gigi seri atas: ت، د، ط. 13. Ujung lidah bertemu ujung gigi seri atas: ث، ذ، ظ. 14. Ujung lidah bertemu permukaan gigi seri bawah: ز، س، ص.",
  },
  {
    id: "makhraj-15-17",
    title: "Makhraj 15–17 (Bibir & Rongga Hidung)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    huruf: "ف  |  ب م و  |  Dengung",
    penjelasan:
      "15. Ujung gigi seri atas bertemu perut bibir bawah: ف. 16. Dua bibir: ب، م، و. 17. Rongga hidung (Al Khaisyūm): suara dengung.",
  },

  // B. SIFAT HURŪF (hal. 3–5)
  {
    id: "sifat-hams-jahr",
    title: "1. Hams vs Jahr (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3",
    huruf: "فَحَثَّهُ شَخْصٌ سَكَتَ",
    penjelasan:
      "Hams: nafas mengalir ketika pengucapan huruf (فَحَثَّهُ شَخْصٌ سَكَتَ). Jahr (kebalikan hams): nafas tertahan ketika pengucapan huruf (selain huruf-huruf hams).",
  },
  {
    id: "sifat-syiddah-rakhawah",
    title: "2. Syiddah, Rakhawah & Tawassuth (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3",
    huruf: "أَجِدْ قَطٍ بَكَتْ  |  لِنْ عُمَرْ",
    penjelasan:
      "Syiddah: suara tertekan (أَجِدْ قَطٍ بَكَتْ). Tawassuth: suara di antara syiddah dan rakhawah (لِنْ عُمَرْ). Rakhawah: suara mengalir (selain huruf syiddah dan tawassuth).",
  },
  {
    id: "sifat-istila-istifal",
    title: "3. Isti'lā' vs Istifāl (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3–4",
    huruf: "خُصَّ ضَغْطٍ قِظْ",
    penjelasan:
      "Isti'lā': pangkal lidah naik ke langit-langit ketika pengucapan huruf (خُصَّ ضَغْطٍ قِظْ). Istifāl: pangkal lidah turun (selain huruf isti'lā').",
  },
  {
    id: "sifat-ithbaq-infitah",
    title: "4. Ithbāq vs Infitāh (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    huruf: "ص  ض  ط  ظ",
    penjelasan:
      "Ithbāq: permukaan lidah terangkat ke langit-langit (ص، ض، ط، ظ). Infitāh: lidah menjauh dari langit-langit (selain huruf ithbāq).",
  },
  {
    id: "sifat-idzlaq-ishmat",
    title: "5. Idzlāq vs Ishmāt (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    huruf: "فَرَّ مِنْ لُبٍّ",
    penjelasan:
      "Idzlāq: mudah ketika pengucapan huruf (فَرَّ مِنْ لُبٍّ). Ishmāt: berat dan susah ketika pengucapan huruf (selain huruf idzlāq).",
  },
  {
    id: "sifat-tunggal-1",
    title: "Shafīr, Qalqalah, & Līn (Tidak Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    huruf: "ص ز س  |  قَطْبُ جَدٍ  |  يْ وْ",
    penjelasan:
      "1. Shafīr: tambahan suara mirip suara burung (ص، ز، س). 2. Qalqalah: keluarnya pantulan suara (قَطْبُ جَدٍ). 3. Līn: lembut tanpa paksaan (يْ وْ didahului fathah).",
  },
  {
    id: "sifat-tunggal-2",
    title: "Inkhirāf, Takrīr, Tafasysyi, & Istithālah",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 5",
    huruf: "ل ر  |  ر  |  ش  |  ض",
    penjelasan:
      "4. Inkhirāf: ujung lidah miring/bergeser (ل، ر). 5. Takrīr: ujung lidah bergetar (ر). 6. Tafasysyi: angin menyebar di mulut (ش). 7. Istithālah: memanjangnya suara (ض).",
  },

  // C. GHUNNAH (hal. 5)
  {
    id: "ghunnah",
    title: "Ghunnah",
    category: "C. Ghunnah",
    halaman: "Hal. 5",
    huruf: "نّ  مّ",
    harakat: "Ditahan dengungnya",
    penjelasan:
      "Ghunnah, yaitu nūn atau mīm bertasydīd ditahan dengungnya.",
    contohArab: "إِنَّ  •  ثُمَّ",
    contohKeterangan: "Nūn atau mīm bertasydīd",
  },

  // D. HUKUM NŪN SUKŪN DAN TANWĪN (hal. 5–6)
  {
    id: "idgham-bilaghunnah",
    title: "1. Idghām Bilaghunnah",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 5",
    huruf: "ل  ر",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu ل dan ر dibaca masuk tidak dengung.",
    contohArab: "ذِكْرٌ لِّلْعٰلَمِينَ  •  مِنْ رَّبِّهِمْ",
  },
  {
    id: "idzhhar-halqi",
    title: "2. Idzhār Halqi",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    huruf: "أ  ح  خ  ع  غ  هـ",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu أ، ح، خ، ع، غ، هـ dibaca jelas.",
    contohArab:
      "وَجَنّٰتٍ أَلْفَافًا  •  مَنْ ءَامَنَ  •  سَلٰمٌ عَلَيْكُمْ  •  مِنْ عِبَادِنَا",
  },
  {
    id: "iqlab",
    title: "3. Iqlāb",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    huruf: "ب",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu ب dibaca مْ ditahan dengung dua harakat.",
    contohArab: "سَمِيعٌۢ بَصِيرٌ  •  يُنۢبِتُ لَكُمْ",
  },
  {
    id: "idgham-bighunnah",
    title: "4. Idghām Bighunnah",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    huruf: "ي  ن  م  و",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu ي، ن، م، و dibaca ditahan dengung dua harakat.",
    contohArab: "لِقَوْمٍ يَعْلَمُونَ  •  سُرُرٌ مَّرْفُوعَةٌ",
  },
  {
    id: "ikhfa",
    title: "5. Ikhfā'",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    huruf: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu salah satu dari 15 huruf ikhfā' dibaca ditahan dengung dua harakat.",
    contohArab: "جَنّٰتٍ تَجْرِى  •  أَنقَضَ ظَهْرَكَ",
  },

  // E. HUKUM MĪM SUKŪN (hal. 7)
  {
    id: "ikhfa-syafawi",
    title: "1. Ikhfā' Syafawi",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    huruf: "ب",
    harakat: "2 harakat dengung",
    penjelasan:
      "Mīm sukūn bertemu ب dibaca ditahan dengung dua harakat.",
    contohArab: "وَمَا صَاحِبُكُمْ بِمَجْنُونٍ  •  فَيُنَبِّئُهُمْ بِمَا عَمِلُوا",
  },
  {
    id: "idgham-mutamatsilain-mim",
    title: "2. Idghām Mutamatsilain",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    huruf: "م",
    harakat: "Ditahan dengungnya",
    penjelasan:
      "مْ bertemu م dibaca ditahan dengungnya.",
    contohArab: "جَزَاؤُهُمْ مَغْفِرَةٌ  •  وَاٰمَنَهُمْ مِنْ خَوْفٍ",
  },
  {
    id: "idzhhar-syafawi",
    title: "3. Idzhār Syafawi",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    huruf: "Selain ب dan م",
    penjelasan: "مْ bertemu selain ب dan م dibaca jelas.",
    contohArab: "أَقْرَبُ لَكُمْ نَفْعًا  •  لَعَلَّكُمْ تُفْلِحُونَ",
  },

  // F. TAFKHĪM DAN TARQĪQ (hal. 8–9)
  {
    id: "lafal-allah",
    title: "Lafal Allah (Tafkhīm & Tarqīq)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 8",
    huruf: "اللَّه",
    penjelasan:
      "Tafkhīm (tebal): jika di awal kata, didahului fathah atau dhammah. Tarqīq (tipis): jika didahului kasrah.",
    contohArab:
      "أَنطَقَنَا اللّٰهُ • نَصْرُ اللّٰهِ (Tafkhīm)  |  سَبِيلِ اللّٰهِ • مَنْ يُطِعِ اللّٰهَ (Tarqīq)",
  },
  {
    id: "ra-tafkhim",
    title: "Ra' Tafkhīm (Tebal)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 8–9",
    huruf: "ر",
    penjelasan:
      "Ra' dibaca tafkhīm jika: (1) berharakat fathah, (2) sukūn didahului fathah, (3) sukūn didahului dhammah, (4) sukūn didahului kasrah dan sesudahnya huruf isti'lā', (5) waqaf didahului fathah/dhammah, (6) waqaf didahului alif, (7) waqaf didahului wau sukūn, (8) waqaf didahului sukūn sebelumnya fathah/dhammah.",
    contohArab:
      "وَبِالْاٰخِرَةِ • لِتَرْكَبُوهَا • أُرْسِلَ إِلَيْكُمْ • لَبِالْمِرْصَادِ • الْكَوْثَرَ • الْأَبْصٰرِ • الصُّدُورِ • وَالْفَجْرِ",
  },
  {
    id: "ra-tarqiq",
    title: "Ra' Tarqīq (Tipis)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 9",
    huruf: "ر",
    penjelasan:
      "Ra' dibaca tarqīq jika: (1) berharakat kasrah, (2) sukūn didahului kasrah tidak bertemu huruf isti'lā', (3) waqaf didahului kasrah, (4) waqaf didahului sukūn sebelumnya kasrah.",
    contohArab:
      "وَاذْكُرِ اسْمَ رَبِّكَ • مِّنْ أَمْرِكُمْ مِّرْفَقًا • السَّرَآئِرُ • ذِى الذِّكْرِ",
  },

  // G. MAD (hal. 10–13)
  {
    id: "mad-pengertian",
    title: "Pengertian & Pembagian Mad",
    category: "G. Mad",
    halaman: "Hal. 10–11",
    huruf: "ـَا  ـِيْ  ـُوْ",
    penjelasan:
      "Mad artinya memanjangkan suara. Dibagi dua: Mad Ashli (5 macam, panjang 2 harakat) dan Mad Far'i (10 macam, dipengaruhi hamzah dan waqaf).",
    contohArab: "وَالْقُرْءَانِ • خُلُقٍ عَظِيمٍ • وَيُبْصِرُونَ",
  },
  {
    id: "mad-thabii",
    title: "Mad Ashli 1: Mad Thabi'i",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Bacaan panjang karena huruf mad, panjang dua harakat.",
    contohArab: "وَالْحِسَابَ • يَهْدِيهِمْ • فَاعْبُدُوهُ",
  },
  {
    id: "mad-badal",
    title: "Mad Ashli 2: Mad Badal",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Hamzah panjang pengganti hamzah, panjang dua harakat.",
    contohArab: "ءَادَمَ • أُوتِىَ • إِيمٰنًا",
  },
  {
    id: "mad-iwadh",
    title: "Mad Ashli 3: Mad 'Iwadh",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Fathatain yang diwaqaf dibaca fathah panjang dua harakat.",
    contohArab: "فَوَسَطْنَ بِهِ جَمْعًا",
  },
  {
    id: "mad-tamkin",
    title: "Mad Ashli 4: Mad Tamkīn",
    category: "G. Mad",
    halaman: "Hal. 11",
    harakat: "2 harakat",
    penjelasan: "ي tasydīd bertemu ي sukūn, panjang dua harakat.",
    contohArab: "وَإِذَا حُيِّيتُمْ",
  },
  {
    id: "mad-shilah-qashirah",
    title: "Mad Ashli 5: Mad Shilah Qashīrah",
    category: "G. Mad",
    halaman: "Hal. 11",
    harakat: "2 harakat",
    penjelasan: "هـ dhamīr berharakat kasrah dan dhammah, panjang dua harakat.",
    contohArab: "لَهُ مُلْكُ • فَأَخْرَجَ بِهِ",
  },
  {
    id: "mad-wajib-muttashil",
    title: "Mad Far'i 1: Mad Wājib Muttashil",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "5 harakat",
    penjelasan: "Mad ashli diikuti hamzah dalam satu kata, dibaca panjang 5 harakat.",
    contohArab: "جَآءَ • سُوْءَ • سِيْئَتْ",
  },
  {
    id: "mad-jaiz-munfashil",
    title: "Mad Far'i 2: Mad Jāiz Munfashil",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "2 atau 5 harakat",
    penjelasan: "Mad ashli diikuti hamzah berbeda kata, dibaca panjang 2 atau 5 harakat.",
    contohArab: "وَمَآ أُنْزِلَ • قُوْا أَنْفُسَكُمْ • فِيْ أَنْفُسِهِمْ",
  },
  {
    id: "mad-shilah-thawilah",
    title: "Mad Far'i 3: Mad Shilah Thawīlah",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "5 harakat",
    penjelasan: "Mad shilah bertemu hamzah, dibaca panjang lima harakat.",
    contohArab: "فَإِنَّهُ وَاٰثِمٌ • مِنْ عِلْمِهِ إِلَّا",
  },
  {
    id: "mad-farq",
    title: "Mad Far'i 4: Mad Farq",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "6 harakat",
    penjelasan: "Mad badal bertemu tasydīd, dibaca panjang enam harakat.",
    contohArab: "قُلْ ءَآلذَّكَرَيْنِ • قُلْ ءَآللّٰهُ",
  },
  {
    id: "mad-lazim-mukhaffaf-kalimi",
    title: "Mad Far'i 5: Mad Lāzim Mukhaffaf Kalimi",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu sukūn dalam satu kata, dibaca panjang enam harakat.",
    contohArab: "ءَآلْـٰٔنَ",
  },
  {
    id: "mad-lazim-mutsaqqal-kalimi",
    title: "Mad Far'i 6: Mad Lāzim Mutsaqqal Kalimi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu tasydīd dalam satu kata, dibaca panjang enam harakat.",
    contohArab: "يُحَآجُّونَ • اَلصَّآخَّةُ",
  },
  {
    id: "mad-lazim-mukhaffaf-harfi",
    title: "Mad Far'i 7: Mad Lāzim Mukhaffaf Harfi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu sukūn dalam huruf muqātha'ah, dibaca panjang enam harakat.",
    contohArab: "نٓ  •  قٓ  •  صٓ",
  },
  {
    id: "mad-lazim-mutsaqqal-harfi",
    title: "Mad Far'i 8: Mad Lāzim Mutsaqqal Harfi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu tasydīd dalam huruf muqātha'ah, dibaca panjang enam harakat.",
    contohArab: "لَام pada الٓمٓ  •  سِيْن pada طٰسٓمٓ",
  },
  {
    id: "mad-aridh-lissukun",
    title: "Mad Far'i 9: Mad 'Aridh Lissukūn",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "2, 4, atau 6 harakat",
    penjelasan: "Mad thabi'i bertemu huruf hidup yang diwaqaf, dibaca panjang dua, empat, enam harakat.",
    contohArab: "رَبُّ الْعٰلَمِينَ • إِلَيْهِ يُرْجَعُونَ",
  },
  {
    id: "mad-lin",
    title: "Mad Far'i 10: Mad Līn",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan: "Huruf līn bertemu huruf hidup yang diwaqaf, dibaca panjang enam harakat.",
    contohArab: "مَثَلُ السَّوْءِ • مِنْ خَوْفٍ",
  },

  // H. ALIF LĀM (hal. 14)
  {
    id: "al-qamariyah",
    title: "Alif Lām Qamariyah",
    category: "H. Alif Lām",
    halaman: "Hal. 14",
    huruf: "ء ب ج ح خ ع غ ف ق ك م هـ و ي",
    penjelasan: "ال dibaca jelas ketika bertemu salah satu dari 14 huruf qamariyah.",
    contohArab: "كَالْفَرَاشِ الْمَبْثُوثِ • لَيْلَةُ الْقَدْرِ",
  },
  {
    id: "al-syamsiyah",
    title: "Alif Lām Syamsiyah",
    category: "H. Alif Lām",
    halaman: "Hal. 14",
    huruf: "ت ث د ذ ر ز س ش ص ض ط ظ ل ن",
    penjelasan: "ال tidak dibaca dan masuk ke huruf berikutnya.",
    contohArab: "حُسْنُ الثَّوَابِ • إِنَّ الصَّلٰوةَ",
  },

  // I. IDGHĀM (hal. 15–16)
  {
    id: "idgham-mutamatsilain",
    title: "1. Idghām Mutamatsilain",
    category: "I. Idghām",
    halaman: "Hal. 15",
    huruf: "ك–ك  •  ت–ت  •  ب–ب  •  د–د",
    penjelasan: "Dua huruf sama makhraj dan sifat bertemu.",
    contohArab:
      "يُدْرِككُّمُ الْمَوْتُ • فَمَا رَبِحَتْ تِّجَارَتُهُمْ • اِضْرِبْ بِّعَصَاكَ • وَقَدْ دَّخَلُوا",
  },
  {
    id: "idgham-mutajanisain",
    title: "2. Idghām Mutajanisain",
    category: "I. Idghām",
    halaman: "Hal. 15–16",
    huruf: "ت–د  •  د–ت  •  ت–ط  •  ط–ت  •  ث–ذ  •  ذ–ظ  •  ب–م",
    penjelasan: "Dua huruf sama makhraj, beda sifat bertemu.",
    contohArab:
      "أَثْقَلَتْ دَّعَوَا اللّٰهَ • قَدْ تَّبَيَّنَ • هَمَّتْ طَّائِفَةٌ • بَسَطْتَ • يَلْهَثْ ذٰلِكَ • إِذْ ظَّلَمْتُمْ • اِرْكَبْ مَّعَنَا",
  },
  {
    id: "idgham-mutaqaribain",
    title: "3. Idghām Mutaqaribain",
    category: "I. Idghām",
    halaman: "Hal. 16",
    huruf: "ق–ك  •  ل–ر",
    penjelasan: "Dua huruf makhraj dan sifatnya berdekatan bertemu.",
    contohArab: "أَلَمْ نَخْلُقْكُّمْ • وَقُل رَّبِّ",
  },

  // J. WAQAF (hal. 16)
  {
    id: "tanda-waqaf",
    title: "Tanda-Tanda Waqaf",
    category: "J. Waqaf",
    halaman: "Hal. 16",
    huruf: "ۛ  ۛ  |  مـ  |  قلى  ج  |  صلى  لا",
    penjelasan:
      "Titik tiga (mu'ānaqah): berhenti salah satu tanda. مـ (waqaf lāzim): harus berhenti. قلى / ج (tanda waqaf): lebih baik berhenti. صلى / لا (tanda washal): lebih baik terus.",
  },

  // K. GHARĪB (hal. 17–18)
  {
    id: "idzhhar-wajib",
    title: "Idzhār Wājib",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    huruf: "نْ + ي / و (dalam satu kata)",
    penjelasan: "Nūn sukūn bertemu ي dan و dalam satu kata dibaca jelas.",
    contohArab: "الدُّنْيَا • صِنْوَانٌ • بُنْيَانٌ • قِنْوَانٌ",
  },
  {
    id: "saktah",
    title: "Saktah (س)",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    harakat: "±1 harakat tanpa nafas",
    penjelasan:
      "Berhenti sejenak tanpa nafas sekedar satu harakat. Ada di 4 tempat: Al-Kahfi ayat 1–2, Yasin ayat 52, Al-Qiyamah ayat 27, dan Al-Muthaffifin ayat 14.",
    contohArab:
      "وَلَمْ يَجْعَلْ لَّهُ عِوَجًا ۜ قَيِّمًا • مِنْ مَّرْقَدِنَا ۜ هٰذَا • وَقِيلَ مَنْ ۜ رَاقٍ • كَلَّا بَلْ ۜ رَانَ",
  },
  {
    id: "isymam",
    title: "Isymam",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    penjelasan: "Isyarat mencucu di tengah dengung, terdapat di surat Yusuf ayat 11.",
    contohArab: "لَا تَأْمَنَّا",
  },
  {
    id: "imalah",
    title: "Imalah",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    penjelasan: "Memiringkan bunyi fathah kepada kasrah, terdapat di surat Hud ayat 41.",
    contohArab: "مَجْرٰىهَا",
  },
  {
    id: "tashil",
    title: "Tashil",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan: "Meringankan bunyi hamzah yang kedua, terdapat di surat Fushshilat ayat 44.",
    contohArab: "ءَاَعْجَمِيٌّ",
  },
  {
    id: "naql",
    title: "Naql",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan: "Memindahkan harakat kasrah pada lam, terdapat di surat Al-Hujurat ayat 11.",
    contohArab: "بِئْسَ الِاسْمُ",
    contohKeterangan: "Dibaca: bi'salismu (بِئْسَ لِاسْمُ)",
  },
  {
    id: "nun-wiqoyah",
    title: "Nun Wiqoyah",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan: "Nūn kasrah pengganti tanwīn.",
    contohArab: "نُوحٌ ابْنَهُ",
    contohKeterangan: "Dibaca: nūḥunibnahū (نُوحُ نِبْنَهُ)",
  },

  // L. BACAAN HATI-HATI (hal. 18–20)
  {
    id: "shifrul-mustadir",
    title: "Shifrul Mustadir",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 18",
    penjelasan: "Tanda bulat sempurna di atas huruf; huruf tidak difungsikan.",
    contohArab: "أُولُوا الْأَلْبٰبِ • أَفَائِنْ مَّاتَ • مِائَةٌ",
  },
  {
    id: "shifrul-mustathil",
    title: "Shifrul Mustathil Qooim",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 18",
    penjelasan: "Tanda bulat lonjong di atas alif; dibaca pendek ketika washal (terus) dan panjang dua harakat ketika waqaf.",
    contohArab: "كَانَتْ قَوَارِيرَاْ مِنْ فِضَّةٍ • وَتَظُنُّونَ بِاللّٰهِ الظُّنُونَاْ • لٰكِنَّاْ هُوَ اللّٰهُ",
  },
  {
    id: "pengecualian-ana",
    title: "Pengecualian Kalimat أَنَاْ",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 19",
    penjelasan:
      "Semua kalimat أَنَاْ dibaca pendek kecuali pada 4 kata berikut: أَنَابَ (QS. Luqman: 15), أَنَابُوْا (QS. Az-Zumar: 17), أَنَاسِيَّ (QS. Al-Furqan: 49), dan الْأَنَامِلَ (QS. Ali Imran: 38).",
    contohArab: "أَنَابَ • أَنَابُوا • أَنَاسِيَّ • الْأَنَامِلَ",
  },
  {
    id: "hati-hati-umum",
    title: "Kata-Kata Hati-Hati Lainnya",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 19",
    penjelasan:
      "لٰكِنَّاْ (na pendek, Al-Kahfi: 38) • مِائَةٌ/مِائَتَيْنِ (mi pendek) • مَلَإِيْهِ (la pendek) • يَبْصُطُ (shad atasnya sin dibaca sin, Al-Baqarah: 245) • الْمُصَيْطِرُونَ (boleh shad atau sin) • فِيهِ مُهَانًا (hi panjang) • عَلَيْهُ اللّٰهَ (ha dhamir dibaca hu, Al-Fath: 10) • لَا يَاْئَسُ (ya pendek, Yusuf: 87).",
    contohArab: "لٰكِنَّاْ • يَبْصُطُ • الْمُصَيْطِرُونَ • فِيهِ مُهَانًا • عَلَيْهُ اللّٰهَ",
  },
  {
    id: "salasila",
    title: "سَلَاسِلَاْ (QS. Al-Insan: 4)",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan: "Jika washal dibaca pendek, jika waqaf boleh dibaca سَلَاسِلَا atau سَلَاسِلْ.",
    contohArab: "سَلَاسِلَاْ",
  },
  {
    id: "qawarira",
    title: "قَوَارِيرَاْ (QS. Al-Insan: 15–16)",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan:
      "Jika waqaf di ayat 15 dibaca panjang; jika waqaf di ayat 16 dibaca sukūn; jika diwashal ayat 15 dan 16 keduanya dibaca pendek.",
    contohArab: "وَأَكْوَابٍ كَانَتْ قَوَارِيرَاْ • قَوَارِيرَ مِنْ فِضَّةٍ",
  },
  {
    id: "rasula-sabila",
    title: "الرَّسُولَاْ & السَّبِيلَاْ",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan:
      "Jika washal dibaca pendek, jika waqaf dibaca panjang dua harakat (QS. Al-Ahzab: 66 & 67).",
    contohArab: "الرَّسُولَاْ  •  السَّبِيلَاْ",
  },
];

export function TajwidClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<TajwidCategory>("Semua");
  const [query, setQuery] = useState("");

  const filtered = TAJWID_DATA.filter((item) => {
    const matchCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.penjelasan.toLowerCase().includes(q) ||
      (item.huruf ?? "").toLowerCase().includes(q) ||
      (item.contohArab ?? "").toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-bold text-teal-800 flex items-center gap-1.5 truncate">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span className="truncate">
                  Panduan Tajwid &amp; Gharib &lsquo;Ilman wa Ruuhan
                </span>
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                Sesuai buku resmi JSIT Indonesia (Bab A–L, Hal. 1–20)
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Search & Category Tabs */}
        <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari bab atau hukum tajwid (misal: Saktah, Mad Farq, Iqlab, Hams)..."
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-teal-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-slate-200 text-center text-sm text-slate-500">
            Tidak ada materi tajwid yang cocok dengan pencarian &ldquo;{query}
            &rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 border border-teal-200">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.harakat && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 border border-amber-200">
                          {item.harakat}
                        </span>
                      )}
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                        {item.halaman}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h2>

                  {item.huruf && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-right">
                      <span className="text-[11px] text-slate-400 block text-left mb-0.5">
                        Huruf / Tanda:
                      </span>
                      <span
                        dir="rtl"
                        className="text-base sm:text-lg font-semibold text-teal-800"
                      >
                        {item.huruf}
                      </span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.penjelasan}
                  </p>
                </div>

                {item.contohArab && (
                  <div className="rounded-xl bg-teal-50/60 border border-teal-100 p-3 space-y-1">
                    <span className="text-[11px] font-semibold text-teal-800 uppercase tracking-wide">
                      Contoh Buku IWR
                    </span>
                    <p
                      dir="rtl"
                      className="text-lg sm:text-xl font-semibold text-slate-900 leading-loose text-right"
                    >
                      {item.contohArab}
                    </p>
                    {item.contohKeterangan && (
                      <p className="text-xs text-slate-600">
                        {item.contohKeterangan}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
