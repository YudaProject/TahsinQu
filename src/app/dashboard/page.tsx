import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserProfile } from "@/lib/auth";

export const instant = false;

export default async function DashboardRouterPage() {
  const { user, profile } = await getCurrentUserProfile();

  if (!profile) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl bg-white p-6 border border-slate-200 shadow-sm space-y-3 text-center">
          <h1 className="text-lg font-bold text-slate-900">
            Profil Belum Terdaftar
          </h1>
          <p className="text-sm text-slate-600">
            Akun Anda (<span className="font-mono text-xs">{user.email}</span>)
            sudah login, tetapi belum memiliki data di tabel{" "}
            <code className="bg-slate-100 px-1 rounded">profiles</code>{" "}
            Supabase. Hubungi Admin untuk melengkapi role Anda.
          </p>
          <p className="text-xs text-slate-500">
            User ID: <span className="font-mono">{user.id}</span>
          </p>
          <Link
            href="/login"
            className="inline-block rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Kembali ke Login
          </Link>
        </div>
      </main>
    );
  }

  redirect(`/${profile.role}`);
}
