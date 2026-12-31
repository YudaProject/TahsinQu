"use client";

import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  RotateCcw,
  Search,
  XCircle,
} from "lucide-react";
import { TAJWID_QUIZZES } from "./tajwidQuizData";
import { MakhrajDiagram, type MakhrajDiagramType } from "./MakhrajDiagram";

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

interface ArabGroup {
  label?: string;
  text: string;
}

interface ContohItem {
  label?: string;
  arab: string;
}

interface TajwidItem {
  id: string;
  title: string;
  category: Exclude<TajwidCategory, "Semua">;
  halaman: string;
  harakat?: string;
  penjelasan: string;
  diagram?: MakhrajDiagramType;
  hurufGroups?: ArabGroup[];
  contohList?: ContohItem[];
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
    diagram: "lima",
    penjelasan:
      "1. Al Jauf (rongga mulut) • 2. Al Halqu (rongga tenggorokan) • 3. Al Lisān (lidah) • 4. Asy Syafatain (dua bibir) • 5. Al Khaisyūm (rongga hidung).",
  },
  {
    id: "makhraj-1-4",
    title: "Makhraj 1–4 (Rongga Mulut & Tenggorokan)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 1",
    diagram: "1-4",
    penjelasan: "Urutan makhraj dari rongga mulut hingga tenggorokan atas.",
    hurufGroups: [
      { label: "1. Rongga mulut (Mad)", text: "ـَا ، ـِيْ ، ـُوْ" },
      { label: "2. Tenggorokan bawah", text: "ء ، هـ" },
      { label: "3. Tenggorokan tengah", text: "ع ، ح" },
      { label: "4. Tenggorokan atas", text: "غ ، خ" },
    ],
  },
  {
    id: "makhraj-5-8",
    title: "Makhraj 5–8 (Pangkal, Tengah, & Tepi Lidah)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 1–2",
    diagram: "5-8",
    penjelasan:
      "Makhraj pada bagian pangkal lidah, tengah lidah, dan tepi lidah.",
    hurufGroups: [
      { label: "5. Pangkal lidah naik ke langit-langit", text: "ق" },
      { label: "6. Pangkal lidah naik depannya ق", text: "ك" },
      { label: "7. Tengah lidah & langit-langit", text: "ج ، ش ، ي" },
      { label: "8. Tepi lidah & gigi geraham", text: "ض" },
    ],
  },
  {
    id: "makhraj-9-11",
    title: "Makhraj 9–11 (Ujung Tepi & Ujung Lidah)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    diagram: "9-11",
    penjelasan: "Tiga makhraj berdekatan pada ujung lidah dan langit-langit.",
    hurufGroups: [
      { label: "9. Ujung tepi lidah & langit-langit", text: "ل" },
      { label: "10. Ujung lidah depan ل", text: "ن" },
      { label: "11. Ujung lidah depan ن", text: "ر" },
    ],
  },
  {
    id: "makhraj-12-14",
    title: "Makhraj 12–14 (Ujung Lidah & Gigi Seri)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    diagram: "12-14",
    penjelasan: "Makhraj ujung lidah yang bertemu dengan gigi seri.",
    hurufGroups: [
      { label: "12. Pangkal gigi seri atas", text: "ت ، د ، ط" },
      { label: "13. Ujung gigi seri atas", text: "ث ، ذ ، ظ" },
      { label: "14. Permukaan gigi seri bawah", text: "ز ، س ، ص" },
    ],
  },
  {
    id: "makhraj-15-17",
    title: "Makhraj 15–17 (Bibir & Rongga Hidung)",
    category: "A. Makhārijul Hurūf",
    halaman: "Hal. 2",
    diagram: "15-17",
    penjelasan: "Makhraj pada bibir dan rongga hidung (suara dengung).",
    hurufGroups: [
      { label: "15. Gigi seri atas & perut bibir bawah", text: "ف" },
      { label: "16. Dua bibir", text: "ب ، م ، و" },
      { label: "17. Rongga hidung (Al Khaisyūm)", text: "Dengung (Ghunnah)" },
    ],
  },

  // B. SIFAT HURŪF (hal. 3–5)
  {
    id: "sifat-hams-jahr",
    title: "1. Hams vs Jahr (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3",
    penjelasan:
      "Hams: nafas mengalir ketika pengucapan huruf. Jahr (kebalikan hams): nafas tertahan (selain huruf-huruf hams).",
    hurufGroups: [{ label: "Huruf Hams", text: "فَحَثَّهُ شَخْصٌ سَكَتَ" }],
  },
  {
    id: "sifat-syiddah-rakhawah",
    title: "2. Syiddah, Rakhawah & Tawassuth",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3",
    penjelasan:
      "Syiddah: suara tertekan. Tawassuth: antara syiddah dan rakhawah. Rakhawah: suara mengalir (selain huruf syiddah & tawassuth).",
    hurufGroups: [
      { label: "Huruf Syiddah", text: "أَجِدْ قَطٍ بَكَتْ" },
      { label: "Huruf Tawassuth", text: "لِنْ عُمَرْ" },
    ],
  },
  {
    id: "sifat-istila-istifal",
    title: "3. Isti'lā' vs Istifāl (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 3–4",
    penjelasan:
      "Isti'lā': pangkal lidah naik ke langit-langit. Istifāl: pangkal lidah turun (selain huruf isti'lā').",
    hurufGroups: [{ label: "Huruf Isti'lā'", text: "خُصَّ ضَغْطٍ قِظْ" }],
  },
  {
    id: "sifat-ithbaq-infitah",
    title: "4. Ithbāq vs Infitāh (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    penjelasan:
      "Ithbāq: permukaan lidah terangkat ke langit-langit. Infitāh: lidah menjauh dari langit-langit (selain huruf ithbāq).",
    hurufGroups: [{ label: "Huruf Ithbāq", text: "ص ، ض ، ط ، ظ" }],
  },
  {
    id: "sifat-idzlaq-ishmat",
    title: "5. Idzlāq vs Ishmāt (Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    penjelasan:
      "Idzlāq: mudah ketika pengucapan huruf. Ishmāt: berat dan susah ketika pengucapan huruf (selain huruf idzlāq).",
    hurufGroups: [{ label: "Huruf Idzlāq", text: "فَرَّ مِنْ لُبٍّ" }],
  },
  {
    id: "sifat-tunggal-1",
    title: "Shafīr, Qalqalah, & Līn (Tidak Berkebalikan)",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 4",
    penjelasan:
      "Shafīr: suara mirip burung. Qalqalah: pantulan suara. Līn: lembut tanpa paksaan (didahului fathah).",
    hurufGroups: [
      { label: "1. Shafīr", text: "ص ، ز ، س" },
      { label: "2. Qalqalah", text: "قَطْبُ جَدٍ" },
      { label: "3. Līn (didahului fathah)", text: "يْ ، وْ" },
    ],
  },
  {
    id: "sifat-tunggal-2",
    title: "Inkhirāf, Takrīr, Tafasysyi, & Istithālah",
    category: "B. Sifat Hurūf",
    halaman: "Hal. 5",
    penjelasan:
      "Empat sifat tunggal pada huruf-huruf tertentu saat pengucapan.",
    hurufGroups: [
      { label: "4. Inkhirāf (miring)", text: "ل ، ر" },
      { label: "5. Takrīr (bergetar)", text: "ر" },
      { label: "6. Tafasysyi (angin menyebar)", text: "ش" },
      { label: "7. Istithālah (memanjang)", text: "ض" },
    ],
  },

  // C. GHUNNAH (hal. 5)
  {
    id: "ghunnah",
    title: "Ghunnah",
    category: "C. Ghunnah",
    halaman: "Hal. 5",
    harakat: "Ditahan dengungnya",
    penjelasan: "Ghunnah, yaitu nūn atau mīm bertasydīd ditahan dengungnya.",
    hurufGroups: [{ label: "Huruf Ghunnah", text: "نّ ، مّ" }],
    contohList: [{ arab: "إِنَّ" }, { arab: "ثُمَّ" }],
    contohKeterangan: "Nūn atau mīm bertasydīd",
  },

  // D. HUKUM NŪN SUKŪN DAN TANWĪN (hal. 5–6)
  {
    id: "idgham-bilaghunnah",
    title: "1. Idghām Bilaghunnah",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 5",
    penjelasan: "Nūn sukūn atau tanwīn bertemu ل dan ر dibaca masuk tidak dengung.",
    hurufGroups: [{ label: "Huruf", text: "ل ، ر" }],
    contohList: [
      { arab: "ذِكْرٌ لِّلْعٰلَمِينَ" },
      { arab: "مِنْ رَّبِّهِمْ" },
    ],
  },
  {
    id: "idzhhar-halqi",
    title: "2. Idzhār Halqi",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    penjelasan: "Nūn sukūn atau tanwīn bertemu أ، ح، خ، ع، غ، هـ dibaca jelas.",
    hurufGroups: [{ label: "Huruf", text: "أ ، ح ، خ ، ع ، غ ، هـ" }],
    contohList: [
      { arab: "وَجَنّٰتٍ أَلْفَافًا" },
      { arab: "مَنْ ءَامَنَ" },
      { arab: "سَلٰمٌ عَلَيْكُمْ" },
      { arab: "مِنْ عِبَادِنَا" },
    ],
  },
  {
    id: "iqlab",
    title: "3. Iqlāb",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu ب dibaca مْ ditahan dengung dua harakat.",
    hurufGroups: [{ label: "Huruf", text: "ب" }],
    contohList: [{ arab: "سَمِيعٌۢ بَصِيرٌ" }, { arab: "يُنۢبِتُ لَكُمْ" }],
  },
  {
    id: "idgham-bighunnah",
    title: "4. Idghām Bighunnah",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu ي، ن، م، و dibaca ditahan dengung dua harakat.",
    hurufGroups: [{ label: "Huruf", text: "ي ، ن ، م ، و" }],
    contohList: [
      { arab: "لِقَوْمٍ يَعْلَمُونَ" },
      { arab: "سُرُرٌ مَّرْفُوعَةٌ" },
    ],
  },
  {
    id: "ikhfa",
    title: "5. Ikhfā'",
    category: "D. Nūn Sukūn & Tanwīn",
    halaman: "Hal. 6",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nūn sukūn atau tanwīn bertemu salah satu dari 15 huruf ikhfā' dibaca ditahan dengung dua harakat.",
    hurufGroups: [
      {
        label: "15 Huruf Ikhfā'",
        text: "ت ، ث ، ج ، د ، ذ ، ز ، س ، ش ، ص ، ض ، ط ، ظ ، ف ، ق ، ك",
      },
    ],
    contohList: [{ arab: "جَنّٰتٍ تَجْرِى" }, { arab: "أَنقَضَ ظَهْرَكَ" }],
  },

  // E. HUKUM MĪM SUKŪN (hal. 7)
  {
    id: "ikhfa-syafawi",
    title: "1. Ikhfā' Syafawi",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    harakat: "2 harakat dengung",
    penjelasan: "Mīm sukūn bertemu ب dibaca ditahan dengung dua harakat.",
    hurufGroups: [{ label: "Huruf", text: "ب" }],
    contohList: [
      { arab: "وَمَا صَاحِبُكُمْ بِمَجْنُونٍ" },
      { arab: "فَيُنَبِّئُهُمْ بِمَا عَمِلُوا" },
    ],
  },
  {
    id: "idgham-mutamatsilain-mim",
    title: "2. Idghām Mutamatsilain",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    harakat: "Ditahan dengungnya",
    penjelasan: "مْ bertemu م dibaca ditahan dengungnya.",
    hurufGroups: [{ label: "Huruf", text: "م" }],
    contohList: [
      { arab: "جَزَاؤُهُمْ مَغْفِرَةٌ" },
      { arab: "وَاٰمَنَهُمْ مِنْ خَوْفٍ" },
    ],
  },
  {
    id: "idzhhar-syafawi",
    title: "3. Idzhār Syafawi",
    category: "E. Mīm Sukūn",
    halaman: "Hal. 7",
    penjelasan: "مْ bertemu selain ب dan م dibaca jelas.",
    hurufGroups: [{ label: "Huruf", text: "Selain ب dan م" }],
    contohList: [
      { arab: "أَقْرَبُ لَكُمْ نَفْعًا" },
      { arab: "لَعَلَّكُمْ تُفْلِحُونَ" },
    ],
  },

  // F. TAFKHĪM DAN TARQĪQ (hal. 8–9)
  {
    id: "lafal-allah",
    title: "Lafal Allah (Tafkhīm & Tarqīq)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 8",
    penjelasan:
      "Tafkhīm (tebal): di awal kata, didahului fathah atau dhammah. Tarqīq (tipis): didahului kasrah.",
    contohList: [
      { label: "Tafkhīm", arab: "أَنطَقَنَا اللّٰهُ" },
      { label: "Tafkhīm", arab: "نَصْرُ اللّٰهِ" },
      { label: "Tarqīq", arab: "سَبِيلِ اللّٰهِ" },
      { label: "Tarqīq", arab: "مَنْ يُطِعِ اللّٰهَ" },
    ],
  },
  {
    id: "ra-tafkhim",
    title: "Ra' Tafkhīm (Tebal)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 8–9",
    penjelasan: "8 kondisi ketika huruf ر dibaca tebal (tafkhīm).",
    contohList: [
      { label: "Fathah", arab: "وَبِالْاٰخِرَةِ" },
      { label: "Sukūn setelah fathah", arab: "لِتَرْكَبُوهَا" },
      { label: "Sukūn setelah dhammah", arab: "أُرْسِلَ إِلَيْكُمْ" },
      { label: "Sukūn + huruf isti'lā'", arab: "لَبِالْمِرْصَادِ" },
      { label: "Waqaf setelah fathah/dhammah", arab: "الْكَوْثَرَ" },
      { label: "Waqaf setelah alif", arab: "الْأَبْصٰرِ" },
      { label: "Waqaf setelah wau sukūn", arab: "الصُّدُورِ" },
      { label: "Waqaf setelah sukūn (fathah/dhammah)", arab: "وَالْفَجْرِ" },
    ],
  },
  {
    id: "ra-tarqiq",
    title: "Ra' Tarqīq (Tipis)",
    category: "F. Tafkhīm & Tarqīq",
    halaman: "Hal. 9",
    penjelasan: "4 kondisi ketika huruf ر dibaca tipis (tarqīq).",
    contohList: [
      { label: "Kasrah", arab: "وَاذْكُرِ اسْمَ رَبِّكَ" },
      { label: "Sukūn tanpa isti'lā'", arab: "مِّنْ أَمْرِكُمْ مِّرْفَقًا" },
      { label: "Waqaf setelah kasrah", arab: "السَّرَآئِرُ" },
      { label: "Waqaf setelah sukūn (kasrah)", arab: "ذِى الذِّكْرِ" },
    ],
  },

  // G. MAD (hal. 10–13)
  {
    id: "mad-pengertian",
    title: "Pengertian & Pembagian Mad",
    category: "G. Mad",
    halaman: "Hal. 10–11",
    penjelasan:
      "Mad artinya memanjangkan suara. Dibagi dua: Mad Ashli (5 macam, 2 harakat) dan Mad Far'i (10 macam, dipengaruhi hamzah dan waqaf).",
    hurufGroups: [{ label: "Huruf Mad", text: "ـَا ، ـِيْ ، ـُوْ" }],
    contohList: [
      { arab: "وَالْقُرْءَانِ" },
      { arab: "خُلُقٍ عَظِيمٍ" },
      { arab: "وَيُبْصِرُونَ" },
    ],
  },
  {
    id: "mad-thabii",
    title: "Mad Ashli 1: Mad Thabi'i",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Bacaan panjang karena huruf mad, panjang dua harakat.",
    contohList: [
      { arab: "وَالْحِسَابَ" },
      { arab: "يَهْدِيهِمْ" },
      { arab: "فَاعْبُدُوهُ" },
    ],
  },
  {
    id: "mad-badal",
    title: "Mad Ashli 2: Mad Badal",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Hamzah panjang pengganti hamzah, panjang dua harakat.",
    contohList: [{ arab: "ءَادَمَ" }, { arab: "أُوتِىَ" }, { arab: "إِيمٰنًا" }],
  },
  {
    id: "mad-iwadh",
    title: "Mad Ashli 3: Mad 'Iwadh",
    category: "G. Mad",
    halaman: "Hal. 10",
    harakat: "2 harakat",
    penjelasan: "Fathatain yang diwaqaf dibaca fathah panjang dua harakat.",
    contohList: [{ arab: "فَوَسَطْنَ بِهِ جَمْعًا" }],
  },
  {
    id: "mad-tamkin",
    title: "Mad Ashli 4: Mad Tamkīn",
    category: "G. Mad",
    halaman: "Hal. 11",
    harakat: "2 harakat",
    penjelasan: "ي tasydīd bertemu ي sukūn, panjang dua harakat.",
    contohList: [{ arab: "وَإِذَا حُيِّيتُمْ" }],
  },
  {
    id: "mad-shilah-qashirah",
    title: "Mad Ashli 5: Mad Shilah Qashīrah",
    category: "G. Mad",
    halaman: "Hal. 11",
    harakat: "2 harakat",
    penjelasan: "هـ dhamīr berharakat kasrah dan dhammah, panjang dua harakat.",
    contohList: [{ arab: "لَهُ مُلْكُ" }, { arab: "فَأَخْرَجَ بِهِ" }],
  },
  {
    id: "mad-wajib-muttashil",
    title: "Mad Far'i 1: Mad Wājib Muttashil",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "5 harakat",
    penjelasan: "Mad ashli diikuti hamzah dalam satu kata, dibaca panjang 5 harakat.",
    contohList: [{ arab: "جَآءَ" }, { arab: "سُوْءَ" }, { arab: "سِيْئَتْ" }],
  },
  {
    id: "mad-jaiz-munfashil",
    title: "Mad Far'i 2: Mad Jāiz Munfashil",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "2 atau 5 harakat",
    penjelasan:
      "Mad ashli diikuti hamzah berbeda kata, dibaca panjang 2 atau 5 harakat.",
    contohList: [
      { arab: "وَمَآ أُنْزِلَ" },
      { arab: "قُوْا أَنْفُسَكُمْ" },
      { arab: "فِيْ أَنْفُسِهِمْ" },
    ],
  },
  {
    id: "mad-shilah-thawilah",
    title: "Mad Far'i 3: Mad Shilah Thawīlah",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "5 harakat",
    penjelasan: "Mad shilah bertemu hamzah, dibaca panjang lima harakat.",
    contohList: [
      { arab: "فَإِنَّهُ وَاٰثِمٌ" },
      { arab: "مِنْ عِلْمِهِ إِلَّا" },
    ],
  },
  {
    id: "mad-farq",
    title: "Mad Far'i 4: Mad Farq",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "6 harakat",
    penjelasan: "Mad badal bertemu tasydīd, dibaca panjang enam harakat.",
    contohList: [
      { arab: "قُلْ ءَآلذَّكَرَيْنِ" },
      { arab: "قُلْ ءَآللّٰهُ" },
    ],
  },
  {
    id: "mad-lazim-mukhaffaf-kalimi",
    title: "Mad Far'i 5: Mad Lāzim Mukhaffaf Kalimi",
    category: "G. Mad",
    halaman: "Hal. 12",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu sukūn dalam satu kata, dibaca panjang enam harakat.",
    contohList: [{ arab: "ءَآلْـٰٔنَ" }],
  },
  {
    id: "mad-lazim-mutsaqqal-kalimi",
    title: "Mad Far'i 6: Mad Lāzim Mutsaqqal Kalimi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan: "Mad bertemu tasydīd dalam satu kata, dibaca panjang enam harakat.",
    contohList: [{ arab: "يُحَآجُّونَ" }, { arab: "اَلصَّآخَّةُ" }],
  },
  {
    id: "mad-lazim-mukhaffaf-harfi",
    title: "Mad Far'i 7: Mad Lāzim Mukhaffaf Harfi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan:
      "Mad bertemu sukūn dalam huruf muqātha'ah, dibaca panjang enam harakat.",
    contohList: [{ arab: "نٓ" }, { arab: "قٓ" }, { arab: "صٓ" }],
  },
  {
    id: "mad-lazim-mutsaqqal-harfi",
    title: "Mad Far'i 8: Mad Lāzim Mutsaqqal Harfi",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan:
      "Mad bertemu tasydīd dalam huruf muqātha'ah, dibaca panjang enam harakat.",
    contohList: [
      { label: "لَام pada", arab: "الٓمٓ" },
      { label: "سِيْن pada", arab: "طٰسٓمٓ" },
    ],
  },
  {
    id: "mad-aridh-lissukun",
    title: "Mad Far'i 9: Mad 'Aridh Lissukūn",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "2, 4, atau 6 harakat",
    penjelasan:
      "Mad thabi'i bertemu huruf hidup yang diwaqaf, dibaca panjang dua, empat, atau enam harakat.",
    contohList: [
      { arab: "رَبُّ الْعٰلَمِينَ" },
      { arab: "إِلَيْهِ يُرْجَعُونَ" },
    ],
  },
  {
    id: "mad-lin",
    title: "Mad Far'i 10: Mad Līn",
    category: "G. Mad",
    halaman: "Hal. 13",
    harakat: "6 harakat",
    penjelasan:
      "Huruf līn bertemu huruf hidup yang diwaqaf, dibaca panjang enam harakat.",
    contohList: [{ arab: "مَثَلُ السَّوْءِ" }, { arab: "مِنْ خَوْفٍ" }],
  },

  // H. ALIF LĀM (hal. 14)
  {
    id: "al-qamariyah",
    title: "Alif Lām Qamariyah",
    category: "H. Alif Lām",
    halaman: "Hal. 14",
    penjelasan:
      "ال dibaca jelas ketika bertemu salah satu dari 14 huruf qamariyah.",
    hurufGroups: [
      {
        label: "14 Huruf Qamariyah",
        text: "ء ، ب ، ج ، ح ، خ ، ع ، غ ، ف ، ق ، ك ، م ، هـ ، و ، ي",
      },
    ],
    contohList: [
      { arab: "كَالْفَرَاشِ الْمَبْثُوثِ" },
      { arab: "لَيْلَةُ الْقَدْرِ" },
    ],
  },
  {
    id: "al-syamsiyah",
    title: "Alif Lām Syamsiyah",
    category: "H. Alif Lām",
    halaman: "Hal. 14",
    penjelasan: "ال tidak dibaca dan masuk ke huruf berikutnya.",
    hurufGroups: [
      {
        label: "14 Huruf Syamsiyah",
        text: "ت ، ث ، د ، ذ ، ر ، ز ، س ، ش ، ص ، ض ، ط ، ظ ، ل ، ن",
      },
    ],
    contohList: [{ arab: "حُسْنُ الثَّوَابِ" }, { arab: "إِنَّ الصَّلٰوةَ" }],
  },

  // I. IDGHĀM (hal. 15–16)
  {
    id: "idgham-mutamatsilain",
    title: "1. Idghām Mutamatsilain",
    category: "I. Idghām",
    halaman: "Hal. 15",
    penjelasan: "Dua huruf sama makhraj dan sifat bertemu.",
    contohList: [
      { label: "ك – ك", arab: "يُدْرِككُّمُ الْمَوْتُ" },
      { label: "ت – ت", arab: "فَمَا رَبِحَتْ تِّجَارَتُهُمْ" },
      { label: "ب – ب", arab: "اِضْرِبْ بِّعَصَاكَ" },
      { label: "د – د", arab: "وَقَدْ دَّخَلُوا" },
    ],
  },
  {
    id: "idgham-mutajanisain",
    title: "2. Idghām Mutajanisain",
    category: "I. Idghām",
    halaman: "Hal. 15–16",
    penjelasan: "Dua huruf sama makhraj, beda sifat bertemu.",
    contohList: [
      { label: "ت – د", arab: "أَثْقَلَتْ دَّعَوَا اللّٰهَ" },
      { label: "د – ت", arab: "قَدْ تَّبَيَّنَ" },
      { label: "ت – ط", arab: "هَمَّتْ طَّائِفَةٌ" },
      { label: "ط – ت", arab: "بَسَطْتَ" },
      { label: "ث – ذ", arab: "يَلْهَثْ ذٰلِكَ" },
      { label: "ذ – ظ", arab: "إِذْ ظَّلَمْتُمْ" },
      { label: "ب – م", arab: "اِرْكَبْ مَّعَنَا" },
    ],
  },
  {
    id: "idgham-mutaqaribain",
    title: "3. Idghām Mutaqaribain",
    category: "I. Idghām",
    halaman: "Hal. 16",
    penjelasan: "Dua huruf makhraj dan sifatnya berdekatan bertemu.",
    contohList: [
      { label: "ق – ك", arab: "أَلَمْ نَخْلُقْكُّمْ" },
      { label: "ل – ر", arab: "وَقُل رَّبِّ" },
    ],
  },

  // J. WAQAF (hal. 16)
  {
    id: "tanda-waqaf",
    title: "Tanda-Tanda Waqaf",
    category: "J. Waqaf",
    halaman: "Hal. 16",
    penjelasan: "Panduan berhenti (waqaf) atau lanjut (washal) sesuai tanda.",
    hurufGroups: [
      { label: "Mu'ānaqah (berhenti salah satu)", text: "ۛ   ۛ" },
      { label: "Waqaf Lāzim (harus berhenti)", text: "مـ" },
      { label: "Lebih baik berhenti", text: "قلى ، ج" },
      { label: "Lebih baik terus (washal)", text: "صلى ، لا" },
    ],
  },

  // K. GHARĪB (hal. 17–18)
  {
    id: "idzhhar-wajib",
    title: "Idzhār Wājib",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    penjelasan: "Nūn sukūn bertemu ي dan و dalam satu kata dibaca jelas.",
    contohList: [
      { arab: "الدُّنْيَا" },
      { arab: "صِنْوَانٌ" },
      { arab: "بُنْيَانٌ" },
      { arab: "قِنْوَانٌ" },
    ],
  },
  {
    id: "saktah",
    title: "Saktah (س)",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    harakat: "±1 harakat tanpa nafas",
    penjelasan:
      "Berhenti sejenak tanpa nafas sekedar satu harakat pada 4 tempat dalam Al-Qur'an.",
    contohList: [
      { label: "Al-Kahfi: 1–2", arab: "وَلَمْ يَجْعَلْ لَّهُ عِوَجًا ۜ قَيِّمًا" },
      { label: "Yasin: 52", arab: "مِنْ مَّرْقَدِنَا ۜ هٰذَا" },
      { label: "Al-Qiyamah: 27", arab: "وَقِيلَ مَنْ ۜ رَاقٍ" },
      { label: "Al-Muthaffifin: 14", arab: "كَلَّا بَلْ ۜ رَانَ" },
    ],
  },
  {
    id: "isymam",
    title: "Isymam",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    penjelasan:
      "Isyarat mencucu di tengah dengung, terdapat di surat Yusuf ayat 11.",
    contohList: [{ arab: "لَا تَأْمَنَّا" }],
  },
  {
    id: "imalah",
    title: "Imalah",
    category: "K. Gharīb",
    halaman: "Hal. 17",
    penjelasan:
      "Memiringkan bunyi fathah kepada kasrah, terdapat di surat Hud ayat 41.",
    contohList: [{ arab: "مَجْرٰىهَا" }],
  },
  {
    id: "tashil",
    title: "Tashil",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan:
      "Meringankan bunyi hamzah yang kedua, terdapat di surat Fushshilat ayat 44.",
    contohList: [{ arab: "ءَاَعْجَمِيٌّ" }],
  },
  {
    id: "naql",
    title: "Naql",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan:
      "Memindahkan harakat kasrah pada lam, terdapat di surat Al-Hujurat ayat 11.",
    contohList: [{ label: "Tertulis", arab: "بِئْسَ الِاسْمُ" }, { label: "Dibaca", arab: "بِئْسَ لِاسْمُ" }],
  },
  {
    id: "nun-wiqoyah",
    title: "Nun Wiqoyah",
    category: "K. Gharīb",
    halaman: "Hal. 18",
    penjelasan: "Nūn kasrah pengganti tanwīn.",
    contohList: [{ label: "Tertulis", arab: "نُوحٌ ابْنَهُ" }, { label: "Dibaca", arab: "نُوحُ نِبْنَهُ" }],
  },

  // L. BACAAN HATI-HATI (hal. 18–20)
  {
    id: "shifrul-mustadir",
    title: "Shifrul Mustadir",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 18",
    penjelasan: "Tanda bulat sempurna di atas huruf; huruf tidak difungsikan.",
    contohList: [
      { arab: "أُولُوا الْأَلْبٰبِ" },
      { arab: "أَفَائِنْ مَّاتَ" },
      { arab: "مِائَةٌ" },
    ],
  },
  {
    id: "shifrul-mustathil",
    title: "Shifrul Mustathil Qooim",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 18",
    penjelasan:
      "Tanda bulat lonjong di atas alif; dibaca pendek ketika washal (terus) dan panjang dua harakat ketika waqaf.",
    contohList: [
      { arab: "كَانَتْ قَوَارِيرَاْ مِنْ فِضَّةٍ" },
      { arab: "وَتَظُنُّونَ بِاللّٰهِ الظُّنُونَاْ" },
      { arab: "لٰكِنَّاْ هُوَ اللّٰهُ" },
    ],
  },
  {
    id: "pengecualian-ana",
    title: "Pengecualian Kalimat أَنَاْ",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 19",
    penjelasan:
      "Semua kalimat أَنَاْ dibaca pendek kecuali pada 4 kata berikut.",
    contohList: [
      { label: "QS. Luqman: 15", arab: "أَنَابَ" },
      { label: "QS. Az-Zumar: 17", arab: "أَنَابُوا" },
      { label: "QS. Al-Furqan: 49", arab: "أَنَاسِيَّ" },
      { label: "QS. Ali Imran: 38", arab: "الْأَنَامِلَ" },
    ],
  },
  {
    id: "hati-hati-umum",
    title: "Kata-Kata Hati-Hati Lainnya",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 19",
    penjelasan: "Perhatikan cara baca khusus pada kata-kata berikut:",
    contohList: [
      { label: "Na pendek (Al-Kahfi: 38)", arab: "لٰكِنَّاْ" },
      { label: "Mi pendek", arab: "مِائَةٌ ، مِائَتَيْنِ" },
      { label: "La pendek", arab: "مَلَإِيْهِ" },
      { label: "Dibaca sin (Al-Baqarah: 245)", arab: "يَبْصُطُ" },
      { label: "Boleh shad atau sin", arab: "الْمُصَيْطِرُونَ" },
      { label: "Hi panjang", arab: "فِيهِ مُهَانًا" },
      { label: "Ha dibaca hu (Al-Fath: 10)", arab: "عَلَيْهُ اللّٰهَ" },
      { label: "Ya pendek (Yusuf: 87)", arab: "لَا يَاْئَسُ" },
    ],
  },
  {
    id: "salasila",
    title: "سَلَاسِلَاْ (QS. Al-Insan: 4)",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan: "Jika washal dibaca pendek; jika waqaf ada dua cara baca.",
    contohList: [
      { label: "Waqaf 1", arab: "سَلَاسِلَا" },
      { label: "Waqaf 2", arab: "سَلَاسِلْ" },
    ],
  },
  {
    id: "qawarira",
    title: "قَوَارِيرَاْ (QS. Al-Insan: 15–16)",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan:
      "Jika waqaf di ayat 15 dibaca panjang; di ayat 16 dibaca sukūn; jika diwashal keduanya dibaca pendek.",
    contohList: [
      { label: "Waqaf ayat 15", arab: "قَوَارِيرَا" },
      { label: "Waqaf ayat 16", arab: "قَوَارِيرَ قَوَارِيرْ" },
      { label: "Washal ayat 15–16", arab: "وَأَكْوَابٍ كَانَتْ قَوَارِيرَ قَوَارِيرَ مِنْ فِضَّةٍ" },
    ],
  },
  {
    id: "rasula-sabila",
    title: "الرَّسُولَاْ & السَّبِيلَاْ",
    category: "L. Bacaan Hati-Hati",
    halaman: "Hal. 20",
    penjelasan:
      "Jika washal dibaca pendek; jika waqaf dibaca panjang dua harakat (QS. Al-Ahzab: 66 & 67).",
    contohList: [
      { label: "QS. Al-Ahzab: 66", arab: "الرَّسُولَاْ" },
      { label: "QS. Al-Ahzab: 67", arab: "السَّبِيلَاْ" },
    ],
  },
];

export function TajwidClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    Exclude<TajwidCategory, "Semua"> | null
  >(null);
  const [query, setQuery] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const chapterList = CATEGORIES.filter(
    (c): c is Exclude<TajwidCategory, "Semua"> => c !== "Semua"
  );

  const isSearching = query.trim().length > 0;
  const showContent = selectedCategory !== null || isSearching;
  const activeQuiz =
    selectedCategory && !isSearching
      ? TAJWID_QUIZZES[selectedCategory] ?? []
      : [];
  const quizScore = activeQuiz.reduce(
    (sum, q, idx) => sum + (quizAnswers[idx] === q.answerIndex ? 1 : 0),
    0
  );

  function resetQuiz() {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }

  const filtered = TAJWID_DATA.filter((item) => {
    const matchCategory = isSearching
      ? true
      : item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.penjelasan.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.hurufGroups ?? []).some(
        (g) =>
          g.text.toLowerCase().includes(q) ||
          (g.label ?? "").toLowerCase().includes(q)
      ) ||
      (item.contohList ?? []).some(
        (c) =>
          c.arab.toLowerCase().includes(q) ||
          (c.label ?? "").toLowerCase().includes(q)
      );
    return matchCategory && matchQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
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
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Search Bar */}
        {!(showQuiz && !isSearching) && (
          <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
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
          </div>
        )}

        {!showContent ? (
          /* List Daftar Materi (Daftar Isi Bab A–L) */
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-base font-bold text-slate-900">
                Daftar Materi (Bab A–L)
              </h2>
              <span className="text-xs text-slate-500">
                Pilih bab untuk membuka materi
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapterList.map((cat) => {
                const items = TAJWID_DATA.filter((d) => d.category === cat);
                const letter = cat.split(".")[0];
                const title = cat.slice(cat.indexOf(".") + 1).trim();
                const firstHal = items[0]?.halaman ?? "";
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowQuiz(false);
                      resetQuiz();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group rounded-2xl bg-white p-4 border border-slate-200 shadow-sm hover:border-teal-500 hover:shadow-md transition-all flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-bold text-base flex items-center justify-center shrink-0 group-hover:bg-teal-700 group-hover:text-white transition-colors">
                        {letter}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm sm:text-base text-slate-900 truncate">
                          {title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {items.length} materi • {firstHal}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-teal-700 shrink-0" />
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          /* Isi Materi dari Bab yang Dipilih / Hasil Pencarian */
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (showQuiz) {
                      setShowQuiz(false);
                      return;
                    }
                    setSelectedCategory(null);
                    setQuery("");
                    setShowQuiz(false);
                    resetQuiz();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-50 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{showQuiz ? "Kembali ke Materi" : "Daftar Materi"}</span>
                </button>

                {!isSearching && activeQuiz.length > 0 && !showQuiz && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowQuiz(true);
                      resetQuiz();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-amber-600 transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Uji Pemahaman (5 Soal)</span>
                  </button>
                )}
              </div>

              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                {isSearching
                  ? `Hasil pencarian "${query}" (${filtered.length})`
                  : showQuiz
                  ? `Uji Pemahaman — ${selectedCategory}`
                  : `${selectedCategory} (${filtered.length} materi)`}
              </h2>
            </div>

            {showQuiz && !isSearching ? (
              /* Lembar Uji Pemahaman (5 Soal) */
              <div className="space-y-4 max-w-3xl mx-auto">
                {quizSubmitted && (
                  <div className="rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-700 text-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-teal-100 uppercase tracking-wide font-semibold">
                        Hasil Uji Pemahaman
                      </p>
                      <h3 className="text-2xl font-bold mt-0.5">
                        Skor: {quizScore} / {activeQuiz.length} (
                        {Math.round((quizScore / activeQuiz.length) * 100)}%)
                      </h3>
                      <p className="text-xs text-teal-100 mt-1">
                        {quizScore === activeQuiz.length
                          ? "Mumtaz! Semua jawaban benar."
                          : quizScore >= 4
                          ? "Bagus sekali! Sedikit lagi sempurna."
                          : "Tetap semangat! Silakan pelajari kembali materinya."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-50"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Ulangi Kuis</span>
                    </button>
                  </div>
                )}

                {activeQuiz.map((q, qIdx) => {
                  const chosen = quizAnswers[qIdx];
                  const isCorrect = chosen === q.answerIndex;

                  return (
                    <div
                      key={qIdx}
                      className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                          <span className="text-teal-700 mr-1.5">
                            {qIdx + 1}.
                          </span>
                          {q.question}
                        </p>
                        {quizSubmitted &&
                          (isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          let cls =
                            "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100";

                          if (quizSubmitted) {
                            if (oIdx === q.answerIndex) {
                              cls =
                                "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                            } else if (selected && !isCorrect) {
                              cls =
                                "border-rose-400 bg-rose-50 text-rose-800";
                            } else {
                              cls =
                                "border-slate-200 bg-white text-slate-400";
                            }
                          } else if (selected) {
                            cls =
                              "border-teal-600 bg-teal-50 text-teal-900 font-semibold ring-2 ring-teal-600/20";
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setQuizAnswers((prev) => ({
                                  ...prev,
                                  [qIdx]: oIdx,
                                }))
                              }
                              className={`text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-all ${cls}`}
                            >
                              <span className="font-semibold mr-1.5">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              <span className="font-arabic text-base sm:text-lg leading-snug">
                                {opt}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 leading-relaxed">
                          <b>Penjelasan:</b> {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}

                {!quizSubmitted && (
                  <button
                    type="button"
                    disabled={Object.keys(quizAnswers).length < activeQuiz.length}
                    onClick={() => {
                      setQuizSubmitted(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full rounded-xl bg-teal-700 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 disabled:opacity-50 transition-colors"
                  >
                    {Object.keys(quizAnswers).length < activeQuiz.length
                      ? `Jawab semua soal dulu (${
                          Object.keys(quizAnswers).length
                        }/${activeQuiz.length})`
                      : "Periksa Jawaban"}
                  </button>
                )}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 border border-slate-200 text-center text-sm text-slate-500">
                Tidak ada materi tajwid yang cocok dengan pencarian &ldquo;
                {query}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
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

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.penjelasan}
                  </p>

                  {item.diagram && <MakhrajDiagram type={item.diagram} />}

                  {item.hurufGroups && item.hurufGroups.length > 0 && (
                    <div className="space-y-2">
                      {item.hurufGroups.map((grp, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 flex flex-col gap-0.5"
                        >
                          {grp.label && (
                            <span className="text-[11px] font-medium text-slate-500">
                              {grp.label}
                            </span>
                          )}
                          <span
                            dir="rtl"
                            className="font-arabic text-2xl text-teal-800 text-right leading-relaxed"
                          >
                            {grp.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {item.contohList && item.contohList.length > 0 && (
                  <div className="rounded-xl bg-teal-50/50 border border-teal-100 p-3 space-y-2">
                    <span className="text-[11px] font-semibold text-teal-800 uppercase tracking-wide block">
                      Contoh Buku IWR
                    </span>
                    <div className="space-y-1.5">
                      {item.contohList.map((c, i) => (
                        <div
                          key={i}
                          className="rounded-lg bg-white border border-teal-100 px-3 py-1.5 flex items-center justify-between gap-3"
                        >
                          {c.label ? (
                            <span className="text-[11px] font-medium text-slate-500 shrink-0">
                              {c.label}
                            </span>
                          ) : (
                            <span />
                          )}
                          <span
                            dir="rtl"
                            className="font-arabic text-2xl sm:text-[26px] text-slate-900 text-right"
                          >
                            {c.arab}
                          </span>
                        </div>
                      ))}
                    </div>
                    {item.contohKeterangan && (
                      <p className="text-xs text-slate-600 pt-0.5">
                        {item.contohKeterangan}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
