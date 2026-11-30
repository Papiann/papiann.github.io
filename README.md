# Papiann Portfolio — versi kode sendiri

Hasil rekonstruksi dari https://papiann.framer.website. Isinya HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa build step.

## Isi folder

```
index.html                  Beranda (grid kartu + judul besar yang berganti saat hover)
about/index.html            About (intro yang terang saat di-scroll, testimoni, pengalaman)
portfolio/index.html        Daftar proyek
portfolio/gowes/index.html  Detail proyek GoWes
portfolio/feelo/index.html  Detail proyek Feelo
contact/index.html          Kontak
404.html                    Halaman tidak ditemukan
assets/css/style.css        Semua gaya + breakpoint
assets/js/main.js           Interaksi (tema, jam Jakarta, animasi, transisi halaman)
assets/js/lenis.min.js      Smooth scroll (library yang sama dengan situs Framer)
assets/fonts/               Open Sauce Sans & Open Sauce Two (self-hosted)
scripts/download-images.sh  Pindahkan gambar dari CDN Framer ke folder sendiri
```

## Yang sudah dibuat sama dengan versi Framer

- Breakpoint sama: Desktop ≥1440, Laptop 1025–1439, Tablet 700–1024, Phone <700
- Token warna mode gelap/terang dan tombol tema di pojok kanan atas (pilihan disimpan di browser)
- Jam Jakarta live, label yang "menggulung" saat hover, judul besar di beranda yang berganti (About / Portfolio / Contact / Stack / Resume / Hey 👋)
- Ticker logo tools (60 px/detik), marquee, animasi muncul per huruf/kata, efek parallax gambar proyek
- Transisi antarhalaman (wipe + geser 5%, 0,6 detik)

## Langkah 1: simpan gambar secara lokal (sangat disarankan)

Saat ini gambar masih dimuat dari `framerusercontent.com`. Kalau nanti proyek Framer dihapus, gambarnya ikut hilang. Jalankan sekali dari folder ini:

```bash
bash scripts/download-images.sh
```

Semua gambar akan masuk ke `assets/images/` dan link di HTML/CSS otomatis diganti.

## Langkah 2: coba di komputer

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

(Sebaiknya jangan buka lewat double-click `file://`, karena sebagian browser memblokir font lokal.)

## Langkah 3: online-kan

Pilih salah satu, semuanya gratis:

- **Vercel**: `npx vercel` di folder ini, atau drag-and-drop folder di vercel.com/new
- **Netlify**: drag-and-drop folder ke app.netlify.com/drop
- **GitHub Pages**: push ke repo, lalu Settings → Pages → Deploy from branch

Semua link memakai path relatif, jadi situs ini juga jalan di subfolder (misalnya `username.github.io/portfolio/`).

## Mengubah konten

- Teks proyek, testimoni, dan pengalaman langsung ada di file HTML masing-masing halaman.
- Menambah proyek: salin folder `portfolio/gowes/`, ganti isinya, lalu tambahkan kartunya di `portfolio/index.html`.
- Warna tema ada di bagian atas `assets/css/style.css` (`:root` untuk gelap, `html[data-theme="light"]` untuk terang).
