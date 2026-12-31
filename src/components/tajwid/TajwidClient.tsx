"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Search } from "lucide-react";

type TajwidCategory =
  | "Semua"
  | "Makharijul Huruf"
  | "Nun Mati & Tanwin"
  | "Mim Mati & Ghunnah"
  | "Mad"
  | "Qalqalah & Tafkhim"
  | "Waqaf & Gharib";

interface TajwidItem {
  id: string;
  title: string;
  category: Exclude<TajwidCategory, "Semua">;
  huruf?: string;
  harakat?: string;
  penjelasan: string;
  contohArab: string;
  contohBaca: string;
}

const CATEGORIES: TajwidCategory[] = [
  "Semua",
  "Makharijul Huruf",
  "Nun Mati & Tanwin",
  "Mim Mati & Ghunnah",
  "Mad",
  "Qalqalah & Tafkhim",
  "Waqaf & Gharib",
];

const TAJWID_DATA: TajwidItem[] = [
  // 1. Makharijul Huruf
  {
    id: "makhraj-jauf",
    title: "Al-Jauf (Rongga Mulut & Tenggorokan)",
    category: "Makharijul Huruf",
    huruf: "ا  و  ي",
    penjelasan:
      "Tempat keluarnya huruf-huruf mad (panjang) yang berasal dari rongga mulut dan tenggorokan.",
    contohArab: "نُوحِيهَا",
    contohBaca: "Nū-ḥī-hā (dibaca panjang 2 harakat pada tiap mad)",
  },
  {
    id: "makhraj-halq",
    title: "Al-Halq (Tenggorokan)",
    category: "Makharijul Huruf",
    huruf: "ء  هـ  ع  ح  غ  خ",
    penjelasan:
      "Terbagi 3 bagian: pangkal tenggorokan (ء، هـ), tengah tenggorokan (ع، ح), dan ujung tenggorokan (غ، خ).",
    contohArab: "يَعْلَمُونَ • خَالِدِينَ",
    contohBaca: "Ya'lamūn • Khālidīn",
  },
  {
    id: "makhraj-lisan",
    title: "Al-Lisan (Lidah)",
    category: "Makharijul Huruf",
    huruf: "ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث",
    penjelasan:
      "Makhraj terbanyak (18 huruf), meliputi pangkal lidah, tengah lidah, tepi lidah, dan ujung lidah.",
    contohArab: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    contohBaca: "Qul huwallāhu aḥad",
  },
  {
    id: "makhraj-syafatan",
    title: "Asy-Syafatan (Dua Bibir)",
    category: "Makharijul Huruf",
    huruf: "ف  و  ب  م",
    penjelasan:
      "Huruf ف keluar dari perut bibir bawah dengan ujung gigi seri atas; sedangkan و، ب، م dari kedua bibir.",
    contohArab: "فَبِأَيِّ • وَمِمَّا",
    contohBaca: "Fabi'ayyi • Wa mimmā",
  },
  {
    id: "makhraj-khaisyum",
    title: "Al-Khaisyum (Pangkal Hidung)",
    category: "Makharijul Huruf",
    huruf: "نّ  مّ  (Ghunnah)",
    harakat: "2 harakat",
    penjelasan:
      "Tempat keluarnya suara dengung (ghunnah) yang mengalir melalui rongga hidung.",
    contohArab: "إِنَّ • ثُمَّ",
    contohBaca: "Inna (tahan dengung 2 harakat) • Tsumma",
  },

  // 2. Nun Mati & Tanwin
  {
    id: "izhar-halqi",
    title: "Izhar Halqi",
    category: "Nun Mati & Tanwin",
    huruf: "ء  هـ  ع  ح  غ  خ",
    penjelasan:
      "Nun sukun (نْ) atau tanwin (ً ٍ ٌ) bertemu salah satu dari 6 huruf halqi dibaca jelas tanpa dengung.",
    contohArab: "مَنْ آمَنَ • عَلِيمٌ حَكِيمٌ",
    contohBaca: "Man āmana • 'Alīmun ḥakīm (jelas)",
  },
  {
    id: "idgham-bighunnah",
    title: "Idgham Bighunnah",
    category: "Nun Mati & Tanwin",
    huruf: "ي  ن  م  و",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nun sukun atau tanwin bertemu huruf ي ن م و dimasukkan ke huruf berikutnya disertai dengung.",
    contohArab: "مَنْ يَقُولُ • مَاءٍ مَّهِينٍ",
    contohBaca: "May-yaqūlu • Mā'im-mahīn",
  },
  {
    id: "idgham-bilaghunnah",
    title: "Idgham Bilaghunnah",
    category: "Nun Mati & Tanwin",
    huruf: "ل  ر",
    penjelasan:
      "Nun sukun atau tanwin bertemu ل atau ر dimasukkan ke huruf berikutnya tanpa dengung.",
    contohArab: "مِنْ رَّبِّهِمْ • هُدًى لِّلْمُتَّقِينَ",
    contohBaca: "Mir-rabbihim • Hudal-lilmuttaqīn",
  },
  {
    id: "iqlab",
    title: "Iqlab",
    category: "Nun Mati & Tanwin",
    huruf: "ب",
    harakat: "2 harakat dengung",
    penjelasan:
      "Nun sukun atau tanwin bertemu huruf ب berubah bunyinya menjadi م disertai dengung ringan.",
    contohArab: "مِنْ بَعْدِ • سَمِيعٌ بَصِيرٌ",
    contohBaca: "Mim-ba'di • Samī'um-baṣīr",
  },
  {
    id: "ikhfa-haqiqi",
    title: "Ikhfa Haqiqi",
    category: "Nun Mati & Tanwin",
    huruf: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
    harakat: "2 harakat samar",
    penjelasan:
      "Nun sukun atau tanwin bertemu salah satu dari 15 huruf ikhfa dibaca samar antara izhar dan idgham disertai dengung.",
    contohArab: "مِنْ قَبْلُ • كُنتُمْ",
    contohBaca: "Ming-qablu • Kung-tum",
  },

  // 3. Mim Mati & Ghunnah
  {
    id: "ikhfa-syafawi",
    title: "Ikhfa Syafawi",
    category: "Mim Mati & Ghunnah",
    huruf: "ب",
    harakat: "2 harakat dengung",
    penjelasan:
      "Mim sukun (مْ) bertemu huruf ب dibaca samar pada bibir disertai dengung.",
    contohArab: "تَرْمِيهِمْ بِحِجَارَةٍ",
    contohBaca: "Tarmīhim-biḥijāratin",
  },
  {
    id: "idgham-mimi",
    title: "Idgham Mimi (Mutamatsilain)",
    category: "Mim Mati & Ghunnah",
    huruf: "م",
    harakat: "2 harakat dengung",
    penjelasan:
      "Mim sukun (مْ) bertemu huruf م berharakat dilebur menjadi satu mim bertasydid disertai dengung.",
    contohArab: "لَهُمْ مَّا يَشَاءُونَ",
    contohBaca: "Lahum-mā yasyā'ūn",
  },
  {
    id: "izhar-syafawi",
    title: "Izhar Syafawi",
    category: "Mim Mati & Ghunnah",
    huruf: "Semua huruf hijaiyah selain م dan ب",
    penjelasan:
      "Mim sukun (مْ) bertemu huruf selain م dan ب dibaca jelas dengan bibir tertutup rapat tanpa dengung.",
    contohArab: "أَنْعَمْتَ عَلَيْهِمْ غَيْرِ",
    contohBaca: "An'amta 'alaihim ghairi (jelas)",
  },

  // 4. Mad
  {
    id: "mad-thabii",
    title: "Mad Thabi'i (Mad Asli)",
    category: "Mad",
    huruf: "ا (fathah) • وْ (dhammah) • يْ (kasrah)",
    harakat: "2 harakat",
    penjelasan:
      "Panjang dasar tanpa sebab hamzah atau sukun: fathah diikuti alif, kasrah diikuti ya sukun, dhammah diikuti wawu sukun.",
    contohArab: "قَالَ • يَقُولُ • قِيلَ",
    contohBaca: "Qāla • Yaqūlu • Qīla (2 harakat)",
  },
  {
    id: "mad-wajib",
    title: "Mad Wajib Muttashil",
    category: "Mad",
    huruf: "Mad Thabi'i + ء (dalam 1 kata)",
    harakat: "4–5 harakat",
    penjelasan:
      "Huruf mad bertemu hamzah dalam satu kata yang sama.",
    contohArab: "جَاءَ • السَّمَاءُ • سِيئَتْ",
    contohBaca: "Jāaa'a • As-samāaa'u (4–5 harakat)",
  },
  {
    id: "mad-jaiz",
    title: "Mad Jaiz Munfashil",
    category: "Mad",
    huruf: "Mad Thabi'i + ء (beda kata)",
    harakat: "4–5 harakat",
    penjelasan:
      "Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya.",
    contohArab: "إِنَّا أَعْطَيْنَاكَ • يَا أَيُّهَا",
    contohBaca: "Innāaa a'ṭaināka • Yāaa ayyuhā",
  },
  {
    id: "mad-aridh",
    title: "Mad 'Aridh Lissukun",
    category: "Mad",
    huruf: "Mad Thabi'i sebelum waqaf",
    harakat: "2, 4, atau 6 harakat",
    penjelasan:
      "Huruf mad yang berada di akhir kalimat karena waqaf (berhenti).",
    contohArab: "الْعَالَمِينَ • نَسْتَعِينُ",
    contohBaca: "Al-'ālamīn • Nasta'īn",
  },
  {
    id: "mad-lazim",
    title: "Mad Lazim Mutsaqqal Kilmi",
    category: "Mad",
    huruf: "Mad + Tasydid (dalam 1 kata)",
    harakat: "6 harakat",
    penjelasan:
      "Huruf mad bertemu huruf bertasydid dalam satu kata; wajib dibaca panjang penuh 6 harakat.",
    contohArab: "وَلَا الضَّالِّينَ • الطَّامَّةُ",
    contohBaca: "Wa laḍ-ḍāāāllīn (6 harakat)",
  },

  // 5. Qalqalah & Tafkhim
  {
    id: "qalqalah",
    title: "Qalqalah (Sughra & Kubra)",
    category: "Qalqalah & Tafkhim",
    huruf: "ق  ط  ب  ج  د",
    penjelasan:
      "Pantulan suara pada 5 huruf qalqalah saat sukun. Sughra (di tengah kata, pantulan ringan) dan Kubra (di akhir/waqaf, pantulan kuat).",
    contohArab: "يَقْطَعُونَ (Sughra) • أَحَدٌ (Kubra)",
    contohBaca: "Yaq-ṭa'ūn • Aḥad(e)",
  },
  {
    id: "lam-jalalah",
    title: "Hukum Lam Jalalah (Lafadz Allah)",
    category: "Qalqalah & Tafkhim",
    huruf: "اللَّه",
    penjelasan:
      "Dibaca tebal (Tafkhim) jika didahului fathah/dhammah; dibaca tipis (Tarqiq) jika didahului kasrah.",
    contohArab: "قُلْ هُوَ اللَّهُ (Tebal) • بِسْمِ اللَّهِ (Tipis)",
    contohBaca: "Huwallōh • Bismillāh",
  },

  // 6. Waqaf & Gharib
  {
    id: "tanda-waqaf",
    title: "Tanda-Tanda Waqaf Utama",
    category: "Waqaf & Gharib",
    huruf: "م  لا  ج  قلى  صلى  ∴",
    penjelasan:
      "م (Waqaf Lazim: harus berhenti), لا (Dilarang berhenti), ج (Boleh berhenti/lanjut), قلى (Lebih utama berhenti), صلى (Lebih utama lanjut), ∴ (Mu'anaqah: berhenti di salah satu titik tiga).",
    contohArab: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ",
    contohBaca: "Berhenti di salah satu tanda titik tiga (Mu'anaqah)",
  },
  {
    id: "saktah-gharib",
    title: "Bacaan Gharib (Saktah & Imalah)",
    category: "Waqaf & Gharib",
    huruf: "سكتة • إمالة",
    penjelasan:
      "Saktah: berhenti sejenak (±2 harakat) tanpa mengambil napas (QS. Al-Kahfi: 1, Yasin: 52). Imalah: memiringkan bunyi fathah ke kasrah (QS. Hud: 41).",
    contohArab: "عِوَجَا ۜ قَيِّمًا • مَجْر۪ىٰهَا",
    contohBaca: "'Iwajā (diam sejenak) qayyimā • Majrēhā",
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
      item.contohBaca.toLowerCase().includes(q) ||
      (item.huruf ?? "").toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-teal-800 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Materi Tajwid Ilman Wa Ruuhan</span>
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Panduan hukum bacaan Al-Qur&apos;an — SMPIT Al Banna
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Search & Filter */}
        <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari hukum tajwid (misal: Ikhfa, Mad, Qalqalah, Waqaf)..."
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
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

        {/* Tajwid Cards */}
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 border border-teal-200">
                      {item.category}
                    </span>
                    {item.harakat && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 border border-amber-200">
                        {item.harakat}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h2>

                  {item.huruf && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-right">
                      <span className="text-[11px] text-slate-400 block text-left mb-0.5">
                        Huruf:
                      </span>
                      <span
                        dir="rtl"
                        className="text-lg font-semibold text-teal-800 tracking-wide"
                      >
                        {item.huruf}
                      </span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.penjelasan}
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50/60 border border-teal-100 p-3 space-y-1">
                  <span className="text-[11px] font-semibold text-teal-800 uppercase tracking-wide">
                    Contoh Bacaan
                  </span>
                  <p
                    dir="rtl"
                    className="text-xl font-semibold text-slate-900 leading-loose text-right"
                  >
                    {item.contohArab}
                  </p>
                  <p className="text-xs text-slate-600">{item.contohBaca}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
