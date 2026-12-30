-- Skema Database TahsinQu (SMPIT Al Banna)
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor

-- 1. Tabel Profiles (terhubung dengan Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama_lengkap text not null,
  role text not null check (role in ('admin', 'guru', 'siswa')),
  nis_nip text,
  no_hp text,
  created_at timestamptz not null default now()
);

-- 2. Tabel Kelas
create table if not exists public.kelas (
  id uuid primary key default gen_random_uuid(),
  nama_kelas text not null,
  tahun_ajaran text not null,
  semester text not null check (semester in ('Ganjil', 'Genap')),
  created_at timestamptz not null default now()
);

-- 3. Tabel Kelompok Tahsin
-- Level: 1 = Tahsin 1, 2 = Tahsin 2, 3 = Talaqqi, 4 = Tahfidz
create table if not exists public.kelompok (
  id uuid primary key default gen_random_uuid(),
  nama_kelompok text not null,
  kelas_id uuid not null references public.kelas(id) on delete cascade,
  guru_id uuid references public.profiles(id) on delete set null,
  level smallint not null check (level in (1, 2, 3, 4)),
  created_at timestamptz not null default now()
);

-- 4. Tabel Anggota Kelompok
create table if not exists public.anggota_kelompok (
  id uuid primary key default gen_random_uuid(),
  kelompok_id uuid not null references public.kelompok(id) on delete cascade,
  siswa_id uuid not null references public.profiles(id) on delete cascade,
  unique (kelompok_id, siswa_id)
);

-- 5. Tabel Pertemuan
create table if not exists public.pertemuan (
  id uuid primary key default gen_random_uuid(),
  kelompok_id uuid not null references public.kelompok(id) on delete cascade,
  guru_id uuid references public.profiles(id) on delete set null,
  tanggal date not null default current_date,
  catatan_pertemuan text,
  created_at timestamptz not null default now()
);

-- 6. Tabel Pencatatan Siswa per Pertemuan
create table if not exists public.pencatatan_siswa (
  id uuid primary key default gen_random_uuid(),
  pertemuan_id uuid not null references public.pertemuan(id) on delete cascade,
  siswa_id uuid not null references public.profiles(id) on delete cascade,
  kehadiran text not null check (kehadiran in ('Hadir', 'Izin', 'Sakit', 'Alpa')),
  jenis_setoran text check (jenis_setoran in ('Ziyadah', 'Murojaah')),
  jilid_atau_surat text,
  halaman_atau_ayat text,
  nilai_bacaan text,
  status text check (status in ('Lanjut', 'Ulang')),
  catatan text,
  created_at timestamptz not null default now(),
  unique (pertemuan_id, siswa_id)
);

-- 7. Tabel Pengumuman
create table if not exists public.pengumuman (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  isi text not null,
  tanggal_ujian date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Helper function untuk mengambil role user yang sedang login
create or replace function public.get_my_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Aktifkan Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.kelas enable row level security;
alter table public.kelompok enable row level security;
alter table public.anggota_kelompok enable row level security;
alter table public.pertemuan enable row level security;
alter table public.pencatatan_siswa enable row level security;
alter table public.pengumuman enable row level security;

-- Policy: Profiles
create policy "User melihat profil sendiri atau admin/guru melihat semua"
  on public.profiles for select
  using (auth.uid() = id or public.get_my_role() in ('admin', 'guru'));

create policy "User login dapat melihat profil guru"
  on public.profiles for select
  using (role = 'guru' and auth.role() = 'authenticated');

create policy "Admin kelola semua profil"
  on public.profiles for all
  using (public.get_my_role() = 'admin');

-- Policy: Kelas & Kelompok (dibaca semua user login, dikelola admin)
create policy "User login dapat membaca kelas"
  on public.kelas for select
  using (auth.role() = 'authenticated');

create policy "Admin kelola kelas"
  on public.kelas for all
  using (public.get_my_role() = 'admin');

create policy "User login dapat membaca kelompok"
  on public.kelompok for select
  using (auth.role() = 'authenticated');

create policy "Admin kelola kelompok"
  on public.kelompok for all
  using (public.get_my_role() = 'admin');

create policy "User login dapat membaca anggota kelompok"
  on public.anggota_kelompok for select
  using (auth.role() = 'authenticated');

create policy "Admin kelola anggota kelompok"
  on public.anggota_kelompok for all
  using (public.get_my_role() = 'admin');

-- Policy: Pertemuan & Pencatatan Siswa
create policy "Admin dan guru dapat membaca dan mengelola pertemuan"
  on public.pertemuan for all
  using (public.get_my_role() in ('admin', 'guru'));

create policy "Siswa dapat melihat pertemuan kelompoknya"
  on public.pertemuan for select
  using (
    exists (
      select 1 from public.anggota_kelompok ak
      where ak.kelompok_id = pertemuan.kelompok_id
        and ak.siswa_id = auth.uid()
    )
  );

create policy "Admin dan guru dapat mengelola pencatatan siswa"
  on public.pencatatan_siswa for all
  using (public.get_my_role() in ('admin', 'guru'));

create policy "Siswa hanya dapat melihat pencatatan miliknya"
  on public.pencatatan_siswa for select
  using (siswa_id = auth.uid());

-- Policy: Pengumuman
create policy "Semua user login dapat membaca pengumuman"
  on public.pengumuman for select
  using (auth.role() = 'authenticated');

create policy "Admin kelola pengumuman"
  on public.pengumuman for all
  using (public.get_my_role() = 'admin');
