"use client";

import { useState } from "react";
import { Download, Search, TrendingUp } from "lucide-react";
import {
  LEVEL_BADGE_CLASSES,
  LEVEL_LABELS,
  type Kelas,
  type Kelompok,
} from "@/types/database";

export interface RekapRow {
  id: string;
  kehadiran: "Hadir" | "Izin" | "Sakit" | "Alpa";
  jenis_setoran: "Ziyadah" | "Murojaah" | null;
  jilid_atau_surat: string | null;
  halaman_atau_ayat: string | null;
  nilai_bacaan: string | null;
  status: "Lanjut" | "Ulang" | null;
  catatan: string | null;
  siswa: { id: string; nama_lengkap: string; nis_nip: string | null } | null;
  pertemuan: { id: string; tanggal: string; kelompok_id: string } | null;
}

interface RekapClientProps {
  kelompokList: Kelompok[];
  kelasList: Kelas[];
  rows: RekapRow[];
}

export function RekapClient({
  kelompokList,
  kelasList,
  rows,
}: RekapClientProps) {
  const [searchNama, setSearchNama] = useState("");
  const [filterKelompok, setFilterKelompok] = useState("");
  const [filterTanggal, setFilterTanggal] = useState("");
  const [viewMode, setViewMode] = useState<"progress" | "detail">("progress");

  const filtered = rows.filter((r) => {
    const nama = (r.siswa?.nama_lengkap ?? "").toLowerCase();
    const matchNama = nama.includes(searchNama.trim().toLowerCase());
    const matchKelompok =
      !filterKelompok || r.pertemuan?.kelompok_id === filterKelompok;
    const matchTanggal =
      !filterTanggal || r.pertemuan?.tanggal === filterTanggal;
    return matchNama && matchKelompok && matchTanggal;
  });

  const totalHadir = filtered.filter((r) => r.kehadiran === "Hadir").length;
  const totalLanjut = filtered.filter((r) => r.status === "Lanjut").length;
  const totalUlang = filtered.filter((r) => r.status === "Ulang").length;

  // Agregasi progress belajar per siswa dari data yang terfilter
  const progressBySiswa = Array.from(
    filtered
      .reduce((acc, r) => {
        const sid = r.siswa?.id;
        if (!sid) return acc;
        const existing = acc.get(sid);
        if (!existing) {
          acc.set(sid, {
            siswaId: sid,
            nama: r.siswa?.nama_lengkap ?? "-",
            kelompokId: r.pertemuan?.kelompok_id,
            records: [r],
          });
        } else {
          existing.records.push(r);
        }
        return acc;
      }, new Map<string, { siswaId: string; nama: string; kelompokId?: string; records: RekapRow[] }>())
      .values()
  ).map((item) => {
    const sorted = [...item.records].sort((a, b) =>
      (a.pertemuan?.tanggal ?? "").localeCompare(b.pertemuan?.tanggal ?? "")
    );
    const total = sorted.length;
    const hadir = sorted.filter((r) => r.kehadiran === "Hadir").length;
    const lanjut = sorted.filter((r) => r.status === "Lanjut").length;
    const nilaiA = sorted.filter((r) => r.nilai_bacaan === "A").length;
    const first = sorted[0];
    const latest = sorted[sorted.length - 1];

    return {
      ...item,
      total,
      hadir,
      hadirPct: total > 0 ? Math.round((hadir / total) * 100) : 0,
      lanjut,
      lanjutPct: total > 0 ? Math.round((lanjut / total) * 100) : 0,
      nilaiA,
      awalMateri: first
        ? `${first.jilid_atau_surat ?? "-"} ${
            first.halaman_atau_ayat ? `(${first.halaman_atau_ayat})` : ""
          }`
        : "-",
      akhirMateri: latest
        ? `${latest.jilid_atau_surat ?? "-"} ${
            latest.halaman_atau_ayat ? `(${latest.halaman_atau_ayat})` : ""
          }`
        : "-",
      nilaiTerakhir: latest?.nilai_bacaan ?? "-",
      statusTerakhir: latest?.status ?? "-",
    };
  });

  function getKelompokInfo(kelompokId?: string) {
    const kel = kelompokList.find((k) => k.id === kelompokId);
    if (!kel) return { kel: null, kls: null };
    const kls = kelasList.find((c) => c.id === kel.kelas_id) ?? null;
    return { kel, kls };
  }

  function handleExportCsv() {
    const headers = [
      "Tanggal",
      "Kelompok",
      "Level",
      "Nama Siswa",
      "Kehadiran",
      "Jenis Setoran",
      "Jilid/Surat",
      "Halaman/Ayat",
      "Nilai",
      "Status",
      "Catatan",
    ];
    const csvRows = filtered.map((r) => {
      const { kel } = getKelompokInfo(r.pertemuan?.kelompok_id);
      return [
        r.pertemuan?.tanggal ?? "",
        kel?.nama_kelompok ?? "",
        kel ? LEVEL_LABELS[kel.level] : "",
        r.siswa?.nama_lengkap ?? "",
        r.kehadiran,
        r.jenis_setoran ?? "",
        r.jilid_atau_surat ?? "",
        r.halaman_atau_ayat ?? "",
        r.nilai_bacaan ?? "",
        r.status ?? "",
        r.catatan ?? "",
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",");
    });

    const blob = new Blob([[headers.join(","), ...csvRows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-tahsin-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">
            Rekap Capaian Belajar Siswa
          </h1>
          <p className="text-xs text-slate-500">
            Pantau dan filter hasil setoran siswa per pertemuan
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500">Total Catatan</p>
          <p className="text-2xl font-bold text-slate-900">{filtered.length}</p>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500">Hadir</p>
          <p className="text-2xl font-bold text-teal-700">{totalHadir}</p>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500">Status Lanjut</p>
          <p className="text-2xl font-bold text-emerald-600">{totalLanjut}</p>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500">Status Ulang</p>
          <p className="text-2xl font-bold text-amber-600">{totalUlang}</p>
        </div>
      </div>

      {/* Filter */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchNama}
            onChange={(e) => setSearchNama(e.target.value)}
            placeholder="Cari nama siswa..."
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-2 text-sm"
          />
        </div>

        <select
          value={filterKelompok}
          onChange={(e) => setFilterKelompok(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Semua Kelompok</option>
          {kelompokList.map((k) => {
            const kls = kelasList.find((c) => c.id === k.kelas_id);
            return (
              <option key={k.id} value={k.id}>
                {k.nama_kelompok} {kls ? `(${kls.nama_kelas})` : ""} —{" "}
                {LEVEL_LABELS[k.level]}
              </option>
            );
          })}
        </select>

        <div className="flex gap-2">
          <input
            type="date"
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          {filterTanggal && (
            <button
              type="button"
              onClick={() => setFilterTanggal("")}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Toggle Tampilan Progress vs Detail */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("progress")}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            viewMode === "progress"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Progress Belajar Siswa ({progressBySiswa.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode("detail")}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            viewMode === "detail"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <span>Riwayat per Pertemuan ({filtered.length})</span>
        </button>
      </div>

      {/* Daftar Rekap / Progress */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 border border-slate-200 text-center text-sm text-slate-500">
          Belum ada data capaian belajar yang sesuai filter.
        </div>
      ) : viewMode === "progress" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {progressBySiswa.map((s) => {
            const { kel, kls } = getKelompokInfo(s.kelompokId);
            return (
              <div
                key={s.siswaId}
                className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">{s.nama}</h3>
                    <p className="text-xs text-slate-500">
                      {kel
                        ? `${kel.nama_kelompok}${
                            kls ? ` (${kls.nama_kelas})` : ""
                          }`
                        : "-"}
                    </p>
                  </div>
                  {kel && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                        LEVEL_BADGE_CLASSES[kel.level]
                      }`}
                    >
                      {LEVEL_LABELS[kel.level]}
                    </span>
                  )}
                </div>

                {/* Progress Bars */}
                <div className="space-y-2.5">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600">
                        Kehadiran ({s.hadir}/{s.total} pertemuan)
                      </span>
                      <span className="font-semibold text-teal-700">
                        {s.hadirPct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-teal-600"
                        style={{ width: `${s.hadirPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600">
                        Ketuntasan Lanjut ({s.lanjut}/{s.total} setoran)
                      </span>
                      <span className="font-semibold text-emerald-700">
                        {s.lanjutPct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${s.lanjutPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Perkembangan Materi */}
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Materi Awal:</span>
                    <span className="font-medium text-slate-800">
                      {s.awalMateri}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Capaian Terakhir:</span>
                    <span className="font-semibold text-teal-800">
                      {s.akhirMateri}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 pt-1 border-t border-slate-200/70">
                    <span className="text-slate-500">
                      Nilai A: <b>{s.nilaiA}x</b>
                    </span>
                    <span className="text-slate-700">
                      Terakhir: <b>{s.nilaiTerakhir}</b> ({s.statusTerakhir})
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block rounded-2xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Siswa</th>
                  <th className="px-4 py-3">Kelompok</th>
                  <th className="px-4 py-3">Kehadiran</th>
                  <th className="px-4 py-3">Materi</th>
                  <th className="px-4 py-3">Nilai</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => {
                  const { kel, kls } = getKelompokInfo(r.pertemuan?.kelompok_id);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 whitespace-nowrap text-slate-700">
                        {r.pertemuan?.tanggal ?? "-"}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {r.siswa?.nama_lengkap ?? "-"}
                      </td>
                      <td className="px-4 py-3">
                        {kel ? (
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold border ${
                              LEVEL_BADGE_CLASSES[kel.level]
                            }`}
                          >
                            {kel.nama_kelompok}
                            {kls ? ` (${kls.nama_kelas})` : ""}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="px-4 py-3">{r.kehadiran}</td>
                      <td className="px-4 py-3">
                        {r.jenis_setoran ? `${r.jenis_setoran}: ` : ""}
                        {r.jilid_atau_surat ?? "-"}{" "}
                        {r.halaman_atau_ayat ? `(${r.halaman_atau_ayat})` : ""}
                      </td>
                      <td className="px-4 py-3 font-bold">
                        {r.nilai_bacaan ?? "-"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                            r.status === "Lanjut"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {r.status ?? "-"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {r.catatan ?? "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((r) => {
              const { kel } = getKelompokInfo(r.pertemuan?.kelompok_id);
              return (
                <div
                  key={r.id}
                  className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {r.siswa?.nama_lengkap ?? "-"}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {r.pertemuan?.tanggal ?? "-"} •{" "}
                        {kel?.nama_kelompok ?? "-"}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        r.status === "Lanjut"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {r.status ?? "-"}
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <p>
                      <strong>Kehadiran:</strong> {r.kehadiran} •{" "}
                      <strong>Nilai:</strong> {r.nilai_bacaan ?? "-"}
                    </p>
                    <p>
                      <strong>Materi:</strong>{" "}
                      {r.jenis_setoran ? `${r.jenis_setoran}: ` : ""}
                      {r.jilid_atau_surat ?? "-"}{" "}
                      {r.halaman_atau_ayat ? `(${r.halaman_atau_ayat})` : ""}
                    </p>
                    {r.catatan && (
                      <p className="text-slate-500">Catatan: {r.catatan}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
