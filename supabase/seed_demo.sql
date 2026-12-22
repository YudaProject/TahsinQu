-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- untuk membuat 5 akun siswa demo, 1 kelas (7A), 1 kelompok Level 1 (guru: Pak Yuda),
-- dan langsung memasukkan 5 siswa tersebut ke kelompok Pak Yuda.
-- Password default semua akun demo: TahsinQu2026!

create extension if not exists pgcrypto;

do $$
declare
  rec record;
  new_uid uuid;
  v_kelas_id uuid;
  v_guru_yuda_id uuid;
  v_kelompok_id uuid;
begin
  -- 1. Buat 5 akun siswa demo
  for rec in
    select * from (values
      ('siswa1@albanna.sch.id', 'Ahmad Fauzan', '2026001'),
      ('siswa2@albanna.sch.id', 'Aisyah Zahra', '2026002'),
      ('siswa3@albanna.sch.id', 'Muhammad Rizki', '2026003'),
      ('siswa4@albanna.sch.id', 'Fatimah Az-Zahra', '2026004'),
      ('siswa5@albanna.sch.id', 'Umar Faruq', '2026005')
    ) as t(email, nama_lengkap, nis_nip)
  loop
    select id into new_uid from auth.users where email = rec.email;

    if new_uid is null then
      new_uid := gen_random_uuid();

      insert into auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
      ) values (
        '00000000-0000-0000-0000-000000000000',
        new_uid,
        'authenticated',
        'authenticated',
        rec.email,
        crypt('TahsinQu2026!', gen_salt('bf')),
        now(),
        '{"provider":"email","providers":["email"]}'::jsonb,
        '{}'::jsonb,
        now(),
        now(),
        '',
        '',
        '',
        ''
      );

      insert into auth.identities (
        id,
        user_id,
        identity_data,
        provider,
        provider_id,
        last_sign_in_at,
        created_at,
        updated_at
      ) values (
        gen_random_uuid(),
        new_uid,
        jsonb_build_object('sub', new_uid::text, 'email', rec.email),
        'email',
        new_uid::text,
        now(),
        now(),
        now()
      );
    end if;

    insert into public.profiles (id, nama_lengkap, role, nis_nip)
    values (new_uid, rec.nama_lengkap, 'siswa', rec.nis_nip)
    on conflict (id) do update
      set nama_lengkap = excluded.nama_lengkap,
          role = excluded.role,
          nis_nip = excluded.nis_nip;
  end loop;

  -- 2. Buat kelas demo 7A jika belum ada
  select id into v_kelas_id from public.kelas where nama_kelas = '7A' limit 1;
  if v_kelas_id is null then
    insert into public.kelas (nama_kelas, tahun_ajaran, semester)
    values ('7A', '2026/2027', 'Ganjil')
    returning id into v_kelas_id;
  end if;

  -- 3. Ambil ID Pak Yuda (prioritaskan yudaprastiya6@gmail.com jika sudah pernah login Google, lalu pastikan rolenya 'guru')
  select id into v_guru_yuda_id from auth.users where email = 'yudaprastiya6@gmail.com' limit 1;
  if v_guru_yuda_id is not null then
    insert into public.profiles (id, nama_lengkap, role)
    values (v_guru_yuda_id, 'Yuda Prastiya, S.Pd., Gr.', 'guru')
    on conflict (id) do update
      set role = 'guru',
          nama_lengkap = excluded.nama_lengkap;
  else
    select id into v_guru_yuda_id from auth.users where email = 'yuda@albanna.sch.id' limit 1;
  end if;

  -- 4. Buat atau perbarui kelompok demo Level 1 untuk Pak Yuda
  select id into v_kelompok_id
  from public.kelompok
  where nama_kelompok = 'Kelompok Tahsin 1A' and kelas_id = v_kelas_id
  limit 1;

  if v_kelompok_id is null then
    insert into public.kelompok (nama_kelompok, kelas_id, guru_id, level)
    values ('Kelompok Tahsin 1A', v_kelas_id, v_guru_yuda_id, 1)
    returning id into v_kelompok_id;
  else
    update public.kelompok
    set guru_id = v_guru_yuda_id
    where id = v_kelompok_id;
  end if;

  -- 5. Masukkan 5 siswa demo ke kelompok tersebut
  insert into public.anggota_kelompok (kelompok_id, siswa_id)
  select v_kelompok_id, p.id
  from public.profiles p
  join auth.users u on u.id = p.id
  where u.email in (
    'siswa1@albanna.sch.id',
    'siswa2@albanna.sch.id',
    'siswa3@albanna.sch.id',
    'siswa4@albanna.sch.id',
    'siswa5@albanna.sch.id'
  )
  on conflict (kelompok_id, siswa_id) do nothing;
end $$;
