import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";

const levels = [
  {
    level: "Level 1",
    title: "Tahsin 1",
    badge: "bg-teal-50 text-teal-700 border-teal-200",
    desc: "Pencatatan jilid, halaman, kualitas bacaan, dan status lanjut/ulang.",
  },
  {
    level: "Level 2",
    title: "Tahsin 2",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    desc: "Pendalaman kaidah bacaan Ilman Wa Ruuhan sesuai kelompok belajar.",
  },
  {
    level: "Level 3",
    title: "Talaqqi",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    desc: "Setoran bacaan Al-Qur'an per surat dan ayat dengan evaluasi tajwid.",
  },
  {
    level: "Level 4",
    title: "Tahfidz",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    desc: "Pencatatan hafalan Ziyadah dan Murojaah per surat atau juz.",
  },
];

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col justify-between">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo Tahsin SMPIT Al Banna"
              width={40}
              height={40}
              className="rounded-xl object-contain bg-white p-0.5 border border-slate-200"
              priority
            />
            <div>
              <h1 className="text-lg font-bold text-teal-800 leading-tight">
                TahsinQu
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500">
                SMPIT Al Banna • Ilman Wa Ruuhan
              </p>
            </div>
          </div>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors"
          >
            <span>Masuk</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <div className="rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 text-white p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
              Manajemen Tahsin &amp; Tahfidz Siswa SMPIT Al Banna
            </h2>
            <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed">
              Pantau perkembangan bacaan metode <strong>Ilman Wa Ruuhan</strong>{" "}
              secara real-time per pertemuan, mulai dari Tahsin 1, Tahsin 2,
              Talaqqi, hingga Tahfidz.
            </p>
            <div className="pt-2 flex flex-col items-start gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow hover:bg-teal-50 transition-colors"
              >
                <span>Mulai Masuk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tajwid"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-900/40 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900/60 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Panduan Materi Tajwid</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Levels */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              4 Level Pencatatan Pertemuan
            </h3>
            <span className="text-xs text-slate-500">
              Kelompok berdasarkan kemampuan bacaan
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map((item) => (
              <div
                key={item.level}
                className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-2.5"
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold border ${item.badge}`}
                >
                  {item.level}
                </span>
                <h4 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pengenalan Umum Materi Tajwid */}
        <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200">
              <BookOpen className="w-3.5 h-3.5" />
              Referensi Belajar Siswa &amp; Guru
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Panduan Tajwid &amp; Gharib &lsquo;Ilman wa Ruuhan
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Halaman materi digital yang disusun lengkap berdasarkan buku resmi
              JSIT Indonesia (Bab A–L, Hal. 1–20). Dilengkapi pencarian cepat,
              tulisan Arab <em>Traditional Arabic</em> yang jelas, serta contoh
              bacaan untuk setiap hukum.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "Makhārijul Hurūf",
                "Sifat Hurūf",
                "Nūn & Mīm Sukūn",
                "Tafkhīm & Tarqīq",
                "Mad Ashli & Far'i",
                "Alif Lām & Idghām",
                "Waqaf",
                "Gharīb & Hati-Hati",
              ].map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/tajwid"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors shrink-0"
          >
            <span>Buka Materi Tajwid</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Roles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
            <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">Admin</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Kelola kelas, kelompok, anggota siswa, role pengguna, dan
                pengumuman ujian.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
            <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">Guru Tahsin</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Input pencatatan pertemuan cepat dari HP sesuai level kelompok.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">
                Dashboard Siswa
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Pantau progres setoran pribadi dan pengumuman jadwal ujian.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5 font-medium text-slate-700">
            <BookOpen className="w-4 h-4 text-teal-700" />
            TahsinQu — SMPIT Al Banna
          </span>
          <span>Metode Ilman Wa Ruuhan • Next.js &amp; Supabase</span>
        </div>
      </footer>
    </main>
  );
}
