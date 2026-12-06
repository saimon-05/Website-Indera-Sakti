# DESIGN.md: Indera Sakti

Sumber arah: PRD Revisi v3.1 (palet, tipografi, 4 halaman) dan gambar referensi tata letak
(hero foto penuh, rel nomor 01-04, strip tiga kolom, empat kartu potret berbingkai, bagian editorial).

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

Design Read: portal informasi wisata sejarah dan kuliner Pulau Penyengat untuk calon wisatawan
(termasuk Malaysia dan Singapura), gaya editorial berbasis foto, gelap di bagian pembuka dan terang
di bagian baca, minimalis.

## Identitas

- Motif: belah ketupat (dari tanda merek), dipakai sebagai pemisah tipis antar bagian. Alasan: motif
  songket Melayu, satu-satunya ornamen, mengulang tanda merek.
- Titik fokus: satu per layar. Hero = judul, kartu potret = foto, panel Gurindam = bait.

## Warna (PRD, 2 inti + 1 aksen + netral)

| Peran | Nilai | Alasan |
|---|---|---|
| Inti gelap | #062F25 | Latar hero, galeri, footer, panel. Dari PRD, dan foto menjadi pusat perhatian. |
| Inti tengah | #0B4F3F | Tombol sekunder, fokus di latar terang, kepala tabel. |
| Aksen | #E5A93C | Hanya tombol utama, nomor rel aktif, tanda merek, total biaya. PRD: aksen khusus fokus. |
| Netral | #FAF8F5, #FFFFFF, #1E2422, #52605B | Latar baca, teks. Kontras diuji terhadap AA. |

Tema gelap pada hero dan galeri dipilih karena foto lapangan menjadi isi utama dan palet PRD
berbasis hijau tua. Bagian baca tetap terang untuk keterbacaan (NF-03).

## Tipografi (PRD NF-03)

- Plus Jakarta Sans: judul hero (800, kapital), navigasi, tombol, isi. Alasan: tegas dan terbaca di atas foto.
- Playfair Display: judul bagian, judul kartu, bait Gurindam. Alasan: suara editorial untuk warisan sejarah.

## Bentuk dan kedalaman

- Radius 4px di semua elemen (satu nilai). Tidak ada bentuk kapsul.
- Tanpa blur kaca, tanpa glow. Bayangan hanya pada modal (elemen yang melayang di atas halaman).
- Spasi: bagian utama 96px, blok dalam 32 sampai 48px, jarak rapat 8 sampai 16px.

## Gerak (MOTION 2)

- Hover dan fokus: transisi 150 sampai 250 ms.
- Rel hero: ganti foto dan teks dengan pudar 300 ms saat diklik. Tidak ada animasi berulang.
- Semua gerak berhenti di bawah `prefers-reduced-motion: reduce`.

