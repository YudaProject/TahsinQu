export type UserRole = "admin" | "guru" | "siswa";

export type TahsinLevel = 1 | 2 | 3 | 4;

export const LEVEL_LABELS: Record<TahsinLevel, string> = {
  1: "Level 1: Tahsin 1",
  2: "Level 2: Tahsin 2",
  3: "Level 3: Talaqqi",
  4: "Level 4: Tahfidz",
};

export const LEVEL_BADGE_CLASSES: Record<TahsinLevel, string> = {
  1: "bg-teal-50 text-teal-700 border-teal-200",
  2: "bg-sky-50 text-sky-700 border-sky-200",
  3: "bg-indigo-50 text-indigo-700 border-indigo-200",
  4: "bg-amber-50 text-amber-800 border-amber-200",
};

export interface Profile {
  id: string;
  nama_lengkap: string;
  role: UserRole;
  nis_nip: string | null;
  no_hp: string | null;
  created_at: string;
}

export interface Kelas {
  id: string;
  nama_kelas: string;
  tahun_ajaran: string;
  semester: "Ganjil" | "Genap";
  created_at: string;
}

export interface Kelompok {
  id: string;
  nama_kelompok: string;
  kelas_id: string;
  guru_id: string | null;
  level: TahsinLevel;
  created_at: string;
}

export interface Pertemuan {
  id: string;
  kelompok_id: string;
  guru_id: string | null;
  tanggal: string;
  catatan_pertemuan: string | null;
  created_at: string;
}

export interface PencatatanSiswa {
  id: string;
  pertemuan_id: string;
  siswa_id: string;
  kehadiran: "Hadir" | "Izin" | "Sakit" | "Alpa";
  jenis_setoran: "Ziyadah" | "Murojaah" | null;
  jilid_atau_surat: string | null;
  halaman_atau_ayat: string | null;
  nilai_bacaan: string | null;
  status: "Lanjut" | "Ulang" | null;
  catatan: string | null;
  created_at: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  isi: string;
  tanggal_ujian: string | null;
  created_by: string | null;
  created_at: string;
}

export type JenisUjian = "SLM" | "PTS" | "PAS" | "Kenaikan Jilid";
export type StatusUjian = "Belum Ujian" | "Lulus" | "Mengulang";

export interface NilaiUjian {
  id: string;
  kelompok_id: string;
  siswa_id: string;
  guru_id: string | null;
  jenis_ujian: JenisUjian;
  materi_ujian: string | null;
  nilai: number | null;
  status: StatusUjian;
  tanggal_ujian: string | null;
  catatan: string | null;
  updated_at: string;
}
