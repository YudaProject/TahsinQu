"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

interface DashboardHeaderProps {
  namaLengkap: string;
  role: UserRole;
}

const ROLE_BADGE: Record<UserRole, string> = {
  admin: "Admin",
  guru: "Guru Tahsin",
  siswa: "Siswa",
};

export function DashboardHeader({ namaLengkap, role }: DashboardHeaderProps) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Image
            src="/logo.png"
            alt="Logo TahsinQu"
            width={36}
            height={36}
            className="rounded-lg object-contain border border-slate-200 p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-teal-800 text-base sm:text-lg truncate">
                TahsinQu
              </span>
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700 border border-teal-200 shrink-0">
                {ROLE_BADGE[role]}
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate">{namaLengkap}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </header>
  );
}
