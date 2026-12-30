-- Script Penautan 100% Akurat (Exact NIS Email) 122 Siswa ke 12 Kelompok
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor

do $$
declare
  rec record;
  v_kelompok_id uuid;
  v_siswa_id uuid;
begin
  -- Bersihkan seluruh tautan kelompok lama agar tidak ada data salah
  truncate table public.anggota_kelompok;

  for rec in
    select * from (values
      ('nis.0510@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0512@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0514@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0515@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0516@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0518@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0519@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0520@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0537@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0521@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0522@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0524@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0525@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0526@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0527@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0528@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0530@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0531@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0576@siswa.albanna.sch.id', '7A', 'Tahsin 7AKA'),
      ('nis.0532@siswa.albanna.sch.id', '7A', 'Tahsin 7AKB'),
      ('nis.0572@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0571@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0548@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0547@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0557@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0560@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0523@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0529@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0574@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0562@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0552@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0561@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0542@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0540@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0553@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0533@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0534@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0535@siswa.albanna.sch.id', '7B', 'Tahsin 7BKA'),
      ('nis.0536@siswa.albanna.sch.id', '7B', 'Tahsin 7BKB'),
      ('nis.0555@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0563@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0539@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0541@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0570@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0554@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0551@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0559@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0566@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0564@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0556@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0538@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0573@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0575@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0546@siswa.albanna.sch.id', '7C', 'Tahsin 7CKA'),
      ('nis.0577@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0550@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0543@siswa.albanna.sch.id', '7C', 'Tahsin 7CKB'),
      ('nis.0498@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0465@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0501@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0459@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0433@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0582@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0478@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0466@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0460@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0447@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0427@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0476@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0454@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0497@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0483@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0431@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0502@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0428@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0435@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0470@siswa.albanna.sch.id', '8A', 'Tahsin 8AKB'),
      ('nis.0429@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0480@siswa.albanna.sch.id', '8A', 'Tahsin 8AKA'),
      ('nis.0458@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0452@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0481@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0448@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0441@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0469@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0455@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0479@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0449@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0438@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0487@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0436@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0578@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0495@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0482@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0434@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0471@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0437@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0475@siswa.albanna.sch.id', '8B', 'Tahsin 8BKB'),
      ('nis.0468@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0456@siswa.albanna.sch.id', '8B', 'Tahsin 8BKA'),
      ('nis.0443@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0490@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0491@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0472@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0451@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0450@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0500@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0488@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0496@siswa.albanna.sch.id', '8C', 'Tahsin 8CKB'),
      ('nis.0464@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0489@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0457@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0439@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0462@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0503@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0446@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0453@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0492@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0463@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0445@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0474@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA'),
      ('nis.0484@siswa.albanna.sch.id', '8C', 'Tahsin 8CKA')
    ) as t(email, nama_kelas, nama_kelompok)
  loop
    select k.id into v_kelompok_id
    from public.kelompok k
    join public.kelas c on c.id = k.kelas_id
    where k.nama_kelompok = rec.nama_kelompok and c.nama_kelas = rec.nama_kelas
    limit 1;

    select id into v_siswa_id
    from auth.users
    where email = rec.email
    limit 1;

    if v_kelompok_id is not null and v_siswa_id is not null then
      insert into public.anggota_kelompok (kelompok_id, siswa_id)
      values (v_kelompok_id, v_siswa_id)
      on conflict (kelompok_id, siswa_id) do nothing;
    end if;
  end loop;
end $$;
