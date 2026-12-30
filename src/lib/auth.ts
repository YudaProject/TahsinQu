import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types/database";

const PREVIEW_PROFILES: Record<UserRole, Profile> = {
  admin: {
    id: "00000000-0000-0000-0000-000000000001",
    nama_lengkap: "Admin Tahsin (Mode Preview)",
    role: "admin",
    nis_nip: null,
    no_hp: null,
    created_at: "",
  },
  guru: {
    id: "00000000-0000-0000-0000-000000000002",
    nama_lengkap: "Yuda Prastiya, S.Pd., Gr. (Preview)",
    role: "guru",
    nis_nip: null,
    no_hp: null,
    created_at: "",
  },
  siswa: {
    id: "00000000-0000-0000-0000-000000000003",
    nama_lengkap: "Siswa Tahsin (Mode Preview)",
    role: "siswa",
    nis_nip: null,
    no_hp: null,
    created_at: "",
  },
};

export async function getCurrentUserProfile(allowedRoles?: UserRole[]) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Mode sementara tanpa login: langsung masuk ke dashboard sesuai rute
  if (!user) {
    const fallbackRole: UserRole = allowedRoles?.[0] ?? "guru";
    return {
      user: { id: PREVIEW_PROFILES[fallbackRole].id, email: "preview@albanna.sch.id" },
      profile: PREVIEW_PROFILES[fallbackRole],
      isPreview: true,
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (!profile) {
    return { user, profile: null, isPreview: false };
  }

  if (allowedRoles && !allowedRoles.includes(profile.role)) {
    redirect(`/${profile.role}`);
  }

  return { user, profile, isPreview: false };
}
