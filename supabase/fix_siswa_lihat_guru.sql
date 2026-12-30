-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- 1. Mengizinkan siswa melihat nama guru pengampunya
drop policy if exists "User login dapat melihat profil guru" on public.profiles;

create policy "User login dapat melihat profil guru"
  on public.profiles for select
  using (role = 'guru' and auth.role() = 'authenticated');

-- 2. Mengisi guru_id untuk kelompok Bu Alin (7AKB, 7BKB, 7CKB) & Bu Ghofta (8AKB, 8BKB, 8CKB)
update public.kelompok
set guru_id = (select id from auth.users where email = 'tina@albanna.sch.id' limit 1)
where nama_kelompok in ('Tahsin 7AKB', 'Tahsin 7BKB', 'Tahsin 7CKB');

update public.kelompok
set guru_id = (select id from auth.users where email = 'ghofta@albanna.sch.id' limit 1)
where nama_kelompok in ('Tahsin 8AKB', 'Tahsin 8BKB', 'Tahsin 8CKB');
