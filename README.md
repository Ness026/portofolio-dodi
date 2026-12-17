# Dodi Rohaedi — Professional Portfolio

Website portofolio statis profesional milik **Dodi Rohaedi** (*Digital Generalist*) yang dibangun dengan **Astro**, **TypeScript**, dan **CSS modern**, dengan dua prioritas utama:
1. Arsitektur modular yang memisahkan data dari tampilan agar mudah diperbarui.
2. Fondasi keamanan web sejak tahap pengembangan hingga deployment di Vercel.

> Proyek ini berdiri sendiri dan **tidak mengubah atau menimpa** repositori LYTHNESS maupun AMBANIMESQD.

## Struktur Folder

```text
dodi-rohaedi-portfolio/
├── public/
│   ├── documents/          # Tempat meletakkan dodi-rohaedi-cv.pdf
│   ├── favicon/            # favicon.svg & apple-touch-icon.png
│   ├── images/
│   │   ├── profile/        # Placeholder foto profil resmi
│   │   ├── projects/       # Placeholder tangkapan layar proyek
│   │   └── og-cover.png    # Gambar Open Graph (1200x630)
│   └── js/
│       └── theme-init.js   # Inisialisasi tema pre-paint (eksternal demi CSP ketat)
├── src/
│   ├── components/
│   │   ├── layout/         # SeoHead, Header, Footer
│   │   ├── sections/       # Hero, About, Projects, Skills, Experience, Education, Certificates, Contact
│   │   └── ui/             # Button, ExternalLink, Icon, PlaceholderBadge, ProjectCard, SectionHeading
│   ├── data/               # Seluruh konten portofolio terpisah dari komponen UI
│   ├── layouts/            # BaseLayout
│   ├── pages/
│   │   ├── projects/       # /projects/ dan studi kasus /projects/[slug]/
│   │   ├── index.astro
│   │   ├── privacy.astro
│   │   ├── 404.astro
│   │   └── robots.txt.ts
│   ├── scripts/            # Interaktivitas klien (i18n aman, tema, filter, copy draft)
│   ├── styles/             # tokens.css, global.css, components.css
│   ├── types/              # Definisi TypeScript domain portofolio
│   ├── utils/              # Validasi URL aman, canonical helper, i18n helper
│   └── env.d.ts
├── .env.example
├── .gitignore
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── vercel.json             # HTTP Security Headers & cache policy
└── README.md
```

Catatan desain:
- Folder `public/icons/` sengaja tidak dibuat agar tidak ada folder kosong; ikon Lucide dirender secara statis melalui komponen `src/components/ui/Icon.astro` tanpa menambah dependensi npm.
- Seluruh tipografi menggunakan *system font stack* (tanpa Google Fonts CDN) untuk meminimalkan permintaan pihak ketiga, menjaga privasi pengunjung, dan memungkinkan CSP ketat (`font-src 'self'`).

## Menjalankan Secara Lokal

Prasyarat: **Node.js >= 20.12.0** dan `npm`.

```bash
cd dodi-rohaedi-portfolio
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Astro (umumnya `http://localhost:4321`).

## Verifikasi & Audit

Jalankan perintah berikut sebelum melakukan deployment atau push ke GitHub:

```bash
npm run check       # Pemeriksaan TypeScript dan template Astro
npm run build       # Build produksi statis ke folder dist/
npm run preview     # Uji hasil build secara lokal
npm audit           # Audit kerentanan dependensi
```

## Memperbarui Konten Portofolio

Seluruh data terpusat di `src/data/`:

| Data | Lokasi File | Catatan |
| --- | --- | --- |
| Identitas, bio, foto profil, status CV | `src/data/profile.ts` | Ubah `cv.available = true` setelah menambahkan PDF di `public/documents/` |
| Daftar proyek & studi kasus | `src/data/projects.ts` | Ganti SVG placeholder di `public/images/projects/` dengan tangkapan layar asli (`.webp`/`.png`) |
| Keahlian | `src/data/skills.ts` | Tanpa skor persentase fiktif |
| Pengalaman | `src/data/experience.ts` | Bedakan proyek independen dari pekerjaan formal |
| Pendidikan | `src/data/education.ts` | Ganti placeholder `[Nama Institusi]` dll. |
| Sertifikat | `src/data/certificates.ts` | Hanya isi kredensial resmi yang dimiliki |
| Kontak & tombol email draf | `src/data/contact.ts` | Ubah `isPlaceholder: false` setelah diisi |

## Menambahkan CV PDF

1. Letakkan file PDF di `public/documents/dodi-rohaedi-cv.pdf`.
2. Pastikan CV tidak berisi informasi pribadi sensitif (seperti nomor KTP atau alamat rumah lengkap).
3. Buka `src/data/profile.ts`, set `cv.available: true`.
4. Jalankan ulang `npm run build`.

## Ringkasan Keamanan yang Diterapkan

- **Zero secret di kode frontend**: hanya `PUBLIC_SITE_URL` opsional yang digunakan; `.env` diblokir oleh `.gitignore`.
- **Zero `innerHTML` / `set:html` / `eval()`**: seluruh perubahan teks bahasa (ID/EN) memakai `textContent`.
- **Validasi tautan**: `src/utils/url.ts` membatasi tautan eksternal hanya ke `https://` dan otomatis memasang `rel="noopener noreferrer"` melalui `<ExternalLink>`.
- **Penyimpanan browser minimal**: `localStorage` hanya menyimpan preferensi `dr_theme` dan `dr_lang`.
- **HTTP Security Headers (`vercel.json`)**:
  - `Content-Security-Policy` ketat (`script-src 'self'`, `style-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, dll.) tanpa `'unsafe-inline'`.
  - `Strict-Transport-Security` (`max-age=31536000; includeSubDomains` — aktif pada domain HTTPS; `preload` sengaja belum diaktifkan sebelum seluruh subdomain diaudit).
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
  - `Cross-Origin-Opener-Policy: same-origin`
- **Source maps dinonaktifkan** pada build produksi (`vite.build.sourcemap: false`).
- **Tanpa formulir palsu**: bagian Kontak memakai penyusun draf pesan lokal (clipboard / `mailto:`) dan tidak mengirim data ke server mana pun. Jika ingin menambah form pengiriman nyata (mis. Formspree atau Vercel Serverless Function + Resend), pastikan menambahkan rate limiting, perlindungan spam, validasi server-side, dan memperbarui `src/pages/privacy.astro` serta CSP `form-action`/`connect-src`.

## Deployment ke Vercel

1. Inisialisasi Git di dalam folder `dodi-rohaedi-portfolio/` dan push ke repositori GitHub Anda (pastikan `.env` tidak ikut ter-commit dengan `git status`).
2. Masuk ke dashboard **Vercel** → **Add New Project** → impor repositori.
3. Framework preset otomatis terdeteksi sebagai **Astro** (`Build Command: npm run build`, `Output Directory: dist`).
4. Tambahkan Environment Variable di Vercel:
   - Key: `PUBLIC_SITE_URL`
   - Value: URL HTTPS produksi Anda (contoh: `https://nama-portofolio.vercel.app` atau domain kustom)
5. Klik **Deploy**. Setelah live:
   - Periksa response header menggunakan `curl -I https://<domain-anda>` atau DevTools → Network.
   - Uji seluruh halaman (`/`, `/projects/`, `/projects/ambanimesqd/`, `/projects/seserahan-by-kalandra/`, `/projects/lythness/`, `/privacy/`, halaman 404).
   - Pastikan tidak ada CSP violation atau error di console browser.
   - Periksa `/robots.txt` dan `/sitemap-index.xml`.
