-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- untuk mengganti password guru (yuda, ghofta, alin) menjadi 123
-- dan memastikan semua kelompok Pak Yuda terhubung ke akun username 'yuda'

create extension if not exists pgcrypto;

do $$
declare
  v_yuda_id uuid;
  v_yuda_gmail_id uuid;
begin
  -- 1. Update password menjadi '123' untuk yuda, ghofta, dan tina (alin)
  update auth.users
  set encrypted_password = crypt('123', gen_salt('bf')),
      updated_at = now()
  where email in (
    'yuda@albanna.sch.id',
    'ghofta@albanna.sch.id',
    'tina@albanna.sch.id'
  );

  -- 2. Pastikan kelompok Pak Yuda terhubung ke yuda@albanna.sch.id (username: yuda)
  select id into v_yuda_id from auth.users where email = 'yuda@albanna.sch.id' limit 1;
  select id into v_yuda_gmail_id from auth.users where email = 'yudaprastiya6@gmail.com' limit 1;

  if v_yuda_id is not null and v_yuda_gmail_id is not null then
    update public.kelompok
    set guru_id = v_yuda_id
    where guru_id = v_yuda_gmail_id;
  end if;
end $$;
