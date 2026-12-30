"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Home,
  Loader2,
  Megaphone,
  Printer,
  Save,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  LEVEL_BADGE_CLASSES,
  LEVEL_LABELS,
  type JenisUjian,
  type Kelas,
  type Kelompok,
  type NilaiUjian,
  type PencatatanSiswa,
  type Pengumuman,
  type Pertemuan,
  type Profile,
  type StatusUjian,
} from "@/types/database";

interface AnggotaItem {
  kelompok_id: string;
  siswa_id: string;
  profiles: Pick<Profile, "id" | "nama_lengkap" | "nis_nip"> | null;
}

interface SiswaEntry {
  kehadiran: "Hadir" | "Izin" | "Sakit" | "Alpa";
  jenis_setoran: "Ziyadah" | "Murojaah";
  jilid_atau_surat: string;
  halaman_atau_ayat: string;
  nilai_bacaan: string;
  status: "Lanjut" | "Ulang";
  catatan: string;
}

interface UjianDraft {
  materi_ujian: string;
  nilai: string;
  status: StatusUjian;
  tanggal_ujian: string;
  catatan: string;
}

interface GuruClientProps {
  guruId: string;
  kelompokList: Kelompok[];
  kelasList: Kelas[];
  anggotaList: AnggotaItem[];
  initialPertemuan: Pertemuan[];
  initialPencatatan: PencatatanSiswa[];
  initialUjian: NilaiUjian[];
  pengumumanList: Pengumuman[];
}

type GuruTab = "dashboard" | "kelompok" | "rekap" | "ujian" | "rapor";

const DEFAULT_ENTRY: SiswaEntry = {
  kehadiran: "Hadir",
  jenis_setoran: "Ziyadah",
  jilid_atau_surat: "",
  halaman_atau_ayat: "",
  nilai_bacaan: "A",
  status: "Lanjut",
  catatan: "",
};

export function GuruClient({
  guruId,
  kelompokList,
  kelasList,
  anggotaList,
  initialPertemuan,
  initialPencatatan,
  initialUjian,
  pengumumanList,
}: GuruClientProps) {
  const router = useRouter();
  const supabase = createClient();

  const [activeTab, setActiveTab] = useState<GuruTab>("dashboard");
  const [selectedKelompokId, setSelectedKelompokId] = useState(
    kelompokList[0]?.id ?? ""
  );
  const [tanggal, setTanggal] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [catatanPertemuan, setCatatanPertemuan] = useState("");
  const [entries, setEntries] = useState<Record<string, SiswaEntry>>({});
  const [pertemuanList, setPertemuanList] =
    useState<Pertemuan[]>(initialPertemuan);
  const [pencatatanList, setPencatatanList] =
    useState<PencatatanSiswa[]>(initialPencatatan);
  const [expandedPertemuanId, setExpandedPertemuanId] = useState<string | null>(
    null
  );
  const [selectedSiswaFilter, setSelectedSiswaFilter] = useState("");
  const [expandedRekapSiswaId, setExpandedRekapSiswaId] = useState<
    string | null
  >(null);
  const [rekapSiswaFilter, setRekapSiswaFilter] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // State Ujian (sinkron dengan database nilai_ujian)
  const [jenisUjian, setJenisUjian] = useState<JenisUjian>("SLM");
  const [ujianList, setUjianList] = useState<NilaiUjian[]>(initialUjian);
  const [ujianDrafts, setUjianDrafts] = useState<Record<string, UjianDraft>>({});
  const [savingUjian, setSavingUjian] = useState(false);
  const [ujianSavedMsg, setUjianSavedMsg] = useState<string | null>(null);

  const activeKelompok = kelompokList.find(
    (k) => k.id === selectedKelompokId
  );
  const members = anggotaList.filter(
    (a) => a.kelompok_id === selectedKelompokId
  );
  const filteredMembers = selectedSiswaFilter
    ? members.filter((m) => m.siswa_id === selectedSiswaFilter)
    : members;
  const riwayat = pertemuanList.filter(
    (p) => p.kelompok_id === selectedKelompokId
  );

  function getLastRecord(siswaId: string) {
    const kelompokPertemuanMap = new Map(
      riwayat.map((p) => [p.id, p.tanggal])
    );
    const records = pencatatanList
      .filter((c) => c.siswa_id === siswaId && kelompokPertemuanMap.has(c.pertemuan_id))
      .map((c) => ({
        ...c,
        tanggal: kelompokPertemuanMap.get(c.pertemuan_id) ?? "",
      }))
      .sort((a, b) => b.tanggal.localeCompare(a.tanggal));
    return records[0] ?? null;
  }

  function getEntry(siswaId: string): SiswaEntry {
    if (entries[siswaId]) return entries[siswaId];

    const last = getLastRecord(siswaId);
    if (!last) return DEFAULT_ENTRY;

    return {
      ...DEFAULT_ENTRY,
      jenis_setoran: last.jenis_setoran ?? "Ziyadah",
      jilid_atau_surat: last.jilid_atau_surat ?? "",
      halaman_atau_ayat:
        last.status === "Ulang" ? last.halaman_atau_ayat ?? "" : "",
    };
  }

  function updateEntry(
    siswaId: string,
    field: keyof SiswaEntry,
    value: string
  ) {
    setEntries((prev) => ({
      ...prev,
      [siswaId]: {
        ...getEntry(siswaId),
        [field]: value,
      },
    }));
  }

  function getUjianKey(siswaId: string) {
    return `${selectedKelompokId}:${jenisUjian}:${siswaId}`;
  }

  function getUjianDraft(siswaId: string): UjianDraft {
    const key = getUjianKey(siswaId);
    if (ujianDrafts[key]) return ujianDrafts[key];

    const existing = ujianList.find(
      (u) =>
        u.kelompok_id === selectedKelompokId &&
        u.jenis_ujian === jenisUjian &&
        u.siswa_id === siswaId
    );
    if (existing) {
      return {
        materi_ujian: existing.materi_ujian ?? "",
        nilai: existing.nilai !== null ? String(existing.nilai) : "",
        status: existing.status,
        tanggal_ujian: existing.tanggal_ujian ?? "",
        catatan: existing.catatan ?? "",
      };
    }

    return {
      materi_ujian: "",
      nilai: "",
      status: "Belum Ujian",
      tanggal_ujian: "",
      catatan: "",
    };
  }

  function updateUjianDraft(
    siswaId: string,
    field: keyof UjianDraft,
    value: string
  ) {
    const key = getUjianKey(siswaId);
    setUjianDrafts((prev) => ({
      ...prev,
      [key]: {
        ...getUjianDraft(siswaId),
        [field]: value,
      },
    }));
  }

  async function handleSaveUjian() {
    if (!activeKelompok || members.length === 0) return;
    setSavingUjian(true);
    setUjianSavedMsg(null);

    const payload = members.map((m) => {
      const d = getUjianDraft(m.siswa_id);
      const parsedNilai =
        d.nilai.trim() === "" ? null : Math.min(100, Math.max(0, Number(d.nilai)));
      return {
        kelompok_id: activeKelompok.id,
        siswa_id: m.siswa_id,
        guru_id: guruId,
        jenis_ujian: jenisUjian,
        materi_ujian: d.materi_ujian.trim() || null,
        nilai: Number.isNaN(parsedNilai) ? null : parsedNilai,
        status: d.status,
        tanggal_ujian: d.tanggal_ujian || null,
        catatan: d.catatan.trim() || null,
        updated_at: new Date().toISOString(),
      };
    });

    const { data, error } = await supabase
      .from("nilai_ujian")
      .upsert(payload, { onConflict: "kelompok_id,siswa_id,jenis_ujian" })
      .select();

    if (error) {
      setUjianSavedMsg(`Gagal menyimpan nilai ujian: ${error.message}`);
      setSavingUjian(false);
      return;
    }

    if (data) {
      const updated = data as NilaiUjian[];
      setUjianList((prev) => {
        const filtered = prev.filter(
          (u) =>
            !(
              u.kelompok_id === activeKelompok.id &&
              u.jenis_ujian === jenisUjian
            )
        );
        return [...updated, ...filtered];
      });
    }

    setSavingUjian(false);
    setUjianSavedMsg(`Nilai ${jenisUjian} berhasil disimpan ke database!`);
    router.refresh();
  }

  async function handleSavePertemuan(e: React.FormEvent) {
    e.preventDefault();
    if (!activeKelompok) return;
    setSaving(true);
    setMessage(null);

    const { data: pertemuan, error: errPertemuan } = await supabase
      .from("pertemuan")
      .insert({
        kelompok_id: activeKelompok.id,
        guru_id: guruId,
        tanggal,
        catatan_pertemuan: catatanPertemuan.trim() || null,
      })
      .select()
      .single<Pertemuan>();

    if (errPertemuan || !pertemuan) {
      setMessage(`Gagal menyimpan pertemuan: ${errPertemuan?.message}`);
      setSaving(false);
      return;
    }

    if (members.length > 0) {
      const rows = members.map((m) => {
        const entry = getEntry(m.siswa_id);
        return {
          pertemuan_id: pertemuan.id,
          siswa_id: m.siswa_id,
          kehadiran: entry.kehadiran,
          jenis_setoran:
            activeKelompok.level === 4 ? entry.jenis_setoran : null,
          jilid_atau_surat: entry.jilid_atau_surat.trim() || null,
          halaman_atau_ayat: entry.halaman_atau_ayat.trim() || null,
          nilai_bacaan: entry.nilai_bacaan,
          status: entry.status,
          catatan: entry.catatan.trim() || null,
        };
      });

      const { data: insertedRows, error: errRows } = await supabase
        .from("pencatatan_siswa")
        .insert(rows)
        .select();

      if (errRows) {
        setMessage(
          `Pertemuan tersimpan, tetapi catatan siswa gagal: ${errRows.message}`
        );
        setSaving(false);
        return;
      }

      if (insertedRows) {
        setPencatatanList((prev) => [
          ...(insertedRows as PencatatanSiswa[]),
          ...prev,
        ]);
      }
    }

    setPertemuanList((prev) => [pertemuan, ...prev]);
    setCatatanPertemuan("");
    setEntries({});
    setSaving(false);
    setMessage("Pencatatan pertemuan berhasil disimpan!");
    router.refresh();
  }

  const tabs: {
    key: GuruTab;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: "dashboard",
      label: "Dashboard",
      mobileLabel: "Home",
      icon: <Home className="w-4 h-4" />,
    },
    {
      key: "kelompok",
      label: "Data Kelompok",
      mobileLabel: "Kelompok",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      key: "rekap",
      label: "Rekap Pertemuan",
      mobileLabel: "Rekap",
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      key: "ujian",
      label: "Ujian",
      mobileLabel: "Ujian",
      icon: <Award className="w-4 h-4" />,
    },
    {
      key: "rapor",
      label: "Rapor",
      mobileLabel: "Rapor",
      icon: <FileSpreadsheet className="w-4 h-4" />,
    },
  ];

  const renderKelompokSelector = () => (
    <div className="flex flex-wrap gap-2">
      {kelompokList.map((k) => {
        const kls = kelasList.find((c) => c.id === k.kelas_id);
        const active = k.id === selectedKelompokId;
        return (
          <button
            key={k.id}
            type="button"
            onClick={() => {
              setSelectedKelompokId(k.id);
              setSelectedSiswaFilter("");
              setMessage(null);
            }}
            className={`rounded-xl px-4 py-2.5 text-left border transition-colors ${
              active
                ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="text-sm font-semibold">
              {k.nama_kelompok} {kls ? `(${kls.nama_kelas})` : ""}
            </div>
            <div
              className={`text-xs ${
                active ? "text-teal-100" : "text-slate-500"
              }`}
            >
              {LEVEL_LABELS[k.level]}
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Desktop Navigation Tabs */}
      <div className="hidden sm:flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === t.key
                  ? "bg-teal-700 text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <Link
          href="/rekap"
          className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50 transition-colors"
        >
          <BarChart3 className="w-4 h-4" />
          <span>Rekap Capaian</span>
        </Link>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 grid grid-cols-5 px-1 py-1.5">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-lg text-[10px] font-medium ${
              activeTab === t.key ? "text-teal-700" : "text-slate-500"
            }`}
          >
            {t.icon}
            <span className="truncate max-w-full px-0.5">{t.mobileLabel}</span>
          </button>
        ))}
      </nav>

      {/* TAB 1: DASHBOARD */}
      {activeTab === "dashboard" && (() => {
        const totalCatatan = pencatatanList.length;
        const totalHadir = pencatatanList.filter(
          (c) => c.kehadiran === "Hadir"
        ).length;
        const totalLanjut = pencatatanList.filter(
          (c) => c.status === "Lanjut"
        ).length;
        const totalUlang = pencatatanList.filter(
          (c) => c.status === "Ulang"
        ).length;
        const hadirPct =
          totalCatatan > 0 ? Math.round((totalHadir / totalCatatan) * 100) : 0;
        const lanjutPct =
          totalCatatan > 0 ? Math.round((totalLanjut / totalCatatan) * 100) : 0;

        const nilaiA = pencatatanList.filter((c) => c.nilai_bacaan === "A").length;
        const nilaiB = pencatatanList.filter((c) => c.nilai_bacaan === "B").length;
        const nilaiC = pencatatanList.filter((c) => c.nilai_bacaan === "C").length;

        const ujianLulus = ujianList.filter((u) => u.status === "Lulus").length;
        const ujianMengulang = ujianList.filter(
          (u) => u.status === "Mengulang"
        ).length;

        // Siswa yang pertemuan terakhirnya berstatus Ulang
        const siswaPerluPerhatian = anggotaList
          .map((m) => {
            const kel = kelompokList.find((k) => k.id === m.kelompok_id);
            const pertemuanMap = new Map(
              pertemuanList
                .filter((p) => p.kelompok_id === m.kelompok_id)
                .map((p) => [p.id, p.tanggal])
            );
            const recs = pencatatanList
              .filter(
                (c) => c.siswa_id === m.siswa_id && pertemuanMap.has(c.pertemuan_id)
              )
              .map((c) => ({
                ...c,
                tanggal: pertemuanMap.get(c.pertemuan_id) ?? "",
              }))
              .sort((a, b) => b.tanggal.localeCompare(a.tanggal));
            const latest = recs[0];
            if (!latest || latest.status !== "Ulang") return null;
            return {
              siswaId: m.siswa_id,
              nama: m.profiles?.nama_lengkap ?? m.siswa_id,
              kelompokId: m.kelompok_id,
              kelompokNama: kel?.nama_kelompok ?? "-",
              materi: `${latest.jilid_atau_surat ?? "-"} ${
                latest.halaman_atau_ayat ? `(${latest.halaman_atau_ayat})` : ""
              }`,
              tanggal: latest.tanggal,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        return (
          <div className="space-y-6">
            {/* Banner Aksi Cepat */}
            <div className="rounded-2xl bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 text-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                  Ringkasan Pembelajaran Tahsin
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Dashboard Guru Tahsin
                </h2>
                <p className="text-xs sm:text-sm text-teal-100">
                  Mengampu <b>{kelompokList.length} kelompok</b> dengan total{" "}
                  <b>{anggotaList.length} siswa binaan</b> •{" "}
                  <b>{pertemuanList.length} pertemuan</b> tercatat.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("kelompok")}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-800 shadow hover:bg-teal-50 transition-colors"
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Catat Pertemuan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("rekap")}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-900/40 border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-900/60 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Rekap Progres</span>
                </button>
              </div>
            </div>

            {/* 4 Kartu KPI Utama */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Kelompok &amp; Siswa
                  </span>
                  <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {anggotaList.length} Siswa
                </div>
                <p className="text-xs text-slate-500">
                  Tersebar di {kelompokList.length} kelompok •{" "}
                  {pertemuanList.length} pertemuan
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Tingkat Kehadiran
                  </span>
                  <div className="p-2 rounded-xl bg-sky-50 text-sky-700">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {hadirPct}%
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-600"
                    style={{ width: `${hadirPct}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {totalHadir} hadir dari {totalCatatan} catatan setoran
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Ketuntasan Setoran
                  </span>
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                    <BookOpen className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-emerald-700">
                  {lanjutPct}% Lanjut
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${lanjutPct}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {totalLanjut} lanjut • {totalUlang} mengulang
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Rekap Ujian
                  </span>
                  <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {ujianLulus} Lulus
                </div>
                <p className="text-xs text-slate-500">
                  {ujianMengulang} mengulang • dari {ujianList.length} data ujian
                </p>
              </div>
            </div>

            {/* Ringkasan Rinci Per Kelompok */}
            <section className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Ringkasan Rinci per Kelompok
                  </h3>
                  <p className="text-xs text-slate-500">
                    Klik kelompok untuk langsung membuka lembar pencatatan
                  </p>
                </div>
              </div>

              {kelompokList.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Belum ada kelompok yang ditugaskan.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {kelompokList.map((k) => {
                    const kls = kelasList.find((c) => c.id === k.kelas_id);
                    const kelMembers = anggotaList.filter(
                      (a) => a.kelompok_id === k.id
                    );
                    const kelPertemuan = pertemuanList.filter(
                      (p) => p.kelompok_id === k.id
                    );
                    const kelPertemuanIds = new Set(kelPertemuan.map((p) => p.id));
                    const kelCatatan = pencatatanList.filter((c) =>
                      kelPertemuanIds.has(c.pertemuan_id)
                    );
                    const kelLanjut = kelCatatan.filter(
                      (c) => c.status === "Lanjut"
                    ).length;
                    const kelLanjutPct =
                      kelCatatan.length > 0
                        ? Math.round((kelLanjut / kelCatatan.length) * 100)
                        : 0;
                    const lastDate = kelPertemuan[0]?.tanggal ?? "Belum ada";

                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => {
                          setSelectedKelompokId(k.id);
                          setActiveTab("kelompok");
                        }}
                        className="text-left rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-teal-50/50 hover:border-teal-300 p-4 space-y-2.5 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-sm text-slate-900">
                              {k.nama_kelompok}{" "}
                              {kls ? `(${kls.nama_kelas})` : ""}
                            </div>
                            <p className="text-[11px] text-slate-500">
                              {kelMembers.length} siswa • {kelPertemuan.length}{" "}
                              pertemuan
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                              LEVEL_BADGE_CLASSES[k.level]
                            }`}
                          >
                            {LEVEL_LABELS[k.level]}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/70">
                          <span className="text-slate-500">
                            Terakhir: <b>{lastDate}</b>
                          </span>
                          <span className="font-semibold text-teal-700">
                            Lanjut {kelLanjutPct}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 2 Kolom Informasi Rinci: Perlu Perhatian + Sebaran Nilai & Pengumuman */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Siswa Perlu Pendampingan (Status Ulang) */}
              <section className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">
                    Siswa Perlu Mengulang ({siswaPerluPerhatian.length})
                  </h3>
                  <span className="text-xs text-amber-700 font-medium bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Pertemuan Terakhir
                  </span>
                </div>

                {siswaPerluPerhatian.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4 text-center">
                    Semua siswa yang sudah setor berstatus Lanjut.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto pr-1">
                    {siswaPerluPerhatian.map((s) => (
                      <div
                        key={`${s.kelompokId}-${s.siswaId}`}
                        className="py-2.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">
                            {s.nama}
                          </div>
                          <div className="text-slate-500">
                            {s.kelompokNama} • {s.materi}
                          </div>
                        </div>
                        <span className="rounded-md bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 font-medium shrink-0">
                          {s.tanggal}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Sebaran Kualitas Bacaan & Pengumuman */}
              <div className="space-y-6">
                <section className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-3">
                  <h3 className="font-bold text-slate-900">
                    Sebaran Kualitas Bacaan
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    {[
                      {
                        label: "Nilai A (Lancar)",
                        count: nilaiA,
                        color: "bg-emerald-500",
                      },
                      {
                        label: "Nilai B (Cukup)",
                        count: nilaiB,
                        color: "bg-sky-500",
                      },
                      {
                        label: "Nilai C (Perlu Bimbingan)",
                        count: nilaiC,
                        color: "bg-amber-500",
                      },
                    ].map((item) => {
                      const pct =
                        totalCatatan > 0
                          ? Math.round((item.count / totalCatatan) * 100)
                          : 0;
                      return (
                        <div key={item.label}>
                          <div className="flex justify-between mb-1">
                            <span className="text-slate-700 font-medium">
                              {item.label}
                            </span>
                            <span className="text-slate-600">
                              <b>{item.count}</b> ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${item.color}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-teal-700" />
                    <h3 className="font-bold text-slate-900">
                      Pengumuman &amp; Jadwal Ujian
                    </h3>
                  </div>
                  {pengumumanList.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      Belum ada pengumuman.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {pengumumanList.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 space-y-1"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-semibold text-slate-900 text-sm">
                              {p.judul}
                            </h4>
                            {p.tanggal_ujian && (
                              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 border border-teal-200">
                                Ujian: {p.tanggal_ujian}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 whitespace-pre-line">
                            {p.isi}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
        );
      })()}

      {/* TAB 2: DATA KELOMPOK (PENCATATAN & RIWAYAT) */}
      {activeTab === "kelompok" && (
        <div className="space-y-6">
          {kelompokList.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 border border-slate-200 text-center space-y-2">
              <h2 className="font-semibold text-slate-900">
                Belum Ada Kelompok yang Diampu
              </h2>
              <p className="text-sm text-slate-600">
                Minta Admin untuk menugaskan kelompok tahsin kepada akun Anda.
              </p>
            </div>
          ) : (
            <>
              {renderKelompokSelector()}

              {activeKelompok && (
                <form
                  onSubmit={handleSavePertemuan}
                  className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                          LEVEL_BADGE_CLASSES[activeKelompok.level]
                        }`}
                      >
                        {LEVEL_LABELS[activeKelompok.level]}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900 mt-1">
                        Lembar Pencatatan — {activeKelompok.nama_kelompok}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <input
                        type="date"
                        required
                        value={tanggal}
                        onChange={(e) => setTanggal(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                    </div>
                  </div>

                  {message && (
                    <div className="rounded-lg bg-teal-50 border border-teal-200 px-4 py-2.5 text-sm text-teal-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{message}</span>
                    </div>
                  )}

                  {members.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      Belum ada siswa di kelompok ini.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <select
                          value={selectedSiswaFilter}
                          onChange={(e) =>
                            setSelectedSiswaFilter(e.target.value)
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                        >
                          <option value="">
                            -- Tampilkan Semua Siswa ({members.length} siswa) --
                          </option>
                          {members.map((m, idx) => (
                            <option key={m.siswa_id} value={m.siswa_id}>
                              {idx + 1}.{" "}
                              {m.profiles?.nama_lengkap ?? m.siswa_id}
                            </option>
                          ))}
                        </select>
                      </div>

                      {filteredMembers.length === 0 ? (
                        <p className="text-sm text-slate-500 py-2">
                          Siswa tidak ditemukan.
                        </p>
                      ) : (
                        filteredMembers.map((m) => {
                          const idx = members.findIndex(
                            (item) => item.siswa_id === m.siswa_id
                          );
                          const entry = getEntry(m.siswa_id);
                          const lastRecord = getLastRecord(m.siswa_id);
                          const isTahsin = activeKelompok.level <= 2;
                          const isTahfidz = activeKelompok.level === 4;

                          return (
                            <div
                              key={m.siswa_id}
                              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                                    {idx + 1}.{" "}
                                    {m.profiles?.nama_lengkap ?? m.siswa_id}
                                  </h3>
                                  {lastRecord && (
                                    <p
                                      className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                        lastRecord.status === "Ulang"
                                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                                          : "bg-slate-100 text-slate-600 border border-slate-200"
                                      }`}
                                    >
                                      {lastRecord.status === "Ulang"
                                        ? `Ulang materi lalu (${lastRecord.tanggal}): `
                                        : `Terakhir (${lastRecord.tanggal}): `}
                                      {lastRecord.jilid_atau_surat ?? "-"}{" "}
                                      {lastRecord.halaman_atau_ayat
                                        ? `(${lastRecord.halaman_atau_ayat})`
                                        : ""}{" "}
                                      • Nilai {lastRecord.nilai_bacaan ?? "-"}
                                    </p>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {(
                                    ["Hadir", "Izin", "Sakit", "Alpa"] as const
                                  ).map((st) => (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() =>
                                        updateEntry(
                                          m.siswa_id,
                                          "kehadiran",
                                          st
                                        )
                                      }
                                      className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                                        entry.kehadiran === st
                                          ? st === "Hadir"
                                            ? "bg-teal-700 text-white border-teal-700"
                                            : "bg-amber-600 text-white border-amber-600"
                                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                                      }`}
                                    >
                                      {st}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                {isTahfidz && (
                                  <select
                                    value={entry.jenis_setoran}
                                    onChange={(e) =>
                                      updateEntry(
                                        m.siswa_id,
                                        "jenis_setoran",
                                        e.target.value
                                      )
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                  >
                                    <option value="Ziyadah">
                                      Ziyadah (Hafalan Baru)
                                    </option>
                                    <option value="Murojaah">
                                      Murojaah (Mengulang)
                                    </option>
                                  </select>
                                )}

                                {isTahsin ? (
                                  <select
                                    value={entry.jilid_atau_surat}
                                    onChange={(e) =>
                                      updateEntry(
                                        m.siswa_id,
                                        "jilid_atau_surat",
                                        e.target.value
                                      )
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                  >
                                    <option value="">-- Pilih Jilid --</option>
                                    <option value="Jilid 1">Jilid 1</option>
                                    <option value="Jilid 2">Jilid 2</option>
                                  </select>
                                ) : (
                                  <input
                                    type="text"
                                    placeholder="Surat / Juz (misal: Al-Mulk)"
                                    value={entry.jilid_atau_surat}
                                    onChange={(e) =>
                                      updateEntry(
                                        m.siswa_id,
                                        "jilid_atau_surat",
                                        e.target.value
                                      )
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                  />
                                )}

                                <input
                                  type="text"
                                  placeholder={
                                    isTahsin
                                      ? "Halaman (misal: 5-7)"
                                      : "Ayat (misal: 1-10)"
                                  }
                                  value={entry.halaman_atau_ayat}
                                  onChange={(e) =>
                                    updateEntry(
                                      m.siswa_id,
                                      "halaman_atau_ayat",
                                      e.target.value
                                    )
                                  }
                                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                />

                                <div className="flex gap-2">
                                  <select
                                    value={entry.nilai_bacaan}
                                    onChange={(e) =>
                                      updateEntry(
                                        m.siswa_id,
                                        "nilai_bacaan",
                                        e.target.value
                                      )
                                    }
                                    className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                                  >
                                    <option value="A">Nilai A (Lancar)</option>
                                    <option value="B">Nilai B (Cukup)</option>
                                    <option value="C">
                                      Nilai C (Bimbingan)
                                    </option>
                                  </select>
                                  <select
                                    value={entry.status}
                                    onChange={(e) =>
                                      updateEntry(
                                        m.siswa_id,
                                        "status",
                                        e.target.value
                                      )
                                    }
                                    className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                                  >
                                    <option value="Lanjut">Lanjut</option>
                                    <option value="Ulang">Ulang</option>
                                  </select>
                                </div>
                              </div>

                              <input
                                type="text"
                                placeholder="Catatan guru (opsional, misal: perbaiki mad & makhraj)"
                                value={entry.catatan}
                                onChange={(e) =>
                                  updateEntry(
                                    m.siswa_id,
                                    "catatan",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                              />
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}

                  <div className="space-y-2 pt-2">
                    <input
                      type="text"
                      placeholder="Catatan umum pertemuan (opsional)"
                      value={catatanPertemuan}
                      onChange={(e) => setCatatanPertemuan(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={saving || members.length === 0}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
                    >
                      {saving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>
                        {saving ? "Menyimpan..." : "Simpan Pencatatan Pertemuan"}
                      </span>
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm space-y-3">
                <h3 className="font-semibold text-slate-900">
                  Riwayat Pertemuan Terakhir
                </h3>
                {riwayat.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Belum ada pertemuan tercatat.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100 text-sm">
                    {riwayat.map((r) => {
                      const isOpen = expandedPertemuanId === r.id;
                      const detailRows = pencatatanList.filter(
                        (p) => p.pertemuan_id === r.id
                      );

                      return (
                        <li key={r.id} className="py-3 space-y-2">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPertemuanId(isOpen ? null : r.id)
                            }
                            className="w-full flex items-center justify-between text-left hover:text-teal-700"
                          >
                            <span className="font-medium text-slate-800">
                              {r.tanggal} ({detailRows.length} siswa)
                            </span>
                            <span className="text-slate-500 text-xs">
                              {r.catatan_pertemuan ?? "Lihat detail"}
                            </span>
                          </button>

                          {isOpen && detailRows.length > 0 && (
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-xs">
                              {detailRows.map((d) => {
                                const siswa = members.find(
                                  (m) => m.siswa_id === d.siswa_id
                                );
                                return (
                                  <div
                                    key={d.id}
                                    className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 last:border-0 pb-1.5 last:pb-0"
                                  >
                                    <span className="font-semibold text-slate-800">
                                      {siswa?.profiles?.nama_lengkap ??
                                        d.siswa_id}
                                    </span>
                                    <span className="text-slate-600">
                                      {d.kehadiran} •{" "}
                                      {d.jenis_setoran
                                        ? `${d.jenis_setoran} `
                                        : ""}
                                      {d.jilid_atau_surat ?? "-"}{" "}
                                      {d.halaman_atau_ayat
                                        ? `(${d.halaman_atau_ayat})`
                                        : ""}{" "}
                                      • Nilai: <b>{d.nilai_bacaan ?? "-"}</b> •{" "}
                                      <b>{d.status ?? "-"}</b>
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 3: REKAP PERTEMUAN & PROGRES SISWA */}
      {activeTab === "rekap" && (
        <div className="space-y-4">
          {renderKelompokSelector()}

          <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Rekap Pertemuan &amp; Progres —{" "}
                  {activeKelompok?.nama_kelompok ?? "-"}
                </h2>
                <p className="text-xs text-slate-500">
                  Ringkasan kehadiran, ketuntasan, dan perkembangan materi tiap
                  siswa
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={rekapSiswaFilter}
                  onChange={(e) => setRekapSiswaFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm"
                >
                  <option value="">Semua Siswa ({members.length})</option>
                  {members.map((m, idx) => (
                    <option key={m.siswa_id} value={m.siswa_id}>
                      {idx + 1}. {m.profiles?.nama_lengkap ?? m.siswa_id}
                    </option>
                  ))}
                </select>
                <Link
                  href="/rekap"
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 whitespace-nowrap"
                >
                  Export CSV
                </Link>
              </div>
            </div>

            {members.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada siswa di kelompok ini.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {(rekapSiswaFilter
                  ? members.filter((m) => m.siswa_id === rekapSiswaFilter)
                  : members
                ).map((m, idx) => {
                  const pertemuanMap = new Map(
                    riwayat.map((p) => [p.id, p.tanggal])
                  );
                  const records = pencatatanList
                    .filter(
                      (c) =>
                        c.siswa_id === m.siswa_id &&
                        pertemuanMap.has(c.pertemuan_id)
                    )
                    .map((c) => ({
                      ...c,
                      tanggal: pertemuanMap.get(c.pertemuan_id) ?? "",
                    }))
                    .sort((a, b) => a.tanggal.localeCompare(b.tanggal));

                  const total = records.length;
                  const hadir = records.filter(
                    (r) => r.kehadiran === "Hadir"
                  ).length;
                  const lanjut = records.filter(
                    (r) => r.status === "Lanjut"
                  ).length;
                  const ulang = records.filter(
                    (r) => r.status === "Ulang"
                  ).length;
                  const hadirPct =
                    total > 0 ? Math.round((hadir / total) * 100) : 0;
                  const lanjutPct =
                    total > 0 ? Math.round((lanjut / total) * 100) : 0;
                  const first = records[0];
                  const latest = records[records.length - 1];
                  const isExpanded = expandedRekapSiswaId === m.siswa_id;

                  return (
                    <div key={m.siswa_id} className="py-3 space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRekapSiswaId(
                            isExpanded ? null : m.siswa_id
                          )
                        }
                        className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-3 items-center hover:bg-slate-50/80 rounded-xl p-2 -mx-2 transition-colors"
                      >
                        <div className="lg:col-span-3 min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            {idx + 1}. {m.profiles?.nama_lengkap ?? m.siswa_id}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {total} pertemuan tercatat
                          </div>
                        </div>

                        <div className="lg:col-span-3 grid grid-cols-2 gap-2">
                          <div>
                            <div className="flex justify-between text-[11px] mb-0.5">
                              <span className="text-slate-500">Hadir</span>
                              <span className="font-semibold text-teal-700">
                                {hadir}/{total} ({hadirPct}%)
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-teal-600"
                                style={{ width: `${hadirPct}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-[11px] mb-0.5">
                              <span className="text-slate-500">Lanjut</span>
                              <span className="font-semibold text-emerald-700">
                                {lanjutPct}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-emerald-500"
                                style={{ width: `${lanjutPct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-4 text-xs text-slate-700 truncate">
                          {first && latest ? (
                            <>
                              <span className="text-slate-400">
                                {first.jilid_atau_surat ?? "-"}{" "}
                                {first.halaman_atau_ayat
                                  ? `(${first.halaman_atau_ayat})`
                                  : ""}
                              </span>
                              <span className="mx-1.5 text-slate-400">→</span>
                              <span className="font-semibold text-teal-800">
                                {latest.jilid_atau_surat ?? "-"}{" "}
                                {latest.halaman_atau_ayat
                                  ? `(${latest.halaman_atau_ayat})`
                                  : ""}
                              </span>
                            </>
                          ) : (
                            <span className="text-slate-400">
                              Belum ada setoran
                            </span>
                          )}
                        </div>

                        <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-2 text-xs">
                          <span className="text-slate-500">
                            Ulang: <b>{ulang}x</b>
                          </span>
                          {latest?.status ? (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                latest.status === "Lanjut"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {latest.nilai_bacaan ?? "-"} • {latest.status}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5">
                          {records.length === 0 ? (
                            <p className="text-slate-500">
                              Belum ada riwayat pertemuan.
                            </p>
                          ) : (
                            [...records].reverse().map((r) => (
                              <div
                                key={r.id}
                                className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 last:border-0 pb-1 last:pb-0"
                              >
                                <span className="font-medium text-slate-700">
                                  {r.tanggal} • {r.kehadiran}
                                </span>
                                <span className="text-slate-600">
                                  {r.jenis_setoran
                                    ? `${r.jenis_setoran}: `
                                    : ""}
                                  {r.jilid_atau_surat ?? "-"}{" "}
                                  {r.halaman_atau_ayat
                                    ? `(${r.halaman_atau_ayat})`
                                    : ""}{" "}
                                  • Nilai <b>{r.nilai_bacaan ?? "-"}</b> •{" "}
                                  <b>{r.status ?? "-"}</b>
                                  {r.catatan ? ` (${r.catatan})` : ""}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: UJIAN */}
      {activeTab === "ujian" && (
        <div className="space-y-5">
          {renderKelompokSelector()}

          <div className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Penilaian Ujian — {activeKelompok?.nama_kelompok ?? "-"}
                </h2>
                <p className="text-xs text-slate-500">
                  Input nilai SLM, PTS, PAS, atau Ujian Kenaikan Jilid/Level
                </p>
              </div>
              <select
                value={jenisUjian}
                onChange={(e) =>
                  setJenisUjian(
                    e.target.value as
                      | "SLM"
                      | "PTS"
                      | "PAS"
                      | "Kenaikan Jilid"
                  )
                }
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
              >
                <option value="SLM">SLM (Sumatif Lingkup Materi)</option>
                <option value="PTS">Ujian PTS</option>
                <option value="PAS">Ujian PAS</option>
                <option value="Kenaikan Jilid">Ujian Kenaikan Jilid</option>
              </select>
            </div>

            {ujianSavedMsg && (
              <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-sm text-teal-800">
                {ujianSavedMsg}
              </div>
            )}

            {members.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada siswa di kelompok ini.
              </p>
            ) : (
              <div className="space-y-3">
                {members.map((m, idx) => {
                  const draft = getUjianDraft(m.siswa_id);
                  return (
                    <div
                      key={m.siswa_id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-semibold text-sm text-slate-900">
                          {idx + 1}. {m.profiles?.nama_lengkap ?? m.siswa_id}
                        </div>
                        <select
                          value={draft.status}
                          onChange={(e) =>
                            updateUjianDraft(
                              m.siswa_id,
                              "status",
                              e.target.value
                            )
                          }
                          className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                            draft.status === "Lulus"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : draft.status === "Mengulang"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          <option value="Belum Ujian">Belum Ujian</option>
                          <option value="Lulus">Lulus / Naik Level</option>
                          <option value="Mengulang">Perlu Mengulang</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          placeholder="Materi / Jilid uji (misal: Jilid 2)"
                          value={draft.materi_ujian}
                          onChange={(e) =>
                            updateUjianDraft(
                              m.siswa_id,
                              "materi_ujian",
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          placeholder="Nilai (0-100)"
                          value={draft.nilai}
                          onChange={(e) =>
                            updateUjianDraft(
                              m.siswa_id,
                              "nilai",
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                        <input
                          type="date"
                          value={draft.tanggal_ujian}
                          onChange={(e) =>
                            updateUjianDraft(
                              m.siswa_id,
                              "tanggal_ujian",
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Catatan ujian (opsional)"
                          value={draft.catatan}
                          onChange={(e) =>
                            updateUjianDraft(
                              m.siswa_id,
                              "catatan",
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={handleSaveUjian}
              disabled={savingUjian || members.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
            >
              {savingUjian ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>
                {savingUjian ? "Menyimpan..." : `Simpan Nilai ${jenisUjian}`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: RAPOR */}
      {activeTab === "rapor" && (
        <div className="space-y-5">
          {renderKelompokSelector()}

          <div className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Rapor Capaian — {activeKelompok?.nama_kelompok ?? "-"}
                </h2>
                <p className="text-xs text-slate-500">
                  Ringkasan otomatis dari seluruh catatan pertemuan siswa
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / PDF</span>
              </button>
            </div>

            {members.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada siswa di kelompok ini.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Nama Siswa</th>
                      <th className="px-4 py-3">Pertemuan</th>
                      <th className="px-4 py-3">Hadir</th>
                      <th className="px-4 py-3">Capaian Terakhir</th>
                      <th className="px-4 py-3">Nilai Harian</th>
                      <th className="px-4 py-3">Hasil Ujian</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {members.map((m) => {
                      const catatanSiswa = pencatatanList.filter(
                        (c) => c.siswa_id === m.siswa_id
                      );
                      const ujianSiswa = ujianList.filter(
                        (u) =>
                          u.kelompok_id === selectedKelompokId &&
                          u.siswa_id === m.siswa_id &&
                          u.status !== "Belum Ujian"
                      );
                      const hadirCount = catatanSiswa.filter(
                        (c) => c.kehadiran === "Hadir"
                      ).length;
                      const latest = catatanSiswa[0];

                      return (
                        <tr key={m.siswa_id}>
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {m.profiles?.nama_lengkap ?? m.siswa_id}
                          </td>
                          <td className="px-4 py-3">{catatanSiswa.length}</td>
                          <td className="px-4 py-3">{hadirCount}</td>
                          <td className="px-4 py-3">
                            {latest
                              ? `${latest.jilid_atau_surat ?? "-"} ${
                                  latest.halaman_atau_ayat
                                    ? `(${latest.halaman_atau_ayat})`
                                    : ""
                                }`
                              : "-"}
                          </td>
                          <td className="px-4 py-3 font-bold">
                            {latest?.nilai_bacaan ?? "-"}
                          </td>
                          <td className="px-4 py-3 text-xs">
                            {ujianSiswa.length === 0
                              ? "Belum Ujian"
                              : ujianSiswa
                                  .map(
                                    (u) =>
                                      `${u.jenis_ujian}: ${u.nilai ?? "-"} (${
                                        u.status
                                      })`
                                  )
                                  .join(", ")}
                          </td>
                          <td className="px-4 py-3">
                            {latest?.status ? (
                              <span
                                className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                                  latest.status === "Lanjut"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-amber-700"
                                }`}
                              >
                                {latest.status}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
