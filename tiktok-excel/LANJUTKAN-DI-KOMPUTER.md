# Serah terima: seri TikTok "Excel dari Nol"

Baca file ini dulu, lalu `KURIKULUM.md` dan `episode-01/sumber/`.

## Keputusan pemilik (wajib diikuti)
- Pembawa: Arip, diposisikan sebagai **admin gudang**. Bukan supervisor, bukan "ahli Excel dunia".
- Perkenalan persis: "Halo, saya Arip, kita kasih tahu excel."
- Suara: suara clone pemilik sendiri, dari aplikasi Voicebox atau folder "suara saya" di komputer. Jangan pakai suara AI bawaan.
- Wajah: avatar dari foto pemilik. Targetnya avatar yang berbicara.
- Materi: mulai dari dasar (layar dan tombol) sampai mahir. Lihat `KURIKULUM.md`.
- Ada promosi produk digital di LYNK (template Excel, paket SOP, e-book). Produknya belum dibuat, jadi belum boleh ditawarkan seolah sudah tersedia.
- Bahasa Indonesia, praktis, contoh dari pekerjaan gudang.

## Kondisi terakhir
- Episode 1: animasi 1080x1920 selesai, 69 detik, **belum bersuara**, foto masih diam.
- `percontohan-qty-teks/`: contoh gaya lama dengan suara AI bawaan. Jangan diunggah. Materinya dipakai lagi untuk Episode 8.
- Belum ada yang diunggah ke TikTok.

## Langkah berikutnya
1. Pastikan Node.js, ffmpeg, dan Playwright (dengan Chromium) tersedia. Minta izin sebelum memasang.
2. Minta pemilik menunjukkan foto aslinya, salin ke `episode-01/sumber/foto.png`. Foto resolusi besar lebih baik untuk avatar.
3. Cari file di folder "suara saya" dan periksa apakah Voicebox punya API lokal. Jika tidak ada, minta pemilik mengekspor audio secara manual.
4. Buat narasi dari `episode-01/naskah-rekaman.txt`, satu file per baris bila bisa. Simpan gabungannya sebagai `episode-01/sumber/narasi.mp3`.
5. Durasi adegan di `naskah.js` masih **perkiraan** dari panjang teks. Ganti dengan durasi audio asli tiap baris sebelum render.
6. Cek gambar: `node render.js 2 9 30`. Render penuh: `node render.js`, hasilnya `episode-01/episode-01.mp4`.
7. Tunjukkan hasilnya ke pemilik untuk disetujui, baru bahas avatar bicara dan Episode 2.

## Batasan
- Repo ini **publik**. Jangan commit foto, rekaman suara, atau video berwajah pemilik.
- Jangan mengunggah ke TikTok atau YouTube, dan jangan memakai layanan berbayar, tanpa persetujuan pemilik.
- Saat diunggah, aktifkan label konten AI, serta label promosi bila menawarkan produk.
