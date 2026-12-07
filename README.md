# Q-AI — Official Website

Situs statis (HTML, CSS, JavaScript) untuk Q-AI, independent technology initiative. Tanpa build tool.

## Struktur
- `index.html` — konten dan struktur halaman
- `style.css` — sistem desain: warna di `:root`, tipografi 3 peran (Space Grotesk, Instrument Serif, IBM Plex Mono), responsif
- `script.js` — loader, teks kinetik, scroll storytelling (GSAP ScrollTrigger), smooth scroll (Lenis), menu dan indikator nav (Motion), tombol magnetik, kursor
- Library dimuat lewat CDN. Jika CDN gagal atau pengguna memilih reduced motion, situs tampil statis tanpa animasi.

## Jalankan lokal
```bash
python3 -m http.server 8000
```
Buka http://localhost:8000 (atau buka `index.html` langsung).

## Deploy lewat GitHub
1. Buat repo baru di GitHub.
2. Upload semua file, pastikan `index.html` ada di root repo, lalu commit.

## Hubungkan ke Vercel
1. Vercel → Add New → Project → pilih repo.
2. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory.
3. Deploy. Setiap push ke GitHub otomatis deploy ulang.

## Update konten
- Teks: edit `index.html` (cari section berdasarkan `id`, misalnya `id="research"`).
- Manifesto: paragraf `#words`; kata di dalam `<mark>` tampil sebagai aksen lime serif.
- Email: cari `mailto:` di `#contact`.
- Warna dan font: variabel di `:root` pada `style.css`.
- Foto: ganti `src` pada `<img>`; simpan `width`, `height`, dan `alt`.
