-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- agar siswa yang login bisa melihat nama guru pengampunya di halaman /siswa

drop policy if exists "User login dapat melihat profil guru" on public.profiles;

create policy "User login dapat melihat profil guru"
  on public.profiles for select
  using (role = 'guru' and auth.role() = 'authenticated');
