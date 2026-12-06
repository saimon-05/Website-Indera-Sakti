# Indera Sakti — Portal Wisata Sejarah & Kuliner Pulau Penyengat

> *"Menelusuri Mahakarya Sejarah, Peradaban, & Cita Rasa Melayu di Pulau Penyengat"*

Website informasi dan panduan wisata sejarah, budaya, serta kuliner tradisional Pulau Penyengat, Kota Tanjungpinang, Kepulauan Riau. Proyek ini dikembangkan sebagai luaran **Project-Based Learning (PjBL)** pada mata kuliah **Perancangan Web (`INF11115`)**, Program Studi Teknik Informatika, Universitas Maritim Raja Ali Haji.

---

## Tautan Proyek
- **Live Preview (GitHub Pages):** `https://[username-github].github.io/indera-sakti/` *(perbarui setelah GitHub Pages diaktifkan)*
- **Repositori GitHub:** `https://github.com/[username-github]/indera-sakti`

---

## Fitur Utama Website
1. **Beranda (`index.html`):**
   - *Hero banner* Masjid Raya Sultan Riau dengan navigasi *anchor* (`#sorotan`).
   - Sorotan editorial situs bersejarah utama Pulau Penyengat dengan tata letak zigzag.
   - Etalase jelajahi situs cagar budaya serta 4 kuliner khas Pulau Penyengat (*Kue Deram-Deram, Lakse Kuah Lemak, Otak-Otak Penyengat,* dan *Lempeng Sagu*).
   - Widget interaktif penampil acak/berurutan bait **Gurindam Dua Belas** beserta maknanya.
2. **Destinasi & Kuliner (`destinasi.html`):**
   - Katalog terpadu berisi 6 situs cagar budaya dan 4 kuliner khas Melayu.
   - Tombol penyaring (*filter*) kategori dinamis tanpa memuat ulang halaman (*Semua, Situs Religi, Makam Kerajaan, Pertahanan & Adat, Kuliner Khas*).
   - Jendela *pop-up modal* untuk menampilkan rincian sejarah, arsitektur, bahan utama kuliner, jam kunjungan, dan kisaran harga.
3. **Sejarah & Budaya (`sejarah.html`):**
   - Lini masa kronologis Pulau Penyengat (1803–1890) serta tradisi jamuan kuliner Melayu.
   - Panel samping (`<aside>`) berisi profil tokoh penting (*Engku Putri Raja Hamidah* & *Raja Ali Haji*) dan tautan eksternal resmi.
4. **Panduan Wisata (`panduan.html`):**
   - Daftar tahapan perjalanan (`<ol>`) dan tata tertib kawasan cagar budaya (`<ul>`).
   - Tabel perbandingan jadwal dan tarif transportasi serta paket kuliner menggunakan `<thead>`, `<tbody>`, `<tfoot>`, `rowspan`, dan `colspan`.
   - Sematan peta lokasi Pulau Penyengat, kalkulator estimasi biaya perjalanan *real-time*, serta formulir reservasi pemandu dengan validasi sisi klien (`.trim()` dan Regex email).

---

## Tech Stack
Website ini dibangun murni di sisi klien (*client-side*) tanpa menggunakan *framework* eksternal maupun basis data:
- **HTML5 Semantik:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<table>`, `<form>`, serta atribut `data-*`.
- **External CSS3 (`css/style.css`):** CSS Variables (`:root`), *CSS Box Model* (`box-sizing: border-box`), *Flexbox*, *CSS Grid*, penerapan prinsip desain **CRAP** (*Contrast, Repetition, Alignment, Proximity*), dan *Media Queries* untuk 3 *breakpoint* (`<= 600px`, `601px–992px`, `>= 993px`).
- **External Vanilla JavaScript (`js/script.js`):** Manipulasi DOM, penanganan *event* (`click`, `change`, `input`, `submit`), struktur data *Array of Objects*, kalkulator otomatis, serta validasi formulir berbasis Regex.

---

## Struktur Direktori
```text
indera-sakti/
├── index.html          # Halaman 1: Beranda (Hero, Sorotan Sejarah, Kuliner & Gurindam)
├── destinasi.html      # Halaman 2: Direktori 6 Situs Sejarah & 4 Kuliner + Filter & Modal
├── sejarah.html        # Halaman 3: Lini Masa Sejarah (1803–1890), Budaya & Aside Tokoh
├── panduan.html        # Halaman 4: Tahapan, Etika, Tabel Tarif, Peta, Kalkulator & Form
├── README.md           # Dokumentasi proyek, arsitektur berkas, dan panduan instalasi
├── css/
│   └── style.css       # Lembar gaya eksternal terpusat (CRAP, Flexbox, Grid & RWD)
├── js/
│   └── script.js       # Skrip logika interaktif sisi klien & validasi formulir
└── assets/
    └── images/         # Aset visual foto situs sejarah & kuliner Pulau Penyengat
```

---

## Cara Menjalankan Proyek
1. **Unduh atau Clone Repositori:**
   ```bash
   git clone https://github.com/[username-github]/indera-sakti.git
   ```
2. **Buka di Browser atau Code Editor:**
   - Buka folder `indera-sakti/` di **Visual Studio Code**, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.
   - Atau buka berkas `index.html` secara langsung menggunakan peramban modern (Google Chrome, Microsoft Edge, atau Mozilla Firefox).
3. **Pengujian Responsivitas:**
   - Tekan `F12` atau `Ctrl + Shift + M` di peramban untuk menguji tampilan pada resolusi ponsel (`375px`), tablet (`768px`), dan desktop (`1280px`).

---

## Informasi Akademik
- **Mata Kuliah:** Perancangan Web (`INF11115`) — Semester III (2026)
- **Program Studi:** Teknik Informatika — Fakultas Teknik dan Teknologi Kemaritiman
- **Institusi:** Universitas Maritim Raja Ali Haji (UMRAH)
- **Dosen Pengampu:** Berta Erwin SLAM, S.T., M.Kom. & Rifaldi Herikson, M.Kom.