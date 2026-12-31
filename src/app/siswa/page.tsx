import Link from "next/link";
import { Award, BookOpen, Calendar, CheckCircle2, Megaphone, Users } from "lucide-react";
import { getCurrentUserProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DashboardHeader } from "@/components/DashboardHeader";
import {
  LEVEL_BADGE_CLASSES,
  LEVEL_LABELS,
  type NilaiUjian,
  type PencatatanSiswa,
  type Pengumuman,
  type TahsinLevel,
} from "@/types/database";

export const instant = false;

interface PencatatanWithPertemuan extends PencatatanSiswa {
  pertemuan: { tanggal: string } | null;
}

export default async function SiswaPage() {
  const { profile } = await getCurrentUserProfile(["siswa"]);
  const supabase = await createClient();

  const [
    { data: anggota },
    { data: catatanList },
    { data: pengumumanList },
    { data: ujianList },
  ] = await Promise.all([
    supabase
      .from("anggota_kelompok")
      .select(
        "kelompok:kelompok_id(id, nama_kelompok, level, kelas:kelas_id(nama_kelas), guru:guru_id(nama_lengkap))"
      )
      .eq("siswa_id", profile!.id)
      .maybeSingle(),
    supabase
      .from("pencatatan_siswa")
      .select("*, pertemuan:pertemuan_id(tanggal)")
      .eq("siswa_id", profile!.id)
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("pengumuman")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("nilai_ujian")
      .select("*")
      .eq("siswa_id", profile!.id)
      .order("updated_at", { ascending: false }),
  ]);

  const kelompokInfo = (
    anggota as unknown as {
      kelompok: {
        nama_kelompok: string;
        level: TahsinLevel;
        kelas: { nama_kelas: string } | null;
        guru: { nama_lengkap: string } | null;
      } | null;
    } | null
  )?.kelompok;

  const catatan = (catatanList as unknown as PencatatanWithPertemuan[]) ?? [];
  const pengumuman = (pengumumanList as Pengumuman[]) ?? [];
  const ujian = (ujianList as NilaiUjian[]) ?? [];
  const totalHadir = catatan.filter((c) => c.kehadiran === "Hadir").length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DashboardHeader
        namaLengkap={profile!.nama_lengkap}
        role={profile!.role}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-teal-800 to-emerald-700 text-white p-4 sm:p-5 shadow-sm">
          <div>
            <h1 className="text-base sm:text-lg font-bold">
              Assalamu&apos;alaikum, {profile!.nama_lengkap}
            </h1>
            <p className="text-xs text-teal-100">
              Pantau capaian tahsin dan pelajari materi tajwid kapan saja.
            </p>
          </div>
          <Link
            href="/tajwid"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-50 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Buka Materi Tajwid</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">
                Kelompok &amp; Level
              </p>
              <Users className="w-4 h-4 text-teal-700" />
            </div>
            {kelompokInfo ? (
              <>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                    LEVEL_BADGE_CLASSES[kelompokInfo.level]
                  }`}
                >
                  {LEVEL_LABELS[kelompokInfo.level]}
                </span>
                <p className="font-bold text-slate-900">
                  {kelompokInfo.nama_kelompok}{" "}
                  {kelompokInfo.kelas
                    ? `• ${kelompokInfo.kelas.nama_kelas}`
                    : ""}
                </p>
                <p className="text-xs text-slate-500">
                  {kelompokInfo.guru
                    ? `Guru: ${kelompokInfo.guru.nama_lengkap}`
                    : "Guru belum ditentukan"}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-500">
                Belum masuk kelompok. Hubungi Admin atau Guru Tahsin.
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">
                Total Pertemuan
              </p>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {catatan.length}
            </p>
            <p className="text-xs text-slate-500">Hadir: {totalHadir} kali</p>
          </div>

          <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">
                Capaian Terakhir
              </p>
              <BookOpen className="w-4 h-4 text-amber-600" />
            </div>
            {catatan[0] ? (
              <>
                <p className="font-bold text-slate-900">
                  {catatan[0].jilid_atau_surat ?? "-"}{" "}
                  {catatan[0].halaman_atau_ayat
                    ? `(${catatan[0].halaman_atau_ayat})`
                    : ""}
                </p>
                <p className="text-xs text-teal-700 font-semibold">
                  Nilai: {catatan[0].nilai_bacaan ?? "-"} •{" "}
                  {catatan[0].status ?? "-"}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-500">Belum ada setoran</p>
            )}
          </div>
        </div>

        <section className="rounded-2xl bg-white p-5 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-teal-700" />
            <h2 className="font-bold text-slate-900">
              Pengumuman &amp; Jadwal Ujian
            </h2>
          </div>

          {pengumuman.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada pengumuman.</p>
          ) : (
            <div className="space-y-3">
              {pengumuman.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">{p.judul}</h3>
                    {p.tanggal_ujian && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 border border-teal-200">
                        <Calendar className="w-3.5 h-3.5" />
                        Ujian: {p.tanggal_ujian}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 whitespace-pre-line">
                    {p.isi}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white p-5 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-600" />
            <h2 className="font-bold text-slate-900">Hasil Ujian</h2>
          </div>

          {ujian.length === 0 ? (
            <p className="text-sm text-slate-500">
              Belum ada data ujian yang tercatat.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ujian.map((u) => (
                <div
                  key={u.id}
                  className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">
                      {u.jenis_ujian}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        u.status === "Lulus"
                          ? "bg-emerald-50 text-emerald-700"
                          : u.status === "Mengulang"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {u.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Materi: {u.materi_ujian ?? "-"} • Nilai:{" "}
                    <b>{u.nilai ?? "-"}</b>
                  </p>
                  {u.tanggal_ujian && (
                    <p className="text-xs text-slate-500">
                      Tanggal: {u.tanggal_ujian}
                    </p>
                  )}
                  {u.catatan && (
                    <p className="text-xs text-slate-500">
                      Catatan: {u.catatan}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white p-5 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-700" />
            <h2 className="font-bold text-slate-900">
              Riwayat Pencatatan Tahsin
            </h2>
          </div>

          {catatan.length === 0 ? (
            <p className="text-sm text-slate-500">
              Belum ada riwayat pencatatan tahsin.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5">Tanggal</th>
                    <th className="px-3 py-2.5">Kehadiran</th>
                    <th className="px-3 py-2.5">Materi</th>
                    <th className="px-3 py-2.5">Nilai</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Catatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {catatan.map((c) => (
                    <tr key={c.id}>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {c.pertemuan?.tanggal ?? "-"}
                      </td>
                      <td className="px-3 py-2.5">{c.kehadiran}</td>
                      <td className="px-3 py-2.5">
                        {c.jenis_setoran ? `${c.jenis_setoran}: ` : ""}
                        {c.jilid_atau_surat ?? "-"}{" "}
                        {c.halaman_atau_ayat ? `(${c.halaman_atau_ayat})` : ""}
                      </td>
                      <td className="px-3 py-2.5 font-semibold">
                        {c.nilai_bacaan ?? "-"}
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                            c.status === "Lanjut"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {c.status ?? "-"}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-slate-600">
                        {c.catatan ?? "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
