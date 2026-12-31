export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const TAJWID_QUIZZES: Record<string, QuizQuestion[]> = {
  "A. Makhārijul Hurūf": [
    {
      question: "Berapa jumlah makhraj pokok dalam ilmu tajwid buku IWR?",
      options: ["3 makhraj", "4 makhraj", "5 makhraj", "7 makhraj"],
      answerIndex: 2,
      explanation:
        "Lima makhraj pokok: Al Jauf, Al Halqu, Al Lisān, Asy Syafatain, dan Al Khaisyūm.",
    },
    {
      question: "Huruf-huruf mad (ـَا، ـِيْ، ـُوْ) keluar dari makhraj...",
      options: ["Al Halqu", "Al Jauf (rongga mulut)", "Al Khaisyūm", "Asy Syafatain"],
      answerIndex: 1,
      explanation: "Huruf mad keluar dari Al Jauf (rongga mulut).",
    },
    {
      question: "Huruf ع dan ح keluar dari bagian tenggorokan...",
      options: ["Bawah", "Tengah", "Atas", "Pangkal lidah"],
      answerIndex: 1,
      explanation: "ع dan ح keluar dari tenggorokan tengah.",
    },
    {
      question: "Berapa jumlah keseluruhan makhraj huruf pada buku IWR?",
      options: ["14 makhraj", "15 makhraj", "17 makhraj", "20 makhraj"],
      answerIndex: 2,
      explanation: "Pada halaman 1–2 buku IWR dijelaskan ada 17 makhraj huruf.",
    },
    {
      question: "Makhraj ke-17 (Al Khaisyūm / rongga hidung) adalah tempat keluarnya suara...",
      options: ["Qalqalah", "Dengung (Ghunnah)", "Hams", "Shafīr"],
      answerIndex: 1,
      explanation: "Al Khaisyūm adalah rongga hidung tempat keluarnya suara dengung.",
    },
  ],
  "B. Sifat Hurūf": [
    {
      question: "Sifat Hams artinya...",
      options: [
        "Nafas tertahan",
        "Nafas mengalir ketika pengucapan huruf",
        "Suara tertekan",
        "Pangkal lidah naik",
      ],
      answerIndex: 1,
      explanation:
        "Hams adalah nafas mengalir ketika pengucapan huruf (فَحَثَّهُ شَخْصٌ سَكَتَ).",
    },
    {
      question: "Kebalikan dari sifat Syiddah (suara tertekan) adalah...",
      options: ["Jahr", "Rakhawah", "Istifāl", "Infitāh"],
      answerIndex: 1,
      explanation: "Rakhawah (suara mengalir) adalah kebalikan dari Syiddah.",
    },
    {
      question: "Huruf-huruf Isti'lā' terkumpul dalam lafaz...",
      options: ["لِنْ عُمَرْ", "قَطْبُ جَدٍ", "خُصَّ ضَغْطٍ قِظْ", "فَرَّ مِنْ لُبٍّ"],
      answerIndex: 2,
      explanation: "Tujuh huruf Isti'lā' adalah خُصَّ ضَغْطٍ قِظْ.",
    },
    {
      question: "Sifat Takrīr (ujung lidah bergetar) dimiliki oleh huruf...",
      options: ["ش", "ض", "ر", "ص"],
      answerIndex: 2,
      explanation: "Takrīr adalah sifat tunggal milik huruf ر.",
    },
    {
      question: "Sifat yang berupa tambahan suara mirip suara burung pada ص، ز، س disebut...",
      options: ["Shafīr", "Tafasysyi", "Istithālah", "Inkhirāf"],
      answerIndex: 0,
      explanation: "Shafīr adalah tambahan suara mirip suara burung pada ص، ز، س.",
    },
  ],
  "C. Ghunnah": [
    {
      question: "Menurut buku IWR, Ghunnah terjadi pada huruf...",
      options: [
        "ق dan ط bertasydīd",
        "ن dan م bertasydīd",
        "ل dan ر bertasydīd",
        "و dan ي sukun",
      ],
      answerIndex: 1,
      explanation: "Ghunnah yaitu nūn atau mīm bertasydīd ditahan dengungnya.",
    },
    {
      question: "Cara membaca huruf ghunnah (نّ dan مّ) adalah...",
      options: [
        "Dibaca cepat tanpa dengung",
        "Dipantulkan",
        "Ditahan dengungnya",
        "Dibaca tipis",
      ],
      answerIndex: 2,
      explanation: "Ghunnah dibaca dengan menahan dengungnya di rongga hidung.",
    },
    {
      question: "Manakah contoh bacaan Ghunnah?",
      options: ["قُلْ", "إِنَّ", "مِنْ رَّبِّهِمْ", "أَحَدٌ"],
      answerIndex: 1,
      explanation: "إِنَّ mengandung nūn bertasydīd (نّ) sehingga dibaca ghunnah.",
    },
    {
      question: "Manakah contoh Ghunnah pada huruf mīm?",
      options: ["ثُمَّ", "لَهُمْ", "مَنْ", "أَمْرٌ"],
      answerIndex: 0,
      explanation: "ثُمَّ mengandung mīm bertasydīd (مّ).",
    },
    {
      question: "Dari makhraj manakah suara dengung Ghunnah keluar?",
      options: ["Al Jauf", "Al Halqu", "Al Khaisyūm", "Asy Syafatain"],
      answerIndex: 2,
      explanation: "Dengung keluar dari Al Khaisyūm (rongga hidung).",
    },
  ],
  "D. Nūn Sukūn & Tanwīn": [
    {
      question: "Huruf Idghām Bilaghunnah (masuk tanpa dengung) adalah...",
      options: ["ي dan و", "ل dan ر", "ن dan م", "أ dan هـ"],
      answerIndex: 1,
      explanation: "Idghām Bilaghunnah terjadi jika bertemu ل atau ر.",
    },
    {
      question: "Nūn sukūn atau tanwīn bertemu huruf ب termasuk hukum...",
      options: ["Idzhār Halqi", "Ikhfā'", "Iqlāb", "Idghām Bighunnah"],
      answerIndex: 2,
      explanation: "Iqlāb yaitu nūn sukūn/tanwīn bertemu ب dibaca مْ dengung 2 harakat.",
    },
    {
      question: "Manakah contoh hukum Idzhār Halqi (dibaca jelas)?",
      options: ["مَنْ ءَامَنَ", "لِقَوْمٍ يَعْلَمُونَ", "سَمِيعٌۢ بَصِيرٌ", "مِنْ رَّبِّهِمْ"],
      answerIndex: 0,
      explanation: "مَنْ ءَامَنَ bertemu huruf hamzah (ء), sehingga dibaca Idzhār Halqi.",
    },
    {
      question: "Berapa jumlah huruf Ikhfā'?",
      options: ["4 huruf", "6 huruf", "12 huruf", "15 huruf"],
      answerIndex: 3,
      explanation: "Huruf Ikhfā' berjumlah 15 huruf.",
    },
    {
      question: "Lama dengung pada Iqlāb, Idghām Bighunnah, dan Ikhfā' dalam buku IWR adalah...",
      options: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"],
      answerIndex: 1,
      explanation: "Ketiganya dibaca dengan ditahan dengung dua harakat.",
    },
  ],
  "E. Mīm Sukūn": [
    {
      question: "Ada berapa macam hukum Mīm Sukūn?",
      options: ["2 macam", "3 macam", "4 macam", "5 macam"],
      answerIndex: 1,
      explanation: "Ikhfā' Syafawi, Idghām Mutamatsilain, dan Idzhār Syafawi.",
    },
    {
      question: "Mīm sukūn bertemu huruf ب disebut hukum...",
      options: ["Idzhār Syafawi", "Idghām Mutamatsilain", "Ikhfā' Syafawi", "Iqlāb"],
      answerIndex: 2,
      explanation: "Ikhfā' Syafawi terjadi ketika مْ bertemu ب.",
    },
    {
      question: "Hukum Idghām Mutamatsilain pada mim sukun terjadi jika مْ bertemu huruf...",
      options: ["ب", "ن", "م", "و"],
      answerIndex: 2,
      explanation: "مْ bertemu م disebut Idghām Mutamatsilain dan ditahan dengungnya.",
    },
    {
      question: "Manakah contoh hukum Idzhār Syafawi (dibaca jelas)?",
      options: [
        "وَمَا صَاحِبُكُمْ بِمَجْنُونٍ",
        "جَزَاؤُهُمْ مَغْفِرَةٌ",
        "لَعَلَّكُمْ تُفْلِحُونَ",
        "فَيُنَبِّئُهُمْ بِمَا عَمِلُوا",
      ],
      answerIndex: 2,
      explanation: "لَعَلَّكُمْ تُفْلِحُونَ: مْ bertemu ت (selain ب dan م) dibaca jelas.",
    },
    {
      question: "Berapa harakat dengung pada bacaan Ikhfā' Syafawi?",
      options: ["Tidak dengung", "2 harakat", "4 harakat", "6 harakat"],
      answerIndex: 1,
      explanation: "Ikhfā' Syafawi ditahan dengung dua harakat.",
    },
  ],
  "F. Tafkhīm & Tarqīq": [
    {
      question: "Tafkhīm artinya...",
      options: ["Menipiskan suara", "Menebalkan suara", "Memanjangkan suara", "Memantulkan suara"],
      answerIndex: 1,
      explanation: "Tafkhīm adalah menebalkan suara, sedangkan Tarqīq menipiskan suara.",
    },
    {
      question: "Lafal Allah dibaca Tarqīq (tipis) jika didahului harakat...",
      options: ["Fathah", "Dhammah", "Kasrah", "Tanwin fathah"],
      answerIndex: 2,
      explanation: "Contoh: سَبِيلِ اللّٰهِ dan مَنْ يُطِعِ اللّٰهَ.",
    },
    {
      question: "Manakah contoh Ra' yang dibaca Tafkhīm (tebal)?",
      options: ["وَاذْكُرِ اسْمَ رَبِّكَ", "السَّرَآئِرُ", "لِتَرْكَبُوهَا", "ذِى الذِّكْرِ"],
      answerIndex: 2,
      explanation: "لِتَرْكَبُوهَا memiliki ra' sukūn yang didahului fathah.",
    },
    {
      question: "Lafaz لَبِالْمِرْصَادِ dibaca Ra' Tafkhīm karena...",
      options: [
        "Ra' berharakat fathah",
        "Ra' sukūn didahului kasrah dan sesudahnya huruf isti'lā'",
        "Ra' di akhir kalimat",
        "Ra' berharakat kasrah",
      ],
      answerIndex: 1,
      explanation: "Sesudah ra' sukūn terdapat huruf isti'lā' yaitu ص.",
    },
    {
      question: "Manakah contoh Ra' Tarqīq (tipis)?",
      options: ["أُرْسِلَ إِلَيْكُمْ", "وَالْفَجْرِ", "الصُّدُورِ", "وَاذْكُرِ اسْمَ رَبِّكَ"],
      answerIndex: 3,
      explanation: "Ra' berharakat kasrah dibaca tarqīq (tipis).",
    },
  ],
  "G. Mad": [
    {
      question: "Berapa macam Mad Ashli dalam buku IWR?",
      options: ["3 macam", "4 macam", "5 macam", "6 macam"],
      answerIndex: 2,
      explanation:
        "5 macam: Mad Thabi'i, Mad Badal, Mad 'Iwadh, Mad Tamkīn, dan Mad Shilah Qashīrah (semua 2 harakat).",
    },
    {
      question: "Mad ashli diikuti hamzah dalam SATU kata disebut...",
      options: [
        "Mad Jāiz Munfashil",
        "Mad Wājib Muttashil",
        "Mad Badal",
        "Mad 'Iwadh",
      ],
      answerIndex: 1,
      explanation: "Mad Wājib Muttashil dibaca panjang 5 harakat (contoh: جَآءَ).",
    },
    {
      question: "Lafaz ءَآلْـٰٔنَ merupakan contoh bacaan...",
      options: [
        "Mad Lāzim Mukhaffaf Kalimi",
        "Mad Lāzim Mutsaqqal Kalimi",
        "Mad Farq",
        "Mad Badal",
      ],
      answerIndex: 0,
      explanation: "Mad bertemu sukūn dalam satu kata dibaca panjang 6 harakat.",
    },
    {
      question: "Panjang bacaan Mad 'Aridh Lissukūn adalah...",
      options: ["1 harakat", "2 harakat saja", "2, 4, atau 6 harakat", "5 harakat saja"],
      answerIndex: 2,
      explanation: "Mad 'Aridh Lissukūn boleh dibaca 2, 4, atau 6 harakat saat waqaf.",
    },
    {
      question: "Huruf نٓ ، قٓ ، صٓ merupakan contoh dari...",
      options: [
        "Mad Lāzim Mukhaffaf Harfi",
        "Mad Lāzim Mutsaqqal Harfi",
        "Mad Tamkīn",
        "Mad Shilah Thawīlah",
      ],
      answerIndex: 0,
      explanation: "Mad bertemu sukūn dalam huruf muqātha'ah dibaca panjang 6 harakat.",
    },
  ],
  "H. Alif Lām": [
    {
      question: "Pada Alif Lām Qamariyah, huruf ال dibaca...",
      options: ["Dengung", "Samar", "Jelas", "Tidak dibaca"],
      answerIndex: 2,
      explanation: "Alif Lām Qamariyah dibaca jelas (contoh: لَيْلَةُ الْقَدْرِ).",
    },
    {
      question: "Berapa jumlah huruf Alif Lām Syamsiyah?",
      options: ["10 huruf", "12 huruf", "14 huruf", "15 huruf"],
      answerIndex: 2,
      explanation: "Baik Qamariyah maupun Syamsiyah masing-masing terdiri dari 14 huruf.",
    },
    {
      question: "Manakah contoh Alif Lām Qamariyah?",
      options: ["حُسْنُ الثَّوَابِ", "إِنَّ الصَّلٰوةَ", "كَالْفَرَاشِ الْمَبْثُوثِ", "وَالنَّاسِ"],
      answerIndex: 2,
      explanation: "Huruf ف dan م termasuk huruf Qamariyah.",
    },
    {
      question: "Manakah contoh Alif Lām Syamsiyah?",
      options: ["لَيْلَةُ الْقَدْرِ", "الْمَبْثُوثِ", "حُسْنُ الثَّوَابِ", "الْعَالَمِينَ"],
      answerIndex: 2,
      explanation: "Huruf ث termasuk huruf Syamsiyah sehingga ال masuk ke huruf ث.",
    },
    {
      question: "Pada Alif Lām Syamsiyah, bacaan ال...",
      options: [
        "Dibaca jelas",
        "Tidak dibaca dan masuk ke huruf berikutnya",
        "Dipanjangkan 2 harakat",
        "Dipantulkan",
      ],
      answerIndex: 1,
      explanation: "Itulah ciri utama Alif Lām Syamsiyah.",
    },
  ],
  "I. Idghām": [
    {
      question: "Dua huruf yang sama makhraj dan sifatnya bertemu disebut...",
      options: ["Idghām Mutamatsilain", "Idghām Mutajanisain", "Idghām Mutaqaribain", "Idzhār Halqi"],
      answerIndex: 0,
      explanation: "Contoh: يُدْرِككُّمُ الْمَوْتُ (ك – ك).",
    },
    {
      question: "Pertemuan huruf ب – م pada اِرْكَبْ مَّعَنَا termasuk...",
      options: ["Idghām Mutamatsilain", "Idghām Mutajanisain", "Idghām Mutaqaribain", "Iqlāb"],
      answerIndex: 1,
      explanation: "Dalam buku IWR halaman 16, اِرْكَبْ مَّعَنَا termasuk Idghām Mutajanisain.",
    },
    {
      question: "Dua huruf yang makhraj dan sifatnya berdekatan bertemu disebut...",
      options: ["Idghām Mutamatsilain", "Idghām Mutajanisain", "Idghām Mutaqaribain", "Ikhfā'"],
      answerIndex: 2,
      explanation: "Contoh: أَلَمْ نَخْلُقْكُّمْ (ق – ك) dan وَقُل رَّبِّ (ل – ر).",
    },
    {
      question: "Manakah contoh Idghām Mutaqaribain?",
      options: ["قَدْ تَّبَيَّنَ", "وَقُل رَّبِّ", "وَقَدْ دَّخَلُوا", "إِذْ ظَّلَمْتُمْ"],
      answerIndex: 1,
      explanation: "وَقُل رَّبِّ adalah pertemuan ل – ر yang berdekatan makhraj & sifatnya.",
    },
    {
      question: "Pertemuan ت – د pada أَثْقَلَتْ دَّعَوَا اللّٰهَ merupakan contoh...",
      options: ["Idghām Mutajanisain", "Idghām Mutamatsilain", "Idghām Mutaqaribain", "Izhar"],
      answerIndex: 0,
      explanation: "ت dan د sama makhrajnya tetapi berbeda sifatnya.",
    },
  ],
  "J. Waqaf": [
    {
      question: "Arti tanda waqaf مـ (Waqaf Lāzim) adalah...",
      options: ["Lebih baik terus", "Harus berhenti", "Boleh berhenti/lanjut", "Berhenti salah satu"],
      answerIndex: 1,
      explanation: "Waqaf Lāzim (مـ) artinya harus berhenti.",
    },
    {
      question: "Arti tanda titik tiga (Mu'ānaqah) ۛ  ۛ adalah...",
      options: [
        "Harus berhenti di kedua tanda",
        "Dilarang berhenti",
        "Berhenti di salah satu tanda",
        "Ditahan dengung 2 harakat",
      ],
      answerIndex: 2,
      explanation: "Pada tanda mu'ānaqah, pilih berhenti di salah satu tanda titik tiga.",
    },
    {
      question: "Tanda waqaf قلى dan ج pada buku IWR artinya...",
      options: ["Lebih baik berhenti", "Lebih baik terus", "Harus berhenti", "Bacaan samar"],
      answerIndex: 0,
      explanation: "قلى dan ج merupakan tanda waqaf (lebih baik berhenti).",
    },
    {
      question: "Tanda صلى dan لا pada buku IWR artinya...",
      options: ["Lebih baik berhenti", "Waqaf lāzim", "Lebih baik terus (washal)", "Saktah"],
      answerIndex: 2,
      explanation: "صلى dan لا termasuk tanda washal (lebih baik terus).",
    },
    {
      question: "Istilah 'terus / menyambung bacaan' dalam ilmu tajwid disebut...",
      options: ["Waqaf", "Washal", "Saktah", "Ghunnah"],
      answerIndex: 1,
      explanation: "Waqaf artinya berhenti, sedangkan washal artinya terus/menyambung.",
    },
  ],
  "K. Gharīb": [
    {
      question: "Nūn sukūn bertemu ي atau و dalam SATU kata (الدُّنْيَا، قِنْوَانٌ) dibaca...",
      options: ["Dengung 2 harakat", "Samar", "Idzhār Wājib (jelas)", "Qalqalah"],
      answerIndex: 2,
      explanation: "Disebut Idzhār Wājib sehingga dibaca jelas tanpa dengung.",
    },
    {
      question: "Arti bacaan Saktah (س) adalah...",
      options: [
        "Memiringkan bunyi fathah ke kasrah",
        "Berhenti sejenak tanpa nafas sekedar 1 harakat",
        "Isyarat mencucu di tengah dengung",
        "Meringankan bunyi hamzah kedua",
      ],
      answerIndex: 1,
      explanation: "Terdapat di 4 tempat: Al-Kahfi 1–2, Yasin 52, Al-Qiyamah 27, Al-Muthaffifin 14.",
    },
    {
      question: "Bacaan Isymam (لَا تَأْمَنَّا) terdapat pada surat...",
      options: ["QS. Hud: 41", "QS. Yusuf: 11", "QS. Fushshilat: 44", "QS. Al-Hujurat: 11"],
      answerIndex: 1,
      explanation: "Isymam (isyarat mencucu di tengah dengung) ada di QS. Yusuf ayat 11.",
    },
    {
      question: "Bacaan Imalah (مَجْرٰىهَا) terdapat pada surat...",
      options: ["QS. Hud: 41", "QS. Yasin: 52", "QS. Al-Kahfi: 1", "QS. Al-Qiyamah: 27"],
      answerIndex: 0,
      explanation: "Imalah (memiringkan fathah ke kasrah) terdapat di QS. Hud ayat 41.",
    },
    {
      question: "Bacaan Tashil (ءَاَعْجَمِيٌّ) artinya meringankan bunyi hamzah kedua, terdapat pada...",
      options: ["QS. Al-Hujurat: 11", "QS. Fushshilat: 44", "QS. Yusuf: 11", "QS. Hud: 41"],
      answerIndex: 1,
      explanation: "Tashil terdapat pada surat Fushshilat ayat 44.",
    },
  ],
  "L. Bacaan Hati-Hati": [
    {
      question: "Tanda Shifrul Mustadir (bulat sempurna di atas huruf) artinya...",
      options: [
        "Huruf dibaca panjang 2 harakat",
        "Huruf tidak difungsikan",
        "Huruf dipantulkan",
        "Huruf didengungkan",
      ],
      answerIndex: 1,
      explanation: "Contoh: أُولُوا الْأَلْبٰبِ، أَفَائِنْ مَّاتَ، مِائَةٌ.",
    },
    {
      question: "Semua kalimat أَنَاْ dibaca pendek kecuali pada 4 kata berikut, KECUALI...",
      options: ["أَنَابَ", "أَنَابُوا", "أَنَاسِيَّ", "مِائَةٌ"],
      answerIndex: 3,
      explanation: "4 pengecualian أَنَاْ: أَنَابَ, أَنَابُوا, أَنَاسِيَّ, dan الْأَنَامِلَ.",
    },
    {
      question: "Pada kata يَبْصُطُ (QS. Al-Baqarah: 245) terdapat huruf sin kecil di atas shad, sehingga dibaca...",
      options: ["Tetap shad", "Sin", "Qaf", "Zai"],
      answerIndex: 1,
      explanation: "Shad atasnya sin dibaca sin pada QS. Al-Baqarah: 245.",
    },
    {
      question: "Pada QS. Al-Insan ayat 15–16 (قَوَارِيرَاْ), jika kedua ayat diwashal maka dibaca...",
      options: ["Keduanya panjang", "Keduanya pendek", "Keduanya sukūn", "Berhenti sejenak"],
      answerIndex: 1,
      explanation: "Jika ayat 15 dan 16 diwashal, keduanya dibaca pendek.",
    },
    {
      question: "Kata الرَّسُولَاْ (QS. Al-Ahzab: 66) dan السَّبِيلَاْ (QS. Al-Ahzab: 67) jika waqaf dibaca...",
      options: [
        "Pendek",
        "Sukūn",
        "Panjang dua harakat",
        "Panjang enam harakat",
      ],
      answerIndex: 2,
      explanation: "Jika washal dibaca pendek, jika waqaf dibaca panjang dua harakat.",
    },
  ],
};
