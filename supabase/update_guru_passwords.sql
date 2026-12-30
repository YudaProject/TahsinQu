-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- Membuat akun Admin & 3 Guru (jika belum ada) sekaligus mengatur PIN guru = '123'
-- Password Admin: 'TahsinQu2026!'

create extension if not exists pgcrypto;

do $$
declare
  rec record;
  v_uid uuid;
  v_yuda_id uuid;
  v_yuda_gmail_id uuid;
begin
  for rec in
    select * from (values
      ('admin@albanna.sch.id', 'Admin Tahsin SMPIT Al Banna', 'admin', 'Tahsin2026'),
      ('yuda@albanna.sch.id', 'Yuda Prastiya, S.Pd., Gr.', 'guru', 'yuda123'),
      ('ghofta@albanna.sch.id', 'Ghofta Shafa Mumtaz, SE.', 'guru', 'ghofta123'),
      ('tina@albanna.sch.id', 'Tina Malinda., S.Pd.', 'guru', 'alin123')
    ) as t(email, nama_lengkap, app_role, pass)
  loop
    select id into v_uid from auth.users where email = rec.email limit 1;

    if v_uid is null then
      v_uid := gen_random_uuid();
      insert into auth.users (
        instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
        raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
        confirmation_token, recovery_token, email_change_token_new, email_change
      ) values (
        '00000000-0000-0000-0000-000000000000', v_uid, 'authenticated', 'authenticated',
        rec.email, crypt(rec.pass, gen_salt('bf')), now(),
        '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
        '', '', '', ''
      );
      insert into auth.identities (
        id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
      ) values (
        gen_random_uuid(), v_uid,
        jsonb_build_object('sub', v_uid::text, 'email', rec.email),
        'email', v_uid::text, now(), now(), now()
      );
    else
      update auth.users
      set encrypted_password = crypt(rec.pass, gen_salt('bf')),
          email_confirmed_at = coalesce(email_confirmed_at, now()),
          updated_at = now()
      where id = v_uid;
    end if;

    insert into public.profiles (id, nama_lengkap, role)
    values (v_uid, rec.nama_lengkap, rec.app_role)
    on conflict (id) do update
      set nama_lengkap = excluded.nama_lengkap,
          role = excluded.role;
  end loop;

  -- Pastikan kelompok Pak Yuda terhubung ke yuda@albanna.sch.id
  select id into v_yuda_id from auth.users where email = 'yuda@albanna.sch.id' limit 1;
  select id into v_yuda_gmail_id from auth.users where email = 'yudaprastiya6@gmail.com' limit 1;

  if v_yuda_id is not null and v_yuda_gmail_id is not null then
    update public.kelompok
    set guru_id = v_yuda_id
    where guru_id = v_yuda_gmail_id;
  end if;
end $$;
