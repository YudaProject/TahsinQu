"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Megaphone,
  Plus,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  LEVEL_BADGE_CLASSES,
  LEVEL_LABELS,
  type Kelas,
  type Kelompok,
  type Pengumuman,
  type Profile,
  type TahsinLevel,
  type UserRole,
} from "@/types/database";

interface AnggotaRow {
  id: string;
  kelompok_id: string;
  siswa_id: string;
}

interface AdminClientProps {
  adminId: string;
  initialKelas: Kelas[];
  initialKelompok: Kelompok[];
  initialAnggota: AnggotaRow[];
  profiles: Profile[];
  initialPengumuman: Pengumuman[];
}

type TabKey = "kelompok" | "kelas" | "pengumuman" | "pengguna";

export function AdminClient({
  adminId,
  initialKelas,
  initialKelompok,
  initialAnggota,
  profiles,
  initialPengumuman,
}: AdminClientProps) {
  const router = useRouter();
  const supabase = createClient();

  const [tab, setTab] = useState<TabKey>("kelompok");
  const [kelasList, setKelasList] = useState<Kelas[]>(initialKelas);
  const [kelompokList, setKelompokList] = useState<Kelompok[]>(initialKelompok);
  const [anggotaList, setAnggotaList] = useState<AnggotaRow[]>(initialAnggota);
  const [profileList, setProfileList] = useState<Profile[]>(profiles);
  const [pengumumanList, setPengumumanList] =
    useState<Pengumuman[]>(initialPengumuman);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Form Kelas
  const [namaKelas, setNamaKelas] = useState("");
  const [tahunAjaran, setTahunAjaran] = useState("2026/2027");
  const [semester, setSemester] = useState<"Ganjil" | "Genap">("Ganjil");

  // Form Kelompok
  const [namaKelompok, setNamaKelompok] = useState("");
  const [kelasId, setKelasId] = useState(initialKelas[0]?.id ?? "");
  const [guruId, setGuruId] = useState("");
  const [level, setLevel] = useState<TahsinLevel>(1);

  // Tambah anggota ke kelompok
  const [selectedKelompokId, setSelectedKelompokId] = useState(
    initialKelompok[0]?.id ?? ""
  );
  const [selectedSiswaId, setSelectedSiswaId] = useState("");
  const [searchSiswaAdd, setSearchSiswaAdd] = useState("");

  // Filter Pengguna
  const [searchUser, setSearchUser] = useState("");
  const [filterUserRole, setFilterUserRole] = useState<string>("all");

  // Form Pengumuman
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [tanggalUjian, setTanggalUjian] = useState("");

  const guruList = profileList.filter((p) => p.role === "guru");
  const siswaList = profileList.filter((p) => p.role === "siswa");

  async function handleUpdateKelompok(
    kelompokId: string,
    updates: { guru_id?: string | null; level?: TahsinLevel }
  ) {
    const { error } = await supabase
      .from("kelompok")
      .update(updates)
      .eq("id", kelompokId);
    if (error) return showNotice(`Gagal memperbarui kelompok: ${error.message}`);
    setKelompokList((prev) =>
      prev.map((k) => (k.id === kelompokId ? { ...k, ...updates } : k))
    );
    showNotice("Pengaturan kelompok berhasil diperbarui.");
    router.refresh();
  }

  async function handleMoveAnggota(
    anggotaId: string,
    siswaId: string,
    targetKelompokId: string
  ) {
    if (!targetKelompokId) return;
    const { error: delErr } = await supabase
      .from("anggota_kelompok")
      .delete()
      .eq("id", anggotaId);
    if (delErr) return showNotice(`Gagal memindahkan siswa: ${delErr.message}`);

    const { data, error: insErr } = await supabase
      .from("anggota_kelompok")
      .insert({ kelompok_id: targetKelompokId, siswa_id: siswaId })
      .select()
      .single<AnggotaRow>();
    if (insErr) return showNotice(`Gagal memindahkan siswa: ${insErr.message}`);

    setAnggotaList((prev) => [
      ...prev.filter((a) => a.id !== anggotaId),
      data,
    ]);
    showNotice("Siswa berhasil dipindahkan ke kelompok baru.");
    router.refresh();
  }

  async function handleUpdateRole(userId: string, newRole: UserRole) {
    const { error } = await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", userId);
    if (error) return showNotice(`Gagal mengubah role: ${error.message}`);
    setProfileList((prev) =>
      prev.map((p) => (p.id === userId ? { ...p, role: newRole } : p))
    );
    showNotice("Role pengguna berhasil diperbarui.");
    router.refresh();
  }

  function showNotice(msg: string) {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  }

  async function handleAddKelas(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await supabase
      .from("kelas")
      .insert({ nama_kelas: namaKelas.trim(), tahun_ajaran: tahunAjaran.trim(), semester })
      .select()
      .single<Kelas>();
    if (error) return showNotice(`Gagal menambah kelas: ${error.message}`);
    setKelasList((prev) => [...prev, data]);
    if (!kelasId) setKelasId(data.id);
    setNamaKelas("");
    showNotice("Kelas berhasil ditambahkan.");
    router.refresh();
  }

  async function handleDeleteKelas(id: string) {
    const { error } = await supabase.from("kelas").delete().eq("id", id);
    if (error) return showNotice(`Gagal menghapus kelas: ${error.message}`);
    setKelasList((prev) => prev.filter((k) => k.id !== id));
    showNotice("Kelas dihapus.");
    router.refresh();
  }

  async function handleAddKelompok(e: React.FormEvent) {
    e.preventDefault();
    if (!kelasId) return showNotice("Buat kelas terlebih dahulu.");
    const { data, error } = await supabase
      .from("kelompok")
      .insert({
        nama_kelompok: namaKelompok.trim(),
        kelas_id: kelasId,
        guru_id: guruId || null,
        level,
      })
      .select()
      .single<Kelompok>();
    if (error) return showNotice(`Gagal menambah kelompok: ${error.message}`);
    setKelompokList((prev) => [...prev, data]);
    if (!selectedKelompokId) setSelectedKelompokId(data.id);
    setNamaKelompok("");
    showNotice("Kelompok berhasil ditambahkan.");
    router.refresh();
  }

  async function handleDeleteKelompok(id: string) {
    const { error } = await supabase.from("kelompok").delete().eq("id", id);
    if (error) return showNotice(`Gagal menghapus kelompok: ${error.message}`);
    setKelompokList((prev) => prev.filter((k) => k.id !== id));
    showNotice("Kelompok dihapus.");
    router.refresh();
  }

  async function handleAddAnggota(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedKelompokId || !selectedSiswaId) return;
    const { data, error } = await supabase
      .from("anggota_kelompok")
      .insert({ kelompok_id: selectedKelompokId, siswa_id: selectedSiswaId })
      .select()
      .single<AnggotaRow>();
    if (error) return showNotice(`Gagal menambah siswa: ${error.message}`);
    setAnggotaList((prev) => [...prev, data]);
    setSelectedSiswaId("");
    showNotice("Siswa ditambahkan ke kelompok.");
    router.refresh();
  }

  async function handleRemoveAnggota(id: string) {
    const { error } = await supabase
      .from("anggota_kelompok")
      .delete()
      .eq("id", id);
    if (error) return showNotice(`Gagal mengeluarkan siswa: ${error.message}`);
    setAnggotaList((prev) => prev.filter((a) => a.id !== id));
    showNotice("Siswa dikeluarkan dari kelompok.");
  }

  async function handleAddPengumuman(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await supabase
      .from("pengumuman")
      .insert({
        judul: judul.trim(),
        isi: isi.trim(),
        tanggal_ujian: tanggalUjian || null,
        created_by: adminId,
      })
      .select()
      .single<Pengumuman>();
    if (error) return showNotice(`Gagal membuat pengumuman: ${error.message}`);
    setPengumumanList((prev) => [data, ...prev]);
    setJudul("");
    setIsi("");
    setTanggalUjian("");
    showNotice("Pengumuman berhasil dipublikasikan.");
    router.refresh();
  }

  async function handleDeletePengumuman(id: string) {
    const { error } = await supabase.from("pengumuman").delete().eq("id", id);
    if (error) return showNotice(`Gagal menghapus pengumuman: ${error.message}`);
    setPengumumanList((prev) => prev.filter((p) => p.id !== id));
    showNotice("Pengumuman dihapus.");
  }

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "kelompok", label: "Kelompok & Anggota", icon: <Users className="w-4 h-4" /> },
    { key: "kelas", label: "Kelas", icon: <BookOpen className="w-4 h-4" /> },
    { key: "pengumuman", label: "Pengumuman", icon: <Megaphone className="w-4 h-4" /> },
    { key: "pengguna", label: "Pengguna", icon: <UserPlus className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Total Kelas</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">
              {kelasList.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Total Kelompok</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">
              {kelompokList.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700">
            <Users className="w-5 h-5" />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Guru Tahsin</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">
              {guruList.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700">
            <UserPlus className="w-5 h-5" />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Siswa</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">
              {siswaList.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </div>

      {feedback && (
        <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-sm text-teal-800">
          {feedback}
        </div>
      )}

      {/* Desktop Tabs */}
      <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.key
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

      {/* Mobile Rekap Shortcut */}
      <div className="sm:hidden">
        <Link
          href="/rekap"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50"
        >
          <BarChart3 className="w-4 h-4" />
          <span>Buka Rekap Capaian Belajar</span>
        </Link>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 grid grid-cols-4 px-1 py-1.5">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-lg text-[11px] font-medium ${
              tab === t.key ? "text-teal-700" : "text-slate-500"
            }`}
          >
            {t.icon}
            <span className="truncate max-w-full px-1">
              {t.label.split(" ")[0]}
            </span>
          </button>
        ))}
      </nav>

      {tab === "kelas" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleAddKelas}
            className="rounded-xl bg-white p-5 border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="font-semibold text-slate-900">Tambah Kelas</h2>
            <input
              type="text"
              required
              placeholder="Nama Kelas (misal: 7A)"
              value={namaKelas}
              onChange={(e) => setNamaKelas(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Tahun Ajaran (misal: 2026/2027)"
              value={tahunAjaran}
              onChange={(e) => setTahunAjaran(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value as "Ganjil" | "Genap")}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="Ganjil">Semester Ganjil</option>
              <option value="Genap">Semester Genap</option>
            </select>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <Plus className="w-4 h-4" />
              Simpan Kelas
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {kelasList.length === 0 ? (
              <p className="text-sm text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
                Belum ada data kelas.
              </p>
            ) : (
              kelasList.map((k) => (
                <div
                  key={k.id}
                  className="flex items-center justify-between rounded-xl bg-white p-4 border border-slate-200"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Kelas {k.nama_kelas}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {k.tahun_ajaran} • Semester {k.semester}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteKelas(k.id)}
                    className="p-2 text-slate-400 hover:text-red-600"
                    title="Hapus kelas"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === "kelompok" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddKelompok}
              className="rounded-xl bg-white p-5 border border-slate-200 space-y-3"
            >
              <h2 className="font-semibold text-slate-900">
                Buat Kelompok Tahsin
              </h2>
              <input
                type="text"
                required
                placeholder="Nama Kelompok (misal: Kelompok A)"
                value={namaKelompok}
                onChange={(e) => setNamaKelompok(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <select
                value={kelasId}
                onChange={(e) => setKelasId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">-- Pilih Kelas --</option>
                {kelasList.map((k) => (
                  <option key={k.id} value={k.id}>
                    Kelas {k.nama_kelas} ({k.tahun_ajaran})
                  </option>
                ))}
              </select>
              <select
                value={level}
                onChange={(e) => setLevel(Number(e.target.value) as TahsinLevel)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value={1}>{LEVEL_LABELS[1]}</option>
                <option value={2}>{LEVEL_LABELS[2]}</option>
                <option value={3}>{LEVEL_LABELS[3]}</option>
                <option value={4}>{LEVEL_LABELS[4]}</option>
              </select>
              <select
                value={guruId}
                onChange={(e) => setGuruId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">-- Pilih Guru Pengampu --</option>
                {guruList.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nama_lengkap}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
              >
                <Plus className="w-4 h-4" />
                Simpan Kelompok
              </button>
            </form>

            <form
              onSubmit={handleAddAnggota}
              className="rounded-xl bg-white p-5 border border-slate-200 space-y-3"
            >
              <h2 className="font-semibold text-slate-900">
                Masukkan Siswa ke Kelompok
              </h2>
              <select
                value={selectedKelompokId}
                onChange={(e) => setSelectedKelompokId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">-- Pilih Kelompok --</option>
                {kelompokList.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama_kelompok} — {LEVEL_LABELS[k.level]}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={searchSiswaAdd}
                onChange={(e) => setSearchSiswaAdd(e.target.value)}
                placeholder="Cari nama atau NIS siswa..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <select
                value={selectedSiswaId}
                onChange={(e) => setSelectedSiswaId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">-- Pilih Siswa --</option>
                {siswaList
                  .filter((s) => {
                    const q = searchSiswaAdd.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      s.nama_lengkap.toLowerCase().includes(q) ||
                      (s.nis_nip ?? "").toLowerCase().includes(q)
                    );
                  })
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nama_lengkap} {s.nis_nip ? `(${s.nis_nip})` : ""}
                    </option>
                  ))}
              </select>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
              >
                <UserPlus className="w-4 h-4" />
                Tambahkan Siswa
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kelompokList.map((kel) => {
              const kls = kelasList.find((c) => c.id === kel.kelas_id);
              const members = anggotaList.filter(
                (a) => a.kelompok_id === kel.id
              );

              return (
                <div
                  key={kel.id}
                  className="rounded-xl bg-white p-4 border border-slate-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                          LEVEL_BADGE_CLASSES[kel.level]
                        }`}
                      >
                        {LEVEL_LABELS[kel.level]}
                      </span>
                      <h3 className="font-semibold text-slate-900 mt-1">
                        {kel.nama_kelompok}{" "}
                        {kls ? `• Kelas ${kls.nama_kelas}` : ""}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteKelompok(kel.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600"
                      title="Hapus kelompok"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pengaturan Langsung Guru & Level Kelompok */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Guru Pengampu
                      </label>
                      <select
                        value={kel.guru_id ?? ""}
                        onChange={(e) =>
                          handleUpdateKelompok(kel.id, {
                            guru_id: e.target.value || null,
                          })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                      >
                        <option value="">-- Belum ditentukan --</option>
                        {guruList.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.nama_lengkap}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Level Tahsin
                      </label>
                      <select
                        value={kel.level}
                        onChange={(e) =>
                          handleUpdateKelompok(kel.id, {
                            level: Number(e.target.value) as TahsinLevel,
                          })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                      >
                        <option value={1}>{LEVEL_LABELS[1]}</option>
                        <option value={2}>{LEVEL_LABELS[2]}</option>
                        <option value={3}>{LEVEL_LABELS[3]}</option>
                        <option value={4}>{LEVEL_LABELS[4]}</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-2 space-y-1">
                    <p className="text-xs font-medium text-slate-600">
                      Anggota ({members.length} siswa):
                    </p>
                    {members.length === 0 ? (
                      <p className="text-xs text-slate-400">Belum ada siswa.</p>
                    ) : (
                      <ul className="space-y-1 max-h-60 overflow-y-auto pr-1">
                        {members.map((m) => {
                          const s = profileList.find((p) => p.id === m.siswa_id);
                          return (
                            <li
                              key={m.id}
                              className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50 rounded px-2.5 py-1.5"
                            >
                              <span className="font-medium text-slate-800">
                                {s?.nama_lengkap ?? m.siswa_id}
                              </span>
                              <div className="flex items-center gap-2">
                                <select
                                  value=""
                                  onChange={(e) =>
                                    handleMoveAnggota(
                                      m.id,
                                      m.siswa_id,
                                      e.target.value
                                    )
                                  }
                                  className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] text-slate-600"
                                >
                                  <option value="">Pindah...</option>
                                  {kelompokList
                                    .filter((other) => other.id !== kel.id)
                                    .map((other) => (
                                      <option key={other.id} value={other.id}>
                                        {other.nama_kelompok}
                                      </option>
                                    ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveAnggota(m.id)}
                                  className="text-red-500 hover:underline"
                                >
                                  Keluarkan
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "pengumuman" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleAddPengumuman}
            className="rounded-xl bg-white p-5 border border-slate-200 space-y-3 h-fit"
          >
            <h2 className="font-semibold text-slate-900">Buat Pengumuman</h2>
            <input
              type="text"
              required
              placeholder="Judul Pengumuman"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={4}
              placeholder="Isi pengumuman atau informasi ujian..."
              value={isi}
              onChange={(e) => setIsi(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                Tanggal Ujian (opsional)
              </label>
              <input
                type="date"
                value={tanggalUjian}
                onChange={(e) => setTanggalUjian(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <Plus className="w-4 h-4" />
              Publikasikan
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {pengumumanList.length === 0 ? (
              <p className="text-sm text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
                Belum ada pengumuman.
              </p>
            ) : (
              pengumumanList.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl bg-white p-4 border border-slate-200 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-900">{p.judul}</h3>
                    <p className="text-sm text-slate-600 whitespace-pre-line">
                      {p.isi}
                    </p>
                    {p.tanggal_ujian && (
                      <p className="text-xs font-medium text-teal-700">
                        Tanggal Ujian: {p.tanggal_ujian}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeletePengumuman(p.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === "pengguna" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
              placeholder="Cari nama atau NIS/NIP pengguna..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            />
            <select
              value={filterUserRole}
              onChange={(e) => setFilterUserRole(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              <option value="all">Semua Role ({profileList.length})</option>
              <option value="guru">Guru ({guruList.length})</option>
              <option value="siswa">Siswa ({siswaList.length})</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Nama Lengkap</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">NIS / NIP</th>
                  <th className="px-4 py-3">No. HP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {profileList
                  .filter((p) => {
                    const matchRole =
                      filterUserRole === "all" || p.role === filterUserRole;
                    const q = searchUser.trim().toLowerCase();
                    const matchQuery =
                      !q ||
                      p.nama_lengkap.toLowerCase().includes(q) ||
                      (p.nis_nip ?? "").toLowerCase().includes(q);
                    return matchRole && matchQuery;
                  })
                  .map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {p.nama_lengkap}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={p.role}
                          disabled={p.id === adminId}
                          onChange={(e) =>
                            handleUpdateRole(p.id, e.target.value as UserRole)
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium capitalize disabled:opacity-60"
                        >
                          <option value="siswa">siswa</option>
                          <option value="guru">guru</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {p.nis_nip ?? "-"}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {p.no_hp ?? "-"}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
