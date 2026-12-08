# Undangan Pernikahan Achmad Rozikin & Reva Dwi Anggun Prasasti

Website undangan digital responsif untuk Cloudflare Pages + Pages Functions + Cloudflare D1.

## Fitur
- Personal link tamu: `https://domain-anda.pages.dev/?to=Nama+Tamu`
- Nama tamu otomatis tampil di cover dan terisi pada formulir RSVP.
- RSVP kehadiran tersimpan di D1.
- Ucapan/doa tersimpan di D1 dan ditampilkan pada halaman undangan.
- Dashboard admin untuk tambah, edit, hapus tamu, salin link, serta melihat RSVP.
- Foto utama menggunakan foto yang diberikan.
- Countdown menuju akad nikah 20 Desember 2026; resepsi 21 Desember 2026.
- Tombol berbagi undangan melalui WhatsApp (membuka pilihan kontak WhatsApp).
- Musik latar gamelan disertakan sebagai `music.mp3`, dengan kontrol ON/OFF pada website.

## Deploy ke Cloudflare Pages

### 1. Buat database D1
1. Login ke Cloudflare Dashboard.
2. Buka **Workers & Pages → D1 SQL Database → Create database**.
3. Beri nama `undangan-achmad-reva`.
4. Buka database, pilih **Console**, lalu jalankan seluruh isi `schema.sql`.

### 2. Hubungkan project ke Pages
1. Upload folder project ini ke repository GitHub (atau unggah project sesuai opsi Direct Upload Pages).
2. Di Cloudflare buka **Workers & Pages → Create → Pages** dan hubungkan repository.
3. Framework preset pilih **None**; Build command kosong; Build output directory isi `/` atau `.` sesuai metode deployment.
4. Setelah project dibuat, buka **Settings → Functions → D1 database bindings**.
5. Tambahkan binding dengan Variable name `DB`, pilih database `undangan-achmad-reva`.
6. Tambahkan Environment Variables untuk Production:
   - `ADMIN_PASSWORD` = password admin yang kuat dan unik.
   - `SESSION_SECRET` = string acak panjang (minimal 32 karakter).
7. Simpan lalu lakukan redeploy.

### 3. Perbarui wrangler.toml (opsional, untuk Wrangler CLI)
Ganti `database_id` dengan ID D1 database milik Anda. Jangan pernah membagikan password admin atau SESSION_SECRET.

### 4. Buka website dan dashboard
- Website: `https://nama-project.pages.dev/`
- Undangan personal: `https://nama-project.pages.dev/?to=Budi`
- Admin: `https://nama-project.pages.dev/admin.html`

Login menggunakan nilai `ADMIN_PASSWORD`.

## Menghubungkan domain sendiri
Cloudflare Pages → project → Custom domains → Set up a custom domain. Ikuti instruksi DNS yang diberikan Cloudflare.

## Informasi yang belum diberikan
- Jam akad/resepsi: sengaja tidak dicantumkan karena belum diberikan. Edit teks `Waktu acara akan diinformasikan kemudian.` pada `index.html` setelah jam ditetapkan.
- Tanggal akad: Minggu, 20 Desember 2026.
- Tanggal resepsi: Senin, 21 Desember 2026.
- Musik gamelan dari pengguna sudah disertakan sebagai `music.mp3`. Pastikan Anda memiliki hak untuk menggunakannya secara publik.
- Lokasi: saat ini menggunakan label “Kediaman Mempelai Wanita” dan tautan Google Maps yang diberikan.

## Catatan teknis
- Data RSVP, daftar tamu, dan ucapan disimpan di Cloudflare D1 setelah binding `DB` aktif.
- Dashboard admin dilindungi password dan cookie sesi HttpOnly, Secure, SameSite=Strict (masa sesi 8 jam).
- Ucapan tampil publik setelah dikirim. Jika ingin moderasi sebelum tampil, ubah `approved` default menjadi 0 dan buat endpoint moderasi admin.
- Sebelum undangan disebar, uji RSVP, ucapan, login admin, tambah tamu, dan link personal setelah deployment.
