# Gedung Yudistio

Portofolio [yudistioizza.com](https://yudistioizza.com). Halamannya adalah potongan melintang sebuah gedung. Pengunjung naik lift dari atap sampai lobi, dan setiap lantai berisi satu hal yang pernah saya kerjakan.

| Lantai | Isi |
| --- | --- |
| R Atap | Nama, peran, angka singkat |
| 6 Meja Yudis | Profil dan foto |
| 5 Ruang mesin | Tech stack, dipakai di proyek mana |
| 4 Arsip karier | Pengalaman kerja, pendidikan, sertifikat |
| 3 Studio proyek | Ruang, Kos, AppHub, InsightHub, masing-masing dengan demo kecil |
| 2 Ruko klien | Website INTEX Indonesia, HIP Land, Limus Biz Estate |
| 1 Kantor YIAK | Software house bersama Alvito, brief langsung ke WhatsApp |
| L Lobi | Pintu HRD dan pintu klien |

Ada juga kucing yang bersembunyi, pintu yang bisa dibuka, dan satu lantai yang tidak ada di denah.

## Cara kerja

- Scroll hanya bergerak di dalam satu lantai. Di ujung lantai, scroll terus atau tekan **Turun** untuk naik lift ke lantai berikutnya.
- Tombol lantai di kanan langsung membawa lift ke lantai tujuan.
- **Lewat tangga** di bilah atas membuka versi teks biasa, enak untuk dibaca cepat atau dicetak. Bisa juga lewat `?tangga`.
- Tema siang atau malam mengikuti jam WIB. Paksa dengan `?siang` atau `?malam`.
- Menghormati `prefers-reduced-motion`.

## Teknologi

Vite dan JavaScript biasa, tanpa framework. Semua adegan pixel digambar dengan Canvas 2D, jadi tidak ada library animasi atau 3D yang perlu diunduh.

| Berkas | Isi |
| --- | --- |
| `index.html` | Struktur gedung |
| `src/data.js` | Semua teks: pengalaman, proyek, klien, kontak |
| `src/app.js` | Lift, lantai, demo, dan adegan pixel |
| `src/style.css` | Tampilan |
| `public/` | Gambar, CV, dan `CNAME` |

Untuk mengubah isi, cukup edit `src/data.js`.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil di dist/
npm run deploy    # build lalu terbitkan dist/ ke branch gh-pages
```

Domain `yudistioizza.com` diatur lewat `public/CNAME`, yang ikut tersalin ke `dist/` setiap build.
