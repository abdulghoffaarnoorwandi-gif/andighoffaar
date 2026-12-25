SISKA & ANDI — WEBSITE LAMARAN V3
24 Januari 2027, 10.00–12.00 WIB

CARA PAKAI (DATABASE LAMA TETAP DIPAKAI)
1. Extract ZIP ini ke folder baru. Jangan hapus folder website yang lama dulu.
2. Buka config.js versi lama dengan Notepad. Salin URL Apps Script yang berakhir /exec.
3. Buka config.js versi baru dengan Notepad, tempel URL di dalam tanda kutip menggantikan PASTE_URL_APPS_SCRIPT_LAMA_DI_SINI, lalu Ctrl+S.
   Jangan menempelkan ADMIN_TOKEN ke config.js.
4. Buka index.html di Chrome. Scroll sampai RSVP dan lakukan tes dengan nama TEST.
5. Pastikan pesan "Konfirmasi kamu sudah tersimpan" tampil dan baris benar-benar masuk ke sheet RSVP.
   Uji juga opsi "Maaf, berhalangan" (jumlah harus 0).
   Bila konfirmasi belum dapat diverifikasi, cek Google Sheets dahulu sebelum mengirim ulang agar tidak ada data ganda.
6. Buka admin.html untuk dashboard. Masukkan ADMIN_TOKEN yang sebelumnya dibuat di Apps Script Project Settings. Token tidak boleh diberikan kepada tamu.
7. Setelah berhasil, upload semua isi folder (termasuk assets) ke hosting statis seperti GitHub Pages.
   index.html adalah halaman utama. admin.html boleh tetap terpisah untuk pemilik acara.

BACKEND
Tidak perlu membuat Google Sheets baru, mengganti Apps Script, atau deploy ulang.
Website memakai kontrak Apps Script yang sebelumnya diberikan:
action=rsvp, guestName, phone, attendance (Hadir / Tidak hadir), guestCount, message.
Dashboard memakai action=adminSummary dan token yang dimasukkan manual.
Website menampilkan keberhasilan hanya jika respons API menyatakan success:true.
Jika Apps Script memblokir akses respons dari origin website, cek Sheet sebelum mengulang dan konsultasikan penyesuaian backend; jangan mengubah fetch menjadi no-cors lalu menganggap pasti berhasil.

CATATAN
- Countdown menggunakan waktu Jakarta, 24 Januari 2027 pukul 10.00 WIB.
- Jam acara ditulis 10.00–12.00 WIB agar tidak ambigu.
- Nama ballroom mengikuti desain final: Kamojang Mini Ballroom. Tombol maps membuka pencarian alamat hotel; cek titik lokasi sebelum membagikan.
- Maksimal jumlah tamu per RSVP adalah 5 sesuai backend lama.
- Semua gambar dan font tersimpan di assets, jadi tidak perlu layanan font eksternal.
- Tidak ada musik otomatis.
- Uji dengan endpoint asli perlu dilakukan setelah URL milikmu ditempel.
