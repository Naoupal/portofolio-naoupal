# Naufal Atmaja — Portfolio

Website portofolio satu halaman (React + Vite + Tailwind v4 + Motion + Lenis).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil di /dist
```

> Catatan: karena nama folder mengandung `&`, kalau `npm run` error di Windows,
> jalankan langsung: `node node_modules/vite/bin/vite.js`.

## Mengubah konten

Semua teks (profil, pengalaman, pendidikan, sertifikat, proyek) ada di
**`src/data/profile.ts`**. Repo GitHub & heatmap kontribusi diambil otomatis
dari akun `Naoupal`.

## Tempat foto

Taruh file di folder `public/` sesuai path berikut. Selama file belum ada,
website otomatis menampilkan **ilustrasi** (lihat `src/site/Illustrations.tsx`).
Begitu foto asli dengan nama yang sama ditaruh, foto asli yang tampil.

| Bagian | Path file | Saran |
|---|---|---|
| Hero (lingkaran kuning) | `public/images/hero.jpg` ✅ sudah diisi | Persegi. Kalau mau PNG transparan, set `heroCutout: true` |
| About | `public/images/about.jpg` ✅ sudah diisi | Foto portrait 4:5 |
| Pengalaman 01 | `public/images/experience/amikom-it-support.jpg` | Landscape / 4:5 |
| Pengalaman 02 | `public/images/experience/asah-dicoding.jpg` | |
| Pengalaman 03 | `public/images/experience/upfriend.jpg` | |
| Pengalaman 04 | `public/images/experience/macro.jpg` | |
| Pengalaman 05 | `public/images/experience/codelix.jpg` | |
| Logo kampus | `public/images/logos/amikom.png` | PNG persegi |
| Logo SMK | `public/images/logos/smk.png` | PNG persegi |
| Proyek Hoax | `public/images/projects/hoax-1.jpg`, `hoax-2.jpg`, `hoax-3.jpg` | 4:3 |
| Proyek Anti-Spoofing | `public/images/projects/spoofing-1.jpg`, `spoofing-2.jpg` | 4:3 |
| Proyek IBM Granite | `public/images/projects/granite-1.jpg`, `granite-2.jpg` | 4:3 |
| Proyek Air Quality | `public/images/projects/air-1.jpg` | 4:3 |
| CV | `public/resume.pdf` | |
| Preview link (OG) | `public/images/og.png` | 1200×630 (bisa pakai banner) |

Nama file bisa diganti, asalkan path di `src/data/profile.ts` ikut diubah.

## Form kontak

Defaultnya, tombol **Send message** membuka aplikasi email pengunjung dengan pesan
yang sudah terisi. Kalau mau pesan langsung masuk ke inbox tanpa membuka aplikasi email:
daftar gratis di https://web3forms.com, lalu isi `contactForm.web3formsAccessKey`
di `src/data/profile.ts`.
