# SVARA SOLO — Jejak Agung & Eksotis Solo

Platform editorial budaya interaktif untuk menelusuri warisan sejarah, pesona tradisi, dan destinasi ikonik di jantung Surakarta (Solo), Jawa Tengah.

- **Live Demo:** https://svarasolo.vercel.app
- **Repository:** https://github.com/naoxzenn/lomba-ftj

---

## Deskripsi Karya

**SVARA SOLO** menghadirkan pengalaman eksplorasi budaya Surakarta dalam format editorial digital bernuansa keraton (hitam obsidian `#120E0E`, marun `#4A0E17`, dan emas `#CFA545`). Pengunjung diajak membuka gerbang pembuka (_opening gate_), menyaksikan penyingkapan udara kompleks Keraton Surakarta, menelusuri bento destinasi warisan hidup, menyusuri linimasa sejarah kota secara sinematik, hingga menjelajahi 16 titik budaya melalui peta interaktif Surakarta yang dilengkapi pemandu digital **Tanya Svāra**.

---

## Teknologi yang Digunakan

- **Framework & Routing:** TanStack Start (`@tanstack/react-start`), TanStack Router, TanStack Query, React 19
- **Build & Bundling:** Vite 8, Nitro (`vercel` preset)
- **Bahasa & Validasi:** TypeScript, Zod
- **Styling & Animasi:** Tailwind CSS v4, CSS kustom (`src/styles.css`), GSAP, komponen UI Radix UI & `lucide-react`
- **Peta Interaktif:** Leaflet & React-Leaflet
- **Runtime & Deployment:** Node.js `>=22` (`nodejs22.x`), Vercel
- **Testing & Kualitas Kode:** Vitest, Testing Library, ESLint, Prettier

---

## Cara Menjalankan

### Prasyarat

- Node.js `>=22` (lihat [.node-version](.node-version)) dan `npm`

### Langkah Instalasi & Pengembangan

```bash
git clone https://github.com/naoxzenn/lomba-ftj.git
cd lomba-ftj
npm install
```

_(Opsional)_ Untuk mengaktifkan pemandu digital **Tanya Svāra** secara lokal, salin `.env.example` menjadi `.env` dan isi kredensial server-side:

```bash
cp .env.example .env
```

Menjalankan server pengembangan:

```bash
npm run dev
```

### Pemeriksaan Kualitas, Pengujian & Build Produksi

```bash
npm run lint
npm test
npm run build
```

---

## Daftar Sumber dan Aset

- **Aset Visual Lokal (`public/images/`):**
  - Ilustrasi dan visual destinasi Surakarta (`keraton-surakarta.png`, `keraton-2.webp`, `pura-mangkunegaran.webp`, `benteng.webp`, `museum-radya-pustaka.webp`, `membatik.webp`, `kauman.webp`, `batik-kauman.webp`, `karawitan.webp`, `masjid-agung-solo.webp`, `masjid-zayed.webp`, `manahan-stadium.webp`, `tahir-museum.webp`, `solo-technopark.webp`, `taman-balekambang.webp`, `taman-sriwedari.webp`, `taman-cerdas.webp`, `tirtonadi.webp`, `maskot.webp`).
  - Tekstur latar dan awan (`awan-reveal.jpg`, `background-kisah.webp`, `background-map.webp`, `background-warisan.webp`).
- **Ikon & Ornamen SVG:**
  - Ornamen Gunungan, motif batik Kawung, dan gerbang keraton SVG kustom di dalam komponen aplikasi.
  - Ikon antarmuka dari `lucide-react` dan favicon lokal `public/favicon.svg`.
- **Data Peta:**
  - Tile peta interaktif dari [OpenStreetMap](https://www.openstreetmap.org/copyright) (`© OpenStreetMap contributors`).
- **Tipografi:**
  - Google Fonts: `Playfair Display`, `Cormorant Garamond`, `Plus Jakarta Sans`, dan `DM Sans`.
- **Integrasi Server-Side Opsional (Tanya Svāra):**
  - Cloudflare Workers AI API & Tavily Search API (dikonfigurasi melalui environment variable server-side).

---

## Penggunaan AI dalam Pengembangan

## Penggunaan AI (AI Disclosure)

Proyek **SVARA SOLO** dikembangkan dengan bantuan alat AI sebagai asisten pendukung teknis dalam proses pengembangan, meliputi:
- **Debugging & Refactoring:** Membantu menelusuri *bug*, merapikan struktur kode, dan mempercepat verifikasi/pengujian.
- **Pembuatan Aset Pendukung (SVG):** Membantu menyusun elemen vektor/ikon pendukung yang disesuaikan dengan identitas visual proyek.
- **Dokumentasi:** Membantu menyusun dan merapikan struktur dokumentasi teknis pada repositori.

Seluruh arah kreatif, kurasi konten budaya Surakarta, penyesuaian antarmuka, pemilihan aset foto/latar, serta keputusan akhir dan pengujian aplikasi dilakukan serta ditinjau secara langsung oleh pengembang.