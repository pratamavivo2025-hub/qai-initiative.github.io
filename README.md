# Q-AI — Official Website

Situs statis (HTML, CSS, JavaScript) untuk Q-AI, independent technology initiative. Tanpa build tool.

## Struktur
- `index.html` — seluruh konten dan struktur halaman
- `style.css` — desain, warna (variabel di `:root`), responsif
- `script.js` — animasi (GSAP, Lenis, Motion), menu mobile, skeleton gambar
- Library dimuat lewat CDN, jadi perlu internet saat membuka situs. Jika CDN gagal, situs tetap tampil tanpa animasi.

## Jalankan lokal
Buka `index.html` di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8000
```
lalu buka http://localhost:8000

## Deploy lewat GitHub
1. Buat repo baru di GitHub.
2. Upload semua file (pastikan `index.html` ada di root repo), lalu commit.

## Hubungkan ke Vercel
1. Di Vercel: Add New → Project → pilih repo tadi.
2. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory.
3. Klik Deploy. Setiap push ke GitHub akan otomatis deploy ulang.

## Update konten
- Teks: edit `index.html` (cari bagian section, misalnya `id="research"`).
- Email kontak: cari `mailto:` di bagian `#contact`.
- Warna: ubah variabel di `:root` pada `style.css`.
- Foto: ganti URL `src` pada tag `<img>` (simpan `width`, `height`, dan `alt`).
