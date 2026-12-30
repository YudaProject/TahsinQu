-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- Membersihkan akun guru ganda & 'Bu Alin', menyisakan tepat 3 Guru resmi:
-- 1. Yuda Prastiya, S.Pd., Gr. (yuda@albanna.sch.id)
-- 2. Ghofta Shafa Mumtaz, SE. (ghofta@albanna.sch.id)
-- 3. Tina Malinda., S.Pd. (tina@albanna.sch.id)

do $$
declare
  v_yuda_id uuid;
  v_ghofta_id uuid;
  v_tina_id uuid;
begin
  select id into v_yuda_id from auth.users where email = 'yuda@albanna.sch.id' order by created_at asc limit 1;
  select id into v_ghofta_id from auth.users where email = 'ghofta@albanna.sch.id' order by created_at asc limit 1;
  select id into v_tina_id from auth.users where email = 'tina@albanna.sch.id' order by created_at asc limit 1;

  -- Pastikan nama lengkap ke-3 guru resmi sudah benar
  if v_yuda_id is not null then
    update public.profiles set nama_lengkap = 'Yuda Prastiya, S.Pd., Gr.', role = 'guru' where id = v_yuda_id;
  end if;
  if v_ghofta_id is not null then
    update public.profiles set nama_lengkap = 'Ghofta Shafa Mumtaz, SE.', role = 'guru' where id = v_ghofta_id;
  end if;
  if v_tina_id is not null then
    update public.profiles set nama_lengkap = 'Tina Malinda., S.Pd.', role = 'guru' where id = v_tina_id;
  end if;

  -- Pindahkan riwayat pertemuan & ujian dari akun guru duplikat ke 3 akun resmi
  update public.pertemuan
  set guru_id = v_yuda_id
  where guru_id in (
    select id from public.profiles where role = 'guru' and id <> v_yuda_id and nama_lengkap ilike '%yuda%'
  );

  update public.pertemuan
  set guru_id = v_ghofta_id
  where guru_id in (
    select id from public.profiles where role = 'guru' and id <> v_ghofta_id and nama_lengkap ilike '%ghofta%'
  );

  update public.pertemuan
  set guru_id = v_tina_id
  where guru_id in (
    select id from public.profiles where role = 'guru' and id <> v_tina_id and (nama_lengkap ilike '%tina%' or nama_lengkap ilike '%alin%')
  );

  -- Pastikan 12 kelompok terhubung ke 3 guru resmi
  update public.kelompok
  set guru_id = v_yuda_id
  where nama_kelompok in ('Tahsin 7AKA', 'Tahsin 7BKA', 'Tahsin 7CKA', 'Tahsin 8AKA', 'Tahsin 8BKA', 'Tahsin 8CKA');

  update public.kelompok
  set guru_id = v_tina_id
  where nama_kelompok in ('Tahsin 7AKB', 'Tahsin 7BKB', 'Tahsin 7CKB');

  update public.kelompok
  set guru_id = v_ghofta_id
  where nama_kelompok in ('Tahsin 8AKB', 'Tahsin 8BKB', 'Tahsin 8CKB');

  -- Hapus seluruh akun guru duplikat dan 'Bu Alin' selain 3 akun resmi di atas
  delete from auth.users
  where id in (
    select id from public.profiles
    where role = 'guru'
      and id not in (v_yuda_id, v_ghofta_id, v_tina_id)
  );
end $$;

-- Cek hasil akhir jumlah pengguna per role (harus guru = 3)
select role, count(*) as jumlah from public.profiles group by role order by role;
