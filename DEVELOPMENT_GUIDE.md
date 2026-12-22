# Panduan Pengembangan & Debugging — TahsinQu (SMPIT Al Banna)

Dokumen ini berisi aturan standar pengembangan (*development rules*) dan panduan penanganan masalah (*troubleshooting*) selama proses pembuatan aplikasi **TahsinQu**.

---

## 1. Ringkasan Proyek & Tech Stack
- **Metode**: Ilman Wa Ruuhan (referensi di folder `reference/`)
- **Level Pencatatan**: Level 1 (Tahsin 1), Level 2 (Tahsin 2), Level 3 (Talaqqi), Level 4 (Tahfidz)
- **Role Pengguna**: `admin`, `guru` (Guru Tahsin), `siswa`
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, PWA
- **Backend / Database / Auth**: Supabase (PostgreSQL + Row Level Security)
- **Repository & Deployment**: GitHub + Vercel

---

## 2. Aturan Pengembangan (Development Rules)
1. **Keamanan Environment & Kunci API**:
   - Jangan pernah melakukan commit file `.env` atau `.env.local` ke GitHub.
   - Simpan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` hanya di `.env.local` (untuk lokal) dan di **Environment Variables** Vercel (untuk production).
2. **Perubahan Database (Supabase)**:
   - Setiap pembuatan atau perubahan tabel/policy RLS harus dicatat dalam file SQL (misalnya di folder `supabase/`) agar mudah dilacak jika terjadi error.
3. **Kualitas Kode & Build**:
   - Sebelum push ke GitHub/Vercel, pastikan tidak ada error TypeScript atau build dengan menjalankan `npm run build` di lokal.
4. **Desain Responsif & PWA**:
   - Setiap halaman baru wajib diuji tampilannya pada ukuran layar **HP (mobile)** dan **Laptop (desktop)**.

---

## 3. Panduan Debugging Saat Terjadi Bug / Masalah

Jika menemukan error atau perilaku aplikasi yang tidak sesuai, lakukan pengecekan berurutan berikut:

### A. Error di Tampilan / Data Tidak Muncul
1. **Buka DevTools Browser** (`F12` atau klik kanan -> *Inspect*).
2. Cek tab **Console**: lihat apakah ada pesan error berwarna merah.
3. Cek tab **Network**: filter ke `Fetch/XHR`, lalu lihat apakah ada request ke Supabase yang gagal (status `400`, `401`, `403`, `404`, atau `500`).

### B. Gagal Simpan / Data Kosong Padahal Ada di Database
- **Kemungkinan besar masalah RLS (Row Level Security) di Supabase**:
  - Pastikan user sudah login dan memiliki role yang sesuai (`admin`, `guru`, atau `siswa`).
  - Cek **Supabase Dashboard -> Authentication -> Policies** untuk memastikan tabel tersebut mengizinkan aksi (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) bagi role yang bersangkutan.

### C. Error Saat Deploy di Vercel
1. Buka **Vercel Dashboard -> Project TahsinQu -> Deployments**.
2. Klik deployment yang gagal, lalu baca **Build Logs**.
3. Pastikan semua **Environment Variables** (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dll.) sudah diisi di Vercel Settings.

### D. Tampilan PWA Tidak Berubah Setelah Update
- Service Worker PWA sering menyimpan cache versi lama.
- Lakukan **Hard Refresh** (`Ctrl + Shift + R` di Windows) atau buka DevTools -> tab **Application** -> **Storage** -> **Clear site data**.

---

## 4. Format Laporan Bug (Untuk Mempercepat Perbaikan)
Saat melaporkan bug untuk diperbaiki, sertakan informasi berikut:
1. **Role yang digunakan**: (Admin / Guru / Siswa)
2. **Halaman / Fitur**: (misal: Form Pencatatan Level 1)
3. **Langkah kejadian**: (apa yang diklik sebelum error muncul)
4. **Pesan error**: (copy-paste teks error dari Console/Terminal/Vercel atau screenshot)
