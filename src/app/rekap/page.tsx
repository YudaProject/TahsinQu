import { getCurrentUserProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DashboardHeader } from "@/components/DashboardHeader";
import { RekapClient, type RekapRow } from "@/components/rekap/RekapClient";
import type { Kelas, Kelompok } from "@/types/database";

export const instant = false;

export default async function RekapPage() {
  const { profile } = await getCurrentUserProfile(["admin", "guru"]);
  const supabase = await createClient();

  let kelompokQuery = supabase
    .from("kelompok")
    .select("*")
    .order("nama_kelompok");

  if (profile!.role === "guru") {
    kelompokQuery = kelompokQuery.eq("guru_id", profile!.id);
  }

  const [{ data: kelompokList }, { data: kelasList }] = await Promise.all([
    kelompokQuery,
    supabase.from("kelas").select("*"),
  ]);

  const kelompokIds = ((kelompokList as Kelompok[]) ?? []).map((k) => k.id);

  const { data: rows } =
    kelompokIds.length > 0
      ? await supabase
          .from("pencatatan_siswa")
          .select(
            "id, kehadiran, jenis_setoran, jilid_atau_surat, halaman_atau_ayat, nilai_bacaan, status, catatan, created_at, siswa:siswa_id(id, nama_lengkap, nis_nip), pertemuan:pertemuan_id!inner(id, tanggal, kelompok_id)"
          )
          .in("pertemuan.kelompok_id", kelompokIds)
          .order("created_at", { ascending: false })
          .limit(300)
      : { data: [] };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DashboardHeader
        namaLengkap={profile!.nama_lengkap}
        role={profile!.role}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <RekapClient
          kelompokList={(kelompokList as Kelompok[]) ?? []}
          kelasList={(kelasList as Kelas[]) ?? []}
          rows={(rows as unknown as RekapRow[]) ?? []}
        />
      </main>
    </div>
  );
}
