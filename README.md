# PENYENGAT KITE — Portal Informasi Wisata Pulau Penyengat

> *Warisan Sejarah, Budaya, dan Religi Melayu Kesultanan Riau-Lingga*

PENYENGAT KITE merupakan website informasi awal yang mengintegrasikan informasi destinasi bersejarah, sejarah dan budaya Melayu, kuliner lokal, serta transportasi pompong di Pulau Penyengat, Kota Tanjungpinang, Provinsi Kepulauan Riau. Website ini dikembangkan sebagai proyek mata kuliah **Perancangan Web (INF11115)** pada Program Studi Teknik Informatika, Universitas Maritim Raja Ali Haji (UMRAH).

Website ditujukan untuk membantu calon pengunjung memperoleh gambaran awal dan menyiapkan kunjungan melalui informasi yang disusun dari observasi dan wawancara lapangan, referensi ilmiah, serta sumber terkait yang dicantumkan pada halaman website.

---

## Fitur dan Halaman Website

Website terdiri atas empat halaman utama yang saling terhubung melalui navigasi utama.

### 1. Beranda (`index.html`)

- Menampilkan hero banner dengan sorotan informasi utama Pulau Penyengat.
- Menyediakan empat slide informasi yang dapat dipilih pengguna, meliputi warisan Kesultanan Riau-Lingga, tujuh situs bersejarah, produk kuliner lokal, dan operasional transportasi pompong.
- Menampilkan pengenalan empat ruang informasi utama website.
- Memuat bagian **Gurindam Dua Belas** yang memungkinkan pengguna memilih pasal serta menelusuri bait dan penjelasan maknanya melalui kontrol interaktif.
- Menyediakan tautan akses cepat menuju halaman Destinasi, Sejarah, dan Panduan.

### 2. Destinasi (`destinasi.html`)

- Menampilkan katalog berisi **12 entri**, terdiri atas **7 situs bersejarah** dan **5 produk kuliner lokal**.
- Menyediakan pencarian berdasarkan nama atau kata kunci.
- Menyediakan filter kategori: Semua, Situs Religi & Cagar Budaya, Bangunan Bersejarah & Adat, Makam Tokoh, dan Kuliner Lokal.
- Menampilkan jumlah entri yang sesuai dengan pencarian dan filter.
- Menyediakan tombol untuk menampilkan kembali seluruh entri ketika hasil pencarian tidak ditemukan.
- Menampilkan detail setiap entri melalui pop-up modal, termasuk gambar, kategori, informasi ringkas, dan keterangan yang tersedia.

**Tujuh situs bersejarah:**
1. Masjid Raya Sultan Riau
2. Gedung Tabib Kerajaan
3. Gedung Tengku Bilik
4. Balai Adat Melayu
5. Makam Raja Haji Fisabilillah
6. Makam Raja Ali Haji
7. Makam Engku Putri

**Lima produk kuliner lokal:**
1. Air Dohot
2. Deram-deram (Kedai Mak Tina)
3. Serundeng Ikan
4. Sambal Lumat
5. Otak-otak

### 3. Sejarah (`sejarah.html`)

- Menyajikan narasi mengenai kedudukan Pulau Penyengat dalam sejarah Kesultanan Riau-Lingga-Johor-Pahang.
- Membahas nilai religi dan keberadaan situs cagar budaya.
- Memuat informasi mengenai adat istiadat, pelestarian budaya, tokoh, dan warisan literasi Melayu, termasuk Gurindam Dua Belas.
- Menampilkan bagian **Klasifikasi Sumber Informasi** yang membedakan dua kelompok rujukan:
  - **Literatur Ilmiah**, sebagai landasan konseptual dan historis.
  - **Wawancara & Observasi Lapangan**, sebagai dasar informasi praktis mengenai transportasi pompong, produk kuliner, dan objek destinasi.

### 4. Panduan (`panduan.html`)

- Menjelaskan mekanisme operasional penyeberangan pompong, termasuk sistem antrean penumpang umum dan informasi layanan khusus pelajar serta charter.
- Menyediakan panduan memilih layanan penyeberangan.
- Memuat persiapan dan etika kunjungan ke kawasan Pulau Penyengat.
- Menampilkan tabel informasi operasional dan tarif pompong.
- Menyediakan kalkulator simulasi estimasi biaya berdasarkan jenis layanan dan jumlah pengunjung.
- Menyediakan formulir rencana kunjungan yang menghasilkan kartu ringkasan di halaman setelah data wajib divalidasi.

**Catatan mengenai transportasi:** informasi penumpang umum pada website menjelaskan sistem antrean tanpa jadwal keberangkatan tetap, dengan kapasitas maksimal 15 penumpang per kapal dan estimasi waktu tunggu sekitar 30–60 menit. Tarif dan ketentuan layanan ditampilkan sebagai informasi berdasarkan dokumentasi observasi dan wawancara lapangan. Estimasi biaya pada kalkulator bukan penawaran harga resmi maupun bukti pembayaran.

---

## Teknologi yang Digunakan

Website dikembangkan sebagai aplikasi **front-end statis** tanpa framework JavaScript, backend, maupun basis data.

- **HTML5:** menyusun struktur halaman dengan elemen semantik, navigasi, katalog, tabel, formulir, dan komponen modal.
- **CSS3 (`css/style.css`):** mengatur variabel warna, tipografi, komponen antarmuka, tata letak, Flexbox, Grid, dan tampilan visual website.
- **CSS responsif (`css/responsive.css`):** mengatur penyesuaian tampilan untuk tablet dan perangkat dengan lebar layar lebih kecil.
- **JavaScript murni / Vanilla JavaScript (`js/script.js`):** menangani menu navigasi, hero interaktif, komponen Gurindam Dua Belas, pencarian dan filter katalog, modal detail, kalkulator estimasi biaya, serta validasi dan pembuatan ringkasan formulir.
- **Google Fonts:** menggunakan Playfair Display dan Plus Jakarta Sans untuk tipografi.
- **Aset lokal:** foto destinasi, kuliner, transportasi, dan logo disimpan di direktori `assets/images/`.

### Interaksi JavaScript

Logika interaktif pada website meliputi:

1. Menu navigasi untuk perangkat mobile, termasuk penutupan menu melalui tombol `Escape`.
2. Pergantian slide hero pada halaman Beranda.
3. Pemilihan pasal, navigasi bait, dan tampilan makna Gurindam Dua Belas.
4. Pencarian real-time dan filter lima kategori pada halaman Destinasi.
5. Pop-up modal untuk melihat detail situs bersejarah dan kuliner.
6. Kalkulator estimasi biaya penyeberangan.
7. Validasi formulir rencana kunjungan dan pembuatan kartu ringkasan berdasarkan data yang dimasukkan.

---

## Struktur Direktori

```text
Penyengat-Kite.Kel-5/
├── index.html                 # Beranda dan sorotan informasi utama
├── destinasi.html             # Katalog 7 situs bersejarah dan 5 kuliner
├── sejarah.html               # Sejarah, budaya Melayu, dan sumber informasi
├── panduan.html               # Panduan pompong, tarif, kalkulator, dan formulir
├── DESIGN.md                  # Dokumentasi desain antarmuka
├── PRD.md                     # Product Requirements Document
├── css/
│   ├── style.css              # Gaya utama dan komponen antarmuka
│   └── responsive.css         # Penyesuaian tampilan responsif
├── js/
│   └── script.js              # Seluruh fungsi interaktif website
└── assets/
    └── images/                # Logo dan gambar destinasi, kuliner, serta pompong
```

---

## Cara Menjalankan Website

Website dapat dijalankan secara lokal karena seluruh halaman dibuat menggunakan HTML, CSS, dan JavaScript sisi klien.

1. **Ekstrak berkas proyek** `Penyengat-Kite.Kel-5.zip`.
2. **Buka folder proyek** `Penyengat-Kite.Kel-5` menggunakan Visual Studio Code atau editor kode lainnya.
3. **Jalankan website** dengan salah satu cara berikut:
   - Gunakan ekstensi **Live Server** di Visual Studio Code, kemudian klik kanan `index.html` dan pilih **Open with Live Server**.
   - Buka berkas `index.html` secara langsung menggunakan browser modern.
4. Gunakan menu navigasi untuk membuka halaman Destinasi, Sejarah, dan Panduan.

Koneksi internet diperlukan untuk memuat Google Fonts. File gambar, CSS, dan JavaScript utama tersedia di dalam folder proyek.

---

## Pengujian

Pengujian antarmuka dapat dilakukan pada browser desktop maupun perangkat dengan ukuran layar berbeda. Periksa hal-hal berikut:

- Navigasi ant halaman dan menu pada tampilan mobile.
- Pergantian slide hero dan interaksi Gurindam Dua Belas.
- Pencarian, filter kategori, dan modal detail pada halaman Destinasi.
- Perhitungan biaya untuk setiap pilihan layanan pompong.
- Validasi kolom wajib dan tampilan kartu ringkasan formulir rencana kunjungan.
- Keterbacaan teks, gambar, dan tata letak pada ukuran layar desktop, tablet, dan ponsel.

---

## Batasan Implementasi

- Website merupakan media informasi awal berbasis front-end dan tidak menggunakan backend atau basis data.
- Pencarian, filter, modal, kalkulator, dan formulir dijalankan di browser pengguna.
- Formulir rencana kunjungan hanya menghasilkan ringkasan pada halaman; tidak mengirimkan reservasi ke pengelola atau menyimpan data ke server.
- Kalkulator menampilkan simulasi estimasi biaya berdasarkan pilihan layanan dan jumlah pengunjung, bukan transaksi atau konfirmasi tarif.
- Informasi operasional, harga, dan ketersediaan layanan dapat berubah sehingga pengguna perlu melakukan konfirmasi langsung kepada penyedia layanan terkait.

---

## Informasi Akademik

- **Proyek:** PENYENGAT KITE — Portal Informasi Wisata Pulau Penyengat
- **Mata Kuliah:** Perancangan Web (`INF11115`)
- **Program Studi:** Teknik Informatika
- **Fakultas:** Fakultas Teknik dan Teknologi Kemaritiman
- **Institusi:** Universitas Maritim Raja Ali Haji (UMRAH)
- **Dosen Pengampu:** Berta Erwin SLAM, S.T., M.Kom. dan Rifaldi Herikson, M.Kom.
