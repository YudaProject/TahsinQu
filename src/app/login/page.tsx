"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, GraduationCap, KeyRound, Loader2, ShieldCheck, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const INTERNAL_USERS = [
  {
    id: "yuda",
    label: "Pak Yuda",
    roleLabel: "Guru",
    email: "yuda@albanna.sch.id",
  },
  {
    id: "ghofta",
    label: "Bu Ghofta",
    roleLabel: "Guru",
    email: "ghofta@albanna.sch.id",
  },
  {
    id: "alin",
    label: "Bu Alin",
    roleLabel: "Guru",
    email: "tina@albanna.sch.id",
  },
  {
    id: "admin",
    label: "Admin",
    roleLabel: "Admin",
    email: "admin@albanna.sch.id",
  },
] as const;

export default function LoginPage() {
  const [mode, setMode] = useState<"staff" | "siswa">("staff");
  const [selectedStaffId, setSelectedStaffId] = useState<string>("yuda");
  const [siswaNis, setSiswaNis] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedStaff =
    INTERNAL_USERS.find((u) => u.id === selectedStaffId) ?? INTERNAL_USERS[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const resolvedEmail =
        mode === "siswa"
          ? `nis.${siswaNis.trim()}@siswa.albanna.sch.id`
          : (selectedStaff.email as string);

      const resolvedPassword =
        mode === "siswa" ? "TahsinSiswa2026!" : pin;

      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password: resolvedPassword,
      });

      if (error) {
        setErrorMsg(
          mode === "siswa"
            ? "NIS tidak ditemukan. Pastikan NIS sesuai Data Induk."
            : "PIN atau kata sandi salah. Silakan coba lagi."
        );
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setErrorMsg(
        "Gagal terhubung ke server. Pastikan konfigurasi Supabase sudah benar."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10 bg-gradient-to-b from-teal-50/60 via-slate-50 to-slate-100">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-lg shadow-slate-200/60 space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Image
            src="/logo.png"
            alt="Logo Tahsin SMPIT Al Banna"
            width={64}
            height={64}
            className="rounded-2xl object-contain border border-slate-200 p-1 bg-white shadow-sm"
            priority
          />
          <h1 className="text-2xl font-bold text-teal-800 pt-1">
            Masuk TahsinQu
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            SMPIT Al Banna • Metode Ilman Wa Ruuhan
          </p>
        </div>

        {/* Mode Switcher: Guru/Admin vs Siswa */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("staff");
              setErrorMsg(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors ${
              mode === "staff"
                ? "bg-white text-teal-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Guru &amp; Admin</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("siswa");
              setErrorMsg(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors ${
              mode === "siswa"
                ? "bg-white text-teal-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Siswa</span>
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "staff" ? (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Pilih Nama Anda
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {INTERNAL_USERS.map((u) => {
                  const active = u.id === selectedStaffId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setSelectedStaffId(u.id);
                        setErrorMsg(null);
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? "border-teal-600 bg-teal-50/80 ring-2 ring-teal-600/20"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900">
                        {u.label}
                      </div>
                      <div
                        className={`text-[11px] font-medium ${
                          active ? "text-teal-700" : "text-slate-500"
                        }`}
                      >
                        {u.roleLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <label
                htmlFor="siswa-nis"
                className="block text-sm font-medium text-slate-700"
              >
                NIS Siswa
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="siswa-nis"
                  type="text"
                  inputMode="numeric"
                  required
                  value={siswaNis}
                  onChange={(e) => setSiswaNis(e.target.value)}
                  placeholder="Masukkan NIS (misal: 0512)"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
            </div>
          )}

          {mode === "staff" && (
            <div className="space-y-1.5">
              <label
                htmlFor="pin"
                className="block text-sm font-medium text-slate-700"
              >
                PIN untuk {selectedStaff.label}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Masukkan PIN"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Tampilkan atau sembunyikan PIN"
                >
                  {showPin ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? "Memproses..." : "Masuk"}</span>
          </button>
        </form>

        <div className="text-center pt-1">
          <Link
            href="/"
            className="text-xs text-slate-500 hover:text-teal-700 transition-colors"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
