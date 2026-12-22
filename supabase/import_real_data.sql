-- Script Import Data Riil (Sheet Data7 & Data8) + Hapus Data Dummy
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- Password default untuk akun baru (Bu Alin & siswa): TahsinQu2026!

create extension if not exists pgcrypto;

do $$
declare
  v_yuda_id uuid;
  v_ghofta_id uuid;
  v_alin_id uuid;
  v_kelas_id uuid;
  v_kelompok_id uuid;
  v_siswa_id uuid;
  rec record;
  v_email text;
begin
  -- =========================================================
  -- 1. HAPUS DATA DUMMY
  -- =========================================================
  delete from public.kelompok where nama_kelompok = 'Kelompok Tahsin 1A';
  delete from auth.users where email in (
    'siswa1@albanna.sch.id',
    'siswa2@albanna.sch.id',
    'siswa3@albanna.sch.id',
    'siswa4@albanna.sch.id',
    'siswa5@albanna.sch.id'
  );

  -- =========================================================
  -- 2. AMBIL ID GURU (Pak Yuda, Bu Ghofta, Bu Alin / Tina Malinda)
  -- =========================================================
  select id into v_yuda_id from auth.users where email = 'yudaprastiya6@gmail.com' limit 1;
  if v_yuda_id is null then
    select id into v_yuda_id from auth.users where email = 'yuda@albanna.sch.id' limit 1;
  end if;

  select id into v_ghofta_id from auth.users where email = 'ghofta@albanna.sch.id' limit 1;
  select id into v_alin_id from auth.users where email = 'tina@albanna.sch.id' limit 1;

  -- =========================================================
  -- 3. BUAT KELAS (7A, 7B, 7C, 8A, 8B, 8C)
  -- =========================================================
  for rec in
    select * from (values ('7A'), ('7B'), ('7C'), ('8A'), ('8B'), ('8C')) as t(nama_kelas)
  loop
    if not exists (select 1 from public.kelas where nama_kelas = rec.nama_kelas) then
      insert into public.kelas (nama_kelas, tahun_ajaran, semester)
      values (rec.nama_kelas, '2026/2027', 'Ganjil');
    end if;
  end loop;

  -- =========================================================
  -- 4. BUAT KELOMPOK (12 Kelompok dari Data7 & Data8)
  -- =========================================================
  for rec in
    select * from (values
      ('Tahsin 7AKA', '7A', v_yuda_id, 1),
      ('Tahsin 7AKB', '7A', v_alin_id, 1),
      ('Tahsin 7BKA', '7B', v_yuda_id, 1),
      ('Tahsin 7BKB', '7B', v_alin_id, 1),
      ('Tahsin 7CKA', '7C', v_yuda_id, 1),
      ('Tahsin 7CKB', '7C', v_alin_id, 1),
      ('Tahsin 8AKA', '8A', v_yuda_id, 2),
      ('Tahsin 8AKB', '8A', v_ghofta_id, 2),
      ('Tahsin 8BKA', '8B', v_yuda_id, 2),
      ('Tahsin 8BKB', '8B', v_ghofta_id, 1),
      ('Tahsin 8CKA', '8C', v_yuda_id, 2),
      ('Tahsin 8CKB', '8C', v_ghofta_id, 2)
    ) as t(nama_kelompok, nama_kelas, guru_id, lvl)
  loop
    select id into v_kelas_id from public.kelas where nama_kelas = rec.nama_kelas limit 1;
    select id into v_kelompok_id from public.kelompok
      where nama_kelompok = rec.nama_kelompok and kelas_id = v_kelas_id limit 1;

    if v_kelompok_id is null then
      insert into public.kelompok (nama_kelompok, kelas_id, guru_id, level)
      values (rec.nama_kelompok, v_kelas_id, rec.guru_id, rec.lvl);
    else
      update public.kelompok
      set guru_id = rec.guru_id, level = rec.lvl
      where id = v_kelompok_id;
    end if;
  end loop;

  -- =========================================================
  -- 5. IMPORT 122 SISWA RIIL (Data7 & Data8)
  -- =========================================================
  for rec in
    select row_number() over () as idx, * from (values
      -- Data7 (57 siswa)
      ('Al Rais Aditya Sutoro', '7A', 'Tahsin 7AKA'),
      ('Azwa Halilah Najah', '7A', 'Tahsin 7AKB'),
      ('Dzakira Aftani Nuzulia', '7A', 'Tahsin 7AKA'),
      ('Erina Naura Zafira', '7A', 'Tahsin 7AKA'),
      ('Esta Sagara', '7A', 'Tahsin 7AKA'),
      ('Hafiza Khaira Lupna Q', '7A', 'Tahsin 7AKB'),
      ('Jasmine Tsabita N', '7A', 'Tahsin 7AKB'),
      ('Kiyandra Aqila L', '7A', 'Tahsin 7AKA'),
      ('M. Adam Mudafasyar', '7A', 'Tahsin 7AKA'),
      ('M. Akma Dana', '7A', 'Tahsin 7AKB'),
      ('M. Aldiano Ruwayfi', '7A', 'Tahsin 7AKB'),
      ('M. Andra Yasser S', '7A', 'Tahsin 7AKB'),
      ('M. Fhadil Khoirullah', '7A', 'Tahsin 7AKB'),
      ('M. Firja Asshadiq Irsyad', '7A', 'Tahsin 7AKB'),
      ('M. Rafif Ahnaf', '7A', 'Tahsin 7AKA'),
      ('M. Rayyan Al Azzam', '7A', 'Tahsin 7AKA'),
      ('M. Yahya Rifano', '7A', 'Tahsin 7AKB'),
      ('M. Zaky Fadhilah', '7A', 'Tahsin 7AKA'),
      ('Muhammad Fiqih Zulfikar', '7A', 'Tahsin 7AKA'),
      ('Prawira Akhmadineza', '7A', 'Tahsin 7AKB'),
      ('Abdul Jabbar Wal Abizar', '7B', 'Tahsin 7BKA'),
      ('Abdullah Akhyar Rahmadijah', '7B', 'Tahsin 7BKB'),
      ('Apika Azalea Zaparani', '7B', 'Tahsin 7BKA'),
      ('Galuh Sekar Azzahra', '7B', 'Tahsin 7BKB'),
      ('Harist Al Hafy', '7B', 'Tahsin 7BKA'),
      ('Kevin Pandu Pratama', '7B', 'Tahsin 7BKA'),
      ('M. Alwi Ihsan Jaya', '7B', 'Tahsin 7BKA'),
      ('M. Wafiq Yazid Ubaidillah', '7B', 'Tahsin 7BKB'),
      ('M. Amrullah ad-Dzikri', '7B', 'Tahsin 7BKA'),
      ('Muhammad Alfath Harianto', '7B', 'Tahsin 7BKB'),
      ('Muhammad Mubaraq Al Fathir', '7B', 'Tahsin 7BKB'),
      ('Muhammad Reza', '7B', 'Tahsin 7BKA'),
      ('Najwa Maitsa Fatihah', '7B', 'Tahsin 7BKA'),
      ('Qurratu Badzin Althaf', '7B', 'Tahsin 7BKB'),
      ('Raditya Putra Naedi', '7B', 'Tahsin 7BKB'),
      ('Rakha Fauzan Syakur', '7B', 'Tahsin 7BKA'),
      ('Salsabila Nadhiva', '7B', 'Tahsin 7BKB'),
      ('Siti Humairoh Al Naura Jamal', '7B', 'Tahsin 7BKA'),
      ('Yumna fariha', '7B', 'Tahsin 7BKB'),
      ('Ahmad Desta Arjuna', '7C', 'Tahsin 7CKA'),
      ('Albi Thariq Fajri', '7C', 'Tahsin 7CKB'),
      ('Alzena Badzin Althaf', '7C', 'Tahsin 7CKA'),
      ('Assyarifa Rahmi', '7C', 'Tahsin 7CKA'),
      ('Bilqis Dwi Sekar Wijaya', '7C', 'Tahsin 7CKB'),
      ('Danendra Kasabat Kurniawan', '7C', 'Tahsin 7CKA'),
      ('Diftan Dwi Anugrah', '7C', 'Tahsin 7CKB'),
      ('Fadli Kurniawan', '7C', 'Tahsin 7CKA'),
      ('Farid Azzam Hermawan', '7C', 'Tahsin 7CKB'),
      ('Habibi Ainnurachman', '7C', 'Tahsin 7CKA'),
      ('Hilal Abiyu Jamail Pranomo', '7C', 'Tahsin 7CKB'),
      ('I Made Kyoshi', '7C', 'Tahsin 7CKA'),
      ('Lathifa Putri Aydinda', '7C', 'Tahsin 7CKA'),
      ('Muhammad Alfan Nursidik', '7C', 'Tahsin 7CKB'),
      ('Nabilah Raisya Rahman', '7C', 'Tahsin 7CKA'),
      ('Nafasha Ayra Hayunissa', '7C', 'Tahsin 7CKB'),
      ('Ricky Alzafran Fahlepi', '7C', 'Tahsin 7CKB'),
      ('Ziivana Nacika', '7C', 'Tahsin 7CKB'),
      -- Data8 (65 siswa)
      ('Abraham Aqila Novan', '8A', 'Tahsin 8AKB'),
      ('Afiqah Hana Khairunnissa', '8A', 'Tahsin 8AKB'),
      ('Al Djian Rajib Abdullah Gimbar', '8A', 'Tahsin 8AKB'),
      ('Aqila Nurfadhila', '8A', 'Tahsin 8AKA'),
      ('Athalia Zaneta', '8A', 'Tahsin 8AKA'),
      ('Aufar', '8A', 'Tahsin 8AKB'),
      ('Daryl Gibran Alvaro', '8A', 'Tahsin 8AKA'),
      ('Ekta Ananda Safira', '8A', 'Tahsin 8AKA'),
      ('Faiz Syaif Fadhal', '8A', 'Tahsin 8AKA'),
      ('Imas Wida Tamasya', '8A', 'Tahsin 8AKB'),
      ('Indira Sasikirana Putri', '8A', 'Tahsin 8AKB'),
      ('Khoirunnisa Badriyya Shaliha', '8A', 'Tahsin 8AKA'),
      ('Luthfi Khanza Fairuz', '8A', 'Tahsin 8AKB'),
      ('Muhamad Ilal Dafa Kiswanto', '8A', 'Tahsin 8AKB'),
      ('Muhammad Affan Pranaja A.', '8A', 'Tahsin 8AKA'),
      ('Muhammad Aqlan Rafandra', '8A', 'Tahsin 8AKB'),
      ('Muhammad Azka Rasky Perdian', '8A', 'Tahsin 8AKA'),
      ('Naivilla Azka Gundi', '8A', 'Tahsin 8AKB'),
      ('Namira Nur Aisyah', '8A', 'Tahsin 8AKB'),
      ('Putri Galuh Musdalifah', '8A', 'Tahsin 8AKB'),
      ('Radithya Dierasyah Pratama', '8A', 'Tahsin 8AKA'),
      ('Siti Alisha Persie Achzia', '8A', 'Tahsin 8AKA'),
      ('Alvhy Karunia Putrie', '8B', 'Tahsin 8BKA'),
      ('Ammara Azka Syifa Adania', '8B', 'Tahsin 8BKA'),
      ('Aqila Azahwa Putri Risdianti', '8B', 'Tahsin 8BKB'),
      ('Auria Khansa Afifa', '8B', 'Tahsin 8BKB'),
      ('Ayla Adriyanti Handoko', '8B', 'Tahsin 8BKA'),
      ('Bunga Annisa', '8B', 'Tahsin 8BKA'),
      ('Fadli Febriansyah', '8B', 'Tahsin 8BKB'),
      ('Fari Nafa Hermawan', '8B', 'Tahsin 8BKB'),
      ('Fildza Daminia Fadhilah', '8B', 'Tahsin 8BKA'),
      ('Isa Ahmad', '8B', 'Tahsin 8BKA'),
      ('M. Fadlan Safaras Irawan', '8B', 'Tahsin 8BKB'),
      ('Mahardhika Bima Murthi', '8B', 'Tahsin 8BKA'),
      ('Yulfizan Nofridwan', '8B', 'Tahsin 8BKB'),
      ('Muhammad Junior Alkhalifi', '8B', 'Tahsin 8BKB'),
      ('Muhammad Thoriq Azhar', '8B', 'Tahsin 8BKA'),
      ('Muhammad Ziandra Al Zikrillah', '8B', 'Tahsin 8BKA'),
      ('Mutiara Az-Zahra', '8B', 'Tahsin 8BKB'),
      ('Risalda Virliyan', '8B', 'Tahsin 8BKB'),
      ('Salman khaidir Sajid', '8B', 'Tahsin 8BKB'),
      ('Salwa Zahratul Andriono', '8B', 'Tahsin 8BKA'),
      ('Zarifa Sava Ruhendra', '8B', 'Tahsin 8BKA'),
      ('Abdul Aziz', '8C', 'Tahsin 8CKB'),
      ('Afika Cataleya Nayla', '8C', 'Tahsin 8CKA'),
      ('Atiqa Laila Ardelia', '8C', 'Tahsin 8CKA'),
      ('Azizah Phi Purnama', '8C', 'Tahsin 8CKB'),
      ('Bunga Alifia Callista', '8C', 'Tahsin 8CKB'),
      ('Favian Mahardika', '8C', 'Tahsin 8CKB'),
      ('Febryansyah', '8C', 'Tahsin 8CKB'),
      ('Ghaaziy Naafiq Muti', '8C', 'Tahsin 8CKA'),
      ('Jila Ata Laura', '8C', 'Tahsin 8CKB'),
      ('Kiara Abira Abeer', '8C', 'Tahsin 8CKA'),
      ('M. Akbar Al-Mubarok', '8C', 'Tahsin 8CKA'),
      ('M.Dzaky Iqraam', '8C', 'Tahsin 8CKA'),
      ('Mahkota Million Ragil', '8C', 'Tahsin 8CKA'),
      ('Muhammad Farhan Alfarizi', '8C', 'Tahsin 8CKA'),
      ('Muhammad Faris Al-Alamsyah', '8C', 'Tahsin 8CKA'),
      ('Nadzira Alkhansa', '8C', 'Tahsin 8CKA'),
      ('Naia Aprilla Destriono', '8C', 'Tahsin 8CKA'),
      ('Naysha Clarissa Armella', '8C', 'Tahsin 8CKA'),
      ('Raida Fakhira', '8C', 'Tahsin 8CKA'),
      ('Raka Azziham Al-Madhina', '8C', 'Tahsin 8CKA'),
      ('Restu Aulia Tamika', '8C', 'Tahsin 8CKA'),
      ('Tazkia Putri', '8C', 'Tahsin 8CKA')
    ) as t(nama_siswa, nama_kelas, nama_kelompok)
  loop
    v_email := 'siswa' || lpad(rec.idx::text, 3, '0') || '@albanna.sch.id';
    select id into v_siswa_id from auth.users where email = v_email limit 1;

    if v_siswa_id is null then
      v_siswa_id := gen_random_uuid();
      insert into auth.users (
        instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
        raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
        confirmation_token, recovery_token, email_change_token_new, email_change
      ) values (
        '00000000-0000-0000-0000-000000000000', v_siswa_id, 'authenticated', 'authenticated',
        v_email, crypt('TahsinQu2026!', gen_salt('bf')), now(),
        '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
        '', '', '', ''
      );
      insert into auth.identities (
        id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
      ) values (
        gen_random_uuid(), v_siswa_id,
        jsonb_build_object('sub', v_siswa_id::text, 'email', v_email),
        'email', v_siswa_id::text, now(), now(), now()
      );
    end if;

    insert into public.profiles (id, nama_lengkap, role)
    values (v_siswa_id, rec.nama_siswa, 'siswa')
    on conflict (id) do update set nama_lengkap = excluded.nama_lengkap, role = excluded.role;

    select k.id into v_kelompok_id
    from public.kelompok k
    join public.kelas c on c.id = k.kelas_id
    where k.nama_kelompok = rec.nama_kelompok and c.nama_kelas = rec.nama_kelas
    limit 1;

    if v_kelompok_id is not null then
      insert into public.anggota_kelompok (kelompok_id, siswa_id)
      values (v_kelompok_id, v_siswa_id)
      on conflict (kelompok_id, siswa_id) do nothing;
    end if;
  end loop;
end $$;
