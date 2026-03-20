# AMAN Web App

AMAN (Aksi Mandiri Anti Kekerasan Seksual) adalah web edukasi mobile-first dengan flow:
1. Login pakai nama.
2. Lihat dashboard + video utama YouTube.
3. Selesaikan 9 materi berurutan.
4. Quiz 10 soal terbuka jika semua materi selesai.
5. Lihat leaderboard ala game quiz.
6. Admin melihat overview statistik.
## Stack

- Next.js + Tailwind (frontend)
- PHP Native (API backend)
- MySQL (database)
## Struktur Folder

- `aman-next/` = frontend Next.js
- `api-php/` = endpoint PHP native
- `database/aman_db.sql` = skema database
## Setup Cepat

1. Import SQL:
	- Buka phpMyAdmin.
	- Import file `database/aman_db.sql`.

2. Pastikan API ada di:
	- `http://localhost/intan/api-php`
3. Jalankan frontend:

```bash
cd aman-next
npm install
npm run dev
```

4. Buka:
	- `http://localhost:3000`
## Konfigurasi API Base URL

Buat file `.env.local` di folder `aman-next`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost/intan/api-php
```

## Halaman

- `/` login sederhana (nama saja)
- `/dashboard` overview AMAN + video utama
- `/materi` daftar 9 materi
- `/materi/[id]` detail materi + tombol next
- `/quiz` kuis + pembahasan per soal
- `/leaderboard` ranking pengguna
- `/admin` statistik user dan kuis
