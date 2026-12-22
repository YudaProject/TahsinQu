import { getCurrentUserProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AdminClient } from "@/components/admin/AdminClient";
import type { Kelas, Kelompok, Pengumuman, Profile } from "@/types/database";

export const instant = false;

export default async function AdminPage() {
  const { profile } = await getCurrentUserProfile(["admin"]);
  const supabase = await createClient();

  const [
    { data: kelasList },
    { data: kelompokList },
    { data: anggotaList },
    { data: profilesList },
    { data: pengumumanList },
  ] = await Promise.all([
    supabase.from("kelas").select("*").order("nama_kelas"),
    supabase.from("kelompok").select("*").order("nama_kelompok"),
    supabase.from("anggota_kelompok").select("*"),
    supabase.from("profiles").select("*").order("nama_lengkap"),
    supabase
      .from("pengumuman")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DashboardHeader
        namaLengkap={profile!.nama_lengkap}
        role={profile!.role}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AdminClient
          adminId={profile!.id}
          initialKelas={(kelasList as Kelas[]) ?? []}
          initialKelompok={(kelompokList as Kelompok[]) ?? []}
          initialAnggota={
            (anggotaList as { id: string; kelompok_id: string; siswa_id: string }[]) ??
            []
          }
          profiles={(profilesList as Profile[]) ?? []}
          initialPengumuman={(pengumumanList as Pengumuman[]) ?? []}
        />
      </main>
    </div>
  );
}
