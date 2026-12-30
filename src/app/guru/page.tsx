import { getCurrentUserProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DashboardHeader } from "@/components/DashboardHeader";
import { GuruClient } from "@/components/guru/GuruClient";
import type {
  Kelas,
  Kelompok,
  NilaiUjian,
  PencatatanSiswa,
  Pengumuman,
  Pertemuan,
  Profile,
} from "@/types/database";

export const instant = false;

export default async function GuruPage() {
  const { profile, isPreview } = await getCurrentUserProfile(["guru"]);
  const supabase = await createClient();

  let kelompokQuery = supabase
    .from("kelompok")
    .select("*")
    .order("nama_kelompok");

  if (!isPreview) {
    kelompokQuery = kelompokQuery.eq("guru_id", profile!.id);
  }

  const { data: kelompokList } = await kelompokQuery;

  const kelompokIds = ((kelompokList as Kelompok[]) ?? []).map((k) => k.id);

  const [
    { data: kelasList },
    { data: anggotaList },
    { data: pertemuanList },
    { data: pengumumanList },
  ] = await Promise.all([
    supabase.from("kelas").select("*"),
    kelompokIds.length > 0
      ? supabase
          .from("anggota_kelompok")
          .select("kelompok_id, siswa_id, profiles:siswa_id(id, nama_lengkap, nis_nip)")
          .in("kelompok_id", kelompokIds)
      : Promise.resolve({ data: [] }),
    kelompokIds.length > 0
      ? supabase
          .from("pertemuan")
          .select("*")
          .in("kelompok_id", kelompokIds)
          .order("tanggal", { ascending: false })
          .limit(30)
      : Promise.resolve({ data: [] }),
    supabase
      .from("pengumuman")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const pertemuanIds = ((pertemuanList as Pertemuan[]) ?? []).map((p) => p.id);

  const [{ data: pencatatanList }, { data: ujianList }] = await Promise.all([
    pertemuanIds.length > 0
      ? supabase
          .from("pencatatan_siswa")
          .select("*")
          .in("pertemuan_id", pertemuanIds)
      : Promise.resolve({ data: [] }),
    kelompokIds.length > 0
      ? supabase
          .from("nilai_ujian")
          .select("*")
          .in("kelompok_id", kelompokIds)
      : Promise.resolve({ data: [] }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DashboardHeader
        namaLengkap={profile!.nama_lengkap}
        role={profile!.role}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <GuruClient
          guruId={profile!.id}
          kelompokList={(kelompokList as Kelompok[]) ?? []}
          kelasList={(kelasList as Kelas[]) ?? []}
          anggotaList={
            (anggotaList as unknown as {
              kelompok_id: string;
              siswa_id: string;
              profiles: Pick<Profile, "id" | "nama_lengkap" | "nis_nip"> | null;
            }[]) ?? []
          }
          initialPertemuan={(pertemuanList as Pertemuan[]) ?? []}
          initialPencatatan={(pencatatanList as PencatatanSiswa[]) ?? []}
          initialUjian={(ujianList as NilaiUjian[]) ?? []}
          pengumumanList={(pengumumanList as Pengumuman[]) ?? []}
        />
      </main>
    </div>
  );
}
