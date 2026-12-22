-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- untuk mengaktifkan penyimpanan Nilai Ujian (SLM, PTS, PAS, Kenaikan Jilid) per siswa

create table if not exists public.nilai_ujian (
  id uuid primary key default gen_random_uuid(),
  kelompok_id uuid not null references public.kelompok(id) on delete cascade,
  siswa_id uuid not null references public.profiles(id) on delete cascade,
  guru_id uuid references public.profiles(id) on delete set null,
  jenis_ujian text not null check (jenis_ujian in ('SLM', 'PTS', 'PAS', 'Kenaikan Jilid')),
  materi_ujian text,
  nilai integer check (nilai >= 0 and nilai <= 100),
  status text not null default 'Belum Ujian' check (status in ('Belum Ujian', 'Lulus', 'Mengulang')),
  tanggal_ujian date,
  catatan text,
  updated_at timestamptz not null default now(),
  unique (kelompok_id, siswa_id, jenis_ujian)
);

alter table public.nilai_ujian enable row level security;

create policy "Admin dan guru dapat mengelola nilai ujian"
  on public.nilai_ujian for all
  using (public.get_my_role() in ('admin', 'guru'));

create policy "Siswa hanya dapat melihat nilai ujian miliknya"
  on public.nilai_ujian for select
  using (siswa_id = auth.uid());
