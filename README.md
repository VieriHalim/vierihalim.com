# vierihalim.com

Portofolio resmi [Vieri Halim](https://vierihalim.com/) · Versi 34 · 26 Desember 2026

Situs statis ini mendukung bahasa Inggris, Mandarin, dan Indonesia, tema terang dan gelap, lima brand di bagian Ekosistem, serta 42 halaman sertifikat. Di ponsel, nama, logo, dan garis progres brand aktif bergeser ke tengah setiap lima detik.

## Memulihkan situs dari ZIP

1. Ekstrak seluruh arsip. Simpan satu salinan ZIP asli sebagai cadangan.
2. Unggah **isi folder `dist/`** ke direktori utama situs pada hosting statis. Pastikan `index.html`, `assets/`, dan `certificates/` berada di tingkat yang sama. Pertahankan nama dan kapitalisasi file.
3. Cek halaman utama, [Ekosistem](https://vierihalim.com/#ecosystem), dan salah satu [halaman sertifikat](https://vierihalim.com/certificates/claude-code-101/). Pertahankan pemetaan folder ke `index.html` agar setiap sertifikat bisa dibuka lewat URL-nya.

Arsip menyertakan hasil build dan daftar pemeriksaan `SHA256SUMS.txt`. Di Linux, jalankan `sha256sum -c SHA256SUMS.txt` setelah mengekstrak ZIP untuk memeriksa keutuhan berkas sebelum mengedit.

Saat memulihkan dari GitHub, buat `dist/` terlebih dahulu dengan `npm run build`. Untuk hosting yang membangun dari Git, gunakan perintah tersebut dan pilih direktori keluaran `dist`. Gunakan situs di akar domain karena tautan aset dimulai dengan `/`.

## Menjalankan dan memeriksa

Gunakan Node.js 22.13 atau yang lebih baru dengan npm. Semua skrip memakai modul bawaan Node.js. Jalankan dari folder yang memuat `package.json`.

```sh
npm test
npm run build
npm run preview
```

Buka [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Hentikan server dengan Ctrl+C. Perintah build membuat ulang seluruh folder `dist/`, jadi simpan perubahan di kode sumber. Untuk melihat pratinjau dari kode sumber, jalankan `npm run dev` dan muat ulang server setelah mengedit.

## Panduan berkas

| Lokasi | Fungsi |
| --- | --- |
| `src/content.mjs`, `src/design.mjs`, `src/ui.mjs` | Isi dan terjemahan antarmuka |
| `src/render.mjs`, `src/style.css` | Struktur halaman, metadata, dan desain responsif |
| `src/app.js`, `src/art.js`, `src/shared.js`, `src/opening.js` | Navigasi, interaksi Ekosistem, tema, bahasa, dan animasi pembuka |
| `src/ecosystem.mjs`, `src/assets/ecosystem/` | Deskripsi, tujuan tautan, dan logo brand |
| `src/credentials.mjs`, `src/assets/certificates/`, `src/viewer.js` | Katalog, gambar, thumbnail, dan halaman sertifikat |
| `src/assets/portrait/`, `src/assets/fonts/` | Foto profil AVIF dan WebP, font, serta lisensi font |
| `public/` | Ikon, robots.txt, dan sitemap.xml |
| `scripts/`, `src/build.mjs`, `src/verify*.mjs` | Pembuatan situs, pratinjau, dan pengujian |

Pertahankan nomor dan alamat halaman saat memperbarui sertifikat. Pastikan data pribadi sudah ditutup pada gambar utama dan thumbnail sebelum menggantinya.

## Cakupan cadangan

Paket ini menyimpan kode sumber, aset publik, skrip, dan panduan pemulihan. Pengaturan DNS, akun hosting, serta kredensial akses dikelola terpisah. Publikasikan hanya isi `dist/` ke server web.

## Ownership

Copyright © 2026 Vieri Halim. All rights reserved.

Original portfolio source and visual system belong to Vieri Halim. Removing visible attribution does not transfer ownership of the original design or source. See [LICENSE](LICENSE) and the individual font licenses in [src/assets/fonts/](src/assets/fonts/).
