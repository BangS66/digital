# Undangan Pernikahan Rozikin & Reva

Website undangan statis untuk Cloudflare Pages. Tidak memakai database, backend, login admin, atau build process.

## Personalisasi nama tamu

Nama tamu diambil langsung dari parameter URL `to`.

Contoh:
- `https://NAMA-PROJECT.pages.dev/?to=Budi`
- `https://NAMA-PROJECT.pages.dev/?to=Siti`
- `https://NAMA-PROJECT.pages.dev/?to=Keluarga+Besar`
- `https://NAMA-PROJECT.pages.dev/?to=Bapak%20Andi%20sekeluarga`

Jika parameter `to` tidak ada, website menampilkan `Tamu Undangan`.

## Deploy ke Cloudflare Pages melalui GitHub

1. Upload seluruh ISI folder ini ke root repository GitHub (jangan membuat folder bertingkat `undangan-achmad-reva/undangan-achmad-reva/`).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pilih repository GitHub dan branch `main`.
4. Framework preset: `None`.
5. Build command: kosong / None.
6. Build output directory: `/` atau `.` sesuai pilihan dashboard. Jika root directory repository adalah root, gunakan `.`.
7. Jangan isi deploy command `npx wrangler deploy`. Untuk project Pages statis, Cloudflare mengelola deployment-nya.
8. Simpan dan deploy.

## Isi website
- `index.html`, `style.css`, `app.js`
- `assets-photo.png` foto pasangan
- `music.mp3` musik gamelan
- `README.md`

## Catatan
Versi sederhana ini hanya menampilkan undangan dan nama tamu dari URL. RSVP tersimpan, ucapan tersimpan, dan dashboard admin tidak disertakan karena fitur-fitur tersebut membutuhkan backend/database. Untuk konfirmasi kehadiran, tambahkan nomor WhatsApp tujuan jika ingin dibuatkan tombol RSVP WhatsApp.
