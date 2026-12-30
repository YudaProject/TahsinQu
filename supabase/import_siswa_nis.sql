-- Script Import Siswa Kelas 7 & 8 dari "Data Induk 2026.2027.xlsx"
-- Siswa login cukup memasukkan NIS saja (email internal: nis.<NIS>@siswa.albanna.sch.id)
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

do $$
declare
  rec record;
  v_email text;
  v_uid uuid;
begin
  -- 1. Bersihkan akun siswa lama (siswa001..siswa122@albanna.sch.id) jika ada
  delete from auth.users where email like 'siswa%@albanna.sch.id';

  -- 2. Import 131 siswa Kelas 7 (59) & Kelas 8 (72)
  for rec in
    select * from (values
      -- KELAS VIII (72 siswa)
      ('0427', 'INDIRA SASIKIRANA PUTRI', 'nis.0427@siswa.albanna.sch.id'),
      ('0428', 'NAIVILLA AZKA GUNDI', 'nis.0428@siswa.albanna.sch.id'),
      ('0429', 'RADITHYA DIERASYAH PRATAMA', 'nis.0429@siswa.albanna.sch.id'),
      ('0431', 'MUHAMMAD AQLAN RAFANDRA', 'nis.0431@siswa.albanna.sch.id'),
      ('0433', 'ATHALIA ZANETA', 'nis.0433@siswa.albanna.sch.id'),
      ('0434', 'MUHAMMAD ZIANDRA AL ZIKRILLAH', 'nis.0434@siswa.albanna.sch.id'),
      ('0435', 'NAMIRA NUR AISYAH', 'nis.0435@siswa.albanna.sch.id'),
      ('0436', 'MAHARDHIKA BIMA MURTHI', 'nis.0436@siswa.albanna.sch.id'),
      ('0437', 'RISALDA VIRLIYAN', 'nis.0437@siswa.albanna.sch.id'),
      ('0438', 'ISA AHMAD', 'nis.0438@siswa.albanna.sch.id'),
      ('0439', 'MAHKOTA MILLION RAGIL', 'nis.0439@siswa.albanna.sch.id'),
      ('0440', 'MUHAMMAD DZAKIYY RAMADHAN', 'nis.0440@siswa.albanna.sch.id'),
      ('0441', 'AYLA ADRIYANTI HANDOKO', 'nis.0441@siswa.albanna.sch.id'),
      ('0443', 'ABDUL AZIZ', 'nis.0443@siswa.albanna.sch.id'),
      ('0445', 'RAKA AZZIHAM AL-MADHINA', 'nis.0445@siswa.albanna.sch.id'),
      ('0446', 'NADZIRA ALKHANSA', 'nis.0446@siswa.albanna.sch.id'),
      ('0447', 'IMAS WIDA TAMASYA', 'nis.0447@siswa.albanna.sch.id'),
      ('0448', 'AURIA KHANSA AFIFA', 'nis.0448@siswa.albanna.sch.id'),
      ('0449', 'FILDZA DAMINIA FADHILAH', 'nis.0449@siswa.albanna.sch.id'),
      ('0450', 'FAVIAN MAHARDIKA', 'nis.0450@siswa.albanna.sch.id'),
      ('0451', 'BUNGA ALIFIA CALLISTA', 'nis.0451@siswa.albanna.sch.id'),
      ('0452', 'AMMARA AZKA SYIFA ADANIA', 'nis.0452@siswa.albanna.sch.id'),
      ('0453', 'NAIA APRILLA DESTRIONO', 'nis.0453@siswa.albanna.sch.id'),
      ('0454', 'LUTHFI KHANZA FAIRUZ', 'nis.0454@siswa.albanna.sch.id'),
      ('0455', 'FADLI FEBRIANSYAH', 'nis.0455@siswa.albanna.sch.id'),
      ('0456', 'ZARIFA SAVA RUHENDRA', 'nis.0456@siswa.albanna.sch.id'),
      ('0457', 'M.DZAKY IQRAAM', 'nis.0457@siswa.albanna.sch.id'),
      ('0458', 'ALVHY KARUNIA PUTRIE', 'nis.0458@siswa.albanna.sch.id'),
      ('0459', 'AQILA NURFADHILA', 'nis.0459@siswa.albanna.sch.id'),
      ('0460', 'FAIZ SYAIF FADHAL', 'nis.0460@siswa.albanna.sch.id'),
      ('0462', 'MUHAMMAD FARHAN ALFARIZI', 'nis.0462@siswa.albanna.sch.id'),
      ('0463', 'RAIDA FAKHIRA', 'nis.0463@siswa.albanna.sch.id'),
      ('0464', 'KIARA ABIRA ABEER', 'nis.0464@siswa.albanna.sch.id'),
      ('0465', 'AFIQAH HANA KHAIRUNNISSA', 'nis.0465@siswa.albanna.sch.id'),
      ('0466', 'EKTA ANANDA SAFARI', 'nis.0466@siswa.albanna.sch.id'),
      ('0468', 'SALWA ZAHRATUL ANDRIONO', 'nis.0468@siswa.albanna.sch.id'),
      ('0469', 'BUNGA ANNISA', 'nis.0469@siswa.albanna.sch.id'),
      ('0470', 'PUTRI GALUH MUSDALIFAH', 'nis.0470@siswa.albanna.sch.id'),
      ('0471', 'MUTIARA AZ-ZAHRA', 'nis.0471@siswa.albanna.sch.id'),
      ('0472', 'AZIZAH PHI PURNAMA', 'nis.0472@siswa.albanna.sch.id'),
      ('0473', 'ISLAMI DAMAIKAL', 'nis.0473@siswa.albanna.sch.id'),
      ('0474', 'RESTU AULIA TAMIKA', 'nis.0474@siswa.albanna.sch.id'),
      ('0475', 'SALMAN KHIDIR SAJID', 'nis.0475@siswa.albanna.sch.id'),
      ('0476', 'KHOIRUNNISA BADRIYYA SHALIHA', 'nis.0476@siswa.albanna.sch.id'),
      ('0478', 'DARYL GIBRAN ALVARO', 'nis.0478@siswa.albanna.sch.id'),
      ('0479', 'fari nafa hermawan', 'nis.0479@siswa.albanna.sch.id'),
      ('0480', 'SITI ALISHA PERSIE ACHZIA', 'nis.0480@siswa.albanna.sch.id'),
      ('0481', 'AQILA AZAHWA PUTRI RISDIANTI', 'nis.0481@siswa.albanna.sch.id'),
      ('0482', 'MUHAMMAD THORIQ AZHAR', 'nis.0482@siswa.albanna.sch.id'),
      ('0483', 'MUHAMMAD AFFAN PRANAJA APRIYANTO', 'nis.0483@siswa.albanna.sch.id'),
      ('0484', 'TAZKIA ZAHRANI PUTRI', 'nis.0484@siswa.albanna.sch.id'),
      ('0485', 'CITRA PUTRI AZAHRA', 'nis.0485@siswa.albanna.sch.id'),
      ('0487', 'M. FADLAN SAFARAS IRAWAN', 'nis.0487@siswa.albanna.sch.id'),
      ('0488', 'Ghaaziy Naafiq Muti', 'nis.0488@siswa.albanna.sch.id'),
      ('0489', 'M. AKBAR AL-MUBAROK', 'nis.0489@siswa.albanna.sch.id'),
      ('0490', 'AFIKA CATALEYA NAYLA', 'nis.0490@siswa.albanna.sch.id'),
      ('0491', 'ATIQA LAILA ARDELIA', 'nis.0491@siswa.albanna.sch.id'),
      ('0492', 'NAYSHA CLARISSA ARMELLA', 'nis.0492@siswa.albanna.sch.id'),
      ('0494', 'KHANZA KALYA PUTRI', 'nis.0494@siswa.albanna.sch.id'),
      ('0495', 'MUHAMMAD JUNIOR ALKHALIFI', 'nis.0495@siswa.albanna.sch.id'),
      ('0496', 'JILA ATA LAURA', 'nis.0496@siswa.albanna.sch.id'),
      ('0497', 'MUHAMAD ILAL DAFA KISWANTO', 'nis.0497@siswa.albanna.sch.id'),
      ('0498', 'ABRAHAM AQILA NOVAN', 'nis.0498@siswa.albanna.sch.id'),
      ('0500', 'FEBRYANSYAH', 'nis.0500@siswa.albanna.sch.id'),
      ('0501', 'AL DJIAN RAJIB ABDULLAH GIMBAR', 'nis.0501@siswa.albanna.sch.id'),
      ('0502', 'MUHAMMAD AZKA RASKY PERDIAN', 'nis.0502@siswa.albanna.sch.id'),
      ('0503', 'MUHAMMAD FARIS AL-AMSYAR', 'nis.0503@siswa.albanna.sch.id'),
      ('0505', 'REFAN DEVIAN PRATAMA', 'nis.0505@siswa.albanna.sch.id'),
      ('0506', 'FABIYAN RIZKI ALFARIZI', 'nis.0506@siswa.albanna.sch.id'),
      ('0507', 'ARIF LUTHFI MUSYAFFA', 'nis.0507@siswa.albanna.sch.id'),
      ('0500', 'HAMAM ARROYYAN', 'nis.0500.2@siswa.albanna.sch.id'),
      ('0582', 'MUHAMMAD AUFAR PALIMBONG', 'nis.0582@siswa.albanna.sch.id'),
      -- KELAS VII (59 siswa)
      ('0512', 'Azwa Halilah Najah', 'nis.0512@siswa.albanna.sch.id'),
      ('0531', 'M ZAKY FADILLAH', 'nis.0531@siswa.albanna.sch.id'),
      ('0527', 'Muhammad Rafif Ahnaf', 'nis.0527@siswa.albanna.sch.id'),
      ('0528', 'Muhammad Rayyan al Azzam', 'nis.0528@siswa.albanna.sch.id'),
      ('0540', 'QURRATU BADZLIN ALTHAF', 'nis.0540@siswa.albanna.sch.id'),
      ('0525', 'M FHADIL KHOIRULLOH', 'nis.0525@siswa.albanna.sch.id'),
      ('0520', 'Kiyandra Aqila lukmansyah', 'nis.0520@siswa.albanna.sch.id'),
      ('0522', 'MUHAMMAD ALDIANO RUWAYFI', 'nis.0522@siswa.albanna.sch.id'),
      ('0526', 'Muhammad Firja Asshadiq Irsyad', 'nis.0526@siswa.albanna.sch.id'),
      ('0533', 'Rakha Fauzan Syakur', 'nis.0533@siswa.albanna.sch.id'),
      ('0537', 'Muhammad Adam Muzafarsyah', 'nis.0537@siswa.albanna.sch.id'),
      ('0534', 'Salsabila Nadhiva', 'nis.0534@siswa.albanna.sch.id'),
      ('0557', 'Harits Al Hafy', 'nis.0557@siswa.albanna.sch.id'),
      ('0546', 'Nabilah Raisya Rahman', 'nis.0546@siswa.albanna.sch.id'),
      ('0539', 'ALZENA BADZLIN ALTHAF', 'nis.0539@siswa.albanna.sch.id'),
      ('0535', 'Siti Humairoh Al Naura Jamal', 'nis.0535@siswa.albanna.sch.id'),
      ('0538', 'I MADE KYOSHI', 'nis.0538@siswa.albanna.sch.id'),
      ('0566', 'Fariid Azzam hermawan', 'nis.0566@siswa.albanna.sch.id'),
      ('0515', 'Erina Naura Zafira', 'nis.0515@siswa.albanna.sch.id'),
      ('0521', 'MUHAMMAD AKMA DANA', 'nis.0521@siswa.albanna.sch.id'),
      ('0523', 'MUHAMMAD ALWI IHSAN JAY', 'nis.0523@siswa.albanna.sch.id'),
      ('0530', 'MUHAMMAD YAHYA RIFANO', 'nis.0530@siswa.albanna.sch.id'),
      ('0514', 'Dzakira Aftani Nuzulia', 'nis.0514@siswa.albanna.sch.id'),
      ('0532', 'Prawira Akhmadineza Akhmad', 'nis.0532@siswa.albanna.sch.id'),
      ('0519', 'Jasmine tsabita naqiyah', 'nis.0519@siswa.albanna.sch.id'),
      ('0510', 'Al Rais Aditya Sutoro', 'nis.0510@siswa.albanna.sch.id'),
      ('0553', 'Raditya Putra Naedi', 'nis.0553@siswa.albanna.sch.id'),
      ('0536', 'Yumna Fariha', 'nis.0536@siswa.albanna.sch.id'),
      ('0518', 'Hafiza Khaira lupna qalby', 'nis.0518@siswa.albanna.sch.id'),
      ('0542', 'Najwa Maitsa Fatihah', 'nis.0542@siswa.albanna.sch.id'),
      ('0529', 'M. Wafiq Yazid Ubaidillah', 'nis.0529@siswa.albanna.sch.id'),
      ('0524', 'Muhammad Andra Yasser S.', 'nis.0524@siswa.albanna.sch.id'),
      ('0555', 'Ahmad Desta Arjuna', 'nis.0555@siswa.albanna.sch.id'),
      ('0516', 'Esta Sagara', 'nis.0516@siswa.albanna.sch.id'),
      ('0574', 'Muhamad Amrullah Az dzikri', 'nis.0574@siswa.albanna.sch.id'),
      ('0552', 'Muhammad Mubaroq Al Fathir', 'nis.0552@siswa.albanna.sch.id'),
      ('0576', 'Muhammad Fiqih Zulfikar', 'nis.0576@siswa.albanna.sch.id'),
      ('0575', 'Muhammad alfan nursidik', 'nis.0575@siswa.albanna.sch.id'),
      ('0551', 'Diftan Dwi Anugrah', 'nis.0551@siswa.albanna.sch.id'),
      ('0564', 'Habibi Ainnurachman', 'nis.0564@siswa.albanna.sch.id'),
      ('0562', 'Muhammad Alfath Harianto', 'nis.0562@siswa.albanna.sch.id'),
      ('0543', 'Ziivana nacika', 'nis.0543@siswa.albanna.sch.id'),
      ('0541', 'Assyarifa Rahmi', 'nis.0541@siswa.albanna.sch.id'),
      ('0548', 'APIKA AZALEA ZAPARANI', 'nis.0548@siswa.albanna.sch.id'),
      ('0559', 'Fadly Kurniawan', 'nis.0559@siswa.albanna.sch.id'),
      ('0571', 'Abdullah akhyar rahmadija', 'nis.0571@siswa.albanna.sch.id'),
      ('0554', 'Danendra kasabat kurniawan', 'nis.0554@siswa.albanna.sch.id'),
      ('0560', 'Kevin pandu pratama', 'nis.0560@siswa.albanna.sch.id'),
      ('0550', 'Ricky Alzafran Fahlepi', 'nis.0550@siswa.albanna.sch.id'),
      ('0547', 'GALUH SEKAR AZZAHRA', 'nis.0547@siswa.albanna.sch.id'),
      ('0563', 'Albi Thariq Fajri', 'nis.0563@siswa.albanna.sch.id'),
      ('0572', 'Abdul Jabbar Wal-Abizar', 'nis.0572@siswa.albanna.sch.id'),
      ('0577', 'Nafasha Ayra Hayunissa', 'nis.0577@siswa.albanna.sch.id'),
      ('0561', 'Muhamad Reza', 'nis.0561@siswa.albanna.sch.id'),
      ('0570', 'Bilqis Dwi Sekar wijaya', 'nis.0570@siswa.albanna.sch.id'),
      ('0578', 'YULFIZAN NOFRIDWAN', 'nis.0578@siswa.albanna.sch.id'),
      ('0573', 'Lathifa putri aydinda', 'nis.0573@siswa.albanna.sch.id'),
      ('0583', 'Aziz Al Fatih', 'nis.0583@siswa.albanna.sch.id'),
      ('0556', 'HILAL ABIYU JAMAIL PRAMONO', 'nis.0556@siswa.albanna.sch.id')
    ) as t(nis, nama_siswa, email)
  loop
    v_email := rec.email;
    select id into v_uid from auth.users where email = v_email limit 1;

    if v_uid is null then
      v_uid := gen_random_uuid();
      insert into auth.users (
        instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
        raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
        confirmation_token, recovery_token, email_change_token_new, email_change
      ) values (
        '00000000-0000-0000-0000-000000000000', v_uid, 'authenticated', 'authenticated',
        v_email, crypt('TahsinSiswa2026!', gen_salt('bf')), now(),
        '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
        '', '', '', ''
      );
      insert into auth.identities (
        id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
      ) values (
        gen_random_uuid(), v_uid,
        jsonb_build_object('sub', v_uid::text, 'email', v_email),
        'email', v_uid::text, now(), now(), now()
      );
    end if;

    insert into public.profiles (id, nama_lengkap, role, nis_nip)
    values (v_uid, rec.nama_siswa, 'siswa', rec.nis)
    on conflict (id) do update
      set nama_lengkap = excluded.nama_lengkap,
          role = excluded.role,
          nis_nip = excluded.nis_nip;
  end loop;
end $$;
