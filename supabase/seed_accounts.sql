-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- untuk membuat akun Admin dan 3 Guru Tahsin sekaligus.
-- Password default semua akun: TahsinQu2026! (segera ganti setelah login)

create extension if not exists pgcrypto;

do $$
declare
  rec record;
  new_uid uuid;
begin
  for rec in
    select * from (values
      ('yudaprastiya6@gmail.com', 'Admin Tahsin SMPIT Al Banna', 'admin'),
      ('yudaprastiya6@gmail.com', 'Yuda Prastiya, S.Pd., Gr.', 'guru'),
      ('shafaalmumtaza@gmail.com', 'Ghofta Shafa Mumtaz, SE.', 'guru'),
      ('malindatina64@gmail.com', 'Tina Malinda., S.Pd.', 'guru')
    ) as t(email, nama_lengkap, app_role)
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
        crypt('Tahsin2026!', gen_salt('bf')),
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

    insert into public.profiles (id, nama_lengkap, role)
    values (new_uid, rec.nama_lengkap, rec.app_role)
    on conflict (id) do update
      set nama_lengkap = excluded.nama_lengkap,
          role = excluded.role;
  end loop;
end $$;
