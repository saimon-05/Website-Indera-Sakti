// Indera Sakti, js/script.js (Vanilla JavaScript, tanpa framework)

function jalankanAplikasi() {
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Menu navigasi (tablet dan ponsel)
  const tombolMenu = document.getElementById('tombol-menu');
  const menuNav = document.getElementById('menu-nav');
  if (tombolMenu && menuNav) {
    const aturMenu = (buka) => {
      menuNav.classList.toggle('tampil', buka);
      tombolMenu.setAttribute('aria-expanded', String(buka));
      tombolMenu.setAttribute('aria-label', buka ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    };
    tombolMenu.addEventListener('click', () => aturMenu(!menuNav.classList.contains('tampil')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuNav.classList.contains('tampil')) {
        aturMenu(false);
        tombolMenu.focus();
      }
    });
  }

  // 2. Rel sorotan 01-04 pada hero beranda (ganti foto, teks, dan tautan)
  const slideHero = [
    { judul: 'Pulau Penyengat', sub: 'Bekas pusat Kesultanan Riau-Lingga di seberang Tanjungpinang. Portal ini memuat 12 situs bersejarah, 2 usaha kuliner warisan raja, dan cara menyeberang dengan pompong.', img: 'assets/images/masjid-raya.jpeg', alt: 'Masjid Raya Sultan Riau di Pulau Penyengat', aksi: 'Baca sejarah singkat pulau', href: 'sejarah.html', p: '25%' },
    { judul: 'Situs bersejarah', sub: 'Masjid Raya, Gedung Tabib, Gedung Tengku Bilik, Balai Adat Melayu, Gedung Mesiu, Istana Kantor, Perigi Putri, dan lima makam kerajaan. Jam kunjungan resmi masih perlu konfirmasi pengelola.', img: 'assets/images/gedung-tabib.jpeg', alt: 'Gedung Tabib Kerajaan', aksi: 'Buka katalog situs', href: 'destinasi.html', p: '50%' },
    { judul: 'Menyeberang', sub: 'Tidak ada jadwal tetap. Pompong berangkat setelah 15 penumpang terkumpul, dengan waktu tunggu umumnya 30 menit sampai 1 jam menurut pengemudi.', img: 'assets/images/pompong.jpeg', alt: 'Perahu pompong di dermaga Pulau Penyengat', aksi: 'Baca cara menyeberang', href: 'panduan.html', p: '75%' },
    { judul: 'Kuliner warisan', sub: 'Kue Deram-Deram Kak Tina dan Air Dohot Kak Siti Zulaiha, dua usaha yang diwawancarai langsung di Pulau Penyengat.', img: 'assets/images/kue-deram-deram.jpeg', alt: 'Kedai Kue Deram-Deram Kak Tina', aksi: 'Lihat 2 usaha kuliner', href: 'destinasi.html?kategori=kuliner', p: '100%' }
  ];
  const tombolSlide = document.querySelectorAll('.rel button[data-slide]');
  const gambarHero = document.getElementById('gambar-hero');
  const heroJudul = document.getElementById('hero-judul');
  const heroSub = document.getElementById('hero-sub');
  const heroAksi = document.getElementById('hero-aksi');
  const isiProgres = document.getElementById('isi-progres');

  if (tombolSlide.length && gambarHero && heroJudul && heroSub && heroAksi) {
    let giliran = 0;

    const tampilkanSlide = (n) => {
      const d = slideHero[n];
      const nomor = ++giliran;
      tombolSlide.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
      heroJudul.textContent = d.judul;
      heroSub.textContent = d.sub;
      heroAksi.textContent = d.aksi;
      heroAksi.setAttribute('href', d.href);
      if (isiProgres) isiProgres.style.width = d.p;

      const tukarFoto = () => {
        if (nomor !== giliran) return;
        const selesai = () => { if (nomor === giliran) gambarHero.classList.remove('ganti'); };
        gambarHero.addEventListener('load', selesai, { once: true });
        gambarHero.addEventListener('error', selesai, { once: true });
        gambarHero.alt = d.alt;
        if (gambarHero.getAttribute('src') === d.img) selesai();
        else gambarHero.src = d.img;
      };

      if (kurangiGerak) { tukarFoto(); return; }
      gambarHero.classList.add('ganti');
      setTimeout(tukarFoto, 300);
    };

    tombolSlide.forEach((b) => b.addEventListener('click', () => tampilkanSlide(Number(b.dataset.slide))));

    const muatAwal = () => slideHero.forEach((d) => { const i = new Image(); i.src = d.img; });
    if ('requestIdleCallback' in window) window.addEventListener('load', () => requestIdleCallback(muatAwal));
    else window.addEventListener('load', () => setTimeout(muatAwal, 1500));
  }

  // 3. Widget Gurindam Dua Belas (12 pasal, F-12)
  const urutan = ['Pertama', 'Kedua', 'Ketiga', 'Keempat', 'Kelima', 'Keenam', 'Ketujuh', 'Kedelapan', 'Kesembilan', 'Kesepuluh', 'Kesebelas', 'Kedua Belas'];
  const gurindam = [
    ['Barang siapa tiada memegang agama,', 'Sekali-kali tiada boleh dibilangkan nama.', 'Agama merupakan pegangan hidup dan pondasi utama kehormatan serta jati diri manusia.'],
    ['Barang siapa mengenal yang empat,', 'Maka ia itulah orang yang ma\'rifat.', 'Mengenal empat sendi ilmu agama (syariat, tarikat, hakikat, dan makrifat) menjadikan seseorang arif.'],
    ['Apabila terpelihara lidah,', 'Niscaya dapat daripadanya faedah.', 'Menjaga tutur kata dan panca indera mendatangkan manfaat serta mencegah perselisihan.'],
    ['Hati itu kerajaan di dalam tubuh,', 'Jikalau zalim segala anggota pun roboh.', 'Hati adalah pusat kendali diri; apabila hati bersih maka baik pula perilaku seluruh anggota tubuh.'],
    ['Jika hendak mengenal orang yang berilmu,', 'Bertanya dan belajar tiadalah jemu.', 'Orang berilmu selalu rendah hati, gemar bertanya, dan tidak pernah jemu menuntut ilmu.'],
    ['Cahari olehmu akan sahabat,', 'Yang boleh dijadikan obat.', 'Pilihlah sahabat sejati yang tulus memberi nasihat kebaikan di kala suka maupun duka.'],
    ['Apabila banyak berkata-kata,', 'Di situlah jalan masuk dusta.', 'Terlalu banyak berbicara tanpa dipikirkan dapat menjerumuskan seseorang pada kebohongan.'],
    ['Barang siapa khianat akan dirinya,', 'Apalagi kepada lainnya.', 'Orang yang tidak jujur pada diri sendiri tidak dapat dipercaya menjaga amanah orang lain.'],
    ['Tahu pekerjaan tak baik, tetapi dikerjakan,', 'Bukannya manusia yaituiah syaitan.', 'Mengetahui perbuatan buruk namun tetap melakukannya adalah sifat tercela yang menjauhkan dari kemuliaan.'],
    ['Dengan bapa jangan durhaka,', 'Supaya Allah tidak murka.', 'Berbakti serta memuliakan kedua orang tua merupakan kewajiban utama agar memperoleh rida Tuhan.'],
    ['Hendaklah berjasa,', 'Kepada yang sebangsa.', 'Setiap insan hendaknya memberi manfaat bagi sesama bangsa dan menjauhi perangai tercela.'],
    ['Raja mufakat dengan menteri,', 'Seperti kebun berpagarkan duri.', 'Musyawarah dan kerja sama pemimpin dengan perangkatnya menjaga ketenteraman negeri.']
  ];

  const tombolLanjut = document.getElementById('tombol-gurindam');
  const tombolMundur = document.getElementById('tombol-sebelumnya');
  const pilihPasal = document.getElementById('pilih-pasal');
  if (tombolLanjut && pilihPasal) {
    let idx = 0;
    const tampilkanPasal = (n) => {
      idx = n;
      const [baris1, baris2, makna] = gurindam[idx];
      document.getElementById('pasal-gurindam').textContent = 'Pasal ' + (idx + 1) + ' dari 12, Pasal ' + urutan[idx];
      document.getElementById('bait-gurindam').replaceChildren(
        document.createTextNode('\u201C' + baris1), document.createElement('br'), document.createTextNode(baris2 + '\u201D')
      );
      const kotakMakna = document.getElementById('makna-gurindam');
      const tebal = document.createElement('strong');
      tebal.textContent = 'Makna:';
      kotakMakna.replaceChildren(tebal, document.createTextNode(' ' + makna));
      pilihPasal.value = String(idx);
    };
    tombolLanjut.addEventListener('click', () => tampilkanPasal((idx + 1) % gurindam.length));
    if (tombolMundur) tombolMundur.addEventListener('click', () => tampilkanPasal((idx - 1 + gurindam.length) % gurindam.length));
    pilihPasal.addEventListener('change', () => tampilkanPasal(Number(pilihPasal.value)));
  }

  // 4. Filter 5 kategori dan pencarian real-time (destinasi.html, F-09)
  const kartuItem = document.querySelectorAll('.kartu-item');
  if (kartuItem.length) {
    const tombolFilter = document.querySelectorAll('.filter button[data-kategori]');
    const statusFilter = document.getElementById('status-filter');
    const kotakKosong = document.getElementById('kosong-filter');
    const pesanKosong = document.getElementById('pesan-kosong');
    const resetFilter = document.getElementById('reset-filter');
    const inputCari = document.getElementById('input-cari');
    const formCari = document.getElementById('form-cari');
    const total = kartuItem.length;
    let kategoriAktif = 'semua';

    // Perbarui angka jumlah pada tombol filter dan tombol reset sesuai kartu di DOM
    const hitungKategori = {};
    kartuItem.forEach((k) => {
      const kat = k.dataset.kategori;
      hitungKategori[kat] = (hitungKategori[kat] || 0) + 1;
    });
    tombolFilter.forEach((b) => {
      const kat = b.dataset.kategori;
      const jumlahKat = kat === 'semua' ? total : (hitungKategori[kat] || 0);
      b.textContent = b.textContent.replace(/\s*\(\d+\)$/, '') + ' (' + jumlahKat + ')';
    });
    if (resetFilter) resetFilter.textContent = 'Tampilkan semua ' + total + ' entri';

    const saring = () => {
      const kunci = inputCari ? inputCari.value.trim() : '';
      const cari = kunci.toLowerCase();
      let jumlah = 0;
      kartuItem.forEach((k) => {
        const cocok = (kategoriAktif === 'semua' || k.dataset.kategori === kategoriAktif) && (cari === '' || k.textContent.toLowerCase().includes(cari));
        k.classList.toggle('sembunyi', !cocok);
        if (cocok) jumlah++;
      });
      if (statusFilter) statusFilter.textContent = 'Menampilkan ' + jumlah + ' dari ' + total + ' entri.';
      if (kotakKosong && pesanKosong) {
        kotakKosong.classList.toggle('sembunyi', jumlah > 0);
        if (jumlah === 0) {
          pesanKosong.textContent = kunci
            ? 'Tidak ada entri yang cocok dengan "' + kunci + '" pada kategori ini. Hapus kata kunci atau tampilkan semua entri.'
            : 'Tidak ada entri pada kategori ini.';
        }
      }
    };

    const pilihKategori = (kat) => {
      kategoriAktif = kat;
      tombolFilter.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kategori === kat)));
      saring();
    };

    tombolFilter.forEach((b) => b.addEventListener('click', () => pilihKategori(b.dataset.kategori)));
    if (resetFilter) resetFilter.addEventListener('click', () => { if (inputCari) inputCari.value = ''; pilihKategori('semua'); });
    if (inputCari) inputCari.addEventListener('input', saring);
    if (formCari) formCari.addEventListener('submit', (e) => { e.preventDefault(); saring(); });

    const param = new URLSearchParams(window.location.search);
    const kategoriUrl = param.get('kategori');
    if (inputCari && param.get('cari')) inputCari.value = param.get('cari');
    if (kategoriUrl && Array.from(tombolFilter).some((b) => b.dataset.kategori === kategoriUrl)) pilihKategori(kategoriUrl);
    else saring();
  }

  // 5. Modal detail adaptif (destinasi.html, F-11)
  const modal = document.getElementById('modal-detail');
  const tombolTutup = document.getElementById('tutup-modal');
  if (modal && tombolTutup) {
    let pemicu = null;
    const isi = (id, teks) => { document.getElementById(id).textContent = teks; };

    const bukaModal = (btn) => {
      const kuliner = btn.dataset.tipe === 'kuliner';
      isi('lbl-1', kuliner ? 'Sejarah dan bahan' : 'Periode sejarah');
      isi('lbl-2', kuliner ? 'Lokasi dan pola ramai' : 'Akses dan jam kunjungan');
      isi('lbl-3', kuliner ? 'Varian dan harga terkonfirmasi' : 'Keunikan arsitektur');
      const gambar = document.getElementById('modal-img');
      gambar.src = btn.dataset.img;
      gambar.alt = btn.dataset.judul;
      isi('modal-kat', btn.dataset.kat);
      isi('modal-judul', btn.dataset.judul);
      isi('val-1', btn.dataset.i1);
      isi('val-2', btn.dataset.i2);
      isi('val-3', btn.dataset.i3);
      isi('modal-desc', btn.dataset.desc);
      pemicu = btn;
      modal.classList.add('tampil');
      document.body.style.overflow = 'hidden';
      tombolTutup.focus();
    };

    const tutupModal = () => {
      if (!modal.classList.contains('tampil')) return;
      modal.classList.remove('tampil');
      document.body.style.overflow = '';
      if (pemicu) pemicu.focus();
    };

    document.querySelectorAll('.tombol-detail').forEach((btn) => btn.addEventListener('click', () => bukaModal(btn)));
    tombolTutup.addEventListener('click', tutupModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) tutupModal(); });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('tampil')) return;
      if (e.key === 'Escape') tutupModal();
      if (e.key === 'Tab') { e.preventDefault(); tombolTutup.focus(); }
    });
  }

  // 6. Kalkulator biaya terverifikasi dan validasi formulir (panduan.html, F-13)
  const form = document.getElementById('form-kunjungan');
  if (form) {
    const inputJumlah = document.getElementById('jumlah');
    const selectPaket = document.getElementById('paket');
    const cekEkstra = document.querySelectorAll('.opsi-ekstra');
    const rp = (n) => 'Rp ' + n.toLocaleString('id-ID');

    const hitung = () => {
      const opsi = selectPaket.options[selectPaket.selectedIndex];
      const harga = Number(opsi.dataset.harga);
      const jumlah = Number(inputJumlah.value);
      const peserta = jumlah > 0 ? jumlah : 0;
      const kapal = peserta > 0 ? Math.ceil(peserta / 15) : 0;
      const biayaPaket = opsi.dataset.satuan === 'orang' ? harga * peserta : harga * kapal;

      let info = 'Masukkan jumlah peserta 1 sampai 50 orang.';
      if (peserta > 0) {
        info = opsi.dataset.satuan === 'orang'
          ? 'Untuk ' + peserta + ' peserta dengan boat putih pelajar (Rp 5.000 per orang).'
          : 'Untuk ' + peserta + ' peserta (' + kapal + ' kapal charter, maks. 15 orang per kapal).';
      }
      document.getElementById('info-hitung').textContent = info;

      let tambahan = 0;
      cekEkstra.forEach((cb) => {
        if (cb.checked) tambahan += cb.dataset.per === 'orang' ? Number(cb.dataset.harga) * peserta : Number(cb.dataset.harga);
      });

      const totalBiaya = biayaPaket + tambahan;
      document.getElementById('biaya-paket').textContent = rp(biayaPaket);
      document.getElementById('biaya-tambahan').textContent = rp(tambahan);
      document.getElementById('total-biaya').textContent = rp(totalBiaya);
      return totalBiaya;
    };

    inputJumlah.addEventListener('input', hitung);
    selectPaket.addEventListener('change', hitung);
    cekEkstra.forEach((cb) => cb.addEventListener('change', hitung));
    hitung();

    const tandaiGalat = (idInput, idPesan, pesan) => {
      const input = document.getElementById(idInput);
      document.getElementById(idPesan).textContent = pesan;
      if (pesan) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('nama').value.trim();
      const email = document.getElementById('email').value.trim();
      const peserta = Number(inputJumlah.value);
      const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const galatNama = nama ? '' : 'Nama lengkap wajib diisi.';
      const galatEmail = !email ? 'Alamat email wajib diisi.' : (polaEmail.test(email) ? '' : 'Format email tidak valid.');
      const galatJumlah = (!peserta || peserta < 1 || peserta > 50) ? 'Jumlah peserta harus 1 sampai 50 orang.' : '';

      tandaiGalat('nama', 'err-nama', galatNama);
      tandaiGalat('email', 'err-email', galatEmail);
      tandaiGalat('jumlah', 'err-jumlah', galatJumlah);

      const hasil = document.getElementById('hasil-form');
      const pertama = [['nama', galatNama], ['email', galatEmail], ['jumlah', galatJumlah]].find((x) => x[1]);
      if (pertama) {
        hasil.classList.add('sembunyi');
        document.getElementById(pertama[0]).focus();
        return;
      }

      const rombongan = document.querySelector('input[name="rombongan"]:checked').value;
      const tebal1 = document.createElement('strong');
      tebal1.textContent = 'Rencana kunjungan valid.';
      const tebal2 = document.createElement('strong');
      tebal2.textContent = rp(hitung());
      hasil.replaceChildren(
        tebal1,
        document.createTextNode(' Terima kasih, ' + nama + ' (' + rombongan + '). Estimasi total untuk ' + peserta + ' orang: '),
        tebal2,
        document.createTextNode('.')
      );
      hasil.classList.remove('sembunyi');
    });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', jalankanAplikasi);
else jalankanAplikasi();
