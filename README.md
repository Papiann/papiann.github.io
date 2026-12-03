# Rafi Favian — Portfolio

Portfolio pribadi yang dibuat dengan Next.js + TypeScript lalu di-export menjadi file statis untuk GitHub Pages. Strukturnya terinspirasi charleshonig.design, dan desainnya mengikuti Apple Human Interface Guidelines (Liquid Glass). Animasi memakai Motion, smooth scroll memakai Lenis.

## Menjalankan di komputer

```bash
npm install        # sekali saja
npm run dev        # buka http://localhost:3000
```

Untuk mengecek hasil akhir persis seperti yang akan online: `npm run build`, lalu `npm run start`.

## Halaman

| Halaman | Isi |
| --- | --- |
| `/` | Hero dengan mosaic yang bisa di-drag, satu layar per proyek, carousel Play, About |
| `/gowes/`, `/feelo/`, `/bixbox/`, `/alumni-ui/`, `/gawe-in/`, `/wiradha/` | Case study: judul, fakta proyek, gambar sampul, daftar isi yang menempel di kiri, isi per bagian, lalu "More work" |

Shortcut keyboard: **H / W / P / A** untuk pindah bagian, **C** untuk Contact.

## Mengganti konten

- **Proyek dan case study:** `content/projects.ts`. Satu entri sudah cukup untuk menghasilkan section di beranda, halaman case study, titik pager, dan kartu "More work". Bagian yang masih kosong ditandai `TODO(Rafi)`.
- **Profil, pengalaman, testimoni, Play, kontak:** `content/site.ts`.
- **Gambar:** simpan di `public/img/`. Kalau formatnya PNG, jalankan `npm run images` untuk mengubahnya ke WebP. Isi `w` dan `h` sesuai ukuran asli gambar, karena tata letak gambar di case study ditentukan dari bentuknya.
- **Warna dan ukuran:** bagian `:root` (mode terang) dan `:root[data-theme="dark"]` (mode gelap) di `app/globals.css`. Warna aksen ada di `--accent`.

## Online

Setiap push ke `main` otomatis di-build dan dipublikasikan oleh GitHub Actions (`.github/workflows/deploy.yml`). Supaya jalan, di GitHub buka **Settings › Pages** lalu ubah **Source** menjadi **GitHub Actions** (cukup sekali).
