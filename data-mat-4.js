window.EXTERNAL_PACKAGES = window.EXTERNAL_PACKAGES || [];

window.EXTERNAL_PACKAGES.push({
  // ================= IDENTITAS MAPEL (EDIT SESUAI MAPEL) =================
  id: "mat-4-ganjil",              // Ganti ID unik (huruf kecil, tanpa spasi)
  jenjang: "sd",                    // Pilih: "sd" atau "smp"
  kelas: "Kelas 4",                 // Contoh: "Kelas 6" atau "Kelas 9"
  mapel: "MATEMATIKA",                    // Nama mata pelajaran
  deskripsi: "Latihan soal & ringkasan materi lengkap 1 tahun (semester 1 & 2).",
  lynkUrl: "https://lynk.id/buguruisma", // Ganti dengan link produk Lynk.id

  bab: [
    // =====================================================================
    // BAB 1
    // =====================================================================
    {
      id: "bab-1",
      nomor: 1,
      judul: "Bilangan Cacah sampai 10.000 dan Operasinya",

      // GANTI baris 'materi: [],' di bawah dengan hasil kode materi Bab 1 (akhiri dengan koma)
      materi: [
  {
    judul: "Subbab 1: Membaca, Menulis, dan Nilai Tempat Bilangan sampai 10.000",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="180" rx="12" fill="#F8FAFC"/>
      <text x="300" y="30" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Nilai Tempat Bilangan 4.325</text>
      
      <!-- Kotak Ribuan -->
      <rect x="25" y="48" width="125" height="110" rx="8" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2"/>
      <text x="87.5" y="72" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">RIBUAN</text>
      <text x="87.5" y="114" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="#1E3A8A">4</text>
      <text x="87.5" y="144" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#1E40AF">Nilai: 4.000</text>

      <!-- Kotak Ratusan -->
      <rect x="165" y="48" width="125" height="110" rx="8" fill="#DCFCE7" stroke="#22C55E" stroke-width="2"/>
      <text x="227.5" y="72" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">RATUSAN</text>
      <text x="227.5" y="114" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="#14532D">3</text>
      <text x="227.5" y="144" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#166534">Nilai: 300</text>

      <!-- Kotak Puluhan -->
      <rect x="305" y="48" width="125" height="110" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
      <text x="367.5" y="72" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#B45309">PULUHAN</text>
      <text x="367.5" y="114" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="#78350F">2</text>
      <text x="367.5" y="144" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#92400E">Nilai: 20</text>

      <!-- Kotak Satuan -->
      <rect x="445" y="48" width="125" height="110" rx="8" fill="#FCE7F3" stroke="#EC4899" stroke-width="2"/>
      <text x="507.5" y="72" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#BE185D">SATUAN</text>
      <text x="507.5" y="114" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="#831843">5</text>
      <text x="507.5" y="144" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#9D174D">Nilai: 5</text>
    </svg>`,
    gambarCaption: "Tabel nilai tempat dan nilai angka pada bilangan 4.325.",
    isi: `
      <p>Bilangan cacah 4 angka terdiri atas empat posisi nilai tempat, yaitu <strong>ribuan, ratusan, puluhan, dan satuan</strong>. Tanda titik (.) digunakan untuk memisahkan angka ribuan agar mudah dibaca.</p>
      <ul>
        <li><strong>4.325</strong> dibaca: <em>empat ribu tiga ratus dua puluh lima</em>.</li>
        <li><strong>3.205</strong> dibaca: <em>tiga ribu dua ratus lima</em> (angka 0 di puluhan tidak perlu dibaca).</li>
        <li><strong>10.000</strong> dibaca: <em>sepuluh ribu</em>.</li>
      </ul>
      <div class="formula-box">Nilai Tempat = Posisi Angka (ribuan, ratusan, puluhan, satuan)<br>Nilai Angka = Besar nilainya (misal angka 3 di ratusan bernilai 300)</div>
    `,
    catatan: "Hati-hati saat membaca angka 0 di tengah bilangan! Contoh: 3.205 dibaca 'tiga ribu dua ratus lima', bukan 'tiga ribu dua puluh lima'."
  },
  {
    judul: "Subbab 2: Membandingkan dan Mengurutkan Bilangan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="130" rx="12" fill="#F8FAFC"/>
      <text x="300" y="28" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Posisi Bilangan pada Garis Bilangan</text>
      
      <!-- Garis utama -->
      <line x1="40" y1="75" x2="560" y2="75" stroke="#334155" stroke-width="3"/>
      <polygon points="560,75 550,69 550,81" fill="#334155"/>
      <polygon points="40,75 50,69 50,81" fill="#334155"/>

      <!-- Titik 3.000 -->
      <line x1="80" y1="67" x2="80" y2="83" stroke="#64748B" stroke-width="2"/>
      <text x="80" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">3.000</text>

      <!-- Titik 3.450 -->
      <circle cx="240" cy="75" r="6" fill="#EF4444"/>
      <text x="240" y="58" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">3.450</text>

      <!-- Titik 3.500 -->
      <line x1="300" y1="67" x2="300" y2="83" stroke="#64748B" stroke-width="2"/>
      <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">3.500</text>

      <!-- Titik 3.820 -->
      <circle cx="440" cy="75" r="6" fill="#2563EB"/>
      <text x="440" y="58" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">3.820</text>

      <!-- Titik 4.000 -->
      <line x1="520" y1="67" x2="520" y2="83" stroke="#64748B" stroke-width="2"/>
      <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">4.000</text>
    </svg>`,
    gambarCaption: "Pada garis bilangan, semakin ke kanan nilai bilangan semakin besar (3.450 < 3.820).",
    isi: `
      <p>Untuk membandingkan dua bilangan cacah, kita menggunakan tiga tanda perbandingan:</p>
      <table>
        <tr><th>Simbol</th><th>Arti</th><th>Contoh</th></tr>
        <tr><td><strong>&gt;</strong></td><td>Lebih dari (lebih besar)</td><td>4.520 &gt; 4.390</td></tr>
        <tr><td><strong>&lt;</strong></td><td>Kurang dari (lebih kecil)</td><td>3.450 &lt; 3.820</td></tr>
        <tr><td><strong>=</strong></td><td>Sama dengan</td><td>2.500 = 2.500</td></tr>
      </table>
      <p><strong>Langkah membandingkan bilangan:</strong></p>
      <ol>
        <li>Bandingkan angka paling kiri dulu (<strong>ribuan</strong>).</li>
        <li>Jika ribuannya sama, lanjut bandingkan <strong>ratusan</strong>.</li>
        <li>Jika masih sama, lanjut ke <strong>puluhan</strong>, lalu <strong>satuan</strong>.</li>
      </ol>
    `,
    catatan: "Ingat trik mulut buaya: mulut tanda selalu terbuka menghadap bilangan yang lebih besar! Contoh: 3.450 < 3.820."
  },
  {
    judul: "Subbab 3: Komposisi dan Dekomposisi Bilangan",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Setiap bilangan bisa disusun dari gabungan nilai tempatnya, dan bisa juga diuraikan kembali.</p>
      <ul>
        <li><strong>Komposisi (Menyusun):</strong> Menggabungkan nilai tempat menjadi satu bilangan utuh.<br>Contoh: 2.000 + 800 + 40 + 5 = <strong>2.845</strong>.</li>
        <li><strong>Dekomposisi (Mengurai):</strong> Memecah satu bilangan menjadi penjumlahan nilai tempatnya.<br>Contoh: <strong>3.456</strong> = 3.000 + 400 + 50 + 6.</li>
      </ul>
      <div class="formula-box">Dekomposisi Fleksibel:<br>1.734 = 1.000 + 700 + 30 + 4<br>1.734 = 1.700 + 34<br>1.734 = 1.600 + 134</div>
      <p>Mengurai bilangan dengan berbagai cara sangat membantu saat kita menghitung uang atau melakukan penjumlahan dan pengurangan cepat.</p>
    `,
    catatan: "Komposisi = menggabung (dari bagian kecil jadi utuh). Dekomposisi = mengurai (dari utuh dipecah jadi bagian kecil)."
  },
  {
    judul: "Subbab 4: Pembulatan dan Penaksiran Bilangan Cacah",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="130" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Pembulatan 364 ke Ratusan Terdekat</text>
      
      <line x1="60" y1="80" x2="540" y2="80" stroke="#334155" stroke-width="3"/>
      
      <!-- 300 -->
      <line x1="80" y1="70" x2="80" y2="90" stroke="#334155" stroke-width="3"/>
      <text x="80" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#475569">300</text>
      
      <!-- 350 (tengah) -->
      <line x1="300" y1="72" x2="300" y2="88" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="300" y="112" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748B">350 (tengah)</text>

      <!-- 364 -->
      <circle cx="362" cy="80" r="6" fill="#EF4444"/>
      <text x="362" y="62" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">364</text>

      <!-- Panah ke 400 -->
      <path d="M 372 72 Q 445 38 512 70" fill="none" stroke="#16A34A" stroke-width="2.5" stroke-dasharray="5,3"/>
      <polygon points="516,72 505,72 511,62" fill="#16A34A"/>
      <text x="445" y="48" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">Lebih dekat ke 400</text>

      <!-- 400 -->
      <line x1="520" y1="70" x2="520" y2="90" stroke="#16A34A" stroke-width="3"/>
      <text x="520" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">400</text>
    </svg>`,
    gambarCaption: "Karena 364 melewati titik tengah 350, maka dibulatkan ke atas menjadi 400.",
    isi: `
      <p><strong>Pembulatan</strong> digunakan untuk menyederhanakan bilangan ke puluhan, ratusan, atau ribuan terdekat. Perhatikan satu angka tepat di sebelah kanannya:</p>
      <div class="formula-box">Angka 0, 1, 2, 3, 4 → Dibulatkan ke BAWAH (tetap)<br>Angka 5, 6, 7, 8, 9 → Dibulatkan ke ATAS (+1)</div>
      <table>
        <tr><th>Jenis Pembulatan</th><th>Angka yang Dicek</th><th>Contoh</th></tr>
        <tr><td>Puluhan terdekat</td><td>Satuan</td><td>7<strong>3</strong> ≈ 70 &nbsp;|&nbsp; 7<strong>6</strong> ≈ 80</td></tr>
        <tr><td>Ratusan terdekat</td><td>Puluhan</td><td>3<strong>6</strong>4 ≈ 400 &nbsp;|&nbsp; 3<strong>2</strong>9 ≈ 300</td></tr>
        <tr><td>Ribuan terdekat</td><td>Ratusan</td><td>1.<strong>4</strong>28 ≈ 1.000 &nbsp;|&nbsp; 1.<strong>8</strong>10 ≈ 2.000</td></tr>
      </table>
      <p><strong>Penaksiran</strong> adalah memperkirakan hasil hitung dengan membulatkan bilangannya dulu. Contoh taksiran ratusan terdekat: 287 + 412 ≈ 300 + 400 = <strong>700</strong>.</p>
    `,
    catatan: "Simbol '≈' dibaca 'kira-kira sama dengan'. Selalu cek tepat satu angka di kanan nilai tempat yang diminta!"
  },
  {
    judul: "Subbab 5: Penjumlahan dan Pengurangan sampai 1.000",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Penjumlahan dan pengurangan bilangan ratusan dapat dikerjakan dengan <strong>cara bersusun</strong> (sejajarkan satuan, puluhan, dan ratusan) atau <strong>cara mengurai</strong>.</p>
      <p><strong>Contoh Penjumlahan Menyimpan: 368 + 257</strong></p>
      <ol>
        <li>Satuan: 8 + 7 = 15 (tulis <strong>5</strong>, simpan 1 ke puluhan).</li>
        <li>Puluhan: 1 + 6 + 5 = 12 (tulis <strong>2</strong>, simpan 1 ke ratusan).</li>
        <li>Ratusan: 1 + 3 + 2 = <strong>6</strong>.</li>
      </ol>
      <div class="formula-box">368 + 257 = 625</div>
      <p><strong>Contoh Pengurangan Meminjam: 742 - 268</strong></p>
      <ol>
        <li>Satuan: 2 tidak bisa dikurangi 8. Pinjam 1 puluhan (10) dari 4, sehingga menjadi 12 - 8 = <strong>4</strong>.</li>
        <li>Puluhan: Sisa 3 tidak bisa dikurangi 6. Pinjam 1 ratusan (10 puluhan) dari 7, sehingga menjadi 13 - 6 = <strong>7</strong>.</li>
        <li>Ratusan: Sisa 6 - 2 = <strong>4</strong>.</li>
      </ol>
      <div class="formula-box">742 - 268 = 474</div>
    `,
    catatan: "Untuk mengecek apakah jawaban penguranganmu benar, jumlahkan kembali hasilnya: 474 + 268 = 742. Cocok!"
  },
  {
    judul: "Subbab 6: Perkalian dan Pembagian Bilangan sampai 100",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="155" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Hubungan Perkalian dan Pembagian</text>

      <!-- Kelompok 1 -->
      <rect x="45" y="42" width="150" height="58" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <circle cx="75" cy="71" r="10" fill="#EF4444"/>
      <circle cx="105" cy="71" r="10" fill="#EF4444"/>
      <circle cx="135" cy="71" r="10" fill="#EF4444"/>
      <circle cx="165" cy="71" r="10" fill="#EF4444"/>

      <!-- Kelompok 2 -->
      <rect x="225" y="42" width="150" height="58" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <circle cx="255" cy="71" r="10" fill="#EF4444"/>
      <circle cx="285" cy="71" r="10" fill="#EF4444"/>
      <circle cx="315" cy="71" r="10" fill="#EF4444"/>
      <circle cx="345" cy="71" r="10" fill="#EF4444"/>

      <!-- Kelompok 3 -->
      <rect x="405" y="42" width="150" height="58" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <circle cx="435" cy="71" r="10" fill="#EF4444"/>
      <circle cx="465" cy="71" r="10" fill="#EF4444"/>
      <circle cx="495" cy="71" r="10" fill="#EF4444"/>
      <circle cx="525" cy="71" r="10" fill="#EF4444"/>

      <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">3 kelompok × 4 bola = 12 bola &nbsp;|&nbsp; 12 bola ÷ 3 kelompok = 4 bola</text>
    </svg>`,
    gambarCaption: "Perkalian adalah penjumlahan berulang, sedangkan pembagian adalah kebalikannya.",
    isi: `
      <ul>
        <li><strong>Perkalian</strong> adalah penjumlahan berulang dengan bilangan yang sama. Perkalian bersifat <strong>komutatif (pertukaran)</strong>, artinya 3 × 4 = 4 × 3 = 12.</li>
        <li><strong>Pembagian</strong> adalah pengurangan berulang sampai habis atau membagi sama rata. Pembagian adalah kebalikan dari perkalian.</li>
      </ul>
      <div class="formula-box">Jika 3 × 4 = 12, maka:<br>12 ÷ 3 = 4 &nbsp;dan&nbsp; 12 ÷ 4 = 3</div>
      <p><strong>Strategi cepat perkalian &amp; pembagian puluhan:</strong></p>
      <ol>
        <li><strong>24 × 3</strong> → Urai 24 menjadi 20 + 4.<br>Hitung: (20 × 3) + (4 × 3) = 60 + 12 = <strong>72</strong>.</li>
        <li><strong>84 ÷ 4</strong> → Urai 84 menjadi 80 + 4.<br>Hitung: (80 ÷ 4) + (4 ÷ 4) = 20 + 1 = <strong>21</strong>.</li>
      </ol>
    `,
    catatan: "Ingat! Sifat pertukaran (komutatif) hanya berlaku pada penjumlahan dan perkalian, TIDAK berlaku pada pengurangan dan pembagian."
  }
],

      // GANTI baris 'latihan: [],' di bawah dengan hasil kode latihan Bab 1 (akhiri dengan koma)
      latihan: [
        {
          id: "b1-l1",
          soal: "Di perpustakaan SD terdapat 5.048 buku cerita anak. Jika nama bilangan tersebut dituliskan dalam huruf, cara membacanya yang tepat adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Lima ribu empat ratus delapan",
            "Lima ribu empat puluh delapan",
            "Lima ratus empat puluh delapan",
            "Lima ribu delapan puluh empat"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. Lima ribu empat puluh delapan.</strong></p><p>Mari perhatikan nilai tempat setiap angka pada bilangan 5.048:</p><div class="formula-box">5 ribuan + 0 ratusan + 4 puluhan + 8 satuan</div><ol><li>Angka 5 di tempat ribuan dibaca <em>lima ribu</em>.</li><li>Angka 0 di tempat ratusan tidak perlu dibaca.</li><li>Angka 4 di tempat puluhan dan 8 di tempat satuan dibaca <em>empat puluh delapan</em>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika angka 0 berada di tengah bilangan (seperti di ratusan pada 5.048), lewati pembacaan nilai tempat nol tersebut agar tidak salah ucap."
        },
        {
          id: "b1-l2",
          soal: "Sebuah toko alat tulis mencatat stok buku gambar sebanyak 6.732 buah. Nilai tempat dan nilai angka dari angka 7 pada bilangan tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Ribuan dan 7.000",
            "Puluhan dan 70",
            "Ratusan dan 700",
            "Satuan dan 7"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Ratusan dan 700.</strong></p><p>Kita uraikan posisi setiap angka pada 6.732 dari kiri ke kanan:</p><div class="formula-box">6 (ribuan = 6.000) | 7 (ratusan = 700) | 3 (puluhan = 30) | 2 (satuan = 2)</div><ol><li>Angka 7 berada di posisi ketiga dari kanan, yaitu nilai tempat <strong>ratusan</strong>.</li><li>Besar nilainya adalah 7 × 100 = <strong>700</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Nilai tempat menunjukkan posisi (ribuan, ratusan, puluhan, satuan), sedangkan nilai angka menunjukkan besar nilainya (misal 700)."
        },
        {
          id: "b1-l3",
          soal: "Panitia kegiatan sekolah menyiapkan delapan ribu sembilan puluh tiga paket alat tulis. Lambang bilangan yang tepat untuk jumlah paket tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "8.093",
            "8.903",
            "8.930",
            "8.039"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 8.093.</strong></p><p>Susun setiap nilai tempatnya secara berurutan:</p><div class="formula-box">8.000 + 0 + 93 = 8.093</div><ol><li>Delapan ribu ditulis <strong>8.000</strong>.</li><li>Ratusan tidak disebutkan sehingga bernilai <strong>0</strong>.</li><li>Sembilan puluh tiga ditulis <strong>93</strong> di bagian puluhan dan satuan.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pastikan bilangan cacah empat angka memiliki tepat 4 digit setelah tanda titik ribuan (atau 3 digit di belakang titik ribuan)."
        },
        {
          id: "b1-l4",
          soal: "Perhatikan posisi titik A dan titik B pada garis bilangan di atas. Tanda perbandingan yang tepat untuk bilangan A ... bilangan B adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="135" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Garis Bilangan 6.000 sampai 7.000</text>
            <line x1="40" y1="80" x2="560" y2="80" stroke="#334155" stroke-width="3"/>
            <polygon points="560,80 550,74 550,86" fill="#334155"/>
            <polygon points="40,80 50,74 50,86" fill="#334155"/>
            <line x1="80" y1="72" x2="80" y2="88" stroke="#64748B" stroke-width="2"/>
            <text x="80" y="110" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">6.000</text>
            <circle cx="190" cy="80" r="6" fill="#EF4444"/>
            <text x="190" y="58" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#DC2626">A (6.250)</text>
            <line x1="300" y1="72" x2="300" y2="88" stroke="#64748B" stroke-width="2"/>
            <text x="300" y="110" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">6.500</text>
            <circle cx="410" cy="80" r="6" fill="#2563EB"/>
            <text x="410" y="58" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">B (6.750)</text>
            <line x1="520" y1="72" x2="520" y2="88" stroke="#64748B" stroke-width="2"/>
            <text x="520" y="110" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">7.000</text>
          </svg>`,
          gambarCaption: "Posisi titik A (6.250) berada di sebelah kiri titik B (6.750) pada garis bilangan antara 6.000 dan 7.000.",
          opsi: [
            ">",
            "<",
            "=",
            "≥"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. &lt;.</strong></p><p>Bandingkan nilai bilangan A (6.250) dan bilangan B (6.750):</p><div class="formula-box">6.250 &lt; 6.750</div><ol><li>Angka ribuan keduanya sama, yaitu 6.</li><li>Bandingkan angka ratusannya: 2 kurang dari 7 (2 &lt; 7).</li><li>Pada garis bilangan, A juga terletak di sebelah kiri B sehingga nilainya lebih kecil.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada garis bilangan mendatar, semakin ke kiri nilai bilangan semakin kecil, dan semakin ke kanan nilainya semakin besar."
        },
        {
          id: "b1-l5",
          soal: "Empat siswa mencatat jumlah langkah kaki mereka selama jalan sehat: 3.450, 3.540, 3.405, dan 3.504. Urutan jumlah langkah dari yang terbanyak ke tersedikit adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "3.405, 3.450, 3.504, 3.540",
            "3.540, 3.450, 3.504, 3.405",
            "3.504, 3.540, 3.450, 3.405",
            "3.540, 3.504, 3.450, 3.405"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 3.540, 3.504, 3.450, 3.405.</strong></p><p>Urutkan dari bilangan paling besar ke paling kecil dengan mengecek nilai tempat secara berurutan:</p><div class="formula-box">3.540 &gt; 3.504 &gt; 3.450 &gt; 3.405</div><ol><li>Ribuannya sama (3), maka cek ratusan: kelompok ratusan 5 lebih besar dari ratusan 4.</li><li>Antara 3.540 dan 3.504, puluhan 4 lebih besar dari 0 sehingga 3.540 di depan 3.504.</li><li>Antara 3.450 dan 3.405, puluhan 5 lebih besar dari 0 sehingga 3.450 di depan 3.405.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Bandingkan selalu mulai dari nilai tempat paling kiri (ribuan, lalu ratusan, puluhan, dan terakhir satuan)."
        },
        {
          id: "b1-l6",
          soal: "Sebuah pabrik membuat 4.000 botol air mineral ukuran besar, 600 botol ukuran sedang, dan 8 botol ukuran mini. Hasil komposisi seluruh botol tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "4.680 botol",
            "4.068 botol",
            "4.608 botol",
            "4.860 botol"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 4.608 botol.</strong></p><p>Gabungkan setiap bagian nilai tempat menjadi satu bilangan utuh:</p><div class="formula-box">4.000 + 600 + 0 + 8 = 4.608</div><ol><li>Ribuan = 4.000; ratusan = 600; satuan = 8.</li><li>Karena tidak ada bagian puluhan, isi posisi puluhan dengan angka <strong>0</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Komposisi bilangan berarti menyusun bagian-bagian nilai tempat menjadi satu bilangan utuh; jangan lupa angka 0 jika ada nilai tempat yang kosong."
        },
        {
          id: "b1-l7",
          soal: "Dina menguraikan bilangan 2.450 secara fleksibel menjadi 2.000 + 300 + X. Nilai X yang tepat agar kalimat matematika tersebut benar adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "150",
            "50",
            "100",
            "250"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 150.</strong></p><p>Cari bagian yang belum tertulis dengan mengurangkan total terhadap bagian yang sudah ada:</p><div class="formula-box">X = 2.450 - (2.000 + 300) = 2.450 - 2.300 = 150</div><ol><li>Jumlahkan bagian yang sudah diketahui: 2.000 + 300 = 2.300.</li><li>Kurangkan 2.450 dengan 2.300 untuk memperoleh <strong>150</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Dekomposisi fleksibel memungkinkan satu bilangan diurai dengan berbagai kombinasi penjumlahan selama total nilainya tetap sama."
        },
        {
          id: "b1-l8",
          soal: "Jarak rumah Bayu ke taman kota adalah 783 m. Jika jarak tersebut dibulatkan ke ratusan terdekat, hasilnya adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "700 m",
            "780 m",
            "800 m",
            "880 m"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 800 m.</strong></p><p>Untuk membulatkan ke ratusan terdekat, perhatikan angka di tempat <strong>puluhan</strong>:</p><div class="formula-box">783 ≈ 800</div><ol><li>Pada 7<strong>8</strong>3, angka puluhannya adalah 8.</li><li>Karena 8 ≥ 5, bulatkan ke atas (ratusan bertambah 1 menjadi 8, lalu puluhan dan satuan menjadi 0).</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Pembulatan ke ratusan terdekat selalu melihat angka puluhannya: jika 5 atau lebih, naikkan ratusan ke atas."
        },
        {
          id: "b1-l9",
          soal: "Hasil panen semangka tahun ini mencapai 4.389 buah. Jika jumlah panen tersebut dibulatkan ke ribuan terdekat, hasilnya adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "5.000 buah",
            "4.000 buah",
            "4.400 buah",
            "4.300 buah"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 4.000 buah.</strong></p><p>Untuk membulatkan ke ribuan terdekat, perhatikan angka di tempat <strong>ratusan</strong>:</p><div class="formula-box">4.389 ≈ 4.000</div><ol><li>Pada 4.<strong>3</strong>89, angka ratusannya adalah 3.</li><li>Karena 3 &lt; 5, bulatkan ke bawah sehingga ribuannya tetap 4 dan angka di belakangnya menjadi 0.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Pembulatan ke ribuan terdekat melihat angka ratusannya: angka 0 sampai 4 dibulatkan ke bawah."
        },
        {
          id: "b1-l10",
          soal: "Rani membeli buku tulis seharga 385 rupiah (dalam satuan koin mainan) dan penghapus seharga 219 rupiah. Taksiran jumlah uang yang harus dibayar Rani ke ratusan terdekat adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "500",
            "550",
            "700",
            "600"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 600.</strong></p><p>Bulatkan tiap bilangan ke ratusan terdekat dulu, baru jumlahkan:</p><div class="formula-box">385 + 219 ≈ 400 + 200 = 600</div><ol><li>385 memiliki puluhan 8 (≥ 5) → dibulatkan menjadi <strong>400</strong>.</li><li>219 memiliki puluhan 1 (&lt; 5) → dibulatkan menjadi <strong>200</strong>.</li><li>Jumlahkan: 400 + 200 = <strong>600</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pada soal penaksiran, bulatkan setiap bilangan sesuai aturan terlebih dahulu sebelum melakukan penjumlahan atau pengurangan."
        },
        {
          id: "b1-l11",
          soal: "Pada kegiatan bakti sosial, kelas 4A mengumpulkan 476 kaleng bekas dan kelas 4B mengumpulkan 358 kaleng bekas. Jumlah seluruh kaleng yang terkumpul adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "834 kaleng",
            "824 kaleng",
            "734 kaleng",
            "844 kaleng"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 834 kaleng.</strong></p><p>Hitung penjumlahan bersusun dengan teknik menyimpan:</p><div class="formula-box">476 + 358 = 834</div><ol><li>Satuan: 6 + 8 = 14 (tulis <strong>4</strong>, simpan 1 ke puluhan).</li><li>Puluhan: 1 + 7 + 5 = 13 (tulis <strong>3</strong>, simpan 1 ke ratusan).</li><li>Ratusan: 1 + 4 + 3 = <strong>8</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Saat menjumlahkan bersusun ke bawah, sejajarkan nilai tempat dan jangan lupa menambahkan angka simpanan ke nilai tempat berikutnya."
        },
        {
          id: "b1-l12",
          soal: "Pedagang memiliki 823 butir telur. Sebanyak 467 butir telur terjual hari ini. Sisa telur pedagang yang belum terjual adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "366 butir",
            "456 butir",
            "356 butir",
            "346 butir"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 356 butir.</strong></p><p>Kerjakan pengurangan bersusun dengan teknik meminjam:</p><div class="formula-box">823 - 467 = 356</div><ol><li>Satuan: 3 tidak cukup dikurangi 7; pinjam 1 puluhan dari 2 sehingga menjadi 13 - 7 = <strong>6</strong>.</li><li>Puluhan: sisa 1 tidak cukup dikurangi 6; pinjam 1 ratusan dari 8 sehingga menjadi 11 - 6 = <strong>5</strong>.</li><li>Ratusan: sisa 7 - 4 = <strong>3</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Setiap kali meminjam 1 dari tempat di kirinya, kurangi angka tempat peminjam sebanyak 1 dan tambahkan 10 ke tempat yang dipinjam."
        },
        {
          id: "b1-l13",
          soal: "Perhatikan susunan kotak kelereng pada gambar di atas. Kalimat perkalian yang sesuai dengan gambar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Susunan Kotak Kelereng</text>
            <rect x="24" y="40" width="124" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <circle cx="54" cy="64" r="9" fill="#EF4444"/><circle cx="86" cy="64" r="9" fill="#EF4444"/><circle cx="118" cy="64" r="9" fill="#EF4444"/>
            <circle cx="54" cy="96" r="9" fill="#EF4444"/><circle cx="86" cy="96" r="9" fill="#EF4444"/><circle cx="118" cy="96" r="9" fill="#EF4444"/>
            <rect x="166" y="40" width="124" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <circle cx="196" cy="64" r="9" fill="#EF4444"/><circle cx="228" cy="64" r="9" fill="#EF4444"/><circle cx="260" cy="64" r="9" fill="#EF4444"/>
            <circle cx="196" cy="96" r="9" fill="#EF4444"/><circle cx="228" cy="96" r="9" fill="#EF4444"/><circle cx="260" cy="96" r="9" fill="#EF4444"/>
            <rect x="308" y="40" width="124" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <circle cx="338" cy="64" r="9" fill="#EF4444"/><circle cx="370" cy="64" r="9" fill="#EF4444"/><circle cx="402" cy="64" r="9" fill="#EF4444"/>
            <circle cx="338" cy="96" r="9" fill="#EF4444"/><circle cx="370" cy="96" r="9" fill="#EF4444"/><circle cx="402" cy="96" r="9" fill="#EF4444"/>
            <rect x="450" y="40" width="124" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <circle cx="480" cy="64" r="9" fill="#EF4444"/><circle cx="512" cy="64" r="9" fill="#EF4444"/><circle cx="544" cy="64" r="9" fill="#EF4444"/>
            <circle cx="480" cy="96" r="9" fill="#EF4444"/><circle cx="512" cy="96" r="9" fill="#EF4444"/><circle cx="544" cy="96" r="9" fill="#EF4444"/>
          </svg>`,
          gambarCaption: "Terdapat 4 kotak terpisah dan tiap kotak memuat 6 lingkaran merah yang tersusun dalam 2 baris × 3 kolom.",
          opsi: [
            "4 × 5 = 20",
            "4 × 6 = 24",
            "6 × 6 = 36",
            "4 × 8 = 32"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 4 × 6 = 24.</strong></p><p>Hitung banyaknya kelompok (kotak) dan banyaknya isi pada setiap kelompok:</p><div class="formula-box">4 kotak × 6 kelereng = 24 kelereng</div><ol><li>Ada <strong>4</strong> kotak yang sama besar.</li><li>Setiap kotak berisi <strong>6</strong> kelereng (3 di atas dan 3 di bawah).</li><li>Total kelereng = 6 + 6 + 6 + 6 = <strong>24</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Perkalian menyatakan (banyak kelompok) × (isi tiap kelompok), yang sama artinya dengan penjumlahan berulang."
        },
        {
          id: "b1-l14",
          soal: "Seorang pengrajin membuat 3 keranjang anyaman. Setiap keranjang berisi 28 buah salak. Jumlah seluruh salak dalam ketiga keranjang tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "64 buah",
            "74 buah",
            "94 buah",
            "84 buah"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 84 buah.</strong></p><p>Uraikan bilangan 28 menjadi puluhan dan satuan agar mudah dikalikan:</p><div class="formula-box">3 × 28 = 3 × (20 + 8) = (3 × 20) + (3 × 8) = 60 + 24 = 84</div><ol><li>Kalikan bagian puluhan: 3 × 20 = 60.</li><li>Kalikan bagian satuan: 3 × 8 = 24.</li><li>Jumlahkan hasilnya: 60 + 24 = <strong>84 buah</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Mengurai bilangan dua angka menjadi puluhan dan satuan membantu menghitung perkalian cepat tanpa kesalahan menyimpan."
        },
        {
          id: "b1-l15",
          soal: "Sebanyak 96 potong kue brownies dikemas ke dalam 4 kotak sama banyak. Banyak kue brownies di setiap kotak adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "24 potong",
            "22 potong",
            "26 potong",
            "19 potong"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 24 potong.</strong></p><p>Urai 96 menjadi bagian yang mudah dibagi 4, yaitu 80 dan 16:</p><div class="formula-box">96 ÷ 4 = (80 ÷ 4) + (16 ÷ 4) = 20 + 4 = 24</div><ol><li>Bagi bagian puluhan: 80 ÷ 4 = 20.</li><li>Bagi sisanya: 16 ÷ 4 = 4.</li><li>Jumlahkan kedua hasil bagi: 20 + 4 = <strong>24 potong</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pembagian adalah kebalikan perkalian; kamu bisa mengecek ketepatan hasil dengan mengalikannya kembali: 24 × 4 = 96."
        }
      ],

      // GANTI baris 'sas: [],' di bawah dengan hasil kode sas Bab 1 (akhiri dengan koma)
      sas: [
        {
          id: "b1-s1",
          soal: "Pada nomor antrean sebuah klinik tertulis bilangan 7.626. Selisih nilai angka dari kedua angka 6 pada bilangan tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "590",
            "594",
            "606",
            "540"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 594.</strong></p><p>Tentukan nilai angka dari masing-masing angka 6 pada bilangan 7.626:</p><div class="formula-box">600 - 6 = 594</div><ol><li>Angka 6 pertama berada di nilai tempat ratusan, sehingga nilainya adalah <strong>600</strong>.</li><li>Angka 6 kedua berada di nilai tempat satuan, sehingga nilainya adalah <strong>6</strong>.</li><li>Selisih keduanya adalah 600 - 6 = <strong>594</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Kata 'selisih' berarti mengurangkan nilai angka yang lebih besar dengan nilai angka yang lebih kecil."
        },
        {
          id: "b1-s2",
          soal: "Catatan jumlah pengunjung taman bermain selama empat hari adalah: Kamis 4.825 orang, Jumat 4.285 orang, Sabtu 4.852 orang, dan Minggu 4.582 orang. Urutan hari dari pengunjung paling ramai ke paling sepi adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sabtu, Kamis, Minggu, Jumat",
            "Sabtu, Minggu, Kamis, Jumat",
            "Kamis, Sabtu, Minggu, Jumat",
            "Jumat, Minggu, Kamis, Sabtu"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Sabtu, Kamis, Minggu, Jumat.</strong></p><p>Bandingkan jumlah pengunjung dari yang terbesar ke terkecil (ribuannya semua sama, yaitu 4):</p><div class="formula-box">4.852 (Sabtu) &gt; 4.825 (Kamis) &gt; 4.582 (Minggu) &gt; 4.285 (Jumat)</div><ol><li>Ratusan terbesar adalah 8, yaitu Sabtu (4.852) dan Kamis (4.825). Karena puluhan 5 &gt; 2, maka <strong>Sabtu</strong> paling ramai diikuti <strong>Kamis</strong>.</li><li>Ratusan berikutnya adalah 5, yaitu <strong>Minggu</strong> (4.582).</li><li>Ratusan terkecil adalah 2, yaitu <strong>Jumat</strong> (4.285).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika angka ribuan sama semua, langsung fokus membandingkan angka ratusan; jika ratusan juga sama, lanjutkan ke angka puluhan."
        },
        {
          id: "b1-s3",
          soal: "Ayah membeli buah seharga Rp9.500. Ayah membayar dengan 7 lembar uang seribuan dan sisanya menggunakan uang koin lima ratusan. Banyak koin lima ratusan yang dibayarkan Ayah adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "3 koin",
            "4 koin",
            "6 koin",
            "5 koin"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 5 koin.</strong></p><p>Gunakan konsep dekomposisi bilangan untuk mencari sisa yang dibayar dengan koin:</p><div class="formula-box">9.500 = 7.000 + 2.500 → 2.500 ÷ 500 = 5 koin</div><ol><li>Nilai 7 lembar uang seribuan = 7 × 1.000 = <strong>7.000</strong>.</li><li>Sisa uang yang harus dibayar = 9.500 - 7.000 = <strong>2.500</strong>.</li><li>Banyak koin lima ratusan = 2.500 ÷ 500 = <strong>5 koin</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Urai total harga menjadi bagian uang kertas terlebih dahulu, lalu bagi sisa nominalnya dengan nilai satu koin."
        },
        {
          id: "b1-s4",
          soal: "Perhatikan posisi titik P pada garis bilangan di atas. Jika bilangan P dibulatkan ke ribuan terdekat, hasilnya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="135" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Posisi Bilangan P pada Garis Bilangan</text>
            <line x1="45" y1="80" x2="555" y2="80" stroke="#334155" stroke-width="3"/>
            <line x1="80" y1="70" x2="80" y2="90" stroke="#334155" stroke-width="3"/>
            <text x="80" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#475569">7.000</text>
            <line x1="300" y1="72" x2="300" y2="88" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3,2"/>
            <text x="300" y="112" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748B">7.500</text>
            <circle cx="247" cy="80" r="6" fill="#EF4444"/>
            <text x="247" y="58" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">P (7.380)</text>
            <line x1="520" y1="70" x2="520" y2="90" stroke="#334155" stroke-width="3"/>
            <text x="520" y="112" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#475569">8.000</text>
          </svg>`,
          gambarCaption: "Titik P (7.380) terletak di sebelah kiri titik tengah 7.500 sehingga jaraknya lebih dekat ke 7.000 daripada ke 8.000.",
          opsi: [
            "7.300",
            "7.400",
            "7.000",
            "8.000"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 7.000.</strong></p><p>Untuk membulatkan ke ribuan terdekat, perhatikan posisi titik P dan angka ratusannya:</p><div class="formula-box">7.380 ≈ 7.000</div><ol><li>Pada garis bilangan, titik P (7.380) belum mencapai titik tengah 7.500 sehingga lebih dekat ke <strong>7.000</strong>.</li><li>Berdasarkan aturan pembulatan, angka ratusan pada 7.<strong>3</strong>80 adalah 3 (&lt; 5), maka dibulatkan ke bawah menjadi <strong>7.000</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Pada pembulatan ke ribuan terdekat, hasil akhirnya selalu berupa kelipatan 1.000 (seperti 7.000 atau 8.000)."
        },
        {
          id: "b1-s5",
          soal: "Seorang petani memetik 768 buah jeruk dari kebun pertama dan 432 buah jeruk dari kebun kedua. Taksiran jumlah seluruh jeruk yang dipetik petani tersebut ke ratusan terdekat adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1.100 buah",
            "1.200 buah",
            "1.300 buah",
            "1.000 buah"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 1.200 buah.</strong></p><p>Bulatkan masing-masing jumlah jeruk ke ratusan terdekat terlebih dahulu:</p><div class="formula-box">768 + 432 ≈ 800 + 400 = 1.200 buah</div><ol><li>768 memiliki angka puluhan 6 (≥ 5), sehingga dibulatkan ke atas menjadi <strong>800</strong>.</li><li>432 memiliki angka puluhan 3 (&lt; 5), sehingga dibulatkan ke bawah menjadi <strong>400</strong>.</li><li>Jumlahkan hasil pembulatannya: 800 + 400 = <strong>1.200 buah</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Selalu bulatkan tiap bilangan dulu ke ratusan terdekat, baru dijumlahkan untuk mendapatkan hasil taksiran yang tepat."
        },
        {
          id: "b1-s6",
          soal: "Koperasi sekolah memiliki 84 buku tulis. Sebanyak 42 buku terjual pada pagi hari. Sisa buku tulis tersebut kemudian dibagikan sama banyak ke dalam 6 rak pajangan. Banyak buku tulis di setiap rak sekarang adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "6 buku",
            "8 buku",
            "7 buku",
            "9 buku"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 7 buku.</strong></p><p>Selesaikan permasalahan ini dalam dua langkah berurutan:</p><div class="formula-box">(84 - 42) ÷ 6 = 42 ÷ 6 = 7 buku</div><ol><li>Hitung sisa buku setelah terjual: 84 - 42 = <strong>42 buku</strong>.</li><li>Bagi sisa buku sama banyak ke dalam 6 rak: 42 ÷ 6 = <strong>7 buku</strong> di setiap rak.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'terjual' menunjukkan pengurangan (-), sedangkan kata 'dibagikan sama banyak' menunjukkan pembagian (÷)."
        }
      ],
    },

    // =====================================================================
    // BAB 2
    // =====================================================================
    {
      id: "bab-2",
      nomor: 2,
      judul: "Faktor dan Kelipatan Bilangan",

      materi: [
  {
    judul: "Subbab 1: Mengenal Kelipatan Suatu Bilangan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Kelipatan 3 pada Garis Bilangan (Lompat 3)</text>

      <!-- Garis Bilangan -->
      <line x1="35" y1="95" x2="565" y2="95" stroke="#334155" stroke-width="2.5"/>
      <polygon points="565,95 555,89 555,101" fill="#334155"/>

      <!-- Garis Skala Kecil 0 - 15 -->
      <line x1="50" y1="89" x2="50" y2="101" stroke="#334155" stroke-width="2"/>
      <line x1="82" y1="91" x2="82" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="114" y1="91" x2="114" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="146" y1="89" x2="146" y2="101" stroke="#2563EB" stroke-width="2.5"/>
      <line x1="178" y1="91" x2="178" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="210" y1="91" x2="210" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="242" y1="89" x2="242" y2="101" stroke="#2563EB" stroke-width="2.5"/>
      <line x1="274" y1="91" x2="274" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="306" y1="91" x2="306" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="338" y1="89" x2="338" y2="101" stroke="#2563EB" stroke-width="2.5"/>
      <line x1="370" y1="91" x2="370" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="402" y1="91" x2="402" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="434" y1="89" x2="434" y2="101" stroke="#2563EB" stroke-width="2.5"/>
      <line x1="466" y1="91" x2="466" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="498" y1="91" x2="498" y2="99" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="530" y1="89" x2="530" y2="101" stroke="#2563EB" stroke-width="2.5"/>

      <!-- Lompatan +3 -->
      <path d="M 50 88 Q 98 42 143 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="145,88 137,85 142,79" fill="#3B82F6"/>
      <text x="98" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+3</text>

      <path d="M 146 88 Q 194 42 239 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="241,88 233,85 238,79" fill="#3B82F6"/>
      <text x="194" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+3</text>

      <path d="M 242 88 Q 290 42 335 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="337,88 329,85 334,79" fill="#3B82F6"/>
      <text x="290" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+3</text>

      <path d="M 338 88 Q 386 42 431 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="433,88 425,85 430,79" fill="#3B82F6"/>
      <text x="386" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+3</text>

      <path d="M 434 88 Q 482 42 527 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="529,88 521,85 526,79" fill="#3B82F6"/>
      <text x="482" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+3</text>

      <!-- Titik & Label Kelipatan -->
      <text x="50" y="122" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">0</text>
      <circle cx="146" cy="95" r="5" fill="#2563EB"/>
      <text x="146" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">3</text>
      <circle cx="242" cy="95" r="5" fill="#2563EB"/>
      <text x="242" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">6</text>
      <circle cx="338" cy="95" r="5" fill="#2563EB"/>
      <text x="338" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">9</text>
      <circle cx="434" cy="95" r="5" fill="#2563EB"/>
      <text x="434" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">12</text>
      <circle cx="530" cy="95" r="5" fill="#2563EB"/>
      <text x="530" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">15</text>
    </svg>`,
    gambarCaption: "Kelipatan 3 diperoleh dari membilang loncat 3: 3, 6, 9, 12, 15, dan seterusnya.",
    isi: `
      <p><strong>Kelipatan bilangan</strong> adalah hasil perkalian suatu bilangan dengan bilangan asli (1, 2, 3, 4, 5, dan seterusnya).</p>
      <p><strong>Contoh mencari kelipatan 3:</strong></p>
      <ul>
        <li>1 × 3 = <strong>3</strong></li>
        <li>2 × 3 = <strong>6</strong></li>
        <li>3 × 3 = <strong>9</strong></li>
        <li>4 × 3 = <strong>12</strong></li>
        <li>5 × 3 = <strong>15</strong></li>
      </ul>
      <div class="formula-box">Kelipatan 3 = 3, 6, 9, 12, 15, 18, ...<br>Kelipatan 6 = 6, 12, 18, 24, 30, ...</div>
      <p>Jumlah kelipatan suatu bilangan itu <strong>tidak terbatas</strong> karena kita bisa terus menambahkannya atau mengalikannya dengan bilangan yang lebih besar.</p>
    `,
    catatan: "Cara tercepat mencari kelipatan adalah membilang loncat atau mengingat tabel perkalian bilangan tersebut!"
  },
  {
    judul: "Subbab 2: Mengenal Faktor Suatu Bilangan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Mencari Faktor dari 12 dengan Tabel Perkalian</text>

      <!-- Tabel T di kiri -->
      <rect x="45" y="42" width="190" height="32" rx="6" fill="#3B82F6"/>
      <text x="140" y="63" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">12</text>

      <rect x="45" y="74" width="190" height="92" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <line x1="140" y1="74" x2="140" y2="166" stroke="#CBD5E1" stroke-width="1.5"/>
      <line x1="45" y1="105" x2="235" y2="105" stroke="#E2E8F0" stroke-width="1"/>
      <line x1="45" y1="136" x2="235" y2="136" stroke="#E2E8F0" stroke-width="1"/>

      <text x="92" y="95" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">1</text>
      <text x="188" y="95" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">12</text>

      <text x="92" y="126" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">2</text>
      <text x="188" y="126" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">6</text>

      <text x="92" y="157" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">3</text>
      <text x="188" y="157" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">4</text>

      <!-- Keterangan di kanan -->
      <rect x="270" y="42" width="285" height="124" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
      <text x="412" y="68" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Pasangan Perkalian = 12</text>
      <text x="412" y="94" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#334155">1 × 12 = 12  &nbsp;|&nbsp;  2 × 6 = 12  &nbsp;|&nbsp;  3 × 4 = 12</text>
      <rect x="290" y="114" width="245" height="36" rx="8" fill="#DCFCE7" stroke="#22C55E" stroke-width="1.5"/>
      <text x="412" y="137" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Faktor 12: 1, 2, 3, 4, 6, 12</text>
    </svg>`,
    gambarCaption: "Semua angka yang berpasangan menghasilkan 12 adalah faktor dari 12.",
    isi: `
      <p><strong>Faktor bilangan</strong> adalah semua bilangan yang dapat membagi habis suatu bilangan tanpa sisa.</p>
      <p>Untuk mencari faktor dari 12, kita cek bilangan apa saja yang bisa membagi 12 hingga habis:</p>
      <ul>
        <li>12 ÷ 1 = 12 (habis, tanpa sisa)</li>
        <li>12 ÷ 2 = 6 (habis, tanpa sisa)</li>
        <li>12 ÷ 3 = 4 (habis, tanpa sisa)</li>
        <li>12 ÷ 4 = 3 (habis, tanpa sisa)</li>
        <li>12 ÷ 6 = 2 (habis, tanpa sisa)</li>
        <li>12 ÷ 12 = 1 (habis, tanpa sisa)</li>
      </ul>
      <div class="formula-box">Faktor dari 12 adalah: 1, 2, 3, 4, 6, dan 12</div>
      <p>Bilangan 5 bukan faktor dari 12 karena 12 ÷ 5 = 2 sisa 2 (tidak habis dibagi).</p>
    `,
    catatan: "Setiap bilangan asli pasti memiliki minimal dua faktor, yaitu angka 1 dan bilangan itu sendiri (kecuali angka 1 yang hanya punya 1 faktor)."
  },
  {
    judul: "Subbab 3: Kelipatan Persekutuan dan Faktor Persekutuan",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Kata <strong>persekutuan</strong> artinya <strong>sama</strong> atau dimiliki bersama oleh dua bilangan atau lebih.</p>
      <table>
        <tr><th>Jenis</th><th>Pengertian</th><th>Contoh</th></tr>
        <tr>
          <td><strong>Kelipatan Persekutuan</strong></td>
          <td>Kelipatan yang sama dari dua bilangan atau lebih.</td>
          <td>Kelipatan 4: 4, 8, <strong>12</strong>, 16, 20, <strong>24</strong>, ...<br>Kelipatan 6: 6, <strong>12</strong>, 18, <strong>24</strong>, 30, ...<br>Kelipatan persekutuan: <strong>12, 24, ...</strong></td>
        </tr>
        <tr>
          <td><strong>Faktor Persekutuan</strong></td>
          <td>Faktor yang sama dari dua bilangan atau lebih.</td>
          <td>Faktor 12: <strong>1, 2, 3</strong>, 4, <strong>6</strong>, 12<br>Faktor 18: <strong>1, 2, 3, 6</strong>, 9, 18<br>Faktor persekutuan: <strong>1, 2, 3, 6</strong></td>
        </tr>
      </table>
      <div class="formula-box">Langkah mudah: Daftarkan kelipatan atau faktor masing-masing bilangan, lalu lingkari angka yang sama!</div>
    `,
    catatan: "Jangan sampai tertukar! Kelipatan nilainya selalu lebih besar atau sama dengan bilangannya, sedangkan faktor nilainya lebih kecil atau sama dengan bilangannya."
  },
  {
    judul: "Subbab 4: Bilangan Prima dan Faktorisasi Prima (Pohon Faktor)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 250" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="250" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Contoh Pohon Faktor Bilangan 24 dan 18</text>

      <!-- Garis Pemisah Tengah -->
      <line x1="305" y1="38" x2="305" y2="235" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- POHON FAKTOR 24 (Kiri) -->
      <line x1="115" y1="56" x2="70" y2="100" stroke="#64748B" stroke-width="2"/>
      <line x1="115" y1="56" x2="160" y2="100" stroke="#64748B" stroke-width="2"/>
      <line x1="160" y1="100" x2="115" y2="146" stroke="#64748B" stroke-width="2"/>
      <line x1="160" y1="100" x2="205" y2="146" stroke="#64748B" stroke-width="2"/>
      <line x1="205" y1="146" x2="160" y2="192" stroke="#64748B" stroke-width="2"/>
      <line x1="205" y1="146" x2="250" y2="192" stroke="#64748B" stroke-width="2"/>

      <circle cx="115" cy="56" r="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <text x="115" y="61" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">24</text>

      <circle cx="70" cy="100" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="70" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>

      <circle cx="160" cy="100" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
      <text x="160" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">12</text>

      <circle cx="115" cy="146" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="115" y="151" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>

      <circle cx="205" cy="146" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
      <text x="205" y="151" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">6</text>

      <circle cx="160" cy="192" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="160" y="197" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>

      <circle cx="250" cy="192" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="250" y="197" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">3</text>

      <text x="155" y="234" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">24 = 2 × 2 × 2 × 3 = 2³ × 3</text>

      <!-- POHON FAKTOR 18 (Kanan) -->
      <line x1="445" y1="56" x2="395" y2="108" stroke="#64748B" stroke-width="2"/>
      <line x1="445" y1="56" x2="495" y2="108" stroke="#64748B" stroke-width="2"/>
      <line x1="495" y1="108" x2="445" y2="162" stroke="#64748B" stroke-width="2"/>
      <line x1="495" y1="108" x2="545" y2="162" stroke="#64748B" stroke-width="2"/>

      <circle cx="445" cy="56" r="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <text x="445" y="61" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">18</text>

      <circle cx="395" cy="108" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="395" y="113" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>

      <circle cx="495" cy="108" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
      <text x="495" y="113" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">9</text>

      <circle cx="445" cy="162" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="445" y="167" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">3</text>

      <circle cx="545" cy="162" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="545" y="167" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">3</text>

      <text x="455" y="234" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">18 = 2 × 3 × 3 = 2 × 3²</text>
    </svg>`,
    gambarCaption: "Lingkaran hijau menunjukkan bilangan prima. Pohon faktor berhenti jika semua ujungnya sudah bilangan prima.",
    isi: `
      <p><strong>Bilangan prima</strong> adalah bilangan yang lebih dari 1 dan hanya memiliki <strong>2 faktor</strong>, yaitu 1 dan bilangan itu sendiri.</p>
      <div class="formula-box">Bilangan Prima: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, ...</div>
      <ul>
        <li><strong>Faktor Prima:</strong> Faktor suatu bilangan yang berupa bilangan prima.<br>Contoh: Faktor prima dari 24 adalah <strong>2 dan 3</strong>.</li>
        <li><strong>Faktorisasi Prima:</strong> Menyatakan bilangan sebagai bentuk perkalian dari faktor-faktor primanya menggunakan <strong>pohon faktor</strong>.<br>Contoh: Faktorisasi prima dari 24 adalah <strong>2 × 2 × 2 × 3 = 2³ × 3</strong>.</li>
      </ul>
      <p><strong>Cara membuat pohon faktor:</strong> Bagi bilangan terus-menerus dengan bilangan prima terkecil (mulai dari 2, lalu 3, 5, 7, dst.) sampai hasil akhirnya juga bilangan prima.</p>
    `,
    catatan: "Jebakan umum: Angka 1 BUKAN bilangan prima (hanya punya 1 faktor), dan angka 2 adalah satu-satunya bilangan prima yang genap!"
  },
  {
    judul: "Subbab 5: Menentukan KPK dan FPB serta Penerapannya",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Kita dapat menentukan <strong>KPK (Kelipatan Persekutuan Terkecil)</strong> dan <strong>FPB (Faktor Persekutuan Terbesar)</strong> dari dua bilangan menggunakan hasil pohon faktor.</p>
      <table>
        <tr><th>Aspek</th><th>KPK</th><th>FPB</th></tr>
        <tr>
          <td><strong>Aturan Pohon Faktor</strong></td>
          <td>Kalikan <strong>semua</strong> faktor prima. Jika ada angka sama, pilih pangkat <strong>terbesar</strong>.</td>
          <td>Kalikan faktor prima yang <strong>sama saja</strong>. Pilih pangkat <strong>terkecil</strong>.</td>
        </tr>
        <tr>
          <td><strong>Kata Kunci Soal Cerita</strong></td>
          <td><em>bersama-sama lagi, berbarengan, setiap ... hari/menit, jadwal rutin</em>.</td>
          <td><em>dibagi sama rata, jumlah terbanyak, paling banyak, bungkusan sama isi</em>.</td>
        </tr>
      </table>
      <p><strong>Contoh: Tentukan KPK dan FPB dari 18 dan 24!</strong></p>
      <ol>
        <li>Faktorisasi prima: 18 = 2 × 3² dan 24 = 2³ × 3.</li>
        <li><strong>KPK</strong> = 2³ × 3² = 8 × 9 = <strong>72</strong>.</li>
        <li><strong>FPB</strong> = 2 × 3 = <strong>6</strong>.</li>
      </ol>
      <div class="formula-box">KPK → Semua faktor, pangkat TERBESAR<br>FPB → Faktor SAMA saja, pangkat TERKECIL</div>
    `,
    catatan: "Hafalkan pasangan kebalikannya: KPK (Kecil) justru pilih pangkat TERBESAR, sedangkan FPB (Besar) justru pilih pangkat TERKECIL!"
  }
],
      latihan: [
        {
          id: "b2-l1",
          soal: "Perhatikan pola lompatan kelipatan 4 pada garis bilangan di atas. Bilangan yang tepat untuk menggantikan huruf X adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Garis Bilangan Kelipatan 4</text>
            <line x1="35" y1="95" x2="565" y2="95" stroke="#334155" stroke-width="2.5"/>
            <polygon points="565,95 555,89 555,101" fill="#334155"/>
            <!-- Lompatan +4 -->
            <path d="M 60 88 Q 106 42 149 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="151,88 143,85 148,79" fill="#3B82F6"/>
            <text x="106" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+4</text>
            <path d="M 152 88 Q 198 42 241 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="243,88 235,85 240,79" fill="#3B82F6"/>
            <text x="198" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+4</text>
            <path d="M 244 88 Q 290 42 333 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="335,88 327,85 332,79" fill="#3B82F6"/>
            <text x="290" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+4</text>
            <path d="M 336 88 Q 382 42 425 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="427,88 419,85 424,79" fill="#3B82F6"/>
            <text x="382" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+4</text>
            <path d="M 428 88 Q 474 42 517 86" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="519,88 511,85 516,79" fill="#3B82F6"/>
            <text x="474" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563EB">+4</text>
            <!-- Titik & Label -->
            <circle cx="60" cy="95" r="4.5" fill="#475569"/>
            <text x="60" y="122" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">0</text>
            <circle cx="152" cy="95" r="5" fill="#2563EB"/>
            <text x="152" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">4</text>
            <circle cx="244" cy="95" r="5" fill="#2563EB"/>
            <text x="244" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">8</text>
            <circle cx="336" cy="95" r="6" fill="#EF4444"/>
            <text x="336" y="122" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">X</text>
            <circle cx="428" cy="95" r="5" fill="#2563EB"/>
            <text x="428" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">16</text>
            <circle cx="520" cy="95" r="5" fill="#2563EB"/>
            <text x="520" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">20</text>
          </svg>`,
          gambarCaption: "Garis bilangan membilang loncat 4 mulai dari 0: 0, 4, 8, 12 (posisi X), 16, dan 20.",
          opsi: [
            "10",
            "12",
            "14",
            "15"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 12.</strong></p><p>Setiap satu lompatan pada garis bilangan bertambah 4:</p><div class="formula-box">8 + 4 = 12 (atau 3 × 4 = 12)</div><ol><li>Lompatan pertama: 0 + 4 = 4.</li><li>Lompatan kedua: 4 + 4 = 8.</li><li>Lompatan ketiga (posisi X): 8 + 4 = <strong>12</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Kelipatan suatu bilangan diperoleh dengan membilang loncat (menambahkan bilangan yang sama secara berulang) atau mengalikan dengan bilangan asli."
        },
        {
          id: "b2-l2",
          soal: "Dina rutin berolahraga setiap 7 hari sekali. Daftar kelipatan bilangan 7 yang terletak di antara 20 dan 45 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "21, 28, 35, 42",
            "21, 27, 35, 42",
            "21, 28, 36, 42",
            "14, 21, 28, 35"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 21, 28, 35, 42.</strong></p><p>Daftarkan hasil perkalian bilangan 7 terlebih dahulu:</p><div class="formula-box">Kelipatan 7: 7, 14, 21, 28, 35, 42, 49, ...</div><ol><li>Cari bilangan yang lebih dari 20 dan kurang dari 45.</li><li>Angka 14 terlalu kecil (&lt; 20) dan 49 terlalu besar (&gt; 45).</li><li>Jadi kelipatan 7 di antara 20 dan 45 adalah <strong>21, 28, 35, dan 42</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'di antara 20 dan 45' berarti bilangan yang dipilih harus lebih besar dari 20 sekaligus lebih kecil dari 45."
        },
        {
          id: "b2-l3",
          soal: "Perhatikan tabel pasangan perkalian untuk mencari faktor dari 18 di atas. Bilangan yang tepat untuk mengisi huruf P adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Tabel Pasangan Perkalian Faktor 18</text>
            <rect x="195" y="42" width="210" height="34" rx="6" fill="#3B82F6"/>
            <text x="300" y="65" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">18</text>
            <rect x="195" y="76" width="210" height="93" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="300" y1="76" x2="300" y2="169" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="195" y1="107" x2="405" y2="107" stroke="#E2E8F0" stroke-width="1"/>
            <line x1="195" y1="138" x2="405" y2="138" stroke="#E2E8F0" stroke-width="1"/>
            <text x="247" y="97" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">1</text>
            <text x="352" y="97" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">18</text>
            <text x="247" y="128" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">2</text>
            <text x="352" y="128" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#DC2626">P</text>
            <text x="247" y="159" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">3</text>
            <text x="352" y="159" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">6</text>
          </svg>`,
          gambarCaption: "Tabel T pasangan perkalian bilangan 18: 1 × 18, 2 × 9 (huruf P), dan 3 × 6.",
          opsi: [
            "7",
            "8",
            "9",
            "12"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 9.</strong></p><p>Setiap baris pada tabel T menunjukkan pasangan perkalian yang menghasilkan 18:</p><div class="formula-box">2 × P = 18 → P = 18 ÷ 2 = 9</div><ol><li>Baris pertama: 1 × 18 = 18.</li><li>Baris kedua: 2 × P = 18, maka P = 18 ÷ 2 = <strong>9</strong>.</li><li>Baris ketiga: 3 × 6 = 18.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Faktor suatu bilangan adalah semua bilangan yang dapat membagi habis bilangan tersebut tanpa sisa."
        },
        {
          id: "b2-l4",
          soal: "Ibu ingin menata 20 potong kue ke dalam beberapa piring dengan isi sama banyak tanpa sisa. Semua faktor dari bilangan 20 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1, 2, 4, 5, 10, 20",
            "1, 2, 3, 4, 5, 20",
            "1, 2, 4, 6, 10, 20",
            "1, 2, 5, 8, 10, 20"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1, 2, 4, 5, 10, 20.</strong></p><p>Cari semua pasangan perkalian yang menghasilkan 20:</p><div class="formula-box">1 × 20 = 20 | 2 × 10 = 20 | 4 × 5 = 20</div><ol><li>20 habis dibagi 1, 2, 4, 5, 10, dan 20.</li><li>Bilangan 3, 6, dan 8 bukan faktor 20 karena tidak dapat membagi habis 20.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Cari pasangan perkalian mulai dari angka 1 secara berurutan agar tidak ada satu pun faktor yang terlewat."
        },
        {
          id: "b2-l5",
          soal: "Dua kelipatan persekutuan pertama dari bilangan 3 dan 4 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "6 dan 12",
            "8 dan 16",
            "12 dan 18",
            "12 dan 24"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 12 dan 24.</strong></p><p>Daftarkan kelipatan masing-masing bilangan lalu tandai bilangan yang sama:</p><div class="formula-box">Kelipatan 3: 3, 6, 9, 12, 15, 18, 21, 24, ...<br>Kelipatan 4: 4, 8, 12, 16, 20, 24, 28, ...</div><ol><li>Bilangan pertama yang sama adalah <strong>12</strong>.</li><li>Bilangan kedua yang sama adalah <strong>24</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Kelipatan persekutuan adalah kelipatan yang dimiliki bersama (sama) oleh dua bilangan atau lebih."
        },
        {
          id: "b2-l6",
          soal: "Semua faktor persekutuan dari bilangan 16 dan 24 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1, 2, 4, 6",
            "1, 2, 4, 8",
            "1, 2, 3, 4",
            "1, 2, 6, 8"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 1, 2, 4, 8.</strong></p><p>Daftarkan semua faktor dari 16 dan 24, lalu pilih angka yang sama:</p><div class="formula-box">Faktor 16: 1, 2, 4, 8, 16<br>Faktor 24: 1, 2, 3, 4, 6, 8, 12, 24</div><ol><li>Angka yang muncul di kedua daftar adalah <strong>1, 2, 4, dan 8</strong>.</li><li>Angka 3 dan 6 hanya faktor dari 24, bukan faktor dari 16.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pastikan setiap angka jawaban dapat membagi habis kedua bilangan (16 dan 24) tanpa sisa."
        },
        {
          id: "b2-l7",
          soal: "Di antara kelompok bilangan berikut, yang seluruhnya merupakan bilangan prima adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1, 2, 3, 5",
            "2, 3, 7, 9",
            "2, 5, 11, 13",
            "3, 5, 11, 15"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2, 5, 11, 13.</strong></p><p>Bilangan prima adalah bilangan lebih dari 1 yang hanya memiliki tepat 2 faktor (1 dan bilangan itu sendiri):</p><div class="formula-box">Bilangan Prima: 2, 3, 5, 7, 11, 13, 17, 19, ...</div><ol><li>Opsi A salah karena <strong>1</strong> bukan bilangan prima (hanya punya 1 faktor).</li><li>Opsi B salah karena <strong>9</strong> bisa dibagi 3 (9 = 3 × 3).</li><li>Opsi D salah karena <strong>15</strong> bisa dibagi 3 dan 5 (15 = 3 × 5).</li><li>Opsi C (<strong>2, 5, 11, 13</strong>) semuanya hanya habis dibagi 1 dan dirinya sendiri.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Ingat jebakan umum: angka 1 bukan bilangan prima, angka 2 adalah satu-satunya bilangan prima genap, dan angka 9 atau 15 bukan prima meskipun ganjil."
        },
        {
          id: "b2-l8",
          soal: "Perhatikan pohon faktor bilangan 36 di atas. Bilangan yang tepat untuk mengisi huruf X dan bentuk faktorisasi prima dari 36 secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pohon Faktor Bilangan 36</text>
            <!-- Cabang -->
            <line x1="250" y1="54" x2="185" y2="100" stroke="#64748B" stroke-width="2"/>
            <line x1="250" y1="54" x2="315" y2="100" stroke="#64748B" stroke-width="2"/>
            <line x1="315" y1="100" x2="250" y2="148" stroke="#64748B" stroke-width="2"/>
            <line x1="315" y1="100" x2="380" y2="148" stroke="#64748B" stroke-width="2"/>
            <line x1="380" y1="148" x2="315" y2="196" stroke="#64748B" stroke-width="2"/>
            <line x1="380" y1="148" x2="445" y2="196" stroke="#64748B" stroke-width="2"/>
            <!-- Lingkaran -->
            <circle cx="250" cy="54" r="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <text x="250" y="59" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">36</text>
            <circle cx="185" cy="100" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="185" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>
            <circle cx="315" cy="100" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <text x="315" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">18</text>
            <circle cx="250" cy="148" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="250" y="153" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>
            <circle cx="380" cy="148" r="17" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5" stroke-dasharray="4,2"/>
            <text x="380" y="153" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">X</text>
            <circle cx="315" cy="196" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="315" y="201" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">3</text>
            <circle cx="445" cy="196" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="445" y="201" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">3</text>
          </svg>`,
          gambarCaption: "Pohon faktor 36: 36 dibagi 2 menjadi 18, 18 dibagi 2 menjadi 9 (posisi X), dan 9 dibagi 3 menjadi 3.",
          opsi: [
            "9 dan 2² × 3²",
            "9 dan 2³ × 3",
            "6 dan 2² × 3²",
            "8 dan 2³ × 3²"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 9 dan 2² × 3².</strong></p><p>Ikuti alur pembagian pada pohon faktor dari atas ke bawah:</p><div class="formula-box">X = 18 ÷ 2 = 9<br>Faktorisasi prima 36 = 2 × 2 × 3 × 3 = 2² × 3²</div><ol><li>18 dibagi 2 menghasilkan X = <strong>9</strong> (cocok dengan cabang bawahnya 3 × 3 = 9).</li><li>Kalikan semua lingkaran hijau (faktor prima): 2 × 2 × 3 × 3 = <strong>2² × 3²</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Faktorisasi prima diperoleh dengan mengalikan seluruh bilangan prima yang berada di ujung cabang pohon faktor."
        },
        {
          id: "b2-l9",
          soal: "Kelipatan Persekutuan Terkecil (KPK) dari bilangan 12 dan 18 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "24",
            "30",
            "36",
            "72"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 36.</strong></p><p>Cari faktorisasi prima masing-masing bilangan menggunakan pohon faktor:</p><div class="formula-box">12 = 2² × 3<br>18 = 2 × 3²<br>KPK = 2² × 3² = 4 × 9 = 36</div><ol><li>Untuk menentukan KPK, ambil <strong>semua</strong> faktor prima.</li><li>Jika ada bilangan pokok yang sama, pilih pangkat yang <strong>terbesar</strong> (2² dan 3²).</li><li>Kalikan: 4 × 9 = <strong>36</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Untuk KPK, masukkan semua faktor prima yang muncul dan pilih pangkat TERBESAR untuk angka yang sama."
        },
        {
          id: "b2-l10",
          soal: "Faktor Persekutuan Terbesar (FPB) dari bilangan 24 dan 32 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "4",
            "6",
            "12",
            "8"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 8.</strong></p><p>Tentukan faktorisasi prima dari 24 dan 32 terlebih dahulu:</p><div class="formula-box">24 = 2³ × 3<br>32 = 2⁵<br>FPB = 2³ = 2 × 2 × 2 = 8</div><ol><li>Untuk menentukan FPB, ambil faktor prima yang <strong>sama saja</strong> (hanya angka 2; angka 3 tidak ikut).</li><li>Pilih pangkat yang <strong>terkecil</strong> antara 2³ dan 2⁵, yaitu 2³.</li><li>Hitung nilainya: 2 × 2 × 2 = <strong>8</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk FPB, hanya pilih faktor prima yang sama di kedua bilangan dengan pangkat TERKECIL."
        },
        {
          id: "b2-l11",
          soal: "Lampu taman berwarna merah menyala setiap 6 detik sekali, sedangkan lampu berwarna kuning menyala setiap 8 detik sekali. Jika keduanya baru saja menyala bersama-sama, kedua lampu tersebut akan menyala bersama-sama lagi setiap ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "16 detik",
            "24 detik",
            "32 detik",
            "48 detik"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 24 detik.</strong></p><p>Kata kunci <em>menyala bersama-sama lagi</em> menandakan soal ini diselesaikan menggunakan <strong>KPK</strong> dari 6 dan 8:</p><div class="formula-box">6 = 2 × 3<br>8 = 2³<br>KPK = 2³ × 3 = 8 × 3 = 24 detik</div><ol><li>Cari faktorisasi prima dari 6 dan 8.</li><li>Kalikan semua faktor dengan pangkat terbesar: 2³ × 3 = <strong>24</strong>.</li><li>Jadi kedua lampu menyala bersamaan lagi setiap <strong>24 detik</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Soal cerita dengan kata 'bersama-sama lagi', 'berbarengan', atau 'setiap ... detik/hari' selalu diselesaikan dengan mencari KPK."
        },
        {
          id: "b2-l12",
          soal: "Bu Rina memiliki 18 buah apel dan 24 buah jeruk. Buah-buahan tersebut akan dimasukkan ke dalam beberapa kantong plastik dengan isi apel dan jeruk di setiap kantong sama banyak. Jumlah kantong plastik terbanyak yang dibutuhkan Bu Rina adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "4 kantong",
            "8 kantong",
            "12 kantong",
            "6 kantong"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 6 kantong.</strong></p><p>Kata kunci <em>sama banyak</em> dan <em>jumlah terbanyak</em> menandakan soal ini diselesaikan menggunakan <strong>FPB</strong> dari 18 dan 24:</p><div class="formula-box">18 = 2 × 3²<br>24 = 2³ × 3<br>FPB = 2 × 3 = 6 kantong</div><ol><li>Tentukan faktorisasi prima dari 18 dan 24.</li><li>Ambil faktor prima yang sama dengan pangkat terkecil: 2 dan 3.</li><li>Kalikan: 2 × 3 = <strong>6 kantong</strong> (tiap kantong berisi 3 apel dan 4 jeruk).</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Soal cerita dengan kata 'dibagi sama banyak', 'sama rata', atau 'jumlah terbanyak/paling banyak' selalu diselesaikan dengan mencari FPB."
        }
      ],
      sas: [
        {
          id: "b2-s1",
          soal: "Perhatikan pola lompatan kelipatan 6 pada garis bilangan di atas. Hasil penjumlahan dari bilangan P + Q adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Garis Bilangan Kelipatan 6</text>
            <line x1="35" y1="95" x2="565" y2="95" stroke="#334155" stroke-width="2.5"/>
            <polygon points="565,95 555,89 555,101" fill="#334155"/>
            <path d="M 60 88 Q 106 42 149 86" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="151,88 143,85 148,79" fill="#16A34A"/>
            <text x="106" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+6</text>
            <path d="M 152 88 Q 198 42 241 86" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="243,88 235,85 240,79" fill="#16A34A"/>
            <text x="198" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+6</text>
            <path d="M 244 88 Q 290 42 333 86" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="335,88 327,85 332,79" fill="#16A34A"/>
            <text x="290" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+6</text>
            <path d="M 336 88 Q 382 42 425 86" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="427,88 419,85 424,79" fill="#16A34A"/>
            <text x="382" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+6</text>
            <path d="M 428 88 Q 474 42 517 86" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="4,2"/>
            <polygon points="519,88 511,85 516,79" fill="#16A34A"/>
            <text x="474" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+6</text>
            <circle cx="60" cy="95" r="4.5" fill="#475569"/>
            <text x="60" y="122" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">0</text>
            <circle cx="152" cy="95" r="5" fill="#15803D"/>
            <text x="152" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">6</text>
            <circle cx="244" cy="95" r="5" fill="#15803D"/>
            <text x="244" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">12</text>
            <circle cx="336" cy="95" r="6" fill="#EF4444"/>
            <text x="336" y="122" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">P</text>
            <circle cx="428" cy="95" r="5" fill="#15803D"/>
            <text x="428" y="122" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">24</text>
            <circle cx="520" cy="95" r="6" fill="#EF4444"/>
            <text x="520" y="122" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Q</text>
          </svg>`,
          gambarCaption: "Garis bilangan kelipatan 6 mulai dari 0: 0, 6, 12, 18 (posisi P), 24, dan 30 (posisi Q).",
          opsi: [
            "42",
            "46",
            "48",
            "54"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 48.</strong></p><p>Tentukan nilai P dan Q terlebih dahulu dengan membilang loncat 6:</p><div class="formula-box">P = 12 + 6 = 18<br>Q = 24 + 6 = 30<br>P + Q = 18 + 30 = 48</div><ol><li>Titik P berada satu lompatan setelah 12, maka P = 12 + 6 = <strong>18</strong>.</li><li>Titik Q berada satu lompatan setelah 24, maka Q = 24 + 6 = <strong>30</strong>.</li><li>Jumlahkan keduanya: 18 + 30 = <strong>48</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Baca pertanyaan hingga selesai! Setelah menemukan nilai P dan Q, jangan lupa menjumlahkan keduanya sesuai permintaan soal."
        },
        {
          id: "b2-s2",
          soal: "Pak Tono memiliki 28 bibit tanaman yang akan ditanam dalam beberapa baris dengan jumlah bibit di setiap baris sama banyak tanpa sisa. Semua kemungkinan banyak baris (faktor dari 28) yang dapat dibuat Pak Tono adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1, 2, 4, 7, 14, 28",
            "1, 2, 4, 6, 14, 28",
            "1, 2, 3, 7, 14, 28",
            "1, 2, 4, 8, 14, 28"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1, 2, 4, 7, 14, 28.</strong></p><p>Cari semua pasangan perkalian yang menghasilkan 28:</p><div class="formula-box">1 × 28 = 28 | 2 × 14 = 28 | 4 × 7 = 28</div><ol><li>Bilangan 28 habis dibagi 1, 2, 4, 7, 14, dan 28.</li><li>Bilangan 3, 6, dan 8 bukan faktor dari 28 karena tidak dapat membagi habis 28.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk menemukan semua faktor suatu bilangan, daftarkan pasangan perkaliannya mulai dari 1 × bilangan tersebut hingga pasangan tengahnya."
        },
        {
          id: "b2-s3",
          soal: "Semua kelipatan persekutuan dari bilangan 4 dan 6 yang kurang dari 40 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "12 dan 24",
            "6, 12, 24, 36",
            "12, 24, 30",
            "12, 24, 36"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 12, 24, 36.</strong></p><p>Daftarkan kelipatan 4 dan kelipatan 6 yang nilainya kurang dari 40, lalu pilih angka yang sama:</p><div class="formula-box">Kelipatan 4: 4, 8, 12, 16, 20, 24, 28, 32, 36<br>Kelipatan 6: 6, 12, 18, 24, 30, 36</div><ol><li>Bilangan yang muncul di kedua daftar adalah <strong>12, 24, dan 36</strong>.</li><li>Bilangan 6 dan 30 hanya kelipatan 6, bukan kelipatan 4.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Setelah menemukan kelipatan persekutuan pertama (12), kelipatan persekutuan berikutnya selalu merupakan kelipatan dari angka pertama tersebut (12, 24, 36, ...)."
        },
        {
          id: "b2-s4",
          soal: "Perhatikan pohon faktor bilangan 40 di atas. Nilai huruf A dan bentuk faktorisasi prima dari 40 secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pohon Faktor Bilangan 40</text>
            <line x1="250" y1="54" x2="185" y2="100" stroke="#64748B" stroke-width="2"/>
            <line x1="250" y1="54" x2="315" y2="100" stroke="#64748B" stroke-width="2"/>
            <line x1="315" y1="100" x2="250" y2="148" stroke="#64748B" stroke-width="2"/>
            <line x1="315" y1="100" x2="380" y2="148" stroke="#64748B" stroke-width="2"/>
            <line x1="380" y1="148" x2="315" y2="196" stroke="#64748B" stroke-width="2"/>
            <line x1="380" y1="148" x2="445" y2="196" stroke="#64748B" stroke-width="2"/>
            <circle cx="250" cy="54" r="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <text x="250" y="59" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">40</text>
            <circle cx="185" cy="100" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="185" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>
            <circle cx="315" cy="100" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <text x="315" y="105" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">20</text>
            <circle cx="250" cy="148" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="250" y="153" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>
            <circle cx="380" cy="148" r="17" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5" stroke-dasharray="4,2"/>
            <text x="380" y="153" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">A</text>
            <circle cx="315" cy="196" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="315" y="201" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">2</text>
            <circle cx="445" cy="196" r="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="445" y="201" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">5</text>
          </svg>`,
          gambarCaption: "Pohon faktor 40: 40 dibagi 2 menjadi 20, 20 dibagi 2 menjadi 10 (huruf A), dan 10 dibagi 2 menjadi 5.",
          opsi: [
            "10 dan 2² × 5",
            "10 dan 2³ × 5",
            "8 dan 2³ × 5",
            "10 dan 2 × 5²"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 10 dan 2³ × 5.</strong></p><p>Lengkapi cabang pohon faktor dan kalikan semua faktor primanya:</p><div class="formula-box">A = 20 ÷ 2 = 10<br>Faktorisasi prima 40 = 2 × 2 × 2 × 5 = 2³ × 5</div><ol><li>Nilai A diperoleh dari 20 ÷ 2 = <strong>10</strong> (sesuai cabang bawahnya: 2 × 5 = 10).</li><li>Hitung semua bilangan prima pada lingkaran hijau: terdapat tiga angka 2 dan satu angka 5, sehingga ditulis <strong>2³ × 5</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pangkat menunjukkan berapa kali bilangan prima tersebut muncul sebagai faktor pengali; 2 × 2 × 2 ditulis 2³."
        },
        {
          id: "b2-s5",
          soal: "Nilai KPK dan FPB dari bilangan 15 dan 20 secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "60 dan 5",
            "30 dan 5",
            "60 dan 10",
            "120 dan 5"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 60 dan 5.</strong></p><p>Tentukan faktorisasi prima dari 15 dan 20 terlebih dahulu:</p><div class="formula-box">15 = 3 × 5<br>20 = 2² × 5<br>KPK = 2² × 3 × 5 = 4 × 3 × 5 = 60<br>FPB = 5</div><ol><li><strong>KPK:</strong> kalikan semua faktor prima dengan pangkat terbesar, yaitu 2² × 3 × 5 = <strong>60</strong>.</li><li><strong>FPB:</strong> ambil faktor prima yang sama saja dengan pangkat terkecil, yaitu <strong>5</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Ingat perbedaannya: KPK mengambil SEMUA faktor prima (pangkat terbesar), sedangkan FPB hanya mengambil faktor yang SAMA (pangkat terkecil)."
        },
        {
          id: "b2-s6",
          soal: "Sinta mengikuti latihan menari setiap 4 hari sekali, sedangkan Rara berlatih menari setiap 6 hari sekali. Jika pada tanggal 3 Maret mereka berlatih bersama-sama, pada tanggal berapa mereka akan berlatih bersama-sama lagi berikutnya?",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "12 Maret",
            "14 Maret",
            "15 Maret",
            "16 Maret"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 15 Maret.</strong></p><p>Kata kunci <em>berlatih bersama-sama lagi</em> menandakan soal ini menggunakan <strong>KPK</strong> dari 4 dan 6:</p><div class="formula-box">4 = 2² | 6 = 2 × 3<br>KPK = 2² × 3 = 12 hari<br>3 Maret + 12 hari = 15 Maret</div><ol><li>Tentukan KPK dari 4 dan 6, yaitu <strong>12</strong> (mereka bertemu setiap 12 hari sekali).</li><li>Tambahkan 12 hari dari tanggal pertemuan awal: 3 + 12 = <strong>15 Maret</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Jika soal cerita KPK menyebutkan tanggal awal, jangan lupa menambahkan hasil KPK ke tanggal awal tersebut!"
        }
      ],
    },

    // =====================================================================
    // BAB 3
    // =====================================================================
    {
      id: "bab-3",
      nomor: 3,
      judul: "Pecahan, Desimal, dan Persen",

      materi: [
  {
    judul: "Subbab 1: Membandingkan dan Mengurutkan Pecahan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Perbandingan Pecahan Pembilang Satu (1/2, 1/3, dan 1/4)</text>

      <!-- Baris 1/2 -->
      <text x="72" y="63" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">1/2</text>
      <rect x="110" y="42" width="210" height="30" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="320" y="42" width="210" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- Baris 1/3 -->
      <text x="72" y="105" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#15803D">1/3</text>
      <rect x="110" y="84" width="140" height="30" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <rect x="250" y="84" width="140" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="390" y="84" width="140" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- Baris 1/4 -->
      <text x="72" y="147" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#B45309">1/4</text>
      <rect x="110" y="126" width="105" height="30" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="215" y="126" width="105" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="320" y="126" width="105" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="425" y="126" width="105" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
    </svg>`,
    gambarCaption: "Dari pita pecahan terlihat bagian 1/2 paling panjang dan 1/4 paling pendek, sehingga 1/2 > 1/3 > 1/4.",
    isi: `
      <p>Pecahan menunjukkan bagian dari satu keseluruhan. Angka di atas disebut <strong>pembilang</strong> dan angka di bawah disebut <strong>penyebut</strong>.</p>
      <table>
        <tr><th>Jenis Perbandingan</th><th>Aturan Cepat</th><th>Contoh</th></tr>
        <tr>
          <td><strong>Pembilang Sama (Pembilang 1)</strong></td>
          <td>Semakin <strong>besar</strong> penyebutnya, semakin <strong>kecil</strong> nilai pecahannya.</td>
          <td>1/2 &gt; 1/3 &gt; 1/4<br>(1/4 paling kecil)</td>
        </tr>
        <tr>
          <td><strong>Penyebut Sama</strong></td>
          <td>Langsung bandingkan pembilangnya. Semakin besar pembilang, nilainya semakin besar.</td>
          <td>2/7 &lt; 5/7<br>(5/7 lebih besar)</td>
        </tr>
      </table>
      <div class="formula-box">Urutan dari terkecil ke terbesar:<br>• Pembilang sama: 1/6, 1/4, 1/3, 1/2<br>• Penyebut sama: 1/8, 3/8, 5/8, 7/8</div>
    `,
    catatan: "Bayangkan membagi 1 pizza! Jika dibagi 2 orang (1/2), potongannya pasti lebih besar daripada dibagi 4 orang (1/4)."
  },
  {
    judul: "Subbab 2: Pecahan Senilai dan Menyederhanakan Pecahan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="180" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Pecahan Senilai: 1/2 = 2/4 = 4/8</text>

      <!-- 1/2 -->
      <text x="72" y="63" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">1/2</text>
      <rect x="120" y="42" width="200" height="30" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="320" y="42" width="200" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- 2/4 -->
      <text x="72" y="105" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#15803D">2/4</text>
      <rect x="120" y="84" width="100" height="30" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <rect x="220" y="84" width="100" height="30" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <rect x="320" y="84" width="100" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="420" y="84" width="100" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- 4/8 -->
      <text x="72" y="147" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#B45309">4/8</text>
      <rect x="120" y="126" width="50" height="30" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="170" y="126" width="50" height="30" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="220" y="126" width="50" height="30" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="270" y="126" width="50" height="30" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="320" y="126" width="50" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="370" y="126" width="50" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="420" y="126" width="50" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="470" y="126" width="50" height="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- Garis Putus-putus Penanda Senilai -->
      <line x1="320" y1="36" x2="320" y2="165" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
    </svg>`,
    gambarCaption: "Meskipun angkanya berbeda, panjang bagian yang diarsir sama persis sehingga 1/2, 2/4, dan 4/8 senilai.",
    isi: `
      <p><strong>Pecahan senilai</strong> adalah pecahan yang penulisannya berbeda, tetapi memiliki nilai atau ukuran yang sama besar.</p>
      <p><strong>1. Mencari Pecahan Senilai (Mengalikan):</strong> Kalikan pembilang dan penyebut dengan angka yang sama (bukan 0).</p>
      <div class="formula-box">1/2 = (1 × 2) / (2 × 2) = 2/4<br>1/2 = (1 × 4) / (2 × 4) = 4/8</div>
      <p><strong>2. Menyederhanakan Pecahan (Membagi):</strong> Bagi pembilang dan penyebut dengan angka yang sama hingga tidak bisa dibagi lagi selain dengan 1.</p>
      <ol>
        <li>Contoh: Sederhanakan pecahan <strong>6/8</strong>.</li>
        <li>Keduanya bisa dibagi 2 → (6 ÷ 2) / (8 ÷ 2) = <strong>3/4</strong>.</li>
        <li>Karena 3 dan 4 tidak bisa dibagi lagi dengan angka yang sama, maka bentuk paling sederhana dari 6/8 adalah <strong>3/4</strong>.</li>
      </ol>
    `,
    catatan: "Aturan wajib pecahan senilai: apa yang dilakukan pada pembilang (atas), WAJIB dilakukan sama persis pada penyebut (bawah)!"
  },
  {
    judul: "Subbab 3: Mengenal Berbagai Bentuk Pecahan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Kesetaraan Pecahan, Desimal, dan Persen</text>

      <!-- Kiri: Model Persepuluhan (4/10) -->
      <rect x="65" y="42" width="180" height="100" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>
      <rect x="65" y="42" width="72" height="100" fill="#3B82F6"/>
      <line x1="83" y1="42" x2="83" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="101" y1="42" x2="101" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="119" y1="42" x2="119" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="137" y1="42" x2="137" y2="142" stroke="#334155" stroke-width="1.5"/>
      <line x1="155" y1="42" x2="155" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="173" y1="42" x2="173" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="191" y1="42" x2="191" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="209" y1="42" x2="209" y2="142" stroke="#334155" stroke-width="1"/>
      <line x1="227" y1="42" x2="227" y2="142" stroke="#334155" stroke-width="1"/>
      <text x="155" y="166" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">4/10 = 0,4</text>

      <!-- Tanda Sama Dengan -->
      <text x="300" y="102" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="bold" fill="#334155">=</text>

      <!-- Kanan: Model Perseratusan (40/100) -->
      <rect x="355" y="42" width="180" height="100" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>
      <rect x="355" y="42" width="72" height="100" fill="#22C55E"/>
      <!-- Garis Vertikal -->
      <line x1="373" y1="42" x2="373" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="391" y1="42" x2="391" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="409" y1="42" x2="409" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="427" y1="42" x2="427" y2="142" stroke="#334155" stroke-width="1.2"/>
      <line x1="445" y1="42" x2="445" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="463" y1="42" x2="463" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="481" y1="42" x2="481" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="499" y1="42" x2="499" y2="142" stroke="#334155" stroke-width="0.8"/>
      <line x1="517" y1="42" x2="517" y2="142" stroke="#334155" stroke-width="0.8"/>
      <!-- Garis Horizontal -->
      <line x1="355" y1="52" x2="535" y2="52" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="62" x2="535" y2="62" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="72" x2="535" y2="72" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="82" x2="535" y2="82" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="92" x2="535" y2="92" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="102" x2="535" y2="102" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="112" x2="535" y2="112" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="122" x2="535" y2="122" stroke="#334155" stroke-width="0.8"/>
      <line x1="355" y1="132" x2="535" y2="132" stroke="#334155" stroke-width="0.8"/>
      <text x="445" y="166" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">40/100 = 0,40 = 40%</text>
    </svg>`,
    gambarCaption: "Luas arsiran 4 dari 10 kolom sama dengan 40 dari 100 petak, sehingga 4/10 = 0,4 = 40%.",
    isi: `
      <p>Suatu bagian dari keseluruhan dapat ditulis dalam empat bentuk berbeda:</p>
      <table>
        <tr><th>Bentuk</th><th>Ciri Utama</th><th>Contoh</th></tr>
        <tr>
          <td><strong>Pecahan Biasa</strong></td>
          <td>Terdiri atas pembilang dan penyebut.</td>
          <td>3/4, 2/5, 7/3</td>
        </tr>
        <tr>
          <td><strong>Pecahan Campuran</strong></td>
          <td>Gabungan bilangan bulat dan pecahan biasa.</td>
          <td>1 1/2, 2 3/4</td>
        </tr>
        <tr>
          <td><strong>Desimal</strong></td>
          <td>Menggunakan tanda koma (,). Berpenyebut 10 (1 angka di belakang koma) atau 100 (2 angka di belakang koma).</td>
          <td>0,4 = 4/10<br>0,25 = 25/100</td>
        </tr>
        <tr>
          <td><strong>Persen (%)</strong></td>
          <td>Artinya <strong>per seratus</strong> (/100). Sering dipakai untuk diskon belanja.</td>
          <td>40% = 40/100<br>25% = 25/100</td>
        </tr>
      </table>
    `,
    catatan: "Ingat jumlah angka di belakang koma! 1 angka di belakang koma = per sepuluh (/10), 2 angka di belakang koma = per seratus (/100)."
  },
  {
    judul: "Subbab 4: Mengubah Bentuk Pecahan, Desimal, dan Persen",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>1. Pecahan Biasa ↔ Pecahan Campuran</strong></p>
      <ul>
        <li><strong>Biasa → Campuran:</strong> Bagi pembilang dengan penyebut.<br>Contoh: 7/3 → 7 ÷ 3 = 2 sisa 1 → <strong>2 1/3</strong>.</li>
        <li><strong>Campuran → Biasa:</strong> (Bilangan bulat × penyebut) + pembilang.<br>Contoh: 2 1/3 = (2 × 3 + 1) / 3 = <strong>7/3</strong>.</li>
      </ul>
      <p><strong>2. Pecahan Biasa → Desimal &amp; Persen</strong></p>
      <p>Ubah penyebutnya menjadi <strong>10</strong> (untuk desimal) atau <strong>100</strong> (untuk desimal dan persen).</p>
      <ol>
        <li><strong>3/5 ke Desimal:</strong> (3 × 2) / (5 × 2) = 6/10 = <strong>0,6</strong>.</li>
        <li><strong>1/4 ke Desimal &amp; Persen:</strong> (1 × 25) / (4 × 25) = 25/100 = <strong>0,25</strong> = <strong>25%</strong>.</li>
      </ol>
      <div class="formula-box">Pasangan Istimewa Wajib Hafal:<br>1/2 = 0,5 = 50% &nbsp;|&nbsp; 1/4 = 0,25 = 25%<br>3/4 = 0,75 = 75% &nbsp;|&nbsp; 1/5 = 0,2 = 20%</div>
    `,
    catatan: "Pasangan perkalian pengubah penyebut ke 100: 2 × 50, 4 × 25, 5 × 20, dan 10 × 10. Hafalkan ini agar hitung cepat!"
  },
  {
    judul: "Subbab 5: Penjumlahan dan Pengurangan Pecahan Berpenyebut Sama",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="135" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Visualisasi Penjumlahan 2/6 + 3/6 = 5/6</text>

      <!-- Batang 2/6 -->
      <rect x="28" y="48" width="25" height="36" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="53" y="48" width="25" height="36" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="78" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="103" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="128" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="153" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="103" y="110" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">2/6</text>

      <!-- Tanda + -->
      <text x="200" y="74" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#334155">+</text>

      <!-- Batang 3/6 -->
      <rect x="222" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="247" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="272" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="297" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="322" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="347" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="297" y="110" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#B45309">3/6</text>

      <!-- Tanda = -->
      <text x="394" y="74" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#334155">=</text>

      <!-- Batang 5/6 -->
      <rect x="416" y="48" width="25" height="36" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="441" y="48" width="25" height="36" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <rect x="466" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="491" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="516" y="48" width="25" height="36" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <rect x="541" y="48" width="25" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="491" y="110" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#15803D">5/6</text>
    </svg>`,
    gambarCaption: "Saat menjumlahkan pecahan berpenyebut sama, ukuran tiap potongan tetap (per 6), hanya jumlah potongannya yang digabung.",
    isi: `
      <p>Jika dua pecahan memiliki <strong>penyebut yang sama</strong>, cara menjumlahkan atau mengurangkannya sangat mudah:</p>
      <div class="formula-box">Jumlahkan atau kurangkan PEMBILANGNYA saja.<br>PENYEBUTNYA TETAP (tidak ikut dijumlah atau dikurang).</div>
      <p><strong>Contoh Perhitungan:</strong></p>
      <ol>
        <li><strong>Penjumlahan:</strong> 2/6 + 3/6 = (2 + 3) / 6 = <strong>5/6</strong>.</li>
        <li><strong>Pengurangan:</strong> 7/8 - 3/8 = (7 - 3) / 8 = 4/8 → disederhanakan menjadi <strong>1/2</strong>.</li>
      </ol>
      <p><strong>Contoh Soal Cerita:</strong> Ibu memotong martabak menjadi 8 bagian sama besar. Ayah makan 3/8 bagian dan Kakak makan 2/8 bagian. Berapa sisa martabak Ibu?</p>
      <ol>
        <li>Total yang dimakan: 3/8 + 2/8 = 5/8 bagian.</li>
        <li>Satu martabak utuh = 8/8 bagian.</li>
        <li>Sisa martabak: 8/8 - 5/8 = <strong>3/8 bagian</strong>.</li>
      </ol>
    `,
    catatan: "Jebakan paling sering: menjumlahkan penyebutnya! Ingat, 2/6 + 3/6 = 5/6, BUKAN 5/12."
  }
],
      latihan: [
        {
          id: "b3-l1",
          soal: "Perhatikan gambar Pita A dan Pita B yang memiliki panjang utuh sama pada gambar di atas. Perbandingan nilai pecahan bagian yang diarsir antara Pita A dan Pita B yang tepat adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 145" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="145" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pita Pecahan A dan B</text>
            <text x="65" y="68" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Pita A</text>
            <rect x="110" y="46" width="140" height="32" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="250" y="46" width="140" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="390" y="46" width="140" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <text x="65" y="114" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Pita B</text>
            <rect x="110" y="92" width="84" height="32" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="194" y="92" width="84" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="278" y="92" width="84" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="362" y="92" width="84" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="446" y="92" width="84" height="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
          </svg>`,
          gambarCaption: "Pita A menunjukkan 1 dari 3 bagian (1/3) yang lebih panjang daripada Pita B yaitu 1 dari 5 bagian (1/5), sehingga 1/3 > 1/5.",
          opsi: [
            "1/3 > 1/5",
            "1/3 < 1/5",
            "1/5 > 1/3",
            "1/3 = 1/5"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1/3 &gt; 1/5.</strong></p><p>Tentukan nilai pecahan masing-masing pita terlebih dahulu:</p><div class="formula-box">Pita A = 1/3 | Pita B = 1/5<br>Karena penyebut 3 &lt; 5, maka 1/3 &gt; 1/5</div><ol><li>Pita A dibagi menjadi 3 bagian sama besar dengan 1 bagian diarsir, nilainya <strong>1/3</strong>.</li><li>Pita B dibagi menjadi 5 bagian sama besar dengan 1 bagian diarsir, nilainya <strong>1/5</strong>.</li><li>Pada gambar terlihat jelas bagian 1/3 lebih panjang daripada 1/5, sehingga <strong>1/3 &gt; 1/5</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk pecahan dengan pembilang sama (seperti pembilang 1), semakin kecil penyebutnya maka semakin besar nilai pecahannya."
        },
        {
          id: "b3-l2",
          soal: "Empat anak memotong empat kue berukuran sama. Bagian kue yang dimakan masing-masing anak adalah 1/4, 1/2, 1/6, dan 1/3. Urutan bagian kue dari yang paling kecil ke paling besar adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1/2, 1/3, 1/4, 1/6",
            "1/6, 1/3, 1/4, 1/2",
            "1/6, 1/4, 1/3, 1/2",
            "1/4, 1/6, 1/3, 1/2"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 1/6, 1/4, 1/3, 1/2.</strong></p><p>Semua pecahan memiliki pembilang yang sama, yaitu 1:</p><div class="formula-box">Penyebut terbesar → Nilai pecahan terkecil<br>Urutan terkecil ke terbesar: 1/6, 1/4, 1/3, 1/2</div><ol><li>Kue yang dibagi 6 orang (<strong>1/6</strong>) potongannya paling kecil.</li><li>Kue yang dibagi 2 orang (<strong>1/2</strong>) potongannya paling besar.</li><li>Maka urutannya dari terkecil ke terbesar adalah <strong>1/6, 1/4, 1/3, 1/2</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika pembilang semuanya 1, mengurutkan dari yang terkecil cukup dengan mengurutkan penyebutnya dari angka terbesar ke angka terkecil."
        },
        {
          id: "b3-l3",
          soal: "Lani membutuhkan pita sepanjang 2/3 meter untuk menghias kotak kado. Pecahan yang senilai dengan 2/3 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "4/9",
            "6/9",
            "4/8",
            "6/12"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 6/9.</strong></p><p>Untuk mencari pecahan senilai, kalikan pembilang dan penyebut dengan angka yang sama:</p><div class="formula-box">2/3 = (2 × 3) / (3 × 3) = 6/9</div><ol><li>Kalikan pembilang 2 dengan 3 → 2 × 3 = 6.</li><li>Kalikan penyebut 3 dengan 3 → 3 × 3 = 9.</li><li>Jadi pecahan yang senilai dengan 2/3 adalah <strong>6/9</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Aturan wajib pecahan senilai: pembilang (atas) dan penyebut (bawah) harus dikalikan atau dibagi dengan bilangan yang sama persis."
        },
        {
          id: "b3-l4",
          soal: "Dalam sebuah keranjang buah, 12 dari 18 buah adalah jeruk. Bentuk pecahan paling sederhana dari 12/18 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "6/9",
            "4/6",
            "3/4",
            "2/3"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 2/3.</strong></p><p>Bagi pembilang dan penyebut dengan bilangan terbesar yang dapat membagi habis keduanya (FPB dari 12 dan 18 adalah 6):</p><div class="formula-box">12/18 = (12 ÷ 6) / (18 ÷ 6) = 2/3</div><ol><li>12 ÷ 6 = 2.</li><li>18 ÷ 6 = 3.</li><li>Karena 2 dan 3 tidak bisa dibagi lagi dengan angka yang sama selain 1, maka bentuk paling sederhananya adalah <strong>2/3</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hati-hati! Pecahan 6/9 dan 4/6 memang senilai dengan 12/18, tetapi belum paling sederhana karena masih bisa dibagi lagi."
        },
        {
          id: "b3-l5",
          soal: "Perhatikan model petak pecahan pada gambar di atas. Bentuk desimal yang tepat untuk menyatakan bagian yang diarsir adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Model Petak Pecahan</text>
            <rect x="150" y="45" width="300" height="95" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>
            <rect x="150" y="45" width="210" height="95" fill="#3B82F6"/>
            <line x1="180" y1="45" x2="180" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="210" y1="45" x2="210" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="240" y1="45" x2="240" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="270" y1="45" x2="270" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="300" y1="45" x2="300" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="330" y1="45" x2="330" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="360" y1="45" x2="360" y2="140" stroke="#334155" stroke-width="1.5"/>
            <line x1="390" y1="45" x2="390" y2="140" stroke="#334155" stroke-width="1.2"/>
            <line x1="420" y1="45" x2="420" y2="140" stroke="#334155" stroke-width="1.2"/>
          </svg>`,
          gambarCaption: "Persegi panjang terbagi menjadi 10 kolom sama besar dengan 7 kolom diarsir biru (7/10 = 0,7).",
          opsi: [
            "0,07",
            "0,7",
            "0,3",
            "7,0"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 0,7.</strong></p><p>Hitung jumlah seluruh kolom dan jumlah kolom yang diarsir biru:</p><div class="formula-box">Bagian diarsir = 7/10 = 0,7</div><ol><li>Jumlah seluruh kolom = <strong>10</strong> (persepuluhan).</li><li>Jumlah kolom yang diarsir biru = <strong>7</strong>, sehingga pecahannya adalah 7/10.</li><li>Pecahan persepuluhan memiliki 1 angka di belakang koma, sehingga 7/10 ditulis <strong>0,7</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Penyebut 10 menghasilkan 1 angka di belakang koma (contoh: 7/10 = 0,7), sedangkan penyebut 100 menghasilkan 2 angka di belakang koma (contoh: 7/100 = 0,07)."
        },
        {
          id: "b3-l6",
          soal: "Sebuah toko buku memberikan potongan harga sebesar 35% untuk semua buku pelajaran. Bentuk pecahan biasa dari 35% adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "35/100",
            "35/10",
            "3/5",
            "35/1.000"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 35/100.</strong></p><p>Tanda persen (%) berarti per seratus (/100):</p><div class="formula-box">35% = 35/100</div><ol><li>Angka di depan tanda % menjadi pembilang (35).</li><li>Tanda % diubah menjadi penyebut 100, sehingga menjadi <strong>35/100</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Persen (%) selalu berarti 'per seratus'. Jadi n% selalu sama dengan n/100."
        },
        {
          id: "b3-l7",
          soal: "Bentuk pecahan campuran dari pecahan biasa 11/4 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "2 1/4",
            "3 1/4",
            "2 3/4",
            "1 3/4"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2 3/4.</strong></p><p>Bagi pembilang dengan penyebut untuk mendapatkan bilangan bulat dan sisanya:</p><div class="formula-box">11 ÷ 4 = 2 sisa 3 → 2 3/4</div><ol><li>Hasil bagi 11 ÷ 4 adalah <strong>2</strong> (menjadi bilangan bulat di depan).</li><li>Sisanya adalah 11 - (2 × 4) = 11 - 8 = <strong>3</strong> (menjadi pembilang baru).</li><li>Penyebut tetap 4, sehingga hasilnya <strong>2 3/4</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pastikan hasil pembagian ditulis di depan, sisa pembagian di atas (pembilang), dan penyebutnya tetap sama."
        },
        {
          id: "b3-l8",
          soal: "Ibu membeli 3 2/5 kg tepung terigu untuk membuat kue. Jika diubah ke dalam bentuk pecahan biasa, berat tepung tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "15/5 kg",
            "11/5 kg",
            "13/5 kg",
            "17/5 kg"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 17/5 kg.</strong></p><p>Gunakan rumus mengubah pecahan campuran menjadi pecahan biasa:</p><div class="formula-box">3 2/5 = (3 × 5 + 2) / 5 = (15 + 2) / 5 = 17/5</div><ol><li>Kalikan bilangan bulat dengan penyebut: 3 × 5 = 15.</li><li>Tambahkan dengan pembilang: 15 + 2 = <strong>17</strong>.</li><li>Tulis kembali penyebutnya (5), sehingga menjadi <strong>17/5 kg</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Rumus cepat campuran ke biasa: (Bilangan bulat × penyebut) + pembilang, lalu per penyebut tetap."
        },
        {
          id: "b3-l9",
          soal: "Pak Rudi sudah menyelesaikan 3/4 bagian dari pekerjaan mengecat pagar rumah. Bentuk desimal dari pecahan 3/4 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "0,75",
            "0,34",
            "0,25",
            "0,70"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 0,75.</strong></p><p>Ubah penyebut 4 menjadi 100 dengan mengalikan pembilang dan penyebut dengan 25:</p><div class="formula-box">3/4 = (3 × 25) / (4 × 25) = 75/100 = 0,75</div><ol><li>4 × 25 = 100 dan 3 × 25 = 75.</li><li>Pecahan 75/100 memiliki dua angka di belakang koma, sehingga ditulis <strong>0,75</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hafalkan pasangan istimewa: 1/4 = 0,25, 1/2 = 0,5, dan 3/4 = 0,75 agar bisa menjawab lebih cepat."
        },
        {
          id: "b3-l10",
          soal: "Sebanyak 4/5 bagian dari lahan kebun sekolah ditanami sayuran hijau. Jika dinyatakan dalam bentuk persen, bagian lahan yang ditanami sayuran adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "40%",
            "45%",
            "80%",
            "85%"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 80%.</strong></p><p>Ubah penyebut 5 menjadi 100 dengan mengalikan pembilang dan penyebut dengan 20:</p><div class="formula-box">4/5 = (4 × 20) / (5 × 20) = 80/100 = 80%</div><ol><li>5 × 20 = 100 dan 4 × 20 = 80.</li><li>Karena 80/100 artinya 80 per seratus, bentuk persennya adalah <strong>80%</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Untuk mengubah pecahan ke persen, ubah penyebutnya menjadi 100 (pasangan penyebut 5 adalah dikali 20)."
        },
        {
          id: "b3-l11",
          soal: "Perhatikan gambar batang pecahan di atas. Jika Bagian A (biru) dan Bagian B (oranye) digabungkan, hasil penjumlahan pecahannya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Batang Pecahan (Bagian A dan Bagian B)</text>
            <rect x="100" y="45" width="50" height="44" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="150" y="45" width="50" height="44" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="200" y="45" width="50" height="44" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="250" y="45" width="50" height="44" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="300" y="45" width="50" height="44" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="350" y="45" width="50" height="44" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="400" y="45" width="50" height="44" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="450" y="45" width="50" height="44" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="175" y="106" width="16" height="16" rx="3" fill="#3B82F6"/>
            <text x="200" y="119" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">Bagian A</text>
            <rect x="335" y="106" width="16" height="16" rx="3" fill="#F59E0B"/>
            <text x="360" y="119" font-family="sans-serif" font-size="13" font-weight="bold" fill="#B45309">Bagian B</text>
          </svg>`,
          gambarCaption: "Batang terbagi 8 bagian sama besar; Bagian A = 3/8 (biru) dan Bagian B = 2/8 (oranye), sehingga totalnya 5/8.",
          opsi: [
            "5/16",
            "5/8",
            "6/8",
            "3/8"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 5/8.</strong></p><p>Hitung nilai pecahan masing-masing warna dari 8 bagian keseluruhan:</p><div class="formula-box">3/8 + 2/8 = (3 + 2) / 8 = 5/8</div><ol><li>Bagian A berwarna biru ada 3 kotak dari 8 kotak = <strong>3/8</strong>.</li><li>Bagian B berwarna oranye ada 2 kotak dari 8 kotak = <strong>2/8</strong>.</li><li>Jumlahkan pembilangnya saja sedangkan penyebut tetap 8: (3 + 2) / 8 = <strong>5/8</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada penjumlahan pecahan berpenyebut sama, jumlahkan pembilangnya saja—penyebutnya TETAP (bukan 5/16)."
        },
        {
          id: "b3-l12",
          soal: "Kakak memiliki sebotol sirup penuh (10/10 bagian). Sebanyak 3/10 bagian digunakan untuk membuat es buah dan 4/10 bagian disajikan untuk tamu. Sisa sirup Kakak sekarang adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "7/10 bagian",
            "4/10 bagian",
            "2/10 bagian",
            "3/10 bagian"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 3/10 bagian.</strong></p><p>Hitung total sirup yang dipakai lalu kurangkan dari satu botol penuh:</p><div class="formula-box">Total dipakai = 3/10 + 4/10 = 7/10<br>Sisa sirup = 10/10 - 7/10 = 3/10 bagian</div><ol><li>Jumlah sirup yang telah digunakan: 3/10 + 4/10 = <strong>7/10 bagian</strong>.</li><li>Sisa sirup dari 1 botol penuh (10/10): 10/10 - 7/10 = <strong>3/10 bagian</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Satu benda utuh selalu bisa ditulis sebagai pecahan dengan pembilang dan penyebut yang sama (seperti 10/10 = 1)."
        }
      ],
      sas: [
        {
          id: "b3-s1",
          soal: "Perhatikan tiga pita pecahan dengan panjang keseluruhan yang sama pada gambar di atas. Urutan nilai pecahan bagian yang diarsir dari yang paling besar ke paling kecil adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Tiga Pita Pecahan (P, Q, dan R)</text>
            <!-- Pita P (3/8) -->
            <text x="68" y="64" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Pita P</text>
            <rect x="120" y="44" width="50" height="28" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="170" y="44" width="50" height="28" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="220" y="44" width="50" height="28" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="270" y="44" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="320" y="44" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="370" y="44" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="420" y="44" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="470" y="44" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <!-- Pita Q (6/8) -->
            <text x="68" y="108" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Pita Q</text>
            <rect x="120" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="170" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="220" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="270" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="320" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="370" y="88" width="50" height="28" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <rect x="420" y="88" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="470" y="88" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <!-- Pita R (5/8) -->
            <text x="68" y="152" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#B45309">Pita R</text>
            <rect x="120" y="132" width="50" height="28" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="170" y="132" width="50" height="28" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="220" y="132" width="50" height="28" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="270" y="132" width="50" height="28" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="320" y="132" width="50" height="28" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <rect x="370" y="132" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="420" y="132" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="470" y="132" width="50" height="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
          </svg>`,
          gambarCaption: "Ketiga pita terbagi menjadi 8 bagian sama besar: Pita P = 3/8, Pita Q = 6/8, dan Pita R = 5/8.",
          opsi: [
            "3/8, 5/8, 6/8",
            "6/8, 3/8, 5/8",
            "6/8, 5/8, 3/8",
            "5/8, 6/8, 3/8"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 6/8, 5/8, 3/8.</strong></p><p>Hitung nilai pecahan tiap pita lalu bandingkan pembilangnya karena penyebutnya sudah sama (per 8):</p><div class="formula-box">Pita Q = 6/8 | Pita R = 5/8 | Pita P = 3/8<br>Urutan terbesar ke terkecil: 6/8, 5/8, 3/8</div><ol><li>Pita P memiliki 3 bagian diarsir dari 8 bagian = <strong>3/8</strong>.</li><li>Pita Q memiliki 6 bagian diarsir dari 8 bagian = <strong>6/8</strong>.</li><li>Pita R memiliki 5 bagian diarsir dari 8 bagian = <strong>5/8</strong>.</li><li>Karena penyebut sama, urutkan langsung pembilangnya dari terbesar ke terkecil: <strong>6/8, 5/8, 3/8</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada pecahan berpenyebut sama, semakin besar angka pembilangnya, semakin besar pula nilai pecahannya."
        },
        {
          id: "b3-s2",
          soal: "Di taman sekolah terdapat 24 pot bunga. Sebanyak 18 pot berisi bunga mawar dan sisanya berisi bunga melati. Bentuk pecahan paling sederhana yang menyatakan bagian pot bunga melati dari seluruh pot adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1/4",
            "3/4",
            "1/6",
            "2/6"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1/4.</strong></p><p>Cari jumlah pot bunga melati terlebih dahulu, lalu sederhanakan pecahannya:</p><div class="formula-box">Pot bunga melati = 24 - 18 = 6 pot<br>6/24 = (6 ÷ 6) / (24 ÷ 6) = 1/4</div><ol><li>Jumlah pot bunga melati = 24 - 18 = <strong>6 pot</strong>.</li><li>Bagian pot bunga melati dari seluruh pot adalah <strong>6/24</strong>.</li><li>Sederhanakan dengan membagi pembilang dan penyebut dengan 6: <strong>1/4</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Baca pertanyaan dengan teliti! Yang ditanyakan adalah bagian bunga melati (sisa), bukan bunga mawar (18/24 = 3/4)."
        },
        {
          id: "b3-s3",
          soal: "Perhatikan model 100 petak satuan pada gambar di atas. Bentuk desimal dan persen yang tepat untuk menyatakan bagian yang diarsir adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="220" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Model 100 Petak Satuan</text>
            <!-- Latar & Arsiran 45 petak (4 kolom penuh + 5 petak di kolom ke-5) -->
            <rect x="220" y="40" width="160" height="160" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>
            <rect x="220" y="40" width="64" height="160" fill="#22C55E"/>
            <rect x="284" y="40" width="16" height="80" fill="#22C55E"/>
            <!-- Garis Vertikal -->
            <line x1="236" y1="40" x2="236" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="252" y1="40" x2="252" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="268" y1="40" x2="268" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="284" y1="40" x2="284" y2="200" stroke="#334155" stroke-width="1.2"/>
            <line x1="300" y1="40" x2="300" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="316" y1="40" x2="316" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="332" y1="40" x2="332" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="348" y1="40" x2="348" y2="200" stroke="#334155" stroke-width="0.9"/>
            <line x1="364" y1="40" x2="364" y2="200" stroke="#334155" stroke-width="0.9"/>
            <!-- Garis Horizontal -->
            <line x1="220" y1="56" x2="380" y2="56" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="72" x2="380" y2="72" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="88" x2="380" y2="88" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="104" x2="380" y2="104" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="120" x2="380" y2="120" stroke="#334155" stroke-width="1.2"/>
            <line x1="220" y1="136" x2="380" y2="136" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="152" x2="380" y2="152" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="168" x2="380" y2="168" stroke="#334155" stroke-width="0.9"/>
            <line x1="220" y1="184" x2="380" y2="184" stroke="#334155" stroke-width="0.9"/>
          </svg>`,
          gambarCaption: "Dari 100 petak satuan, terdapat 4 kolom penuh (40 petak) ditambah 5 petak di kolom kelima sehingga total 45 petak diarsir (45/100 = 0,45 = 45%).",
          opsi: [
            "0,40 dan 40%",
            "0,45 dan 45%",
            "0,55 dan 55%",
            "4,5 dan 45%"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 0,45 dan 45%.</strong></p><p>Hitung banyaknya petak yang diarsir hijau dari 100 petak keseluruhan:</p><div class="formula-box">45/100 = 0,45 = 45%</div><ol><li>Ada 4 kolom penuh yang diarsir = 4 × 10 = 40 petak.</li><li>Ditambah 5 petak di kolom kelima = 40 + 5 = <strong>45 petak</strong> (45/100).</li><li>Karena berpenyebut 100, bentuk desimalnya memiliki 2 angka di belakang koma yaitu <strong>0,45</strong>, dan bentuk persennya adalah <strong>45%</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap 1 kolom penuh pada kotak 100 petak bernilai 10 petak (10%), sehingga kamu bisa menghitung cepat tanpa membilang satu per satu."
        },
        {
          id: "b3-s4",
          soal: "Pedagang memiliki 19/5 kg beras merah yang akan dikemas ke dalam beberapa kantong berukuran 1 kg dan sisanya dikemas terpisah. Jika berat seluruh beras merah tersebut dinyatakan dalam pecahan campuran, hasilnya adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "3 1/5 kg",
            "4 1/5 kg",
            "3 3/5 kg",
            "3 4/5 kg"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 3 4/5 kg.</strong></p><p>Bagi pembilang (19) dengan penyebut (5) untuk mendapatkan bilangan bulat dan sisanya:</p><div class="formula-box">19 ÷ 5 = 3 sisa 4 → 3 4/5 kg</div><ol><li>Hasil bagi 19 ÷ 5 adalah <strong>3</strong> (ada 3 kantong penuh 1 kg).</li><li>Sisanya adalah 19 - (3 × 5) = 19 - 15 = <strong>4</strong> (menjadi pembilang baru).</li><li>Penyebut tetap 5, sehingga ditulis <strong>3 4/5 kg</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Cek ulang jawabanmu dengan mengubahnya kembali ke pecahan biasa: (3 × 5 + 4) / 5 = 19/5. Cocok!"
        },
        {
          id: "b3-s5",
          soal: "Saat promo akhir tahun, Toko A memberikan diskon sebesar 1/4 dari harga tas, sedangkan Toko B memberikan diskon sebesar 30%. Selisih besar persen diskon kedua toko tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "5%",
            "10%",
            "15%",
            "25%"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 5%.</strong></p><p>Ubah diskon Toko A ke dalam bentuk persen terlebih dahulu agar satuannya sama:</p><div class="formula-box">Toko A = 1/4 = (1 × 25) / (4 × 25) = 25/100 = 25%<br>Selisih diskon = 30% - 25% = 5%</div><ol><li>Diskon Toko A dalam persen adalah 1/4 = <strong>25%</strong>.</li><li>Diskon Toko B adalah <strong>30%</strong>.</li><li>Selisih diskon keduanya: 30% - 25% = <strong>5%</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Untuk membandingkan atau mencari selisih pecahan dan persen, samakan bentuknya terlebih dahulu (ubah pecahan ke persen)."
        },
        {
          id: "b3-s6",
          soal: "Ayah memotong sebuah semangka menjadi 12 bagian sama besar. Adik memakan 3/12 bagian, Ibu memakan 2/12 bagian, dan Ayah memakan 3/12 bagian. Bentuk pecahan paling sederhana dari sisa semangka yang belum dimakan adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1/2 bagian",
            "2/3 bagian",
            "1/4 bagian",
            "1/3 bagian"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 1/3 bagian.</strong></p><p>Hitung total semangka yang dimakan, cari sisanya dari 1 semangka utuh (12/12), lalu sederhanakan:</p><div class="formula-box">Total dimakan = 3/12 + 2/12 + 3/12 = 8/12<br>Sisa semangka = 12/12 - 8/12 = 4/12 = 1/3 bagian</div><ol><li>Jumlah bagian yang dimakan: (3 + 2 + 3) / 12 = <strong>8/12 bagian</strong>.</li><li>Sisa semangka: 12/12 - 8/12 = <strong>4/12 bagian</strong>.</li><li>Sederhanakan 4/12 dengan membagi pembilang dan penyebut dengan 4: (4 ÷ 4) / (12 ÷ 4) = <strong>1/3 bagian</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Setelah mendapatkan hasil pengurangan pecahan (4/12), jangan lupa menyederhanakannya jika soal meminta bentuk paling sederhana."
        }
      ],
    },

    // =====================================================================
    // BAB 4
    // =====================================================================
    {
      id: "bab-4",
      nomor: 4,
      judul: "Kalimat Matematika dan Pola Bilangan",

      materi: [
  {
    judul: "Subbab 1: Menentukan Nilai yang Belum Diketahui dalam Kalimat Matematika",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Model Batang untuk Kalimat Matematika: 35 + □ = 80</text>

      <!-- Batang Total (Atas) -->
      <rect x="70" y="44" width="460" height="40" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E3A8A">Total Keseluruhan = 80</text>

      <!-- Batang Bagian 1 (Kiri) -->
      <rect x="70" y="92" width="200" height="40" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="170" y="118" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">35</text>

      <!-- Batang Bagian 2 (Kanan / Belum Diketahui) -->
      <rect x="274" y="92" width="256" height="40" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="6,3"/>
      <text x="402" y="118" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#B45309">□ = 80 - 35 = 45</text>

      <text x="300" y="153" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">Bagian yang belum diketahui dicari dengan mengurangkan total dengan bagian yang diketahui.</text>
    </svg>`,
    gambarCaption: "Model batang membantu melihat hubungan antara jumlah keseluruhan dan bagian-bagiannya.",
    isi: `
      <p>Dalam <strong>kalimat matematika</strong>, bilangan yang belum diketahui biasanya dilambangkan dengan simbol kotak (<strong>□</strong>), titik-titik (<strong>...</strong>), atau garis bawah (<strong>___</strong>).</p>
      <p>Karena penjumlahan dan pengurangan saling berkebalikan, kita dapat menggunakan operasi lawannya untuk menemukan nilai <strong>□</strong>:</p>
      <div class="formula-box">
        • Jika <strong>35 + □ = 80</strong> → maka □ = 80 - 35 = <strong>45</strong><br>
        • Jika <strong>75 - □ = 28</strong> → maka □ = 75 - 28 = <strong>47</strong><br>
        • Jika <strong>□ - 18 = 42</strong> → maka □ = 42 + 18 = <strong>60</strong>
      </div>
      <p><strong>Cara mengecek jawaban:</strong> Masukkan kembali angka hasilmu ke dalam kotak! Contoh: 60 - 18 = 42. Karena hasilnya benar, maka nilai □ = 60 sudah tepat.</p>
    `,
    catatan: "Hati-hati pada soal pengurangan! Jika kotak ada di DEPAN (□ - 18 = 42), nilainya paling besar sehingga harus DIJUMLAHKAN (42 + 18 = 60)."
  },
  {
    judul: "Subbab 2: Memodelkan Masalah Sehari-hari ke dalam Kalimat Matematika",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Soal cerita sehari-hari dapat diubah menjadi kalimat matematika dengan mengenali informasi yang diketahui dan apa yang ditanyakan.</p>
      <table>
        <tr><th>Situasi dalam Soal Cerita</th><th>Bentuk Kalimat Matematika</th><th>Cara Menyelesaikan</th></tr>
        <tr>
          <td><strong>Menggabung / Bertambah:</strong><br>Dina punya 48 stiker. Kakak memberinya beberapa stiker lagi sehingga sekarang ada 75 stiker.</td>
          <td>48 + □ = 75</td>
          <td>□ = 75 - 48 = <strong>27</strong> stiker</td>
        </tr>
        <tr>
          <td><strong>Mengambil / Berkurang:</strong><br>Di meja ada 65 kue. Setelah dimakan tamu, sisa kue tinggal 29 buah. Berapa kue yang dimakan?</td>
          <td>65 - □ = 29</td>
          <td>□ = 65 - 29 = <strong>36</strong> kue</td>
        </tr>
        <tr>
          <td><strong>Mencari Jumlah Awal:</strong><br>Raka memberikan 15 kelereng kepada adiknya. Sekarang sisa kelereng Raka 38 butir. Berapa kelereng Raka mula-mula?</td>
          <td>□ - 15 = 38</td>
          <td>□ = 38 + 15 = <strong>53</strong> kelereng</td>
        </tr>
      </table>
      <p><strong>Langkah mengerjakan soal cerita:</strong></p>
      <ol>
        <li>Baca cerita dengan teliti dan tandai angka-angkanya.</li>
        <li>Ganti bagian yang ditanyakan (kata "beberapa" atau "mula-mula") dengan simbol <strong>□</strong>.</li>
        <li>Susun kalimat matematikanya, lalu hitung nilai <strong>□</strong>.</li>
      </ol>
    `,
    catatan: "Kata 'diberi lagi' atau 'membeli lagi' menunjukkan tanda tambah (+), sedangkan kata 'diberikan', 'dimakan', atau 'kembalian' menunjukkan tanda kurang (-)."
  },
  {
    judul: "Subbab 3: Pola Gambar atau Objek (Membesar dan Mengecil)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="225" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Pola Gambar Membesar (Aturan: Bertambah 2 Lingkaran)</text>

      <!-- Baris 1: Membesar (+2) -->
      <rect x="30" y="34" width="120" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <circle cx="90" cy="63" r="8" fill="#2563EB"/>
      <text x="90" y="108" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 1 (1)</text>

      <rect x="170" y="34" width="120" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <circle cx="206" cy="63" r="8" fill="#2563EB"/>
      <circle cx="230" cy="63" r="8" fill="#2563EB"/>
      <circle cx="254" cy="63" r="8" fill="#2563EB"/>
      <text x="230" y="108" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 2 (3)</text>

      <rect x="310" y="34" width="120" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <circle cx="346" cy="52" r="8" fill="#2563EB"/>
      <circle cx="370" cy="52" r="8" fill="#2563EB"/>
      <circle cx="394" cy="52" r="8" fill="#2563EB"/>
      <circle cx="358" cy="74" r="8" fill="#2563EB"/>
      <circle cx="382" cy="74" r="8" fill="#2563EB"/>
      <text x="370" y="108" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 3 (5)</text>

      <rect x="450" y="34" width="120" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <circle cx="474" cy="52" r="8" fill="#2563EB"/>
      <circle cx="498" cy="52" r="8" fill="#2563EB"/>
      <circle cx="522" cy="52" r="8" fill="#2563EB"/>
      <circle cx="546" cy="52" r="8" fill="#2563EB"/>
      <circle cx="486" cy="74" r="8" fill="#2563EB"/>
      <circle cx="510" cy="74" r="8" fill="#2563EB"/>
      <circle cx="534" cy="74" r="8" fill="#2563EB"/>
      <text x="510" y="108" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 4 (7)</text>

      <!-- Baris 2: Mengecil (-2) -->
      <text x="300" y="132" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#B45309">Pola Gambar Mengecil (Aturan: Berkurang 2 Persegi)</text>

      <rect x="30" y="142" width="120" height="56" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <rect x="52" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="72" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="92" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="112" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="52" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="72" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="92" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="112" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <text x="90" y="214" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 1 (8)</text>

      <rect x="170" y="142" width="120" height="56" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <rect x="202" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="222" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="242" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="202" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="222" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="242" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <text x="230" y="214" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 2 (6)</text>

      <rect x="310" y="142" width="120" height="56" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <rect x="352" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="372" y="152" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="352" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="372" y="172" width="14" height="14" rx="2" fill="#D97706"/>
      <text x="370" y="214" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 3 (4)</text>

      <rect x="450" y="142" width="120" height="56" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <rect x="492" y="162" width="14" height="14" rx="2" fill="#D97706"/>
      <rect x="512" y="162" width="14" height="14" rx="2" fill="#D97706"/>
      <text x="510" y="214" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 4 (2)</text>
    </svg>`,
    gambarCaption: "Pola gambar selalu memiliki aturan perubahan jumlah objek yang teratur di setiap langkahnya.",
    isi: `
      <p><strong>Pola gambar</strong> adalah susunan objek atau bentuk yang berubah secara teratur mengikuti aturan tertentu.</p>
      <ul>
        <li><strong>Pola Gambar Membesar:</strong> Jumlah objek pada gambar berikutnya selalu <strong>bertambah</strong> secara teratur.<br>Contoh di atas: 1, 3, 5, 7 → setiap langkah bertambah 2, jadi pola ke-5 berisi 7 + 2 = <strong>9 lingkaran</strong>.</li>
        <li><strong>Pola Gambar Mengecil:</strong> Jumlah objek pada gambar berikutnya selalu <strong>berkurang</strong> secara teratur.<br>Contoh di atas: 8, 6, 4, 2 → setiap langkah berkurang 2.</li>
      </ul>
      <div class="formula-box">Cara cepat membaca pola gambar:<br>1. Hitung jumlah benda pada tiap kotak.<br>2. Ubah menjadi deretan angka.<br>3. Cari selisih (bertambah atau berkurang berapa).</div>
    `,
    catatan: "Selalu tuliskan jumlah bendanya dalam bentuk angka di bawah setiap gambar agar aturannya langsung terlihat jelas!"
  },
  {
    judul: "Subbab 4: Pola Bilangan Membesar dan Mengecil",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 195" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="195" rx="12" fill="#F8FAFC"/>

      <!-- Pola Membesar -->
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Pola Bilangan Membesar (Aturan: +4)</text>

      <rect x="45" y="54" width="68" height="36" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="79" y="78" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">6</text>

      <rect x="155" y="54" width="68" height="36" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="189" y="78" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">10</text>

      <rect x="265" y="54" width="68" height="36" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="299" y="78" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">14</text>

      <rect x="375" y="54" width="68" height="36" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="409" y="78" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">18</text>

      <rect x="485" y="54" width="68" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="519" y="78" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#B45309">22</text>

      <!-- Panah +4 -->
      <path d="M 95 52 Q 134 26 172 50" fill="none" stroke="#16A34A" stroke-width="2"/>
      <polygon points="175,52 166,51 171,44" fill="#16A34A"/>
      <text x="134" y="42" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+4</text>

      <path d="M 205 52 Q 244 26 282 50" fill="none" stroke="#16A34A" stroke-width="2"/>
      <polygon points="285,52 276,51 281,44" fill="#16A34A"/>
      <text x="244" y="42" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+4</text>

      <path d="M 315 52 Q 354 26 392 50" fill="none" stroke="#16A34A" stroke-width="2"/>
      <polygon points="395,52 386,51 391,44" fill="#16A34A"/>
      <text x="354" y="42" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+4</text>

      <path d="M 425 52 Q 464 26 502 50" fill="none" stroke="#16A34A" stroke-width="2"/>
      <polygon points="505,52 496,51 501,44" fill="#16A34A"/>
      <text x="464" y="42" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">+4</text>

      <!-- Pola Mengecil -->
      <text x="300" y="118" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">Pola Bilangan Mengecil (Aturan: -5)</text>

      <rect x="45" y="148" width="68" height="36" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
      <text x="79" y="172" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#991B1B">50</text>

      <rect x="155" y="148" width="68" height="36" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
      <text x="189" y="172" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#991B1B">45</text>

      <rect x="265" y="148" width="68" height="36" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
      <text x="299" y="172" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#991B1B">40</text>

      <rect x="375" y="148" width="68" height="36" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
      <text x="409" y="172" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#991B1B">35</text>

      <rect x="485" y="148" width="68" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="519" y="172" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#B45309">30</text>

      <!-- Panah -5 -->
      <path d="M 95 146 Q 134 120 172 144" fill="none" stroke="#EF4444" stroke-width="2"/>
      <polygon points="175,146 166,145 171,138" fill="#EF4444"/>
      <text x="134" y="136" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">-5</text>

      <path d="M 205 146 Q 244 120 282 144" fill="none" stroke="#EF4444" stroke-width="2"/>
      <polygon points="285,146 276,145 281,138" fill="#EF4444"/>
      <text x="244" y="136" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">-5</text>

      <path d="M 315 146 Q 354 120 392 144" fill="none" stroke="#EF4444" stroke-width="2"/>
      <polygon points="395,146 386,145 391,138" fill="#EF4444"/>
      <text x="354" y="136" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">-5</text>

      <path d="M 425 146 Q 464 120 502 144" fill="none" stroke="#EF4444" stroke-width="2"/>
      <polygon points="505,146 496,145 501,138" fill="#EF4444"/>
      <text x="464" y="136" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">-5</text>
    </svg>`,
    gambarCaption: "Selisih antar bilangan yang berdekatan selalu tetap, baik saat bertambah maupun berkurang.",
    isi: `
      <p><strong>Pola bilangan</strong> adalah barisan bilangan yang tersusun berdasarkan aturan hitung tertentu.</p>
      <ul>
        <li><strong>Pola Bilangan Membesar:</strong> Bilangan semakin ke kanan semakin besar karena selalu <strong>ditambah</strong> bilangan yang sama.</li>
        <li><strong>Pola Bilangan Mengecil:</strong> Bilangan semakin ke kanan semakin kecil karena selalu <strong>dikurangi</strong> bilangan yang sama.</li>
      </ul>
      <p><strong>Contoh melengkapi pola bilangan yang rumpang:</strong></p>
      <div class="formula-box">___ , 17 , 22 , 27 , ___</div>
      <ol>
        <li>Cari aturan dari dua angka yang berdekatan: dari 17 ke 22 bertambah <strong>5</strong> (+5), dari 22 ke 27 juga bertambah <strong>5</strong> (+5).</li>
        <li>Angka di sebelah kanan 27: 27 + 5 = <strong>32</strong>.</li>
        <li>Angka di sebelah kiri 17 (mundur 1 langkah, lakukan kebalikannya): 17 - 5 = <strong>12</strong>.</li>
        <li>Jadi pola lengkapnya: <strong>12, 17, 22, 27, 32</strong>.</li>
      </ol>
    `,
    catatan: "Jika yang ditanyakan adalah angka di depan (sebelah kiri), gunakan operasi kebalikannya! Jika pola ke kanan +5, maka ke kiri -5."
  }
],
      latihan: [
        {
          id: "b4-l1",
          soal: "Perhatikan model batang untuk kalimat matematika 38 + □ = 92 pada gambar di atas. Nilai yang tepat untuk menggantikan simbol □ adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 150" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="150" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Model Batang Kalimat Matematika</text>
            <rect x="70" y="42" width="460" height="40" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
            <text x="300" y="68" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E3A8A">Total = 92</text>
            <rect x="70" y="90" width="190" height="40" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
            <text x="165" y="116" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">38</text>
            <rect x="264" y="90" width="266" height="40" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="6,3"/>
            <text x="397" y="116" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#B45309">□</text>
          </svg>`,
          gambarCaption: "Model batang menunjukkan jumlah keseluruhan 92 terdiri atas bagian 38 dan bagian □, sehingga □ = 92 - 38 = 54.",
          opsi: [
            "44",
            "54",
            "56",
            "64"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 54.</strong></p><p>Untuk mencari salah satu bagian yang belum diketahui pada penjumlahan, kurangkan total dengan bagian yang sudah diketahui:</p><div class="formula-box">38 + □ = 92 → □ = 92 - 38 = 54</div><ol><li>Total keseluruhan adalah <strong>92</strong>.</li><li>Bagian yang diketahui adalah <strong>38</strong>.</li><li>Hitung selisihnya: 92 - 38 = <strong>54</strong> (cek: 38 + 54 = 92).</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Penjumlahan dan pengurangan saling berkebalikan: jika a + □ = c, maka nilai □ dicari dengan c - a."
        },
        {
          id: "b4-l2",
          soal: "Perhatikan kalimat matematika berikut: 84 - □ = 29. Bilangan yang tepat untuk mengisi kotak □ adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "55",
            "45",
            "65",
            "113"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 55.</strong></p><p>Karena simbol □ berada di tengah (sebagai pengurang), kita mencarinya dengan mengurangkan bilangan awal dengan hasilnya:</p><div class="formula-box">84 - □ = 29 → □ = 84 - 29 = 55</div><ol><li>Kurangkan 84 dengan 29 menggunakan cara bersusun.</li><li>84 - 29 = <strong>55</strong>.</li><li>Cek kembali ke soal: 84 - 55 = 29 (benar).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika kotak □ berada di posisi pengurang (a - □ = c), kurangkan bilangan depan dengan hasilnya (□ = a - c)."
        },
        {
          id: "b4-l3",
          soal: "Nilai □ yang memenuhi kalimat matematika □ - 27 = 48 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "21",
            "65",
            "75",
            "85"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 75.</strong></p><p>Karena simbol □ berada di posisi paling depan pada pengurangan, nilainya paling besar sehingga dicari dengan penjumlahan:</p><div class="formula-box">□ - 27 = 48 → □ = 48 + 27 = 75</div><ol><li>Jumlahkan hasil pengurangan dengan pengurangnya: 48 + 27 = <strong>75</strong>.</li><li>Cek kembali: 75 - 27 = 48 (cocok).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hati-hati! Jika kotak □ berada di depan tanda kurang (□ - b = c), jumlahkan kedua bilangan yang ada (c + b)."
        },
        {
          id: "b4-l4",
          soal: "Nisa memiliki 36 pensil warna. Ayah membelikan beberapa pensil warna lagi sehingga sekarang Nisa memiliki 64 pensil warna. Kalimat matematika dan banyak pensil warna yang dibelikan Ayah yang tepat adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "36 + □ = 64, maka □ = 26",
            "36 + □ = 64, maka □ = 28",
            "64 + □ = 36, maka □ = 28",
            "□ - 36 = 64, maka □ = 100"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 36 + □ = 64, maka □ = 28.</strong></p><p>Ubah cerita ke dalam kalimat matematika menggunakan simbol □ untuk pensil warna yang dibelikan Ayah:</p><div class="formula-box">36 + □ = 64 → □ = 64 - 36 = 28</div><ol><li>Kata <em>membelikan lagi</em> menunjukkan operasi penjumlahan (+), sehingga kalimat matematikanya adalah <strong>36 + □ = 64</strong>.</li><li>Hitung nilai □ = 64 - 36 = <strong>28</strong> pensil warna.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'membelikan lagi', 'diberi lagi', atau 'bertambah' dalam soal cerita dimodelkan dengan tanda tambah (+)."
        },
        {
          id: "b4-l5",
          soal: "Di sebuah toko kue tersedia 72 buah donat. Setelah beberapa donat terjual, sisa donat di etalase tinggal 25 buah. Banyak donat yang terjual adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "45 buah",
            "57 buah",
            "47 buah",
            "97 buah"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 47 buah.</strong></p><p>Modelkan banyak donat yang terjual dengan simbol □:</p><div class="formula-box">72 - □ = 25 → □ = 72 - 25 = 47 buah</div><ol><li>Jumlah awal 72 berkurang karena terjual (□) hingga tersisa 25.</li><li>Maka banyak donat yang terjual = 72 - 25 = <strong>47 buah</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'terjual', 'dimakan', atau 'diberikan' menunjukkan pengurangan (-) dari jumlah mula-mula."
        },
        {
          id: "b4-l6",
          soal: "Budi memberikan 19 butir kelereng kepada adiknya. Sekarang sisa kelereng Budi ada 46 butir. Banyak kelereng Budi mula-mula adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "27 butir",
            "55 butir",
            "63 butir",
            "65 butir"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 65 butir.</strong></p><p>Ganti jumlah kelereng mula-mula dengan simbol □:</p><div class="formula-box">□ - 19 = 46 → □ = 46 + 19 = 65 butir</div><ol><li>Kalimat matematikanya adalah <strong>□ - 19 = 46</strong>.</li><li>Untuk mencari jumlah mula-mula, tambahkan sisa kelereng dengan yang diberikan: 46 + 19 = <strong>65 butir</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk mencari jumlah mula-mula sebelum dikurangi, gabungkan kembali (jumlahkan) sisa yang ada dengan jumlah yang diambil."
        },
        {
          id: "b4-l7",
          soal: "Perhatikan pola gambar lingkaran membesar pada gambar di atas. Banyak lingkaran pada Pola 4 adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="130" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pola Gambar Lingkaran Membesar</text>
            <!-- Pola 1 (2) -->
            <rect x="24" y="34" width="124" height="64" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <circle cx="72" cy="66" r="8" fill="#2563EB"/>
            <circle cx="100" cy="66" r="8" fill="#2563EB"/>
            <text x="86" y="116" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 1</text>
            <!-- Pola 2 (5) -->
            <rect x="166" y="34" width="124" height="64" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <circle cx="204" cy="54" r="8" fill="#2563EB"/>
            <circle cx="228" cy="54" r="8" fill="#2563EB"/>
            <circle cx="252" cy="54" r="8" fill="#2563EB"/>
            <circle cx="216" cy="78" r="8" fill="#2563EB"/>
            <circle cx="240" cy="78" r="8" fill="#2563EB"/>
            <text x="228" y="116" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 2</text>
            <!-- Pola 3 (8) -->
            <rect x="308" y="34" width="124" height="64" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <circle cx="334" cy="54" r="8" fill="#2563EB"/>
            <circle cx="358" cy="54" r="8" fill="#2563EB"/>
            <circle cx="382" cy="54" r="8" fill="#2563EB"/>
            <circle cx="406" cy="54" r="8" fill="#2563EB"/>
            <circle cx="334" cy="78" r="8" fill="#2563EB"/>
            <circle cx="358" cy="78" r="8" fill="#2563EB"/>
            <circle cx="382" cy="78" r="8" fill="#2563EB"/>
            <circle cx="406" cy="78" r="8" fill="#2563EB"/>
            <text x="370" y="116" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 3</text>
            <!-- Pola 4 (?) -->
            <rect x="450" y="34" width="124" height="64" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="512" y="74" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#B45309">?</text>
            <text x="512" y="116" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B45309">Pola 4</text>
          </svg>`,
          gambarCaption: "Pola gambar lingkaran berturut-turut berisi 2, 5, dan 8 lingkaran (selalu bertambah 3), sehingga Pola 4 berisi 11 lingkaran.",
          opsi: [
            "11 lingkaran",
            "10 lingkaran",
            "12 lingkaran",
            "14 lingkaran"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 11 lingkaran.</strong></p><p>Ubah jumlah lingkaran pada tiap kotak menjadi deretan angka untuk melihat aturannya:</p><div class="formula-box">2 , 5 , 8 , ... (Aturan: +3)<br>Pola 4 = 8 + 3 = 11 lingkaran</div><ol><li>Pola 1 = 2 lingkaran; Pola 2 = 5 lingkaran; Pola 3 = 8 lingkaran.</li><li>Selisih antar pola selalu bertambah 3 (+3).</li><li>Maka Pola 4 = 8 + 3 = <strong>11 lingkaran</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hitung jumlah objek di setiap kotak lalu tuliskan sebagai deretan angka agar aturan penambahannya langsung terlihat jelas."
        },
        {
          id: "b4-l8",
          soal: "Perhatikan pola gambar persegi mengecil pada gambar di atas. Banyak persegi pada Pola 4 adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 140" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="140" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pola Gambar Persegi Mengecil</text>
            <!-- Pola 1 (12) -->
            <rect x="24" y="34" width="124" height="74" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
            <rect x="44" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="66" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="88" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="110" y="44" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="44" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="66" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="88" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="110" y="64" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="44" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="66" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="88" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="110" y="84" width="14" height="14" rx="2" fill="#D97706"/>
            <text x="86" y="126" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 1</text>
            <!-- Pola 2 (9) -->
            <rect x="166" y="34" width="124" height="74" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
            <rect x="197" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="219" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="241" y="44" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="197" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="219" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="241" y="64" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="197" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="219" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="241" y="84" width="14" height="14" rx="2" fill="#D97706"/>
            <text x="228" y="126" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 2</text>
            <!-- Pola 3 (6) -->
            <rect x="308" y="34" width="124" height="74" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
            <rect x="349" y="44" width="14" height="14" rx="2" fill="#D97706"/><rect x="371" y="44" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="349" y="64" width="14" height="14" rx="2" fill="#D97706"/><rect x="371" y="64" width="14" height="14" rx="2" fill="#D97706"/>
            <rect x="349" y="84" width="14" height="14" rx="2" fill="#D97706"/><rect x="371" y="84" width="14" height="14" rx="2" fill="#D97706"/>
            <text x="370" y="126" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 3</text>
            <!-- Pola 4 (?) -->
            <rect x="450" y="34" width="124" height="74" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="512" y="80" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#DC2626">?</text>
            <text x="512" y="126" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">Pola 4</text>
          </svg>`,
          gambarCaption: "Pola gambar persegi mengecil dari 12, 9, lalu 6 persegi (berkurang 3 di tiap langkah), sehingga Pola 4 berisi 3 persegi.",
          opsi: [
            "4 persegi",
            "2 persegi",
            "5 persegi",
            "3 persegi"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 3 persegi.</strong></p><p>Hitung jumlah persegi di setiap kotak untuk menemukan aturan pengurangannya:</p><div class="formula-box">12 , 9 , 6 , ... (Aturan: -3)<br>Pola 4 = 6 - 3 = 3 persegi</div><ol><li>Pola 1 = 12 persegi; Pola 2 = 9 persegi; Pola 3 = 6 persegi.</li><li>Setiap langkah ke kanan berkurang 1 kolom berisi 3 persegi (-3).</li><li>Maka Pola 4 = 6 - 3 = <strong>3 persegi</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada pola gambar mengecil, jumlah benda selalu berkurang secara teratur dengan selisih yang sama di setiap langkah."
        },
        {
          id: "b4-l9",
          soal: "Perhatikan barisan pola bilangan berikut: ___ , 19 , 25 , 31 , ___. Dua bilangan yang tepat untuk melengkapi bagian kosong secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "12 dan 36",
            "13 dan 37",
            "14 dan 37",
            "13 dan 38"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 13 dan 37.</strong></p><p>Cari selisih dari dua bilangan yang berdekatan terlebih dahulu:</p><div class="formula-box">Aturan ke kanan: +6 (karena 25 - 19 = 6 dan 31 - 25 = 6)<br>Bilangan depan = 19 - 6 = 13 | Bilangan belakang = 31 + 6 = 37</div><ol><li>Untuk mencari angka di sebelah kiri 19, gunakan operasi kebalikannya (-6): 19 - 6 = <strong>13</strong>.</li><li>Untuk mencari angka di sebelah kanan 31, tambahkan 6 (+6): 31 + 6 = <strong>37</strong>.</li><li>Jadi pola lengkapnya adalah <strong>13, 19, 25, 31, 37</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika mengisi bagian depan (kiri) dari pola membesar, lakukan operasi kebalikannya yaitu mengurangkan dengan selisih pola."
        },
        {
          id: "b4-l10",
          soal: "Raka menata buku di beberapa rak secara berurutan. Rak 1 berisi 48 buku, Rak 2 berisi 41 buku, Rak 3 berisi 34 buku, dan Rak 4 berisi 27 buku. Jika pola penataan buku tetap sama, banyak buku pada Rak 5 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "20 buku",
            "21 buku",
            "19 buku",
            "18 buku"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 20 buku.</strong></p><p>Tuliskan banyak buku tiap rak sebagai barisan pola bilangan mengecil:</p><div class="formula-box">48 , 41 , 34 , 27 , ... (Aturan: -7)<br>Rak 5 = 27 - 7 = 20 buku</div><ol><li>Cek selisih antar rak: 48 - 41 = 7, 41 - 34 = 7, dan 34 - 27 = 7.</li><li>Aturannya selalu berkurang 7 (-7) di setiap rak berikutnya.</li><li>Banyak buku di Rak 5 = 27 - 7 = <strong>20 buku</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pola bilangan mengecil memiliki aturan pengurangan tetap antar suku yang berdekatan."
        }
      ],
      sas: [
        {
          id: "b4-s1",
          soal: "Perhatikan model batang untuk kalimat matematika □ + 67 = 125 pada gambar di atas. Bilangan yang tepat untuk menggantikan simbol □ adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 150" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="150" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Model Batang Kalimat Matematika</text>
            <rect x="70" y="42" width="460" height="40" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
            <text x="300" y="68" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E3A8A">Total = 125</text>
            <rect x="70" y="90" width="214" height="40" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="6,3"/>
            <text x="177" y="116" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#B45309">□</text>
            <rect x="288" y="90" width="242" height="40" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
            <text x="409" y="116" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532D">67</text>
          </svg>`,
          gambarCaption: "Model batang menunjukkan jumlah keseluruhan 125 terdiri atas bagian □ dan bagian 67, sehingga □ = 125 - 67 = 58.",
          opsi: [
            "48",
            "58",
            "62",
            "68"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 58.</strong></p><p>Untuk mencari bagian yang belum diketahui pada penjumlahan, kurangkan total keseluruhan dengan bagian yang sudah diketahui:</p><div class="formula-box">□ + 67 = 125 → □ = 125 - 67 = 58</div><ol><li>Total keseluruhan adalah <strong>125</strong> dan bagian yang diketahui adalah <strong>67</strong>.</li><li>Hitung pengurangannya: 125 - 67 = <strong>58</strong>.</li><li>Cek kembali: 58 + 67 = 125 (cocok).</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jika dua bagian digabung menghasilkan total (□ + b = c), maka bagian yang kosong selalu dicari dengan mengurangkan total terhadap bagian yang diketahui."
        },
        {
          id: "b4-s2",
          soal: "Pada sebuah kartu latihan tertulis kalimat matematika: □ - 47 = 68. Bilangan yang tepat untuk mengisi kotak □ adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "21",
            "105",
            "115",
            "125"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 115.</strong></p><p>Karena simbol □ terletak di posisi paling depan pada pengurangan, nilainya merupakan bilangan terbesar sehingga dicari dengan menjumlahkan:</p><div class="formula-box">□ - 47 = 68 → □ = 68 + 47 = 115</div><ol><li>Jumlahkan hasil pengurangan dengan pengurangnya: 68 + 47 = <strong>115</strong>.</li><li>Cek kembali ke kalimat awal: 115 - 47 = 68 (benar).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika kotak □ berada di depan tanda kurang (□ - b = c), gunakan operasi kebalikannya yaitu penjumlahan (c + b)."
        },
        {
          id: "b4-s3",
          soal: "Di gudang sekolah terdapat 120 kursi lipat. Panitia mengambil beberapa kursi untuk acara lomba sehingga kursi yang tersisa di gudang tinggal 46 buah. Kalimat matematika dan banyak kursi yang diambil panitia adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "120 - □ = 46, maka □ = 74",
            "120 - □ = 46, maka □ = 84",
            "□ - 120 = 46, maka □ = 166",
            "46 + □ = 120, maka □ = 64"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 120 - □ = 46, maka □ = 74.</strong></p><p>Modelkan banyak kursi yang diambil panitia dengan simbol □:</p><div class="formula-box">120 - □ = 46 → □ = 120 - 46 = 74 kursi</div><ol><li>Jumlah kursi mula-mula 120 berkurang sebanyak □ hingga tersisa 46, sehingga kalimat matematikanya adalah <strong>120 - □ = 46</strong>.</li><li>Hitung nilai □ = 120 - 46 = <strong>74</strong> buah kursi.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'mengambil beberapa' dan 'tersisa' menunjukkan operasi pengurangan dengan simbol □ di posisi tengah (awal - □ = sisa)."
        },
        {
          id: "b4-s4",
          soal: "Perhatikan pola gambar segitiga yang membesar secara teratur pada gambar di atas. Jika pola tersebut dilanjutkan, banyak segitiga pada Pola 5 adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="135" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pola Gambar Segitiga Membesar</text>
            <!-- Pola 1 (2 segitiga) -->
            <rect x="30" y="36" width="160" height="68" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <polygon points="95,62 87,78 103,78" fill="#2563EB"/>
            <polygon points="125,62 117,78 133,78" fill="#2563EB"/>
            <text x="110" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 1</text>
            <!-- Pola 2 (6 segitiga) -->
            <rect x="220" y="36" width="160" height="68" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <polygon points="270,46 262,62 278,62" fill="#2563EB"/>
            <polygon points="300,46 292,62 308,62" fill="#2563EB"/>
            <polygon points="330,46 322,62 338,62" fill="#2563EB"/>
            <polygon points="270,74 262,90 278,90" fill="#2563EB"/>
            <polygon points="300,74 292,90 308,90" fill="#2563EB"/>
            <polygon points="330,74 322,90 338,90" fill="#2563EB"/>
            <text x="300" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 2</text>
            <!-- Pola 3 (10 segitiga) -->
            <rect x="410" y="36" width="160" height="68" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <polygon points="438,46 430,62 446,62" fill="#2563EB"/>
            <polygon points="464,46 456,62 472,62" fill="#2563EB"/>
            <polygon points="490,46 482,62 498,62" fill="#2563EB"/>
            <polygon points="516,46 508,62 524,62" fill="#2563EB"/>
            <polygon points="542,46 534,62 550,62" fill="#2563EB"/>
            <polygon points="438,74 430,90 446,90" fill="#2563EB"/>
            <polygon points="464,74 456,90 472,90" fill="#2563EB"/>
            <polygon points="490,74 482,90 498,90" fill="#2563EB"/>
            <polygon points="516,74 508,90 524,90" fill="#2563EB"/>
            <polygon points="542,74 534,90 550,90" fill="#2563EB"/>
            <text x="490" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Pola 3</text>
          </svg>`,
          gambarCaption: "Pola gambar berisi 2, 6, dan 10 segitiga (selalu bertambah 4), sehingga Pola 4 berisi 14 segitiga dan Pola 5 berisi 18 segitiga.",
          opsi: [
            "14 segitiga",
            "16 segitiga",
            "20 segitiga",
            "18 segitiga"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 18 segitiga.</strong></p><p>Ubah jumlah segitiga pada tiap pola menjadi deretan angka untuk mengetahui aturannya:</p><div class="formula-box">2 , 6 , 10 , ... (Aturan: +4)<br>Pola 4 = 10 + 4 = 14 | Pola 5 = 14 + 4 = 18 segitiga</div><ol><li>Pola 1 = 2, Pola 2 = 6, dan Pola 3 = 10 (setiap langkah bertambah 4).</li><li>Lanjutkan ke Pola 4: 10 + 4 = 14 segitiga.</li><li>Lanjutkan ke Pola 5: 14 + 4 = <strong>18 segitiga</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Perhatikan baik-baik nomor pola yang ditanyakan! Jangan berhenti di Pola 4 (14) karena soal menanyakan Pola 5 (18)."
        },
        {
          id: "b4-s5",
          soal: "Perhatikan barisan pola bilangan mengecil berikut: ___ , 76 , 68 , 60 , ___. Dua bilangan yang tepat untuk melengkapi bagian kosong secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "82 dan 52",
            "84 dan 52",
            "84 dan 54",
            "68 dan 52"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 84 dan 52.</strong></p><p>Tentukan aturan pengurangan dari dua bilangan yang berdekatan terlebih dahulu:</p><div class="formula-box">Aturan ke kanan: -8 (karena 76 - 68 = 8 dan 68 - 60 = 8)<br>Bilangan depan = 76 + 8 = 84 | Bilangan belakang = 60 - 8 = 52</div><ol><li>Untuk mencari angka di sebelah kiri 76, lakukan kebalikannya (+8): 76 + 8 = <strong>84</strong>.</li><li>Untuk mencari angka di sebelah kanan 60, kurangkan 8 (-8): 60 - 8 = <strong>52</strong>.</li><li>Jadi barisan lengkapnya adalah <strong>84, 76, 68, 60, 52</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada pola bilangan mengecil, melangkah ke kanan berarti dikurang, sedangkan melangkah mundur ke kiri berarti ditambah."
        }
      ],
    },

    // =====================================================================
    // BAB 5 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-5",
      nomor: 5,
      judul: "Pengukuran Panjang dan Berat",

      materi: [
  {
    judul: "Subbab 1: Mengukur Panjang dan Berat dengan Alat Ukur Baku",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 160" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="160" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Cara Mengukur Panjang Benda dengan Penggaris (Mulai dari 0)</text>

      <!-- Garis bantu lurus di 0 dan 7 -->
      <line x1="70" y1="42" x2="70" y2="92" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="392" y1="42" x2="392" y2="92" stroke="#16A34A" stroke-width="1.5" stroke-dasharray="4,3"/>

      <!-- Pensil (panjang 7 cm: x=70 sampai x=392) -->
      <rect x="70" y="48" width="18" height="22" rx="3" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>
      <rect x="88" y="48" width="10" height="22" fill="#CBD5E1" stroke="#64748B" stroke-width="1.5"/>
      <rect x="98" y="48" width="264" height="22" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/>
      <polygon points="362,48 392,59 362,70" fill="#FDE68A" stroke="#B45309" stroke-width="1.5"/>
      <polygon points="382,55 392,59 382,63" fill="#1E293B"/>
      <text x="230" y="63" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#78350F">Panjang Pensil = 7 cm</text>

      <!-- Badan Penggaris -->
      <rect x="55" y="90" width="490" height="50" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>

      <!-- Skala cm (0 sampai 10, jarak 46px per cm) -->
      <line x1="70" y1="90" x2="70" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="70" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">0</text>
      <line x1="93" y1="90" x2="93" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="116" y1="90" x2="116" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="116" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">1</text>
      <line x1="139" y1="90" x2="139" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="162" y1="90" x2="162" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="162" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">2</text>
      <line x1="185" y1="90" x2="185" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="208" y1="90" x2="208" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="208" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">3</text>
      <line x1="231" y1="90" x2="231" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="254" y1="90" x2="254" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="254" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">4</text>
      <line x1="277" y1="90" x2="277" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="300" y1="90" x2="300" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">5</text>
      <line x1="323" y1="90" x2="323" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="346" y1="90" x2="346" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="346" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">6</text>
      <line x1="369" y1="90" x2="369" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="392" y1="90" x2="392" y2="108" stroke="#16A34A" stroke-width="2.5"/>
      <text x="392" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">7</text>
      <line x1="415" y1="90" x2="415" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="438" y1="90" x2="438" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="438" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">8</text>
      <line x1="461" y1="90" x2="461" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="484" y1="90" x2="484" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="484" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">9</text>
      <line x1="507" y1="90" x2="507" y2="101" stroke="#64748B" stroke-width="1.2"/>

      <line x1="530" y1="90" x2="530" y2="108" stroke="#1E3A8A" stroke-width="2"/>
      <text x="530" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">10 cm</text>
    </svg>`,
    gambarCaption: "Ujung pangkal benda harus sejajar tepat dengan angka 0 pada penggaris agar hasil pengukuran akurat.",
    isi: `
      <p>Untuk mendapatkan hasil ukur yang sama dan tepat di mana saja, kita menggunakan <strong>alat ukur baku</strong> dan <strong>satuan baku</strong>.</p>
      <table>
        <tr><th>Besaran</th><th>Alat Ukur Baku</th><th>Satuan Umum</th><th>Contoh Penggunaan</th></tr>
        <tr>
          <td><strong>Panjang</strong></td>
          <td>Penggaris, meteran pita, meteran gulung</td>
          <td>mm, cm, m, km</td>
          <td>Mengukur panjang pensil (cm), tinggi pintu (m), jarak kota (km)</td>
        </tr>
        <tr>
          <td><strong>Berat</strong></td>
          <td>Timbangan dapur, timbangan pasar, timbangan badan, neraca</td>
          <td>g, ons (hg), kg</td>
          <td>Menimbang tepung (g), buah di pasar (kg), berat badan (kg)</td>
        </tr>
      </table>
      <p><strong>Langkah mengukur panjang dengan penggaris:</strong></p>
      <ol>
        <li>Letakkan salah satu ujung benda sejajar tepat dengan angka <strong>0</strong>.</li>
        <li>Lihat angka yang sejajar dengan ujung benda lainnya secara tegak lurus.</li>
        <li>Jika ujung benda dimulai dari angka lain (misal dari 2 cm sampai 9 cm), maka panjang benda = 9 - 2 = <strong>7 cm</strong>.</li>
      </ol>
    `,
    catatan: "Selalu cek titik awal benda di gambar penggaris! Jangan langsung membaca angka ujungnya jika pangkal benda tidak berada di angka 0."
  },
  {
    judul: "Subbab 2: Hubungan dan Konversi Satuan Baku Panjang",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="245" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Tangga Satuan Baku Panjang</text>

      <!-- Tangga 7 Tingkat -->
      <rect x="95" y="40" width="66" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <text x="128" y="57" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">km</text>

      <rect x="151" y="64" width="66" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <text x="184" y="81" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">hm</text>

      <rect x="207" y="88" width="66" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <text x="240" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">dam</text>

      <rect x="263" y="112" width="66" height="24" rx="4" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2"/>
      <text x="296" y="129" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">m</text>

      <rect x="319" y="136" width="66" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <text x="352" y="153" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">dm</text>

      <rect x="375" y="160" width="66" height="24" rx="4" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2"/>
      <text x="408" y="177" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">cm</text>

      <rect x="431" y="184" width="66" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <text x="464" y="201" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">mm</text>

      <!-- Panah Turun (Kanan) -->
      <line x1="250" y1="48" x2="495" y2="152" stroke="#16A34A" stroke-width="3"/>
      <polygon points="502,155 490,157 495,146" fill="#16A34A"/>
      <rect x="378" y="56" width="185" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>
      <text x="470" y="75" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">Turun 1 tangga</text>
      <text x="470" y="92" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">Dikali 10 (× 10)</text>

      <!-- Panah Naik (Kiri) -->
      <line x1="345" y1="210" x2="95" y2="104" stroke="#DC2626" stroke-width="3"/>
      <polygon points="88,101 100,99 95,110" fill="#DC2626"/>
      <rect x="35" y="156" width="185" height="44" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
      <text x="127" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B91C1C">Naik 1 tangga</text>
      <text x="127" y="192" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#991B1B">Dibagi 10 (÷ 10)</text>

      <text x="300" y="232" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">Hubungan paling sering dipakai: 1 km = 1.000 m  |  1 m = 100 cm  |  1 cm = 10 mm</text>
    </svg>`,
    gambarCaption: "Setiap turun 1 tangga dikali 10 (tambah satu angka 0), setiap naik 1 tangga dibagi 10 (hapus satu angka 0).",
    isi: `
      <p>Satuan baku panjang saling berhubungan dengan kelipatan 10. Urutannya dari yang terbesar ke terkecil adalah <strong>km, hm, dam, m, dm, cm, mm</strong>.</p>
      <div class="formula-box">
        1 km = 1.000 m &nbsp;|&nbsp; 1 m = 100 cm &nbsp;|&nbsp; 1 cm = 10 mm
      </div>
      <p><strong>Contoh Mengubah (Konversi) Satuan Panjang:</strong></p>
      <ol>
        <li><strong>3 m = ... cm</strong><br>Dari m ke cm turun 2 tangga (× 100) → 3 × 100 = <strong>300 cm</strong>.</li>
        <li><strong>4 km = ... m</strong><br>Dari km ke m turun 3 tangga (× 1.000) → 4 × 1.000 = <strong>4.000 m</strong>.</li>
        <li><strong>500 cm = ... m</strong><br>Dari cm ke m naik 2 tangga (÷ 100) → 500 ÷ 100 = <strong>5 m</strong>.</li>
      </ol>
    `,
    catatan: "Jembatan keledai urutan tangga panjang: 'Kucing Hitam Dalam Mobil Desi Centil Mondar-Mandir' (km, hm, dam, m, dm, cm, mm)!"
  },
  {
    judul: "Subbab 3: Hubungan dan Konversi Satuan Baku Berat",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="245" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Tangga Satuan Baku Berat</text>

      <!-- Tangga 7 Tingkat -->
      <rect x="85" y="40" width="72" height="24" rx="4" fill="#86EFAC" stroke="#15803D" stroke-width="2"/>
      <text x="121" y="57" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">kg</text>

      <rect x="143" y="64" width="76" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
      <text x="181" y="81" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#14532D">hg (ons)</text>

      <rect x="201" y="88" width="72" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
      <text x="237" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">dag</text>

      <rect x="259" y="112" width="72" height="24" rx="4" fill="#86EFAC" stroke="#15803D" stroke-width="2"/>
      <text x="295" y="129" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">g</text>

      <rect x="317" y="136" width="72" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
      <text x="353" y="153" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">dg</text>

      <rect x="375" y="160" width="72" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
      <text x="411" y="177" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">cg</text>

      <rect x="433" y="184" width="72" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
      <text x="469" y="201" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">mg</text>

      <!-- Panah Turun (Kanan) -->
      <line x1="255" y1="48" x2="498" y2="150" stroke="#2563EB" stroke-width="3"/>
      <polygon points="505,153 493,155 498,144" fill="#2563EB"/>
      <rect x="380" y="54" width="185" height="44" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>
      <text x="472" y="73" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">Turun 1 tangga</text>
      <text x="472" y="90" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Dikali 10 (× 10)</text>

      <!-- Panah Naik (Kiri) -->
      <line x1="340" y1="210" x2="90" y2="104" stroke="#DC2626" stroke-width="3"/>
      <polygon points="83,101 95,99 90,110" fill="#DC2626"/>
      <rect x="30" y="156" width="185" height="44" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
      <text x="122" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B91C1C">Naik 1 tangga</text>
      <text x="122" y="192" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#991B1B">Dibagi 10 (÷ 10)</text>

      <text x="300" y="232" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">1 kg = 1.000 g  |  1 kg = 10 ons (hg)  |  1 ons = 100 g</text>
    </svg>`,
    gambarCaption: "Aturan tangga satuan berat sama persis dengan satuan panjang: turun dikali 10, naik dibagi 10.",
    isi: `
      <p>Satuan berat yang paling sering kita temui sehari-hari adalah <strong>kilogram (kg), hektogram/ons (hg), dan gram (g)</strong>. Untuk benda sangat berat, digunakan satuan <strong>kuintal</strong> dan <strong>ton</strong>.</p>
      <div class="formula-box">
        1 kg = 1.000 g &nbsp;|&nbsp; 1 kg = 10 ons &nbsp;|&nbsp; 1 ons = 100 g<br>
        1 kuintal = 100 kg &nbsp;|&nbsp; 1 ton = 1.000 kg = 10 kuintal
      </div>
      <p><strong>Contoh Konversi Satuan Berat:</strong></p>
      <ol>
        <li><strong>2 kg = ... g</strong> → Turun 3 tangga (× 1.000) → 2 × 1.000 = <strong>2.000 g</strong>.</li>
        <li><strong>5 kg = ... ons</strong> → Turun 1 tangga (× 10) → 5 × 10 = <strong>50 ons</strong>.</li>
        <li><strong>3.500 g = ... kg ... g</strong> → 3.000 g + 500 g = <strong>3 kg 500 g</strong>.</li>
      </ol>
    `,
    catatan: "Ingat! Satuan 'ons' sama dengan 'hg' (hektogram). Jadi 1 kg = 10 ons, dan 1 ons = 100 gram."
  },
  {
    judul: "Subbab 4: Pembulatan Hasil Pengukuran Panjang dan Berat",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="155" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Pembulatan Panjang Pita 7,6 cm ke Satuan cm Terdekat</text>

      <!-- Pita sampai 7,6 cm (x=300 adalah 7 cm, 1 mm = 11 px -> 7,6 cm = 366) -->
      <rect x="55" y="48" width="311" height="24" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <text x="200" y="65" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">Panjang Pita = 7,6 cm</text>

      <!-- Garis Putus-putus di 7,6 -->
      <line x1="366" y1="44" x2="366" y2="108" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>

      <!-- Panah Pembulatan ke 8 cm -->
      <path d="M 370 58 Q 395 36 410 82" fill="none" stroke="#16A34A" stroke-width="2.5"/>
      <polygon points="411,88 404,79 415,78" fill="#16A34A"/>
      <text x="485" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Lebih dekat ke 8 cm</text>

      <!-- Penggaris Zoom 5 cm - 9 cm -->
      <rect x="55" y="90" width="490" height="48" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>

      <!-- 5 cm (x=80) -->
      <line x1="80" y1="90" x2="80" y2="112" stroke="#1E3A8A" stroke-width="2"/>
      <text x="80" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">5</text>
      <line x1="135" y1="90" x2="135" y2="105" stroke="#64748B" stroke-width="1.5"/>

      <!-- 6 cm (x=190) -->
      <line x1="190" y1="90" x2="190" y2="112" stroke="#1E3A8A" stroke-width="2"/>
      <text x="190" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">6</text>
      <line x1="245" y1="90" x2="245" y2="105" stroke="#64748B" stroke-width="1.5"/>

      <!-- 7 cm (x=300) + detail mm sampai 8 cm (x=410) -->
      <line x1="300" y1="90" x2="300" y2="112" stroke="#1E3A8A" stroke-width="2.5"/>
      <text x="300" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">7</text>
      <line x1="311" y1="90" x2="311" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="322" y1="90" x2="322" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="333" y1="90" x2="333" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="344" y1="90" x2="344" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="355" y1="90" x2="355" y2="106" stroke="#475569" stroke-width="1.5"/>
      <line x1="366" y1="90" x2="366" y2="102" stroke="#DC2626" stroke-width="2"/>
      <line x1="377" y1="90" x2="377" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="388" y1="90" x2="388" y2="99" stroke="#94A3B8" stroke-width="1"/>
      <line x1="399" y1="90" x2="399" y2="99" stroke="#94A3B8" stroke-width="1"/>

      <!-- 8 cm (x=410) -->
      <line x1="410" y1="90" x2="410" y2="112" stroke="#16A34A" stroke-width="2.5"/>
      <text x="410" y="130" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">8</text>
      <line x1="465" y1="90" x2="465" y2="105" stroke="#64748B" stroke-width="1.5"/>

      <!-- 9 cm (x=520) -->
      <line x1="520" y1="90" x2="520" y2="112" stroke="#1E3A8A" stroke-width="2"/>
      <text x="520" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">9 cm</text>
    </svg>`,
    gambarCaption: "Karena 7,6 cm sudah melewati garis tengah 7,5 cm, maka lebih dekat ke 8 cm.",
    isi: `
      <p>Sering kali hasil pengukuran tidak tepat di angka bulat (misalnya 7,6 cm atau 2,3 kg). Kita dapat melakukan <strong>pembulatan ke satuan terdekat</strong> agar lebih mudah dihitung.</p>
      <div class="formula-box">
        Perhatikan angka pertama di belakang koma:<br>
        • Angka <strong>0, 1, 2, 3, 4</strong> → Bulatkan ke <strong>BAWAH</strong> (hilangkan koma, satuan tetap)<br>
        • Angka <strong>5, 6, 7, 8, 9</strong> → Bulatkan ke <strong>ATAS</strong> (satuan ditambah 1)
      </div>
      <ul>
        <li><strong>7,6 cm</strong> → angka di belakang koma adalah 6 (≥ 5) → dibulatkan menjadi <strong>8 cm</strong>.</li>
        <li><strong>12,3 cm</strong> → angka di belakang koma adalah 3 (&lt; 5) → dibulatkan menjadi <strong>12 cm</strong>.</li>
        <li><strong>2,8 kg</strong> → angka di belakang koma adalah 8 (≥ 5) → dibulatkan menjadi <strong>3 kg</strong>.</li>
        <li><strong>4,2 kg</strong> → angka di belakang koma adalah 2 (&lt; 5) → dibulatkan menjadi <strong>4 kg</strong>.</li>
      </ul>
    `,
    catatan: "Jika soal menanyakan 'panjang kira-kira' atau 'berat setelah dibulatkan', selalu cek apakah angka di belakang koma sudah mencapai 5 atau belum!"
  },
  {
    judul: "Subbab 5: Pemecahan Masalah Sehari-hari Pengukuran Panjang dan Berat",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Aturan terpenting saat menjumlahkan atau mengurangkan hasil pengukuran adalah <strong>menyamakan satuannya terlebih dahulu</strong> sesuai satuan yang ditanyakan soal.</p>
      <div class="formula-box">Aturan Wajib: Satuan yang BERBEDA tidak boleh langsung dijumlah atau dikurang! Samakan dulu satuannya.</div>
      <p><strong>Contoh 1 (Soal Cerita Panjang):</strong><br>Siti menyambung pita merah sepanjang 2 m dengan pita biru sepanjang 150 cm. Berapa cm panjang seluruh pita Siti?</p>
      <ol>
        <li>Ubah satuan meter ke cm: 2 m = 2 × 100 = <strong>200 cm</strong>.</li>
        <li>Jumlahkan keduanya: 200 cm + 150 cm = <strong>350 cm</strong>.</li>
      </ol>
      <p><strong>Contoh 2 (Soal Cerita Berat):</strong><br>Ibu membeli 2 kg beras dan 500 g gula pasir. Berapa gram berat seluruh belanjaan Ibu?</p>
      <ol>
        <li>Ubah satuan kg ke gram: 2 kg = 2 × 1.000 = <strong>2.000 g</strong>.</li>
        <li>Jumlahkan keduanya: 2.000 g + 500 g = <strong>2.500 g</strong>.</li>
      </ol>
    `,
    catatan: "Selalu baca kalimat terakhir pada soal cerita untuk tahu satuan apa yang diminta (cm, m, g, atau kg) sebelum mulai menghitung!"
  }
],
      latihan: [
        {
          id: "b5-l1",
          soal: "Seorang penjahit ingin mengukur lingkar pinggang dan panjang kain untuk membuat baju seragam. Alat ukur baku dan satuan yang paling tepat digunakan oleh penjahit tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Timbangan dapur dan satuan gram",
            "Penggaris besi dan satuan kilometer",
            "Meteran pita dan satuan sentimeter",
            "Neraca dan satuan kilogram"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Meteran pita dan satuan sentimeter.</strong></p><p>Pilih alat ukur yang sesuai dengan besaran yang diukur (panjang) dan bentuk bendanya:</p><div class="formula-box">Mengukur kain / lingkar tubuh → Meteran pita (satuan cm atau m)</div><ol><li>Lingkar pinggang dan kain termasuk besaran <strong>panjang</strong>, sehingga timbangan dan neraca (alat ukur berat) tidak tepat.</li><li>Meteran pita bersifat lentur sehingga mudah mengikuti lekuk tubuh dan kain dengan satuan <strong>sentimeter (cm)</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap besaran memiliki alat ukur baku yang sesuai: meteran pita untuk kain/tubuh, penggaris untuk benda pendek, dan timbangan untuk berat."
        },
        {
          id: "b5-l2",
          soal: "Perhatikan pengukuran panjang krayon menggunakan penggaris pada gambar di atas. Panjang krayon tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="155" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Mengukur Panjang Krayon dengan Penggaris</text>
            <!-- Garis bantu di 2 cm (x=162) dan 8 cm (x=438) -->
            <line x1="162" y1="42" x2="162" y2="90" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/>
            <line x1="438" y1="42" x2="438" y2="90" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/>
            <!-- Krayon (dari 2 cm sampai 8 cm) -->
            <rect x="162" y="48" width="246" height="22" rx="3" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <rect x="188" y="48" width="18" height="22" fill="#1E3A8A"/>
            <rect x="366" y="48" width="18" height="22" fill="#1E3A8A"/>
            <polygon points="408,48 438,59 408,70" fill="#60A5FA" stroke="#1E40AF" stroke-width="1.5"/>
            <!-- Penggaris -->
            <rect x="55" y="90" width="490" height="48" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <!-- Skala 0 sampai 10 cm (jarak 46px per cm) -->
            <line x1="70" y1="90" x2="70" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="70" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">0</text>
            <line x1="93" y1="90" x2="93" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="116" y1="90" x2="116" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="116" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">1</text>
            <line x1="139" y1="90" x2="139" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="162" y1="90" x2="162" y2="108" stroke="#DC2626" stroke-width="2.5"/>
            <text x="162" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">2</text>
            <line x1="185" y1="90" x2="185" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="208" y1="90" x2="208" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="208" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">3</text>
            <line x1="231" y1="90" x2="231" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="254" y1="90" x2="254" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="254" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">4</text>
            <line x1="277" y1="90" x2="277" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="300" y1="90" x2="300" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">5</text>
            <line x1="323" y1="90" x2="323" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="346" y1="90" x2="346" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="346" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">6</text>
            <line x1="369" y1="90" x2="369" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="392" y1="90" x2="392" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="392" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">7</text>
            <line x1="415" y1="90" x2="415" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="438" y1="90" x2="438" y2="108" stroke="#DC2626" stroke-width="2.5"/>
            <text x="438" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">8</text>
            <line x1="461" y1="90" x2="461" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="484" y1="90" x2="484" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="484" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">9</text>
            <line x1="507" y1="90" x2="507" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="530" y1="90" x2="530" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="530" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">10 cm</text>
          </svg>`,
          gambarCaption: "Krayon diletakkan mulai dari angka 2 cm hingga angka 8 cm pada penggaris, sehingga panjang sebenarnya adalah 8 - 2 = 6 cm.",
          opsi: [
            "8 cm",
            "6 cm",
            "7 cm",
            "5 cm"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 6 cm.</strong></p><p>Karena pangkal krayon tidak dimulai dari angka 0, kurangkan angka ujung akhir dengan angka ujung awal:</p><div class="formula-box">Panjang benda = Angka akhir - Angka awal<br>Panjang krayon = 8 cm - 2 cm = 6 cm</div><ol><li>Pangkal krayon sejajar tepat dengan angka <strong>2 cm</strong>.</li><li>Ujung runcing krayon sejajar tepat dengan angka <strong>8 cm</strong>.</li><li>Hitung selisihnya: 8 - 2 = <strong>6 cm</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jangan langsung menjawab angka ujung benda (8 cm)! Selalu cek apakah pangkal benda dimulai dari 0 atau dari angka lain."
        },
        {
          id: "b5-l3",
          soal: "Panjang papan tulis di kelas 4 adalah 4 m lebih 25 cm. Jika dinyatakan seluruhnya dalam satuan sentimeter (cm), panjang papan tulis tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "425 cm",
            "4.025 cm",
            "65 cm",
            "450 cm"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 425 cm.</strong></p><p>Ubah satuan meter (m) ke sentimeter (cm) terlebih dahulu, lalu jumlahkan:</p><div class="formula-box">1 m = 100 cm<br>4 m + 25 cm = (4 × 100 cm) + 25 cm = 400 cm + 25 cm = 425 cm</div><ol><li>Dari m ke cm turun 2 tangga, sehingga dikali 100: 4 × 100 = <strong>400 cm</strong>.</li><li>Tambahkan sisanya: 400 cm + 25 cm = <strong>425 cm</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap turun 1 tangga satuan panjang dikali 10; dari m ke cm turun 2 tangga sehingga dikali 100."
        },
        {
          id: "b5-l4",
          soal: "Jarak lintasan lomba lari maraton anak adalah 8.000 m. Jika diubah ke dalam satuan kilometer (km), jarak lintasan tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "800 km",
            "80 km",
            "80.000 km",
            "8 km"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 8 km.</strong></p><p>Pada tangga satuan panjang, dari meter (m) ke kilometer (km) naik 3 tangga sehingga dibagi 1.000:</p><div class="formula-box">1.000 m = 1 km<br>8.000 m = 8.000 ÷ 1.000 = 8 km</div><ol><li>Hapus tiga angka nol di belakang 8.000 karena dibagi 1.000.</li><li>Diperoleh hasil <strong>8 km</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Dari m ke km naik 3 tangga (dibagi 1.000), cukup hilangkan 3 angka nol di belakang bilangan."
        },
        {
          id: "b5-l5",
          soal: "Sebuah paket kiriman memiliki berat 4 kg 350 g. Berat paket tersebut jika dinyatakan dalam satuan gram (g) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "750 g",
            "4.035 g",
            "4.350 g",
            "43.500 g"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 4.350 g.</strong></p><p>Ubah satuan kilogram (kg) menjadi gram (g), lalu tambahkan dengan 350 g:</p><div class="formula-box">1 kg = 1.000 g<br>4 kg + 350 g = (4 × 1.000 g) + 350 g = 4.000 g + 350 g = 4.350 g</div><ol><li>Dari kg ke g turun 3 tangga (× 1.000), maka 4 kg = <strong>4.000 g</strong>.</li><li>Jumlahkan keduanya: 4.000 g + 350 g = <strong>4.350 g</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "1 kilogram (kg) selalu setara dengan 1.000 gram (g)."
        },
        {
          id: "b5-l6",
          soal: "Ibu membeli 7 ons cabai merah di pasar. Berat cabai merah tersebut dalam satuan gram (g) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "70 g",
            "700 g",
            "7.000 g",
            "170 g"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 700 g.</strong></p><p>Ingat bahwa satuan ons sama dengan hektogram (hg), sehingga turun 2 tangga ke gram (× 100):</p><div class="formula-box">1 ons (hg) = 100 g<br>7 ons = 7 × 100 g = 700 g</div><ol><li>Setiap 1 ons setara dengan 100 gram.</li><li>Maka 7 ons = 7 × 100 = <strong>700 g</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Hafalkan pasangan satuan berat pasar: 1 kg = 10 ons, dan 1 ons = 100 gram."
        },
        {
          id: "b5-l7",
          soal: "Perhatikan ujung Pita A pada penggaris di atas. Jika panjang Pita A dibulatkan ke satuan sentimeter (cm) terdekat, hasilnya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 150" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="150" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pengukuran Panjang Pita A</text>
            <!-- Pita A sampai 6,4 cm (x=300 adalah 6 cm, 1 mm = 11 px -> 6,4 cm = 344) -->
            <rect x="55" y="48" width="289" height="24" rx="3" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <text x="195" y="65" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">Pita A</text>
            <line x1="344" y1="44" x2="344" y2="108" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>
            <!-- Penggaris Zoom 4 cm - 8 cm -->
            <rect x="55" y="88" width="490" height="48" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <!-- 4 cm (x=80) -->
            <line x1="80" y1="88" x2="80" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="80" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">4</text>
            <line x1="135" y1="88" x2="135" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 5 cm (x=190) -->
            <line x1="190" y1="88" x2="190" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="190" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">5</text>
            <line x1="245" y1="88" x2="245" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 6 cm (x=300) + detail mm sampai 7 cm (x=410) -->
            <line x1="300" y1="88" x2="300" y2="110" stroke="#1E3A8A" stroke-width="2.5"/>
            <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">6</text>
            <line x1="311" y1="88" x2="311" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="322" y1="88" x2="322" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="333" y1="88" x2="333" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="344" y1="88" x2="344" y2="100" stroke="#DC2626" stroke-width="2"/>
            <line x1="355" y1="88" x2="355" y2="104" stroke="#475569" stroke-width="1.5"/>
            <line x1="366" y1="88" x2="366" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="377" y1="88" x2="377" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="388" y1="88" x2="388" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="399" y1="88" x2="399" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <!-- 7 cm (x=410) -->
            <line x1="410" y1="88" x2="410" y2="110" stroke="#1E3A8A" stroke-width="2.5"/>
            <text x="410" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">7</text>
            <line x1="465" y1="88" x2="465" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 8 cm (x=520) -->
            <line x1="520" y1="88" x2="520" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="520" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">8 cm</text>
          </svg>`,
          gambarCaption: "Ujung Pita A berhenti di garis 6,4 cm (belum mencapai garis tengah 6,5 cm), sehingga lebih dekat dan dibulatkan ke 6 cm.",
          opsi: [
            "6 cm",
            "7 cm",
            "5 cm",
            "8 cm"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 6 cm.</strong></p><p>Baca posisi ujung Pita A lalu terapkan aturan pembulatan ke satuan terdekat:</p><div class="formula-box">Panjang Pita A = 6,4 cm ≈ 6 cm</div><ol><li>Ujung Pita A berhenti di 4 garis kecil setelah angka 6, yaitu <strong>6,4 cm</strong>.</li><li>Karena angka di belakang koma adalah 4 (&lt; 5) dan posisinya belum melewati garis tengah 6,5 cm, maka dibulatkan ke bawah menjadi <strong>6 cm</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jika angka di belakang koma adalah 0, 1, 2, 3, atau 4, bulatkan ke bawah (satuan tetap)."
        },
        {
          id: "b5-l8",
          soal: "Hasil penimbangan sekeranjang buah mangga menunjukkan berat 5,7 kg. Jika dibulatkan ke satuan kilogram terdekat, berat mangga tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "5 kg",
            "4 kg",
            "7 kg",
            "6 kg"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 6 kg.</strong></p><p>Perhatikan angka pertama di belakang koma pada 5,7 kg:</p><div class="formula-box">5,7 kg ≈ 6 kg</div><ol><li>Angka di belakang koma adalah <strong>7</strong>.</li><li>Karena 7 ≥ 5, maka dibulatkan ke atas (satuan 5 ditambah 1 menjadi <strong>6 kg</strong>).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Angka 5, 6, 7, 8, atau 9 di belakang koma selalu dibulatkan ke atas (tambah 1 pada angka satuannya)."
        },
        {
          id: "b5-l9",
          soal: "Sebuah buku tulis memiliki panjang 21,5 cm. Hasil pembulatan panjang buku tulis tersebut ke satuan sentimeter terdekat adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "20 cm",
            "21 cm",
            "22 cm",
            "25 cm"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 22 cm.</strong></p><p>Cek angka pertama di belakang koma pada bilangan 21,5 cm:</p><div class="formula-box">21,5 cm ≈ 22 cm</div><ol><li>Angka di belakang koma tepat di angka <strong>5</strong>.</li><li>Sesuai aturan pembulatan, angka 5 dibulatkan ke <strong>atas</strong>, sehingga 21 + 1 = <strong>22 cm</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Angka 5 (tepat di tengah) selalu masuk kelompok pembulatan ke ATAS!"
        },
        {
          id: "b5-l10",
          soal: "Pak Anton menyambung tali rafia hijau sepanjang 3 m dengan tali rafia merah sepanjang 145 cm. Panjang seluruh tali rafia Pak Anton dalam satuan sentimeter adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "148 cm",
            "445 cm",
            "345 cm",
            "455 cm"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 445 cm.</strong></p><p>Samakan satuan kedua tali ke sentimeter (cm) terlebih dahulu sebelum menjumlahkannya:</p><div class="formula-box">3 m = 3 × 100 = 300 cm<br>Total panjang = 300 cm + 145 cm = 445 cm</div><ol><li>Ubah tali hijau dari meter ke cm: 3 m = <strong>300 cm</strong>.</li><li>Jumlahkan dengan tali merah: 300 cm + 145 cm = <strong>445 cm</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Satuan yang berbeda (m dan cm) tidak boleh langsung dijumlahkan! Samakan dulu ke satuan yang diminta soal."
        },
        {
          id: "b5-l11",
          soal: "Di dapur tersedia 3 kg tepung terigu. Ibu menggunakan 1.250 g tepung tersebut untuk membuat kue bolu. Sisa tepung terigu Ibu sekarang adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1.750 g",
            "2.750 g",
            "1.850 g",
            "1.253 g"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1.750 g.</strong></p><p>Ubah persediaan tepung ke satuan gram (g) agar sama dengan satuan tepung yang digunakan:</p><div class="formula-box">3 kg = 3 × 1.000 = 3.000 g<br>Sisa tepung = 3.000 g - 1.250 g = 1.750 g</div><ol><li>Persediaan tepung mula-mula: 3 kg = <strong>3.000 g</strong>.</li><li>Kurangkan dengan tepung yang terpakai: 3.000 - 1.250 = <strong>1.750 g</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Cek satuan pada pilihan jawaban! Karena semua opsi dalam gram (g), ubah dulu satuan kg ke gram sebelum mengurangkan."
        },
        {
          id: "b5-l12",
          soal: "Ayah membeli 2 kg mangga, 15 ons jeruk, dan 500 g apel di toko buah. Berat seluruh buah yang dibeli Ayah dalam satuan kilogram (kg) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "3 kg",
            "5 kg",
            "6 kg",
            "4 kg"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 4 kg.</strong></p><p>Ubah semua berat buah ke satuan gram (g) terlebih dahulu agar mudah dijumlahkan, lalu ubah hasil akhirnya ke kg:</p><div class="formula-box">2 kg = 2.000 g | 15 ons = 1.500 g | apel = 500 g<br>Total = 2.000 + 1.500 + 500 = 4.000 g = 4 kg</div><ol><li>Mangga: 2 kg = 2 × 1.000 = <strong>2.000 g</strong>.</li><li>Jeruk: 15 ons = 15 × 100 = <strong>1.500 g</strong>.</li><li>Apel = <strong>500 g</strong>.</li><li>Jumlahkan semuanya: 2.000 + 1.500 + 500 = 4.000 g = <strong>4 kg</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika menemukan tiga satuan berat berbeda (kg, ons, g), ubah semuanya ke gram terlebih dahulu lalu konversi hasil akhirnya ke kg."
        }
      ],
      sas: [
        {
          id: "b5-s1",
          soal: "Perhatikan pengukuran panjang spidol menggunakan penggaris pada gambar di atas. Panjang spidol tersebut yang sebenarnya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="155" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Mengukur Panjang Spidol dengan Penggaris</text>
            <!-- Garis bantu di 3 cm (x=208) dan 10 cm (x=530) -->
            <line x1="208" y1="42" x2="208" y2="90" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/>
            <line x1="530" y1="42" x2="530" y2="90" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/>
            <!-- Spidol (dari 3 cm sampai 10 cm) -->
            <rect x="208" y="48" width="24" height="22" rx="3" fill="#1E293B" stroke="#0F172A" stroke-width="1.5"/>
            <rect x="232" y="48" width="268" height="22" fill="#FFFFFF" stroke="#334155" stroke-width="1.5"/>
            <rect x="255" y="54" width="120" height="10" rx="2" fill="#EF4444"/>
            <polygon points="500,48 530,59 500,70" fill="#1E293B" stroke="#0F172A" stroke-width="1.5"/>
            <!-- Penggaris -->
            <rect x="55" y="90" width="490" height="48" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <!-- Skala 0 sampai 10 cm (jarak 46px per cm) -->
            <line x1="70" y1="90" x2="70" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="70" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">0</text>
            <line x1="93" y1="90" x2="93" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="116" y1="90" x2="116" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="116" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">1</text>
            <line x1="139" y1="90" x2="139" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="162" y1="90" x2="162" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="162" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">2</text>
            <line x1="185" y1="90" x2="185" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="208" y1="90" x2="208" y2="108" stroke="#DC2626" stroke-width="2.5"/>
            <text x="208" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">3</text>
            <line x1="231" y1="90" x2="231" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="254" y1="90" x2="254" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="254" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">4</text>
            <line x1="277" y1="90" x2="277" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="300" y1="90" x2="300" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">5</text>
            <line x1="323" y1="90" x2="323" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="346" y1="90" x2="346" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="346" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">6</text>
            <line x1="369" y1="90" x2="369" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="392" y1="90" x2="392" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="392" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">7</text>
            <line x1="415" y1="90" x2="415" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="438" y1="90" x2="438" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="438" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">8</text>
            <line x1="461" y1="90" x2="461" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="484" y1="90" x2="484" y2="108" stroke="#1E3A8A" stroke-width="2"/>
            <text x="484" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1E293B">9</text>
            <line x1="507" y1="90" x2="507" y2="101" stroke="#64748B" stroke-width="1.2"/>
            <line x1="530" y1="90" x2="530" y2="108" stroke="#DC2626" stroke-width="2.5"/>
            <text x="530" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">10 cm</text>
          </svg>`,
          gambarCaption: "Spidol diletakkan mulai dari angka 3 cm hingga angka 10 cm pada penggaris, sehingga panjang sebenarnya adalah 10 - 3 = 7 cm.",
          opsi: [
            "10 cm",
            "8 cm",
            "7 cm",
            "13 cm"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 7 cm.</strong></p><p>Karena pangkal spidol tidak berada di angka 0, hitung selisih antara angka ujung akhir dan angka ujung awal:</p><div class="formula-box">Panjang spidol = Angka akhir - Angka awal<br>Panjang spidol = 10 cm - 3 cm = 7 cm</div><ol><li>Pangkal spidol sejajar tepat dengan angka <strong>3 cm</strong>.</li><li>Ujung spidol sejajar tepat dengan angka <strong>10 cm</strong>.</li><li>Kurangkan keduanya: 10 - 3 = <strong>7 cm</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jika pangkal benda tidak sejajar dengan angka 0, panjang benda selalu dihitung dengan: angka ujung kanan dikurangi angka ujung kiri."
        },
        {
          id: "b5-s2",
          soal: "Jarak rumah Fajar ke sekolah adalah 2 km lebih 450 m. Jika dinyatakan seluruhnya dalam satuan meter (m), jarak rumah Fajar ke sekolah adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "2.450 m",
            "2.045 m",
            "245 m",
            "24.500 m"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 2.450 m.</strong></p><p>Ubah satuan kilometer (km) ke meter (m) terlebih dahulu, lalu tambahkan dengan 450 m:</p><div class="formula-box">1 km = 1.000 m<br>2 km + 450 m = (2 × 1.000 m) + 450 m = 2.000 m + 450 m = 2.450 m</div><ol><li>Dari km ke m turun 3 tangga (× 1.000), maka 2 km = <strong>2.000 m</strong>.</li><li>Jumlahkan dengan sisanya: 2.000 m + 450 m = <strong>2.450 m</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap 1 kilometer (km) setara dengan 1.000 meter (m) karena turun 3 tangga pada tangga satuan panjang."
        },
        {
          id: "b5-s3",
          soal: "Sebuah truk mengangkut hasil panen berupa 2 ton beras dan 4 kuintal jagung. Berat seluruh muatan truk tersebut dalam satuan kilogram (kg) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "600 kg",
            "2.040 kg",
            "2.004 kg",
            "2.400 kg"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 2.400 kg.</strong></p><p>Ubah masing-masing satuan berat (ton dan kuintal) ke dalam kilogram (kg) lalu jumlahkan:</p><div class="formula-box">1 ton = 1.000 kg | 1 kuintal = 100 kg<br>Total berat = (2 × 1.000) + (4 × 100) = 2.000 + 400 = 2.400 kg</div><ol><li>Berat beras: 2 ton = 2 × 1.000 kg = <strong>2.000 kg</strong>.</li><li>Berat jagung: 4 kuintal = 4 × 100 kg = <strong>400 kg</strong>.</li><li>Jumlah seluruh muatan: 2.000 kg + 400 kg = <strong>2.400 kg</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Hafalkan satuan berat besar: 1 ton = 1.000 kg dan 1 kuintal = 100 kg."
        },
        {
          id: "b5-s4",
          soal: "Perhatikan posisi ujung Batang Kayu B pada penggaris di atas. Jika panjang Batang Kayu B dibulatkan ke satuan sentimeter (cm) terdekat, hasilnya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 150" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="150" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Pengukuran Panjang Batang Kayu B</text>
            <!-- Kayu B sampai 9,7 cm (x=300 adalah 9 cm, 1 mm = 11 px -> 9,7 cm = 377) -->
            <rect x="55" y="48" width="322" height="24" rx="3" fill="#D97706" stroke="#92400E" stroke-width="1.5"/>
            <text x="210" y="65" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">Batang Kayu B</text>
            <line x1="377" y1="44" x2="377" y2="108" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>
            <!-- Penggaris Zoom 7 cm - 11 cm -->
            <rect x="55" y="88" width="490" height="48" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <!-- 7 cm (x=80) -->
            <line x1="80" y1="88" x2="80" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="80" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">7</text>
            <line x1="135" y1="88" x2="135" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 8 cm (x=190) -->
            <line x1="190" y1="88" x2="190" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="190" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">8</text>
            <line x1="245" y1="88" x2="245" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 9 cm (x=300) + detail mm sampai 10 cm (x=410) -->
            <line x1="300" y1="88" x2="300" y2="110" stroke="#1E3A8A" stroke-width="2.5"/>
            <text x="300" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">9</text>
            <line x1="311" y1="88" x2="311" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="322" y1="88" x2="322" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="333" y1="88" x2="333" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="344" y1="88" x2="344" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="355" y1="88" x2="355" y2="104" stroke="#475569" stroke-width="1.5"/>
            <line x1="366" y1="88" x2="366" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="377" y1="88" x2="377" y2="100" stroke="#DC2626" stroke-width="2"/>
            <line x1="388" y1="88" x2="388" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <line x1="399" y1="88" x2="399" y2="97" stroke="#94A3B8" stroke-width="1"/>
            <!-- 10 cm (x=410) -->
            <line x1="410" y1="88" x2="410" y2="110" stroke="#1E3A8A" stroke-width="2.5"/>
            <text x="410" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">10</text>
            <line x1="465" y1="88" x2="465" y2="103" stroke="#64748B" stroke-width="1.5"/>
            <!-- 11 cm (x=520) -->
            <line x1="520" y1="88" x2="520" y2="110" stroke="#1E3A8A" stroke-width="2"/>
            <text x="520" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">11 cm</text>
          </svg>`,
          gambarCaption: "Ujung Batang Kayu B berada di 9,7 cm (sudah melewati garis tengah 9,5 cm), sehingga lebih dekat dan dibulatkan ke 10 cm.",
          opsi: [
            "9 cm",
            "10 cm",
            "8 cm",
            "11 cm"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 10 cm.</strong></p><p>Baca hasil pengukuran Batang Kayu B lalu bulatkan ke satuan sentimeter terdekat:</p><div class="formula-box">Panjang Batang Kayu B = 9,7 cm ≈ 10 cm</div><ol><li>Ujung Batang Kayu B berhenti pada 7 garis kecil setelah angka 9, yaitu <strong>9,7 cm</strong>.</li><li>Karena angka di belakang koma adalah 7 (≥ 5) dan posisinya sudah melewati garis tengah 9,5 cm, maka dibulatkan ke atas menjadi <strong>10 cm</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pada penggaris, garis skala tengah (0,5 cm) sedikit lebih panjang; jika ujung benda sudah melewati garis tengah itu, bulatkan ke angka cm di kanannya."
        },
        {
          id: "b5-s5",
          soal: "Pak Deni memiliki sebatang bambu sepanjang 5 m. Bambu tersebut dipotong sepanjang 180 cm untuk membuat tiang dan 120 cm untuk pagar. Sisa bambu Pak Deni sekarang dalam satuan meter (m) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1 m",
            "3 m",
            "2 m",
            "4 m"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2 m.</strong></p><p>Samakan semua satuan ke sentimeter (cm) terlebih dahulu, hitung sisanya, lalu ubah kembali ke meter (m):</p><div class="formula-box">5 m = 500 cm | Total dipotong = 180 + 120 = 300 cm<br>Sisa bambu = 500 cm - 300 cm = 200 cm = 2 m</div><ol><li>Ubah panjang bambu mula-mula: 5 m = 5 × 100 = <strong>500 cm</strong>.</li><li>Jumlah panjang bambu yang dipotong: 180 cm + 120 cm = <strong>300 cm</strong>.</li><li>Sisa bambu: 500 cm - 300 cm = 200 cm.</li><li>Ubah ke meter (÷ 100): 200 ÷ 100 = <strong>2 m</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Selalu periksa satuan yang diminta di akhir soal! Setelah mendapat 200 cm, ubah ke meter menjadi 2 m."
        },
        {
          id: "b5-s6",
          soal: "Ibu memiliki persediaan 3 kg tepung terigu. Sebanyak 12 ons tepung digunakan untuk membuat kue donat dan 800 g digunakan untuk membuat kue bolu. Sisa tepung terigu Ibu sekarang adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1.000 g",
            "1.200 g",
            "1.800 g",
            "2.000 g"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 1.000 g.</strong></p><p>Samakan seluruh satuan berat ke gram (g) sebelum melakukan pengurangan:</p><div class="formula-box">3 kg = 3.000 g | 12 ons = 1.200 g | kue bolu = 800 g<br>Sisa tepung = 3.000 - (1.200 + 800) = 3.000 - 2.000 = 1.000 g</div><ol><li>Persediaan tepung: 3 kg = 3 × 1.000 = <strong>3.000 g</strong>.</li><li>Tepung untuk donat: 12 ons = 12 × 100 = <strong>1.200 g</strong>.</li><li>Total tepung yang dipakai: 1.200 g + 800 g = <strong>2.000 g</strong>.</li><li>Sisa tepung: 3.000 g - 2.000 g = <strong>1.000 g</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Ubah semua satuan (kg dan ons) ke gram (g) terlebih dahulu agar bisa dijumlahkan dan dikurangkan dengan akurat."
        }
      ],
    },

    // =====================================================================
    // BAB 6 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-6",
      nomor: 6,
      judul: "Pengukuran Luas dan Volume",

      materi: [
  {
    judul: "Subbab 1: Mengukur dan Mengestimasi Luas (Satuan Tidak Baku dan Baku)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="190" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Mengukur Luas dengan Persegi Satuan dan Sentimeter Persegi (cm²)</text>

      <!-- Kiri: Satuan Tidak Baku (5 x 3 = 15 persegi satuan) -->
      <rect x="65" y="48" width="160" height="96" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="97" y1="48" x2="97" y2="144" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="129" y1="48" x2="129" y2="144" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="161" y1="48" x2="161" y2="144" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="193" y1="48" x2="193" y2="144" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="65" y1="80" x2="225" y2="80" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="65" y1="112" x2="225" y2="112" stroke="#1D4ED8" stroke-width="1.2"/>
      <text x="145" y="168" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">Luas = 15 persegi satuan</text>

      <!-- Garis Pemisah -->
      <line x1="300" y1="42" x2="300" y2="176" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Kanan: Satuan Baku (4 cm x 3 cm = 12 cm²) -->
      <rect x="370" y="54" width="128" height="96" fill="#86EFAC" stroke="#15803D" stroke-width="2"/>
      <line x1="402" y1="54" x2="402" y2="150" stroke="#15803D" stroke-width="1.2"/>
      <line x1="434" y1="54" x2="434" y2="150" stroke="#15803D" stroke-width="1.2"/>
      <line x1="466" y1="54" x2="466" y2="150" stroke="#15803D" stroke-width="1.2"/>
      <line x1="370" y1="86" x2="498" y2="86" stroke="#15803D" stroke-width="1.2"/>
      <line x1="370" y1="118" x2="498" y2="118" stroke="#15803D" stroke-width="1.2"/>
      <text x="434" y="46" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#14532D">4 cm</text>
      <text x="524" y="106" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#14532D">3 cm</text>
      <text x="434" y="172" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Luas = 12 cm² (1 kotak = 1 cm²)</text>
    </svg>`,
    gambarCaption: "Luas dihitung dari banyaknya persegi satuan yang menutupi seluruh permukaan bidang datar tanpa celah.",
    isi: `
      <p><strong>Luas</strong> adalah besarnya area permukaan yang ditutupi oleh suatu bangun datar.</p>
      <ul>
        <li><strong>Satuan Tidak Baku:</strong> Menggunakan benda seperti ubin, kartu, buku, atau <strong>persegi satuan</strong> pada kertas berpetak.</li>
        <li><strong>Satuan Baku:</strong> Menggunakan satuan standar seperti <strong>sentimeter persegi (cm²)</strong> untuk benda kecil (buku, kertas) dan <strong>meter persegi (m²)</strong> untuk area besar (lantai kelas, lapangan).</li>
      </ul>
      <div class="formula-box">
        Aturan Menghitung Petak Satuan:<br>
        • 1 kotak utuh = 1 persegi satuan<br>
        • 2 segitiga setengah kotak = 1 persegi satuan
      </div>
      <p><strong>Penting:</strong> Untuk membandingkan luas dua benda, satuan persegi yang digunakan harus berukuran <strong>sama besar</strong>.</p>
    `,
    catatan: "Jangan lupa simbol pangkat dua (²) pada satuan luas baku! Contoh: cm² dibaca 'sentimeter persegi', m² dibaca 'meter persegi'."
  },
  {
    judul: "Subbab 2: Keliling dan Luas Persegi serta Persegi Panjang",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="190" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Persegi dan Persegi Panjang</text>

      <!-- Persegi (Kiri) -->
      <rect x="85" y="48" width="100" height="100" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
      <!-- Tanda sama panjang -->
      <line x1="135" y1="43" x2="135" y2="53" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="135" y1="143" x2="135" y2="153" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="80" y1="98" x2="90" y2="98" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="180" y1="98" x2="190" y2="98" stroke="#1D4ED8" stroke-width="2"/>
      <text x="135" y="94" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">Persegi</text>
      <text x="135" y="114" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#1D4ED8">L = 36 cm²</text>
      <text x="135" y="170" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">s = 6 cm</text>
      <text x="220" y="102" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">s = 6 cm</text>

      <!-- Persegi Panjang (Kanan) -->
      <rect x="335" y="56" width="160" height="92" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <text x="415" y="98" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#14532D">Persegi Panjang</text>
      <text x="415" y="118" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#15803D">L = 40 cm²</text>
      <text x="415" y="170" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">p = 8 cm</text>
      <text x="532" y="106" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">l = 5 cm</text>
    </svg>`,
    gambarCaption: "Keliling adalah jumlah panjang seluruh sisi pinggirnya, sedangkan luas adalah besar area di dalamnya.",
    isi: `
      <p>Kita dapat menghitung keliling dan luas persegi serta persegi panjang secara cepat menggunakan rumus:</p>
      <table>
        <tr><th>Bangun Datar</th><th>Rumus Keliling (K)</th><th>Rumus Luas (L)</th></tr>
        <tr>
          <td><strong>Persegi</strong><br>(sisi = s)</td>
          <td>K = 4 × s<br>(atau s + s + s + s)</td>
          <td>L = s × s</td>
        </tr>
        <tr>
          <td><strong>Persegi Panjang</strong><br>(panjang = p, lebar = l)</td>
          <td>K = 2 × (p + l)<br>(atau p + l + p + l)</td>
          <td>L = p × l</td>
        </tr>
      </table>
      <p><strong>Contoh Perhitungan dari Gambar di Atas:</strong></p>
      <ol>
        <li><strong>Persegi (s = 6 cm):</strong><br>Keliling = 4 × 6 = <strong>24 cm</strong> &nbsp;|&nbsp; Luas = 6 × 6 = <strong>36 cm²</strong>.</li>
        <li><strong>Persegi Panjang (p = 8 cm, l = 5 cm):</strong><br>Keliling = 2 × (8 + 5) = 2 × 13 = <strong>26 cm</strong> &nbsp;|&nbsp; Luas = 8 × 5 = <strong>40 cm²</strong>.</li>
      </ol>
    `,
    catatan: "Bedakan satuannya! Keliling hanya panjang pinggiran (cm atau m), sedangkan Luas memakai pangkat dua (cm² atau m²)."
  },
  {
    judul: "Subbab 3: Mengukur Volume dengan Kubus Satuan dan cm³",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="190" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Mengukur Volume Bangun Ruang dengan Kubus Satuan (1 cm³)</text>

      <!-- Kiri: 1 Kubus Satuan -->
      <polygon points="85,92 105,74 145,74 125,92" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <polygon points="125,92 145,74 145,114 125,132" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
      <rect x="85" y="92" width="40" height="40" fill="#FBBF24" stroke="#B45309" stroke-width="2"/>
      <text x="115" y="156" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#B45309">1 kubus satuan</text>
      <text x="115" y="174" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748B">(1 cm × 1 cm × 1 cm = 1 cm³)</text>

      <!-- Garis Pemisah -->
      <line x1="230" y1="40" x2="230" y2="176" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Kanan: Balok 3 x 2 x 2 = 12 kubus satuan -->
      <!-- Top Face -->
      <polygon points="320,74 352,46 460,46 428,74" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
      <line x1="336" y1="60" x2="444" y2="60" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="356" y1="74" x2="388" y2="46" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="392" y1="74" x2="424" y2="46" stroke="#1D4ED8" stroke-width="1.2"/>

      <!-- Right Face -->
      <polygon points="428,74 460,46 460,118 428,146" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.8"/>
      <line x1="444" y1="60" x2="444" y2="132" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="428" y1="110" x2="460" y2="82" stroke="#1D4ED8" stroke-width="1.2"/>

      <!-- Front Face -->
      <rect x="320" y="74" width="108" height="72" fill="#93C5FD" stroke="#1D4ED8" stroke-width="1.8"/>
      <line x1="356" y1="74" x2="356" y2="146" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="392" y1="74" x2="392" y2="146" stroke="#1D4ED8" stroke-width="1.2"/>
      <line x1="320" y1="110" x2="428" y2="110" stroke="#1D4ED8" stroke-width="1.2"/>

      <!-- Label Dimensi -->
      <text x="374" y="165" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">panjang = 3</text>
      <text x="488" y="140" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">lebar = 2</text>
      <text x="278" y="114" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">tinggi = 2</text>
      <text x="405" y="183" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Volume = 3 × 2 × 2 = 12 kubus satuan (12 cm³)</text>
    </svg>`,
    gambarCaption: "Volume balok dapat dihitung cepat dengan mengalikan banyak kubus pada panjang, lebar, dan tingginya.",
    isi: `
      <p><strong>Volume (isi)</strong> adalah besarnya ruang yang dapat ditempati oleh suatu benda tiga dimensi atau bangun ruang.</p>
      <ul>
        <li><strong>Satuan Tidak Baku:</strong> Menghitung banyaknya <strong>kubus satuan</strong> kecil yang memenuhi kotak atau wadah.</li>
        <li><strong>Satuan Baku:</strong> Jika setiap kubus satuan memiliki rusuk 1 cm, maka volumenya adalah <strong>1 sentimeter kubik (1 cm³)</strong>.</li>
      </ul>
      <div class="formula-box">Volume Balok = panjang × lebar × tinggi</div>
      <p><strong>Contoh pada gambar di atas:</strong></p>
      <ol>
        <li>Banyak kubus ke samping (panjang) = 3 kubus.</li>
        <li>Banyak kubus ke belakang (lebar) = 2 kubus.</li>
        <li>Banyak tumpukan ke atas (tinggi) = 2 kubus.</li>
        <li>Total volume = 3 × 2 × 2 = <strong>12 kubus satuan</strong> = <strong>12 cm³</strong>.</li>
      </ol>
    `,
    catatan: "Ingat perbedaannya: Luas pakai pangkat dua (cm²), sedangkan Volume pakai pangkat tiga (cm³ dibaca 'sentimeter kubik')!"
  },
  {
    judul: "Subbab 4: Mengukur Volume Cairan (Liter dan Mililiter)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Hubungan Liter (L) dan Mililiter (mL)</text>

      <!-- Teko / Wadah 1 Liter (Kiri) -->
      <rect x="65" y="48" width="90" height="88" rx="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
      <rect x="68" y="64" width="84" height="69" rx="3" fill="#93C5FD"/>
      <path d="M 155 62 Q 175 62 175 88 Q 175 114 155 114" fill="none" stroke="#2563EB" stroke-width="3"/>
      <text x="110" y="96" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E3A8A">1 Liter</text>
      <text x="110" y="114" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">(1.000 mL)</text>

      <!-- Tanda = -->
      <text x="210" y="102" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="bold" fill="#334155">=</text>

      <!-- 4 Gelas @ 250 mL -->
      <rect x="245" y="68" width="58" height="68" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
      <rect x="248" y="80" width="52" height="53" rx="2" fill="#BAE6FD"/>
      <text x="274" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">250 mL</text>

      <rect x="320" y="68" width="58" height="68" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
      <rect x="323" y="80" width="52" height="53" rx="2" fill="#BAE6FD"/>
      <text x="349" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">250 mL</text>

      <rect x="395" y="68" width="58" height="68" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
      <rect x="398" y="80" width="52" height="53" rx="2" fill="#BAE6FD"/>
      <text x="424" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">250 mL</text>

      <rect x="470" y="68" width="58" height="68" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
      <rect x="473" y="80" width="52" height="53" rx="2" fill="#BAE6FD"/>
      <text x="499" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">250 mL</text>

      <text x="300" y="162" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">4 gelas × 250 mL = 1.000 mL = 1 Liter</text>
    </svg>`,
    gambarCaption: "Volume 1 liter air setara dengan 1.000 mililiter, atau tepat 4 gelas berukuran 250 mL.",
    isi: `
      <p>Untuk mengukur volume benda cair (seperti air, susu, sirup, atau minyak), kita dapat menggunakan satuan tidak baku (gelas, gayung, sendok) atau satuan baku <strong>liter (L)</strong> dan <strong>mililiter (mL)</strong> menggunakan gelas ukur.</p>
      <div class="formula-box">
        1 Liter (L) = 1.000 Mililiter (mL)<br>
        1/2 Liter = 500 mL &nbsp;|&nbsp; 1/4 Liter = 250 mL
      </div>
      <p><strong>Contoh Mengubah Satuan Volume Cairan:</strong></p>
      <ol>
        <li><strong>3 L = ... mL</strong> → 3 × 1.000 = <strong>3.000 mL</strong>.</li>
        <li><strong>2.500 mL = ... L ... mL</strong> → 2.000 mL + 500 mL = <strong>2 L 500 mL</strong>.</li>
        <li><strong>1 L + 350 mL = ... mL</strong> → 1.000 mL + 350 mL = <strong>1.350 mL</strong>.</li>
      </ol>
    `,
    catatan: "Semakin kecil ukuran gelas satuan yang dipakai untuk mengisi botol, semakin banyak jumlah gelas yang dibutuhkan!"
  },
  {
    judul: "Subbab 5: Pemecahan Masalah Sehari-hari Luas dan Volume",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Saat mengerjakan soal cerita luas dan volume, perhatikan kata kuncinya dan pastikan semua satuannya sudah sama sebelum dihitung.</p>
      <p><strong>Contoh 1 (Soal Cerita Luas &amp; Keliling):</strong><br>Sebuah taman berbentuk persegi panjang berukuran panjang 12 m dan lebar 8 m. Berapa meter panjang pagar yang mengelilingi taman, dan berapa m² luas taman tersebut?</p>
      <ol>
        <li>Pagar mengelilingi pinggir taman → cari <strong>Keliling</strong>.<br>K = 2 × (12 + 8) = 2 × 20 = <strong>40 m</strong>.</li>
        <li>Area permukaan taman → cari <strong>Luas</strong>.<br>L = 12 × 8 = <strong>96 m²</strong>.</li>
      </ol>
      <p><strong>Contoh 2 (Soal Cerita Volume Cairan):</strong><br>Ibu membeli 2 liter susu segar. Susu tersebut dituangkan ke dalam 5 gelas masing-masing berisi 250 mL. Berapa mL sisa susu Ibu sekarang?</p>
      <ol>
        <li>Samakan satuan ke mL: 2 L = 2 × 1.000 = <strong>2.000 mL</strong>.</li>
        <li>Hitung susu yang dituangkan: 5 × 250 mL = <strong>1.250 mL</strong>.</li>
        <li>Hitung sisanya: 2.000 mL - 1.250 mL = <strong>750 mL</strong>.</li>
      </ol>
      <div class="formula-box">Kata Kunci:<br>• Pagar, renda, lari mengelilingi lapangan → <strong>Keliling</strong><br>• Keramik lantai, cat dinding, rumput taman → <strong>Luas</strong><br>• Isi wadah, kapasitas botol, air dalam tangki → <strong>Volume</strong></div>
    `,
    catatan: "Selalu periksa kata kunci di soal cerita agar tidak tertukar antara menghitung keliling dan menghitung luas!"
  }
],
      latihan: [
        {
          id: "b6-l1",
          soal: "Perhatikan bangun datar yang diarsir pada kertas berpetak di atas. Jika 2 segitiga setengah kotak sama dengan 1 persegi satuan, luas bangun datar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Bangun Datar pada Kertas Berpetak</text>
            <!-- Latar Grid 6x2 (x: 192..408, y: 52..124, sel 36x36) -->
            <rect x="192" y="52" width="216" height="72" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
            <!-- Arsiran Bangun (Trapesium: 10 kotak utuh + 2 segitiga setengah kotak) -->
            <polygon points="192,124 408,124 408,88 372,52 228,52 192,88" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.2"/>
            <!-- Garis Grid Vertikal -->
            <line x1="228" y1="52" x2="228" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="264" y1="52" x2="264" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="300" y1="52" x2="300" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="336" y1="52" x2="336" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="372" y1="52" x2="372" y2="124" stroke="#475569" stroke-width="1.1"/>
            <!-- Garis Grid Horizontal -->
            <line x1="192" y1="88" x2="408" y2="88" stroke="#475569" stroke-width="1.1"/>
            <text x="300" y="148" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">1 kotak utuh = 1 persegi satuan</text>
          </svg>`,
          gambarCaption: "Bangun datar menutupi 10 kotak utuh (6 di baris bawah dan 4 di baris atas) ditambah 2 segitiga setengah kotak di ujung atas kiri dan kanan, sehingga luasnya 11 persegi satuan.",
          opsi: [
            "10 persegi satuan",
            "11 persegi satuan",
            "12 persegi satuan",
            "13 persegi satuan"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 11 persegi satuan.</strong></p><p>Hitung banyaknya kotak utuh dan segitiga setengah kotak yang diarsir biru:</p><div class="formula-box">Luas = 10 kotak utuh + 2 segitiga setengah kotak = 10 + 1 = 11 persegi satuan</div><ol><li>Baris bawah berisi <strong>6</strong> kotak utuh.</li><li>Baris atas berisi <strong>4</strong> kotak utuh di tengah dan <strong>2</strong> segitiga setengah kotak di kiri dan kanan.</li><li>Karena 2 segitiga setengah kotak = 1 persegi satuan, maka total luasnya = 6 + 4 + 1 = <strong>11 persegi satuan</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Saat menghitung luas pada kertas berpetak, pisahkan dulu kotak yang utuh dan gabungkan setiap 2 segitiga setengah kotak menjadi 1 persegi satuan."
        },
        {
          id: "b6-l2",
          soal: "Pak Guru ingin mengukur luas permukaan lapangan upacara sekolah. Satuan luas baku yang paling tepat digunakan adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "cm²",
            "cm³",
            "m²",
            "m"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. m².</strong></p><p>Pilih satuan baku yang sesuai untuk besaran luas pada permukaan berukuran besar:</p><div class="formula-box">Luas benda kecil (buku, kertas) → cm²<br>Luas area besar (lantai kelas, lapangan) → m²</div><ol><li>Satuan <strong>m</strong> adalah satuan panjang (bukan luas) dan <strong>cm³</strong> adalah satuan volume.</li><li>Karena lapangan upacara berukuran luas dan besar, satuan baku yang paling tepat adalah <strong>meter persegi (m²)</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Satuan luas baku selalu memakai pangkat dua (²): gunakan cm² untuk benda kecil dan m² untuk ruangan atau lapangan."
        },
        {
          id: "b6-l3",
          soal: "Sebuah taplak meja berbentuk persegi memiliki panjang sisi 15 cm. Ibu ingin memasang renda di sekeliling pinggir taplak tersebut. Panjang renda yang dibutuhkan Ibu adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "60 cm",
            "45 cm",
            "30 cm",
            "225 cm"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 60 cm.</strong></p><p>Kata <em>sekeliling pinggir</em> menandakan kita harus menghitung <strong>keliling persegi</strong>:</p><div class="formula-box">K = 4 × s<br>K = 4 × 15 cm = 60 cm</div><ol><li>Panjang sisi persegi (s) = <strong>15 cm</strong>.</li><li>Karena persegi memiliki 4 sisi sama panjang, kalikan 4 × 15 = <strong>60 cm</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'renda', 'pagar', atau 'mengelilingi pinggir' selalu merujuk pada perhitungan Keliling, bukan Luas."
        },
        {
          id: "b6-l4",
          soal: "Perhatikan gambar ubin keramik berbentuk persegi di atas. Luas permukaan ubin keramik tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Ubin Keramik Berbentuk Persegi</text>
            <rect x="245" y="42" width="100" height="100" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <!-- Tanda sama panjang -->
            <line x1="295" y1="37" x2="295" y2="47" stroke="#15803D" stroke-width="2"/>
            <line x1="295" y1="137" x2="295" y2="147" stroke="#15803D" stroke-width="2"/>
            <line x1="240" y1="92" x2="250" y2="92" stroke="#15803D" stroke-width="2"/>
            <line x1="340" y1="92" x2="350" y2="92" stroke="#15803D" stroke-width="2"/>
            <text x="295" y="164" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">s = 9 cm</text>
            <text x="385" y="96" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">s = 9 cm</text>
          </svg>`,
          gambarCaption: "Bangun persegi dengan panjang sisi s = 9 cm, sehingga luasnya adalah 9 × 9 = 81 cm².",
          opsi: [
            "36 cm²",
            "72 cm²",
            "18 cm²",
            "81 cm²"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 81 cm².</strong></p><p>Gunakan rumus luas persegi dengan panjang sisi s = 9 cm:</p><div class="formula-box">L = s × s<br>L = 9 cm × 9 cm = 81 cm²</div><ol><li>Panjang setiap sisi persegi adalah <strong>9 cm</strong>.</li><li>Kalikan sisi dengan sisi: 9 × 9 = <strong>81 cm²</strong> (jangan tertukar dengan kelilingnya yaitu 36 cm).</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Rumus luas persegi adalah sisi × sisi (s × s), sedangkan 4 × s adalah rumus kelilingnya."
        },
        {
          id: "b6-l5",
          soal: "Sebuah kartu pos berbentuk persegi panjang memiliki panjang 14 cm dan lebar 9 cm. Keliling kartu pos tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "23 cm",
            "46 cm",
            "126 cm",
            "44 cm"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 46 cm.</strong></p><p>Hitung keliling persegi panjang menggunakan rumus K = 2 × (p + l):</p><div class="formula-box">K = 2 × (p + l)<br>K = 2 × (14 + 9) = 2 × 23 = 46 cm</div><ol><li>Jumlahkan panjang dan lebarnya terlebih dahulu: 14 + 9 = 23 cm.</li><li>Kalikan hasilnya dengan 2: 2 × 23 = <strong>46 cm</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hati-hati! Jangan berhenti setelah menjumlahkan p + l (23 cm); ingat bahwa persegi panjang punya 2 sisi panjang dan 2 sisi lebar sehingga harus dikali 2."
        },
        {
          id: "b6-l6",
          soal: "Halaman bermain di belakang sekolah berbentuk persegi panjang dengan ukuran panjang 12 m dan lebar 7 m. Luas halaman bermain tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "38 m²",
            "74 m²",
            "84 m²",
            "94 m²"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 84 m².</strong></p><p>Gunakan rumus luas persegi panjang (L = p × l):</p><div class="formula-box">L = p × l<br>L = 12 m × 7 m = 84 m²</div><ol><li>Panjang (p) = 12 m dan lebar (l) = 7 m.</li><li>Kalikan keduanya: 12 × 7 = <strong>84 m²</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Luas persegi panjang selalu dihitung dengan mengalikan panjang dan lebarnya (p × l) dengan satuan pangkat dua (m²)."
        },
        {
          id: "b6-l7",
          soal: "Perhatikan susunan kubus satuan berukuran 1 cm³ yang membentuk balok pada gambar di atas. Volume balok tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Susunan Kubus Satuan (1 kubus = 1 cm³)</text>
            <!-- Sisi Atas (4 x 2) -->
            <polygon points="220,72 252,48 372,48 340,72" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
            <line x1="236" y1="60" x2="356" y2="60" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="250" y1="72" x2="282" y2="48" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="280" y1="72" x2="312" y2="48" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="310" y1="72" x2="342" y2="48" stroke="#1D4ED8" stroke-width="1.2"/>
            <!-- Sisi Kanan (2 x 3) -->
            <polygon points="340,72 372,48 372,138 340,162" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.8"/>
            <line x1="356" y1="60" x2="356" y2="150" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="340" y1="102" x2="372" y2="78" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="340" y1="132" x2="372" y2="108" stroke="#1D4ED8" stroke-width="1.2"/>
            <!-- Sisi Depan (4 x 3) -->
            <rect x="220" y="72" width="120" height="90" fill="#93C5FD" stroke="#1D4ED8" stroke-width="1.8"/>
            <line x1="250" y1="72" x2="250" y2="162" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="280" y1="72" x2="280" y2="162" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="310" y1="72" x2="310" y2="162" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="220" y1="102" x2="340" y2="102" stroke="#1D4ED8" stroke-width="1.2"/>
            <line x1="220" y1="132" x2="340" y2="132" stroke="#1D4ED8" stroke-width="1.2"/>
          </svg>`,
          gambarCaption: "Balok tersusun dari 4 kubus ke samping (panjang), 2 kubus ke belakang (lebar), dan 3 kubus ke atas (tinggi), sehingga volumenya 4 × 2 × 3 = 24 cm³.",
          opsi: [
            "24 cm³",
            "18 cm³",
            "20 cm³",
            "28 cm³"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 24 cm³.</strong></p><p>Hitung banyaknya kubus satuan pada bagian panjang, lebar, dan tingginya:</p><div class="formula-box">Volume = panjang × lebar × tinggi<br>Volume = 4 × 2 × 3 = 24 kubus satuan = 24 cm³</div><ol><li>Banyak kubus ke samping (panjang) = <strong>4</strong>.</li><li>Banyak kubus ke belakang (lebar) = <strong>2</strong>.</li><li>Banyak tumpukan ke atas (tinggi) = <strong>3</strong>.</li><li>Kalikan ketiganya: 4 × 2 × 3 = <strong>24 cm³</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk menghitung kubus satuan pada balok penuh, cukup kalikan (banyak kubus panjang) × (banyak kubus lebar) × (banyak kubus tinggi)."
        },
        {
          id: "b6-l8",
          soal: "Sebuah kotak pensil berbentuk balok memiliki ukuran panjang 10 cm, lebar 5 cm, dan tinggi 4 cm. Volume kotak pensil tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "19 cm³",
            "100 cm³",
            "180 cm³",
            "200 cm³"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 200 cm³.</strong></p><p>Gunakan rumus volume balok (V = p × l × t):</p><div class="formula-box">V = 10 cm × 5 cm × 4 cm = 50 × 4 = 200 cm³</div><ol><li>Kalikan panjang dan lebarnya: 10 × 5 = 50.</li><li>Kalikan hasilnya dengan tinggi: 50 × 4 = <strong>200 cm³</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Kalikan dulu pasangan angka yang menghasilkan puluhan bulat (seperti 5 × 4 = 20, lalu 20 × 10 = 200) agar lebih cepat dan teliti."
        },
        {
          id: "b6-l9",
          soal: "Ibu menuangkan 4 liter air mineral ke dalam sebuah dispenser kosong. Volume air di dalam dispenser tersebut jika dinyatakan dalam satuan mililiter (mL) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "400 mL",
            "4.000 mL",
            "40 mL",
            "40.000 mL"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 4.000 mL.</strong></p><p>Ingat hubungan antara satuan liter (L) dan mililiter (mL):</p><div class="formula-box">1 Liter = 1.000 mL<br>4 Liter = 4 × 1.000 mL = 4.000 mL</div><ol><li>Setiap 1 liter setara dengan 1.000 mililiter.</li><li>Maka 4 liter = 4 × 1.000 = <strong>4.000 mL</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk mengubah liter (L) ke mililiter (mL), cukup kalikan dengan 1.000."
        },
        {
          id: "b6-l10",
          soal: "Sebuah botol besar berisi 2 L lebih 350 mL jus jeruk. Volume seluruh jus jeruk tersebut dalam satuan mililiter (mL) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "550 mL",
            "2.035 mL",
            "2.350 mL",
            "23.500 mL"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2.350 mL.</strong></p><p>Ubah satuan liter menjadi mililiter terlebih dahulu, lalu jumlahkan dengan 350 mL:</p><div class="formula-box">2 L + 350 mL = (2 × 1.000 mL) + 350 mL = 2.000 mL + 350 mL = 2.350 mL</div><ol><li>2 L setara dengan <strong>2.000 mL</strong>.</li><li>Tambahkan sisanya: 2.000 mL + 350 mL = <strong>2.350 mL</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Samakan dulu satuannya ke mililiter (mL) sebelum menjumlahkan agar tidak salah menempatkan angka ribuan."
        },
        {
          id: "b6-l11",
          soal: "Pak Ahmad memiliki kolam ikan berbentuk persegi panjang dengan panjang 9 m dan lebar 6 m. Pak Ahmad ingin memasang jaring pengaman di seluruh tepi pinggir kolam. Panjang jaring yang dibutuhkan Pak Ahmad adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "30 m",
            "54 m",
            "15 m",
            "36 m"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 30 m.</strong></p><p>Memasang jaring di seluruh <em>tepi pinggir kolam</em> berarti menghitung <strong>keliling</strong> persegi panjang:</p><div class="formula-box">K = 2 × (p + l)<br>K = 2 × (9 + 6) = 2 × 15 = 30 m</div><ol><li>Jumlahkan panjang dan lebar kolam: 9 + 6 = 15 m.</li><li>Kalikan dengan 2 untuk seluruh tepi pinggir: 2 × 15 = <strong>30 m</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Jangan tertukar dengan 54 m² (luas)! Memasang jaring di tepi pinggir selalu menggunakan rumus Keliling."
        },
        {
          id: "b6-l12",
          soal: "Di kulkas tersedia 3 liter susu cair. Sebanyak 4 gelas susu masing-masing berukuran 250 mL diminum oleh anak-anak. Sisa susu cair yang belum diminum adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1.500 mL",
            "2.250 mL",
            "2.750 mL",
            "2.000 mL"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 2.000 mL.</strong></p><p>Samakan satuan susu ke mililiter (mL), hitung jumlah yang diminum, lalu cari sisanya:</p><div class="formula-box">3 L = 3.000 mL | Diminum = 4 × 250 mL = 1.000 mL<br>Sisa susu = 3.000 mL - 1.000 mL = 2.000 mL</div><ol><li>Persediaan susu mula-mula: 3 L = 3 × 1.000 = <strong>3.000 mL</strong>.</li><li>Total susu yang diminum: 4 × 250 mL = <strong>1.000 mL</strong>.</li><li>Sisa susu cair: 3.000 mL - 1.000 mL = <strong>2.000 mL</strong> (atau 2 liter).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Ingat pasangan cepat: 4 gelas × 250 mL = 1.000 mL = 1 Liter! Jadi 3 liter dikurangi 1 liter langsung tersisa 2 liter (2.000 mL)."
        }
      ],
      sas: [
        {
          id: "b6-s1",
          soal: "Perhatikan bangun datar yang diarsir pada kertas berpetak di atas. Jika 2 segitiga setengah kotak sama dengan 1 persegi satuan, luas bangun datar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Bangun Datar pada Kertas Berpetak</text>
            <!-- Latar Grid 6x2 (x: 192..408, y: 52..124, sel 36x36) -->
            <rect x="192" y="52" width="216" height="72" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
            <!-- Jajargenjang: 6 kotak utuh + 4 segitiga setengah kotak = 8 persegi satuan -->
            <polygon points="264,52 408,52 336,124 192,124" fill="#86EFAC" stroke="#15803D" stroke-width="2.2"/>
            <!-- Garis Grid Vertikal -->
            <line x1="228" y1="52" x2="228" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="264" y1="52" x2="264" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="300" y1="52" x2="300" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="336" y1="52" x2="336" y2="124" stroke="#475569" stroke-width="1.1"/>
            <line x1="372" y1="52" x2="372" y2="124" stroke="#475569" stroke-width="1.1"/>
            <!-- Garis Grid Horizontal -->
            <line x1="192" y1="88" x2="408" y2="88" stroke="#475569" stroke-width="1.1"/>
            <text x="300" y="148" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">1 kotak utuh = 1 persegi satuan</text>
          </svg>`,
          gambarCaption: "Bangun datar menutupi 6 kotak utuh (3 di baris atas dan 3 di baris bawah) ditambah 4 segitiga setengah kotak (setara 2 persegi satuan), sehingga luasnya 8 persegi satuan.",
          opsi: [
            "6 persegi satuan",
            "8 persegi satuan",
            "10 persegi satuan",
            "12 persegi satuan"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 8 persegi satuan.</strong></p><p>Hitung banyaknya kotak utuh dan segitiga setengah kotak yang diarsir hijau:</p><div class="formula-box">4 segitiga setengah kotak = 4 ÷ 2 = 2 persegi satuan<br>Luas total = 6 kotak utuh + 2 persegi satuan = 8 persegi satuan</div><ol><li>Kotak utuh: terdapat <strong>3</strong> kotak utuh di baris atas dan <strong>3</strong> kotak utuh di baris bawah (total 6 kotak utuh).</li><li>Segitiga setengah kotak: terdapat <strong>2</strong> di tepi kiri dan <strong>2</strong> di tepi kanan (total 4 segitiga setengah kotak = 2 persegi satuan).</li><li>Jumlahkan keduanya: 6 + 2 = <strong>8 persegi satuan</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap 2 segitiga setengah kotak bernilai 1 persegi satuan; jadi 4 segitiga setengah kotak bernilai 2 persegi satuan."
        },
        {
          id: "b6-s2",
          soal: "Perhatikan denah lapangan olahraga berbentuk persegi panjang pada gambar di atas. Jika Dika berlari mengelilingi tepi lapangan tersebut sebanyak 2 putaran penuh, jarak yang ditempuh Dika seluruhnya adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Denah Lapangan Olahraga</text>
            <rect x="190" y="45" width="220" height="96" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="300" y="98" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">Lapangan</text>
            <text x="300" y="162" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">p = 16 m</text>
            <text x="448" y="98" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">l = 9 m</text>
          </svg>`,
          gambarCaption: "Lapangan persegi panjang berukuran panjang 16 m dan lebar 9 m memiliki keliling 50 m untuk 1 putaran, sehingga 2 putaran = 100 m.",
          opsi: [
            "50 m",
            "75 m",
            "100 m",
            "144 m"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 100 m.</strong></p><p>Hitung keliling lapangan (jarak 1 putaran) terlebih dahulu, lalu kalikan dengan 2 putaran:</p><div class="formula-box">Keliling (1 putaran) = 2 × (p + l) = 2 × (16 + 9) = 2 × 25 = 50 m<br>Jarak 2 putaran = 2 × 50 m = 100 m</div><ol><li>Panjang (p) = 16 m dan lebar (l) = 9 m.</li><li>Jarak 1 putaran mengelilingi lapangan = 2 × (16 + 9) = <strong>50 m</strong>.</li><li>Karena Dika berlari 2 putaran penuh: 2 × 50 m = <strong>100 m</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Baca soal hingga tuntas! Jangan langsung memilih 50 m karena 50 m baru jarak 1 putaran, sedangkan soal menanyakan 2 putaran."
        },
        {
          id: "b6-s3",
          soal: "Perhatikan ukuran dua kertas karton (Bangun A berbentuk persegi dan Bangun B berbentuk persegi panjang) pada gambar di atas. Selisih luas kedua kertas karton tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Dua Kertas Karton (Bangun A dan Bangun B)</text>
            <!-- Bangun A: Persegi s = 10 cm -->
            <rect x="85" y="48" width="96" height="96" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
            <line x1="133" y1="43" x2="133" y2="53" stroke="#B45309" stroke-width="2"/>
            <line x1="133" y1="139" x2="133" y2="149" stroke="#B45309" stroke-width="2"/>
            <line x1="80" y1="96" x2="90" y2="96" stroke="#B45309" stroke-width="2"/>
            <line x1="176" y1="96" x2="186" y2="96" stroke="#B45309" stroke-width="2"/>
            <text x="133" y="101" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#92400E">Bangun A</text>
            <text x="133" y="166" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">s = 10 cm</text>
            <!-- Bangun B: Persegi Panjang p = 14 cm, l = 8 cm -->
            <rect x="335" y="58" width="160" height="86" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <text x="415" y="106" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#14532D">Bangun B</text>
            <text x="415" y="166" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">p = 14 cm</text>
            <text x="534" y="106" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">l = 8 cm</text>
          </svg>`,
          gambarCaption: "Bangun A adalah persegi (s = 10 cm, luas = 100 cm²) dan Bangun B adalah persegi panjang (p = 14 cm, l = 8 cm, luas = 112 cm²), sehingga selisihnya 12 cm².",
          opsi: [
            "12 cm²",
            "16 cm²",
            "22 cm²",
            "24 cm²"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 12 cm².</strong></p><p>Hitung luas masing-masing bangun datar terlebih dahulu, lalu cari selisihnya:</p><div class="formula-box">Luas A = s × s = 10 × 10 = 100 cm²<br>Luas B = p × l = 14 × 8 = 112 cm²<br>Selisih = 112 cm² - 100 cm² = 12 cm²</div><ol><li>Luas persegi A = 10 × 10 = <strong>100 cm²</strong>.</li><li>Luas persegi panjang B = 14 × 8 = <strong>112 cm²</strong>.</li><li>Selisih luas keduanya: 112 - 100 = <strong>12 cm²</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'selisih' berarti mengurangkan hasil luas yang lebih besar dengan hasil luas yang lebih kecil."
        },
        {
          id: "b6-s4",
          soal: "Perhatikan susunan kubus satuan berukuran 1 cm³ yang membentuk bangun balok pada gambar di atas. Volume bangun balok tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Susunan Kubus Satuan (1 kubus = 1 cm³)</text>
            <!-- Sisi Atas (5 x 2) -->
            <polygon points="210,72 242,48 382,48 350,72" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/>
            <line x1="226" y1="60" x2="366" y2="60" stroke="#B45309" stroke-width="1.2"/>
            <line x1="238" y1="72" x2="270" y2="48" stroke="#B45309" stroke-width="1.2"/>
            <line x1="266" y1="72" x2="298" y2="48" stroke="#B45309" stroke-width="1.2"/>
            <line x1="294" y1="72" x2="326" y2="48" stroke="#B45309" stroke-width="1.2"/>
            <line x1="322" y1="72" x2="354" y2="48" stroke="#B45309" stroke-width="1.2"/>
            <!-- Sisi Kanan (2 x 3) -->
            <polygon points="350,72 382,48 382,132 350,156" fill="#F59E0B" stroke="#B45309" stroke-width="1.8"/>
            <line x1="366" y1="60" x2="366" y2="144" stroke="#B45309" stroke-width="1.2"/>
            <line x1="350" y1="100" x2="382" y2="76" stroke="#B45309" stroke-width="1.2"/>
            <line x1="350" y1="128" x2="382" y2="104" stroke="#B45309" stroke-width="1.2"/>
            <!-- Sisi Depan (5 x 3) -->
            <rect x="210" y="72" width="140" height="84" fill="#FBBF24" stroke="#B45309" stroke-width="1.8"/>
            <line x1="238" y1="72" x2="238" y2="156" stroke="#B45309" stroke-width="1.2"/>
            <line x1="266" y1="72" x2="266" y2="156" stroke="#B45309" stroke-width="1.2"/>
            <line x1="294" y1="72" x2="294" y2="156" stroke="#B45309" stroke-width="1.2"/>
            <line x1="322" y1="72" x2="322" y2="156" stroke="#B45309" stroke-width="1.2"/>
            <line x1="210" y1="100" x2="350" y2="100" stroke="#B45309" stroke-width="1.2"/>
            <line x1="210" y1="128" x2="350" y2="128" stroke="#B45309" stroke-width="1.2"/>
          </svg>`,
          gambarCaption: "Balok tersusun atas 5 kubus ke samping (panjang), 2 kubus ke belakang (lebar), dan 3 kubus ke atas (tinggi), sehingga volumenya 5 × 2 × 3 = 30 cm³.",
          opsi: [
            "25 cm³",
            "28 cm³",
            "36 cm³",
            "30 cm³"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 30 cm³.</strong></p><p>Hitung banyaknya kubus satuan pada setiap sisi balok (panjang, lebar, dan tinggi):</p><div class="formula-box">Volume = panjang × lebar × tinggi<br>Volume = 5 × 2 × 3 = 30 kubus satuan = 30 cm³</div><ol><li>Panjang (ke samping) = <strong>5</strong> kubus.</li><li>Lebar (ke belakang) = <strong>2</strong> kubus.</li><li>Tinggi (ke atas) = <strong>3</strong> kubus.</li><li>Kalikan ketiganya: 5 × 2 × 3 = <strong>30 cm³</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Volume balok dari kubus satuan dihitung cepat dengan rumus p × l × t, dan satuannya memakai pangkat tiga (cm³)."
        },
        {
          id: "b6-s5",
          soal: "Sebuah galon air minum berisi 5.750 mL air bersih. Volume air dalam galon tersebut jika dinyatakan dalam satuan liter (L) dan mililiter (mL) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "5 L 75 mL",
            "5 L 750 mL",
            "57 L 50 mL",
            "50 L 750 mL"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 5 L 750 mL.</strong></p><p>Uraikan 5.750 mL menjadi bagian ribuan (kelipatan 1.000 mL) dan sisanya:</p><div class="formula-box">1.000 mL = 1 L<br>5.750 mL = 5.000 mL + 750 mL = 5 L 750 mL</div><ol><li>Pisahkan bagian ribuan: 5.000 mL = 5.000 ÷ 1.000 = <strong>5 L</strong>.</li><li>Sisanya tetap dalam mililiter, yaitu <strong>750 mL</strong>.</li><li>Jadi 5.750 mL setara dengan <strong>5 L 750 mL</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap 1.000 mL sama dengan 1 Liter, sehingga angka ribuan pada satuan mL langsung menunjukkan jumlah liternya."
        },
        {
          id: "b6-s6",
          soal: "Ibu membuat 4 liter es teh manis di dalam teko besar. Es teh tersebut dituangkan ke dalam 6 gelas masing-masing berisi 250 mL, lalu sisanya dimasukkan ke dalam sebuah botol besar. Volume es teh yang dimasukkan ke dalam botol besar adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "1.500 mL",
            "2.000 mL",
            "2.500 mL",
            "3.500 mL"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2.500 mL.</strong></p><p>Samakan satuan es teh ke mililiter (mL) terlebih dahulu, lalu kurangkan dengan total es teh yang dituang ke 6 gelas:</p><div class="formula-box">Total es teh = 4 L = 4 × 1.000 = 4.000 mL<br>Dituang ke gelas = 6 × 250 mL = 1.500 mL<br>Sisa (botol besar) = 4.000 mL - 1.500 mL = 2.500 mL</div><ol><li>Ubah volume awal ke mL: 4 L = <strong>4.000 mL</strong>.</li><li>Hitung total isi 6 gelas: 6 × 250 mL = <strong>1.500 mL</strong>.</li><li>Kurangkan untuk mencari sisa di botol besar: 4.000 mL - 1.500 mL = <strong>2.500 mL</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Selalu samakan satuan liter (L) ke mililiter (mL) terlebih dahulu sebelum mengurangkannya dengan isi gelas."
        }
      ],
    },

    // =====================================================================
    // BAB 7 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-7",
      nomor: 7,
      judul: "Bangun Datar dan Hubungan Antar Garis",

      materi: [
  {
    judul: "Subbab 1: Mengenal Segi Banyak Beraturan dan Tidak Beraturan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="150" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Segi Banyak Beraturan</text>
      <text x="450" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#B45309">Segi Banyak Tidak Beraturan</text>

      <!-- Garis Pemisah Tengah -->
      <line x1="300" y1="18" x2="300" y2="172" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- KIRI: BERATURAN -->
      <!-- Segitiga Sama Sisi -->
      <polygon points="75,55 47,104 103,104" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="75" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1E3A8A">Segitiga</text>
      <text x="75" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Sama Sisi</text>

      <!-- Persegi -->
      <rect x="128" y="56" width="48" height="48" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="152" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1E3A8A">Persegi</text>
      <text x="152" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">(Segiempat)</text>

      <!-- Segilima Beraturan -->
      <polygon points="235,52 263,72 252,104 218,104 207,72" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="235" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1E3A8A">Segilima</text>
      <text x="235" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Beraturan</text>

      <!-- KANAN: TIDAK BERATURAN -->
      <!-- Persegi Panjang -->
      <rect x="322" y="64" width="66" height="40" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="355" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#92400E">Persegi</text>
      <text x="355" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Panjang</text>

      <!-- Segitiga Siku-Siku -->
      <polygon points="415,104 468,104 415,56" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="440" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#92400E">Segitiga</text>
      <text x="440" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Siku-Siku</text>

      <!-- Trapesium -->
      <polygon points="494,104 568,104 554,60 508,60" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="531" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#92400E">Trapesium</text>
      <text x="531" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">(Segiempat)</text>

      <text x="300" y="172" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">Lingkaran dan oval BUKAN segi banyak karena dibatasi oleh garis lengkung.</text>
    </svg>`,
    gambarCaption: "Perbedaan bangun segi banyak beraturan (semua sisi dan sudut sama) dengan segi banyak tidak beraturan.",
    isi: `
      <p><strong>Segi banyak</strong> adalah bangun datar tertutup yang seluruh sisinya dibatasi oleh <strong>garis lurus</strong> (minimal 3 sisi). Jika suatu bangun memiliki garis lengkung (seperti lingkaran, oval, atau bulan sabit) atau terbuka, maka bangun tersebut <strong>bukan segi banyak</strong>.</p>
      <table>
        <tr><th>Jenis Segi Banyak</th><th>Ciri Utama</th><th>Contoh</th></tr>
        <tr>
          <td><strong>Segi Banyak Beraturan</strong></td>
          <td><strong>Semua sisi</strong> sama panjang dan <strong>semua sudut</strong> sama besar.</td>
          <td>Segitiga sama sisi, persegi, segilima beraturan, segienam beraturan.</td>
        </tr>
        <tr>
          <td><strong>Segi Banyak Tidak Beraturan</strong></td>
          <td>Panjang sisi tidak semua sama atau besar sudutnya tidak semua sama.</td>
          <td>Persegi panjang, segitiga siku-siku, segitiga sama kaki, trapesium, layang-layang.</td>
        </tr>
      </table>
      <div class="formula-box">Syarat Segi Banyak Beraturan = Sisi SAMA PANJANG + Sudut SAMA BESAR</div>
    `,
    catatan: "Jebakan umum: Belah ketupat semua sisinya sama panjang, tetapi sudutnya tidak sama besar. Jadi belah ketupat adalah segi banyak TIDAK beraturan!"
  },
  {
    judul: "Subbab 2: Jenis dan Ciri-Ciri Segitiga",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Jenis Segitiga Berdasarkan Panjang Sisinya</text>

      <!-- Segitiga Sama Sisi -->
      <polygon points="105,46 60,124 150,124" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <!-- Tanda sama panjang -->
      <line x1="77" y1="82" x2="88" y2="88" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="133" y1="82" x2="122" y2="88" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="105" y1="118" x2="105" y2="130" stroke="#1D4ED8" stroke-width="2"/>
      <text x="105" y="148" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">Segitiga Sama Sisi</text>
      <text x="105" y="164" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">3 sisi sama panjang</text>

      <!-- Segitiga Sama Kaki -->
      <polygon points="300,44 265,124 335,124" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
      <!-- Tanda 2 sisi sama panjang -->
      <line x1="276" y1="82" x2="288" y2="86" stroke="#15803D" stroke-width="2"/>
      <line x1="324" y1="82" x2="312" y2="86" stroke="#15803D" stroke-width="2"/>
      <text x="300" y="148" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Segitiga Sama Kaki</text>
      <text x="300" y="164" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">2 sisi sama panjang</text>

      <!-- Segitiga Sembarang -->
      <polygon points="445,124 550,124 475,52" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <text x="495" y="148" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#B45309">Segitiga Sembarang</text>
      <text x="495" y="164" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">3 sisi berbeda panjang</text>
    </svg>`,
    gambarCaption: "Tanda strip kecil pada sisi segitiga menunjukkan sisi-sisi yang memiliki panjang sama.",
    isi: `
      <p><strong>Segitiga</strong> adalah bangun datar yang memiliki <strong>3 sisi</strong> dan <strong>3 titik sudut</strong>. Jenis segitiga dapat dibedakan berdasarkan panjang sisinya maupun besar sudutnya.</p>
      <table>
        <tr><th>Pengelompokan</th><th>Nama Segitiga</th><th>Ciri Utama</th></tr>
        <tr>
          <td rowspan="3"><strong>Berdasarkan Panjang Sisi</strong></td>
          <td><strong>Sama Sisi</strong></td>
          <td>Ketiga sisinya sama panjang dan ketiga sudutnya sama besar (masing-masing 60°).</td>
        </tr>
        <tr>
          <td><strong>Sama Kaki</strong></td>
          <td>Memiliki 2 sisi sama panjang (kaki) dan 2 sudut alas sama besar.</td>
        </tr>
        <tr>
          <td><strong>Sembarang</strong></td>
          <td>Ketiga sisi memiliki panjang yang berbeda dan ketiga sudutnya berbeda.</td>
        </tr>
        <tr>
          <td rowspan="3"><strong>Berdasarkan Besar Sudut</strong></td>
          <td><strong>Segitiga Lancip</strong></td>
          <td>Ketiga sudutnya berupa sudut lancip (&lt; 90°).</td>
        </tr>
        <tr>
          <td><strong>Segitiga Siku-Siku</strong></td>
          <td>Salah satu sudutnya berupa sudut siku-siku (tepat 90°).</td>
        </tr>
        <tr>
          <td><strong>Segitiga Tumpul</strong></td>
          <td>Salah satu sudutnya berupa sudut tumpul (&gt; 90°).</td>
        </tr>
      </table>
    `,
    catatan: "Jumlah ketiga sudut dalam setiap segitiga selalu tepat 180°, apa pun bentuk segitiganya!"
  },
  {
    judul: "Subbab 3: Jenis dan Ciri-Ciri Segiempat",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="225" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Enam Bentuk Bangun Datar Segiempat</text>

      <!-- BARIS 1 -->
      <!-- Persegi -->
      <rect x="85" y="42" width="50" height="50" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="110" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">Persegi</text>

      <!-- Persegi Panjang -->
      <rect x="260" y="46" width="80" height="44" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <text x="300" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#14532D">Persegi Panjang</text>

      <!-- Jajargenjang -->
      <polygon points="452,90 468,46 534,46 518,90" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="493" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#92400E">Jajargenjang</text>

      <!-- BARIS 2 -->
      <!-- Trapesium -->
      <polygon points="70,186 150,186 134,140 86,140" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
      <text x="110" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9D174D">Trapesium</text>

      <!-- Belah Ketupat -->
      <polygon points="300,136 336,163 300,190 264,163" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
      <text x="300" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#5B21B6">Belah Ketupat</text>

      <!-- Layang-Layang -->
      <polygon points="493,134 522,155 493,192 464,155" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      <text x="493" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0369A1">Layang-Layang</text>
    </svg>`,
    gambarCaption: "Keenam bangun di atas termasuk segiempat karena masing-masing memiliki 4 sisi dan 4 sudut.",
    isi: `
      <p><strong>Segiempat</strong> adalah bangun datar yang memiliki <strong>4 sisi</strong> dan <strong>4 sudut</strong>. Perhatikan perbedaan ciri masing-masing bangun berikut:</p>
      <table>
        <tr><th>Nama Bangun</th><th>Ciri Sisi</th><th>Ciri Sudut</th></tr>
        <tr>
          <td><strong>Persegi</strong></td>
          <td>4 sisi sama panjang, sisi berhadapan sejajar.</td>
          <td>4 sudut siku-siku (90°).</td>
        </tr>
        <tr>
          <td><strong>Persegi Panjang</strong></td>
          <td>2 pasang sisi berhadapan sejajar dan sama panjang.</td>
          <td>4 sudut siku-siku (90°).</td>
        </tr>
        <tr>
          <td><strong>Jajargenjang</strong></td>
          <td>2 pasang sisi berhadapan sejajar dan sama panjang.</td>
          <td>Sudut berhadapan sama besar (2 lancip, 2 tumpul).</td>
        </tr>
        <tr>
          <td><strong>Trapesium</strong></td>
          <td>Memiliki tepat <strong>1 pasang</strong> sisi sejajar.</td>
          <td>Sudut bervariasi (bisa siku-siku atau sama kaki).</td>
        </tr>
        <tr>
          <td><strong>Belah Ketupat</strong></td>
          <td>4 sisi sama panjang, sisi berhadapan sejajar.</td>
          <td>Sudut berhadapan sama besar (bukan 90°).</td>
        </tr>
        <tr>
          <td><strong>Layang-Layang</strong></td>
          <td>2 pasang sisi <strong>berdekatan</strong> sama panjang.</td>
          <td>1 pasang sudut berhadapan sama besar.</td>
        </tr>
      </table>
    `,
    catatan: "Fakta unik: Semua persegi memiliki sifat persegi panjang (4 sudut siku-siku & sisi berhadapan sejajar), tetapi tidak semua persegi panjang adalah persegi!"
  },
  {
    judul: "Subbab 4: Hubungan Antar Garis (Sejajar, Berpotongan, dan Tegak Lurus)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Tiga Macam Hubungan Antar Dua Garis</text>

      <!-- Kotak 1: Sejajar -->
      <rect x="25" y="38" width="170" height="122" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <line x1="50" y1="74" x2="170" y2="74" stroke="#2563EB" stroke-width="3"/>
      <line x1="50" y1="104" x2="170" y2="104" stroke="#2563EB" stroke-width="3"/>
      <text x="110" y="132" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">Garis Sejajar (//)</text>
      <text x="110" y="149" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Tidak pernah bertemu</text>

      <!-- Kotak 2: Berpotongan -->
      <rect x="215" y="38" width="170" height="122" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <line x1="245" y1="62" x2="355" y2="112" stroke="#D97706" stroke-width="3"/>
      <line x1="245" y1="112" x2="355" y2="62" stroke="#D97706" stroke-width="3"/>
      <circle cx="300" cy="87" r="4.5" fill="#DC2626"/>
      <text x="300" y="132" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#B45309">Garis Berpotongan</text>
      <text x="300" y="149" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Bertemu di 1 titik potong</text>

      <!-- Kotak 3: Tegak Lurus -->
      <rect x="405" y="38" width="170" height="122" rx="10" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.5"/>
      <line x1="440" y1="88" x2="540" y2="88" stroke="#16A34A" stroke-width="3"/>
      <line x1="490" y1="54" x2="490" y2="114" stroke="#16A34A" stroke-width="3"/>
      <!-- Tanda Siku-Siku -->
      <polyline points="490,74 504,74 504,88" fill="none" stroke="#DC2626" stroke-width="2"/>
      <text x="490" y="132" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Tegak Lurus (⊥)</text>
      <text x="490" y="149" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Berpotongan membentuk 90°</text>
    </svg>`,
    gambarCaption: "Dua garis pada satu bidang datar bisa saling sejajar, berpotongan biasa, atau berpotongan tegak lurus.",
    isi: `
      <p>Dua garis yang terletak pada satu bidang datar memiliki beberapa kemungkinan hubungan:</p>
      <ul>
        <li><strong>Garis Sejajar (simbol //):</strong> Dua garis yang jaraknya selalu sama dan <strong>tidak akan pernah berpotongan</strong> walaupun diperpanjang terus-menerus.<br><em>Contoh nyata:</em> Rel kereta api, garis zebra cross, sisi atas dan bawah papan tulis.</li>
        <li><strong>Garis Berpotongan:</strong> Dua garis yang saling bertemu atau menyilang di <strong>satu titik potong</strong>.<br><em>Contoh nyata:</em> Huruf X, bilah gunting yang terbuka, persimpangan jalan.</li>
        <li><strong>Garis Tegak Lurus (simbol ⊥):</strong> Dua garis yang berpotongan dan membentuk <strong>sudut siku-siku (90°)</strong>.<br><em>Contoh nyata:</em> Pertemuan dinding dan lantai, pojok jendela atau buku tulis, tanda tambah (+).</li>
      </ul>
      <div class="formula-box">Tips Cek Bangun Datar:<br>Pada persegi dan persegi panjang, sisi berhadapan saling <strong>sejajar</strong>, sedangkan sisi yang bertemu di pojok saling <strong>tegak lurus</strong>!</div>
    `,
    catatan: "Garis tegak lurus adalah bentuk khusus dari garis berpotongan yang sudut pertemuannya tepat 90° (siku-siku)."
  },
  {
    judul: "Subbab 5: Komposisi dan Dekomposisi Bangun Datar",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="150" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Komposisi (Menyusun)</text>
      <text x="450" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Dekomposisi (Mengurai)</text>

      <!-- Garis Pemisah -->
      <line x1="300" y1="18" x2="300" y2="172" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- KIRI: KOMPOSISI (2 segitiga -> 1 persegi panjang) -->
      <polygon points="35,54 35,126 105,126" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <polygon points="48,48 118,48 118,120" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>

      <!-- Panah -->
      <line x1="132" y1="88" x2="162" y2="88" stroke="#334155" stroke-width="2.5"/>
      <polygon points="168,88 158,82 158,94" fill="#334155"/>

      <!-- Hasil Persegi Panjang -->
      <polygon points="182,52 182,124 262,124" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
      <polygon points="182,52 262,52 262,124" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <text x="150" y="156" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">2 segitiga disusun → persegi panjang</text>

      <!-- KANAN: DEKOMPOSISI (1 trapesium -> 1 persegi + 2 segitiga) -->
      <polygon points="322,124 414,124 394,58 342,58" fill="#86EFAC" stroke="#15803D" stroke-width="2"/>
      <line x1="342" y1="58" x2="342" y2="124" stroke="#15803D" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="394" y1="58" x2="394" y2="124" stroke="#15803D" stroke-width="1.5" stroke-dasharray="4,3"/>

      <!-- Panah -->
      <line x1="422" y1="88" x2="450" y2="88" stroke="#334155" stroke-width="2.5"/>
      <polygon points="456,88 446,82 446,94" fill="#334155"/>

      <!-- Hasil Uraian -->
      <polygon points="464,124 484,124 484,58" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
      <rect x="492" y="58" width="52" height="66" fill="#86EFAC" stroke="#15803D" stroke-width="1.5"/>
      <polygon points="552,58 552,124 572,124" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
      <text x="450" y="156" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">1 trapesium diurai → 1 segiempat + 2 segitiga</text>
    </svg>`,
    gambarCaption: "Bangun datar dapat digabungkan menjadi bentuk baru (komposisi) atau dipecah menjadi bangun lebih kecil (dekomposisi).",
    isi: `
      <p>Sama seperti permainan <strong>tangram</strong> atau puzzle, berbagai bangun datar dapat disusun ulang atau dipecah menjadi bangun datar lainnya.</p>
      <ul>
        <li><strong>Komposisi (Menyusun):</strong> Menggabungkan dua atau lebih bangun datar kecil untuk membentuk bangun datar baru.<br><em>Contoh:</em> 2 segitiga siku-siku sama besar disusun menjadi 1 persegi panjang, atau 2 persegi sama besar disusun menjadi 1 persegi panjang.</li>
        <li><strong>Dekomposisi (Mengurai):</strong> Memecah satu bangun datar menjadi beberapa bangun datar yang lebih sederhana.<br><em>Contoh:</em> 1 trapesium dapat diurai menjadi 1 persegi panjang dan 2 segitiga, atau 1 layang-layang diurai menjadi 2 segitiga sama kaki.</li>
      </ul>
      <div class="formula-box">Prinsip Penting: Meskipun suatu bangun datar dipotong dan disusun ulang dengan cara berbeda, <strong>LUAS keseluruhannya tetap sama</strong>!</div>
    `,
    catatan: "Satu bangun datar bisa diurai dengan lebih dari satu cara! Misalnya, persegi panjang bisa diurai menjadi 2 persegi, atau menjadi 2 segitiga siku-siku."
  }
],
      latihan: [
        {
          id: "b7-l1",
          soal: "Perhatikan empat gambar bangun datar di atas. Bangun yang termasuk segi banyak beraturan ditunjukkan oleh nomor ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Empat Bangun Datar</text>
            <!-- (1) Segilima Beraturan -->
            <rect x="20" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <polygon points="84,50 116,73 104,110 64,110 52,73" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
            <text x="84" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(1)</text>
            <!-- (2) Belah Ketupat -->
            <rect x="164" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <polygon points="228,50 272,82 228,114 184,82" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
            <text x="228" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(2)</text>
            <!-- (3) Persegi Panjang -->
            <rect x="308" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <rect x="330" y="60" width="84" height="46" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
            <text x="372" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(3)</text>
            <!-- (4) Lingkaran -->
            <rect x="452" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <circle cx="516" cy="82" r="30" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.2"/>
            <text x="516" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(4)</text>
          </svg>`,
          gambarCaption: "Bangun (1) adalah segilima beraturan, (2) belah ketupat, (3) persegi panjang, dan (4) lingkaran (bukan segi banyak).",
          opsi: [
            "(1)",
            "(2)",
            "(3)",
            "(4)"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. (1).</strong></p><p>Periksa syarat segi banyak beraturan pada masing-masing gambar:</p><div class="formula-box">Segi Banyak Beraturan = Semua sisi sama panjang + Semua sudut sama besar</div><ol><li>Gambar <strong>(1)</strong> adalah segilima beraturan: seluruh 5 sisinya sama panjang dan seluruh sudutnya sama besar.</li><li>Gambar (2) adalah belah ketupat: sudutnya tidak sama besar (segi banyak tidak beraturan).</li><li>Gambar (3) adalah persegi panjang: panjang sisinya tidak semua sama (segi banyak tidak beraturan).</li><li>Gambar (4) adalah lingkaran: dibatasi garis lengkung sehingga bukan segi banyak.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Segi banyak beraturan harus memenuhi dua syarat sekaligus: semua sisi sama panjang DAN semua sudut sama besar."
        },
        {
          id: "b7-l2",
          soal: "Belah ketupat memiliki empat sisi yang sama panjang, tetapi tetap dikelompokkan sebagai segi banyak tidak beraturan. Alasan yang tepat untuk pernyataan tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Belah ketupat dibatasi oleh garis lengkung",
            "Belah ketupat hanya memiliki dua sisi yang sejajar",
            "Keempat sudut belah ketupat tidak sama besar",
            "Belah ketupat merupakan bangun datar yang terbuka"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Keempat sudut belah ketupat tidak sama besar.</strong></p><p>Bandingkan ciri belah ketupat dengan syarat segi banyak beraturan:</p><div class="formula-box">Belah ketupat: 4 sisi sama panjang, tetapi memiliki 2 sudut lancip dan 2 sudut tumpul</div><ol><li>Meskipun keempat sisinya sama panjang, besar keempat sudut belah ketupat tidak sama (hanya sudut berhadapan yang sama besar).</li><li>Karena syarat 'semua sudut sama besar' tidak terpenuhi, belah ketupat termasuk <strong>segi banyak tidak beraturan</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hati-hati pada jebakan belah ketupat dan persegi panjang! Keduanya hanya memenuhi satu syarat saja, sehingga bukan segi banyak beraturan."
        },
        {
          id: "b7-l3",
          soal: "Perhatikan tanda strip sama panjang pada sisi bangun segitiga PQR di atas. Berdasarkan panjang sisinya, segitiga PQR termasuk jenis ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Bangun Segitiga PQR</text>
            <polygon points="300,44 235,142 365,142" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <!-- Tanda 2 sisi sama panjang -->
            <line x1="258" y1="88" x2="274" y2="96" stroke="#15803D" stroke-width="2.5"/>
            <line x1="342" y1="88" x2="326" y2="96" stroke="#15803D" stroke-width="2.5"/>
            <text x="300" y="38" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">R</text>
            <text x="220" y="152" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">P</text>
            <text x="380" y="152" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Q</text>
          </svg>`,
          gambarCaption: "Segitiga PQR memiliki tanda strip sama panjang pada sisi PR dan QR, yang menunjukkan ciri segitiga sama kaki.",
          opsi: [
            "Segitiga sama sisi",
            "Segitiga sama kaki",
            "Segitiga sembarang",
            "Segitiga siku-siku"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. Segitiga sama kaki.</strong></p><p>Amati tanda strip pada sisi-sisi segitiga PQR:</p><div class="formula-box">2 sisi sama panjang (PR = QR) → Segitiga Sama Kaki</div><ol><li>Tanda strip kecil hanya terdapat pada dua sisi (sisi PR dan sisi QR).</li><li>Sisi alas PQ tidak memiliki tanda strip, artinya panjangnya berbeda dari kedua sisi kakinya.</li><li>Segitiga yang memiliki tepat dua sisi sama panjang disebut <strong>segitiga sama kaki</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jumlah tanda strip sama panjang pada sisi segitiga langsung menunjukkan jenisnya: 3 strip = sama sisi, 2 strip = sama kaki, tanpa strip = sembarang."
        },
        {
          id: "b7-l4",
          soal: "Sebuah penggaris kayu berbentuk segitiga memiliki salah satu sudut yang besarnya tepat 90° dan dua sudut lainnya berupa sudut lancip. Berdasarkan besar sudutnya, penggaris tersebut berbentuk ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Segitiga lancip",
            "Segitiga tumpul",
            "Segitiga sama sisi",
            "Segitiga siku-siku"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. Segitiga siku-siku.</strong></p><p>Cocokkan besar sudut yang diketahui dengan jenis segitiga berdasarkan sudutnya:</p><div class="formula-box">Salah satu sudut tepat 90° (siku-siku) → Segitiga Siku-Siku</div><ol><li>Segitiga lancip memiliki ketiga sudut kurang dari 90°.</li><li>Segitiga tumpul memiliki satu sudut lebih dari 90°.</li><li>Karena salah satu sudutnya tepat <strong>90°</strong>, maka jenisnya adalah <strong>segitiga siku-siku</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Jika menemukan sudut tepat 90° pada segitiga, langsung pilih 'segitiga siku-siku'."
        },
        {
          id: "b7-l5",
          soal: "Dina merangkai tiga potongan sedotan dengan panjang 7 cm, 9 cm, dan 12 cm menjadi sebuah bangun segitiga. Jenis segitiga yang terbentuk berdasarkan panjang sisinya adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Segitiga sembarang",
            "Segitiga sama kaki",
            "Segitiga sama sisi",
            "Segitiga tumpul"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Segitiga sembarang.</strong></p><p>Perhatikan ukuran panjang ketiga sisi segitiga tersebut:</p><div class="formula-box">7 cm ≠ 9 cm ≠ 12 cm (ketiga sisi berbeda panjang) → Segitiga Sembarang</div><ol><li>Tidak ada satu pun sisi yang memiliki panjang yang sama.</li><li>Segitiga yang ketiga sisinya berbeda panjang disebut <strong>segitiga sembarang</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Segitiga sembarang memiliki tiga sisi dengan panjang yang semuanya berbeda dan ketiga sudutnya juga berbeda."
        },
        {
          id: "b7-l6",
          soal: "Suatu bangun datar segiempat memiliki ciri utama yaitu mempunyai tepat 1 pasang sisi yang saling sejajar. Nama bangun datar yang dimaksud adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Jajargenjang",
            "Layang-layang",
            "Trapesium",
            "Belah ketupat"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Trapesium.</strong></p><p>Bandingkan jumlah pasangan sisi sejajar pada berbagai bangun segiempat:</p><div class="formula-box">Tepat 1 pasang sisi sejajar → Trapesium</div><ol><li>Jajargenjang dan belah ketupat memiliki <strong>2 pasang</strong> sisi sejajar.</li><li>Layang-layang tidak memiliki pasangan sisi sejajar.</li><li><strong>Trapesium</strong> adalah satu-satunya segiempat yang memiliki tepat <strong>1 pasang</strong> sisi sejajar.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata kunci 'tepat 1 pasang sisi sejajar' pada bangun segiempat selalu merujuk pada Trapesium."
        },
        {
          id: "b7-l7",
          soal: "Persegi panjang dan jajargenjang sama-sama memiliki dua pasang sisi berhadapan yang sejajar dan sama panjang. Perbedaan utama antara kedua bangun datar tersebut terletak pada ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Banyaknya sisi dan titik sudut",
            "Besar keempat sudutnya",
            "Jumlah pasangan sisi yang sejajar",
            "Bentuk sisi yang melengkung"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. Besar keempat sudutnya.</strong></p><p>Bandingkan sifat sudut pada persegi panjang dan jajargenjang:</p><div class="formula-box">Persegi panjang: 4 sudut siku-siku (90°)<br>Jajargenjang: 2 sudut lancip dan 2 sudut tumpul</div><ol><li>Keduanya sama-sama memiliki 4 sisi, 4 titik sudut, dan 2 pasang sisi berhadapan yang sejajar.</li><li>Perbedaannya adalah keempat sudut persegi panjang semuanya siku-siku (90°), sedangkan sudut jajargenjang tidak siku-siku (hanya sudut berhadapan yang sama besar).</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Bayangkan jajargenjang sebagai persegi panjang yang didorong miring sehingga keempat sudutnya tidak lagi 90°."
        },
        {
          id: "b7-l8",
          soal: "Perhatikan ciri-ciri bangun segiempat berikut: (1) memiliki 2 pasang sisi berdekatan yang sama panjang, (2) memiliki 1 pasang sudut berhadapan yang sama besar. Bangun datar yang memiliki ciri-ciri tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Persegi",
            "Trapesium",
            "Belah ketupat",
            "Layang-layang"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. Layang-layang.</strong></p><p>Cocokkan ciri sisi berdekatan dan sudut berhadapan tersebut:</p><div class="formula-box">2 pasang sisi berdekatan sama panjang + 1 pasang sudut berhadapan sama besar → Layang-layang</div><ol><li>Pada <strong>layang-layang</strong>, dua sisi atas sama panjang dan dua sisi bawah sama panjang (sisi yang berdekatan).</li><li>Sepasang sudut kiri dan kanan yang berhadapan juga sama besar.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Frasa '2 pasang sisi BERDEKATAN sama panjang' adalah ciri khas utama dari Layang-layang."
        },
        {
          id: "b7-l9",
          soal: "Perhatikan gambar susunan garis p, q, dan r di atas. Hubungan yang tepat antara garis p dan garis r adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Hubungan Garis p, q, dan r</text>
            <!-- Garis p (mendatar atas) -->
            <line x1="120" y1="68" x2="480" y2="68" stroke="#2563EB" stroke-width="3"/>
            <text x="496" y="73" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">p</text>
            <!-- Garis q (mendatar bawah, sejajar p) -->
            <line x1="120" y1="126" x2="480" y2="126" stroke="#2563EB" stroke-width="3"/>
            <text x="496" y="131" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">q</text>
            <!-- Garis r (tegak lurus p dan q) -->
            <line x1="270" y1="38" x2="270" y2="156" stroke="#16A34A" stroke-width="3"/>
            <text x="270" y="169" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#15803D">r</text>
            <!-- Tanda Siku-Siku di perpotongan p dan r -->
            <polyline points="270,54 284,54 284,68" fill="none" stroke="#DC2626" stroke-width="2"/>
          </svg>`,
          gambarCaption: "Garis p dan q saling sejajar, sedangkan garis r memotong garis p dengan tanda sudut siku-siku (90°) sehingga p dan r saling tegak lurus.",
          opsi: [
            "Saling tegak lurus (⊥)",
            "Saling sejajar (//)",
            "Tidak pernah bertemu",
            "Saling berimpit"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Saling tegak lurus (⊥).</strong></p><p>Perhatikan titik pertemuan antara garis p dan garis r pada gambar:</p><div class="formula-box">Garis p dan garis r berpotongan membentuk sudut 90° → p ⊥ r (Tegak Lurus)</div><ol><li>Garis p mendatar dan garis r tegak saling bertemu di satu titik potong.</li><li>Terdapat tanda kotak siku-siku di titik potongnya yang menandakan besar sudut 90°.</li><li>Dua garis yang berpotongan membentuk sudut 90° disebut saling <strong>tegak lurus (⊥)</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Tanda kotak kecil di pertemuan dua garis selalu menandakan sudut siku-siku (90°) atau hubungan saling tegak lurus (⊥)."
        },
        {
          id: "b7-l10",
          soal: "Benda atau situasi dalam kehidupan sehari-hari berikut yang menunjukkan contoh garis saling sejajar (//) adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Bilah gunting yang sedang dibuka",
            "Pertemuan dinding dan lantai rumah",
            "Dua batang rel kereta api yang lurus",
            "Tanda tambah (+) pada papan tulis"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Dua batang rel kereta api yang lurus.</strong></p><p>Ingat syarat garis sejajar: jaraknya selalu sama dan tidak akan pernah berpotongan meski diperpanjang:</p><div class="formula-box">Rel kereta api → Jarak selalu tetap dan tidak pernah bertemu (Sejajar //)</div><ol><li>Bilah gunting yang terbuka menunjukkan garis berpotongan biasa.</li><li>Pertemuan dinding dengan lantai serta tanda tambah (+) membentuk sudut 90° (tegak lurus).</li><li><strong>Rel kereta api</strong> selalu memiliki jarak yang tetap di sepanjang lintasan sehingga merupakan contoh <strong>garis sejajar</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Contoh paling terkenal dari garis sejajar adalah rel kereta api, garis zebra cross, dan sisi berhadapan pada papan tulis."
        },
        {
          id: "b7-l11",
          soal: "Perhatikan bangun trapesium yang diurai sepanjang garis putus-putus pada gambar di atas. Hasil dekomposisi bangun datar tersebut terdiri atas ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Dekomposisi Bangun Datar</text>
            <!-- Trapesium -->
            <polygon points="165,136 435,136 375,52 225,52" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.5"/>
            <!-- Garis putus-putus pemotong -->
            <line x1="225" y1="52" x2="225" y2="136" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="6,4"/>
            <line x1="375" y1="52" x2="375" y2="136" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="6,4"/>
            <!-- Tanda Siku-Siku -->
            <polyline points="225,124 237,124 237,136" fill="none" stroke="#1E3A8A" stroke-width="1.6"/>
            <polyline points="375,124 363,124 363,136" fill="none" stroke="#1E3A8A" stroke-width="1.6"/>
          </svg>`,
          gambarCaption: "Trapesium dipotong oleh dua garis vertikal putus-putus menjadi 1 persegi panjang di bagian tengah dan 2 segitiga siku-siku di sisi kiri serta kanan.",
          opsi: [
            "1 persegi panjang dan 1 segitiga",
            "1 persegi panjang dan 2 segitiga siku-siku",
            "2 persegi panjang dan 1 segitiga",
            "3 buah segitiga sama sisi"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 1 persegi panjang dan 2 segitiga siku-siku.</strong></p><p>Amati bagian-bagian bangun yang terbentuk akibat dua garis putus-putus vertikal:</p><div class="formula-box">1 Trapesium = 1 Persegi Panjang (tengah) + 2 Segitiga Siku-Siku (kiri &amp; kanan)</div><ol><li>Bagian tengah memiliki 4 sudut siku-siku dengan panjang lebih besar daripada lebarnya, yaitu <strong>1 persegi panjang</strong>.</li><li>Bagian tepi kiri dan tepi kanan masing-masing berbentuk segitiga yang memiliki sudut siku-siku, yaitu <strong>2 segitiga siku-siku</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Dekomposisi berarti memecah satu bangun datar besar menjadi beberapa bangun datar sederhana."
        },
        {
          id: "b7-l12",
          soal: "Rina memiliki selembar kertas origami berbentuk persegi dengan luas 64 cm². Kertas tersebut dipotong diagonal menjadi 2 segitiga sama besar, lalu disusun ulang tanpa tumpang tindih menjadi sebuah jajargenjang. Luas bangun jajargenjang yang terbentuk adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "32 cm²",
            "48 cm²",
            "128 cm²",
            "64 cm²"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 64 cm².</strong></p><p>Gunakan prinsip kekekalan luas pada komposisi dan dekomposisi bangun datar:</p><div class="formula-box">Luas bangun hasil susunan ulang = Luas bangun semula = 64 cm²</div><ol><li>Kertas persegi seluas 64 cm² dipotong menjadi dua bagian tanpa ada bagian yang dibuang.</li><li>Kedua potongan disusun kembali tanpa saling menumpuk menjadi bentuk baru.</li><li>Meskipun bentuknya berubah menjadi jajargenjang, <strong>luas keseluruhannya tetap sama yaitu 64 cm²</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jika suatu bangun datar dipotong lalu disusun ulang tanpa sisa dan tanpa tumpang tindih, bentuknya boleh berubah tetapi LUAS totalnya selalu tetap sama."
        }
      ],
      sas: [
        {
          id: "b7-s1",
          soal: "Perhatikan empat gambar bangun datar di atas. Bangun yang termasuk segi banyak tidak beraturan dan bangun yang bukan segi banyak secara berturut-turut ditunjukkan oleh nomor ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="165" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Empat Bangun Datar</text>
            <!-- (1) Persegi -->
            <rect x="20" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <rect x="54" y="54" width="60" height="60" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
            <text x="84" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(1)</text>
            <!-- (2) Segienam Beraturan -->
            <rect x="164" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <polygon points="260,84 244,112 212,112 196,84 212,56 244,56" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
            <text x="228" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(2)</text>
            <!-- (3) Layang-Layang -->
            <rect x="308" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <polygon points="372,48 402,74 372,116 342,74" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
            <text x="372" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(3)</text>
            <!-- (4) Setengah Lingkaran -->
            <rect x="452" y="38" width="128" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <path d="M 482 102 A 34 34 0 0 1 550 102 Z" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.2"/>
            <text x="516" y="136" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">(4)</text>
          </svg>`,
          gambarCaption: "Bangun (1) persegi dan (2) segienam beraturan adalah segi banyak beraturan; (3) layang-layang adalah segi banyak tidak beraturan; (4) setengah lingkaran bukan segi banyak karena memiliki sisi lengkung.",
          opsi: [
            "(1) dan (4)",
            "(2) dan (3)",
            "(3) dan (4)",
            "(3) dan (2)"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. (3) dan (4).</strong></p><p>Kelompokkan keempat bangun datar berdasarkan jenis garis pembatas, panjang sisi, dan besar sudutnya:</p><div class="formula-box">Segi banyak tidak beraturan: sisi/sudut tidak semua sama → (3)<br>Bukan segi banyak: memiliki garis lengkung → (4)</div><ol><li>Bangun (1) persegi dan (2) segienam beraturan memiliki semua sisi sama panjang dan semua sudut sama besar, sehingga keduanya adalah <strong>segi banyak beraturan</strong>.</li><li>Bangun <strong>(3)</strong> layang-layang seluruh sisinya lurus, tetapi panjang sisi dan besar sudutnya tidak semua sama, sehingga termasuk <strong>segi banyak tidak beraturan</strong>.</li><li>Bangun <strong>(4)</strong> setengah lingkaran memiliki sisi berupa garis lengkung, sehingga <strong>bukan segi banyak</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Bangun yang memiliki walau hanya satu garis lengkung (seperti setengah lingkaran) langsung masuk kategori BUKAN segi banyak."
        },
        {
          id: "b7-s2",
          soal: "Sebuah kain syal pramuka berbentuk segitiga memiliki dua sisi yang sama panjang, sedangkan sisi ketiganya lebih panjang. Sudut di antara kedua sisi yang sama panjang tersebut besarnya tepat 90°. Berdasarkan panjang sisi dan besar sudutnya, bentuk segitiga tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Segitiga sama kaki siku-siku",
            "Segitiga sama sisi siku-siku",
            "Segitiga sembarang siku-siku",
            "Segitiga sama kaki tumpul"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Segitiga sama kaki siku-siku.</strong></p><p>Gabungkan jenis segitiga berdasarkan panjang sisi dan besar sudutnya:</p><div class="formula-box">2 sisi sama panjang = Sama Kaki<br>1 sudut tepat 90° = Siku-Siku<br>Gabungan = Segitiga Sama Kaki Siku-Siku</div><ol><li>Karena memiliki tepat <strong>2 sisi sama panjang</strong>, berdasarkan sisinya bangun tersebut adalah <strong>segitiga sama kaki</strong>.</li><li>Karena salah satu sudutnya tepat <strong>90°</strong>, berdasarkan sudutnya bangun tersebut adalah <strong>segitiga siku-siku</strong>.</li><li>Jadi nama lengkap yang paling tepat adalah <strong>segitiga sama kaki siku-siku</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Sebuah segitiga bisa dinamai sekaligus dari panjang sisinya (sama kaki) dan besar sudutnya (siku-siku)."
        },
        {
          id: "b7-s3",
          soal: "Perhatikan ciri-ciri sebuah bangun datar segiempat berikut: (1) memiliki 4 sisi yang semuanya sama panjang, (2) sisi-sisi yang berhadapan saling sejajar, (3) memiliki 2 sudut lancip dan 2 sudut tumpul yang saling berhadapan sama besar. Bangun datar yang dimaksud adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Persegi",
            "Jajargenjang",
            "Layang-layang",
            "Belah ketupat"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. Belah ketupat.</strong></p><p>Cocokkan ketiga ciri tersebut dengan sifat masing-masing bangun segiempat:</p><div class="formula-box">4 sisi sama panjang + 2 sudut lancip &amp; 2 sudut tumpul → Belah Ketupat</div><ol><li>Persegi memiliki 4 sisi sama panjang, tetapi keempat sudutnya siku-siku (90°), bukan lancip dan tumpul.</li><li>Jajargenjang dan layang-layang tidak memiliki keempat sisi yang semuanya sama panjang.</li><li><strong>Belah ketupat</strong> memenuhi seluruh ciri: 4 sisi sama panjang, sisi berhadapan sejajar, serta sudut berhadapan sama besar (2 lancip dan 2 tumpul).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Bedakan persegi dan belah ketupat dari sudutnya: keduanya punya 4 sisi sama panjang, tetapi sudut persegi tepat 90°, sedangkan sudut belah ketupat lancip dan tumpul."
        },
        {
          id: "b7-s4",
          soal: "Perhatikan gambar bangun trapesium ABCD di atas. Pasangan garis yang saling sejajar (//) dan pasangan garis yang saling tegak lurus (⊥) secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Bangun Trapesium ABCD</text>
            <!-- Trapesium Siku-Siku ABCD -->
            <polygon points="200,50 350,50 420,135 200,135" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/>
            <!-- Tanda Siku-Siku di A dan D -->
            <polyline points="200,66 216,66 216,50" fill="none" stroke="#DC2626" stroke-width="2"/>
            <polyline points="200,119 216,119 216,135" fill="none" stroke="#DC2626" stroke-width="2"/>
            <!-- Label Titik Sudut -->
            <text x="184" y="48" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">A</text>
            <text x="364" y="48" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">B</text>
            <text x="436" y="142" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">C</text>
            <text x="184" y="142" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">D</text>
          </svg>`,
          gambarCaption: "Pada trapesium siku-siku ABCD, sisi AB sejajar dengan sisi DC (AB // DC), sedangkan sisi AD tegak lurus dengan sisi DC dan AB (AD ⊥ DC dan AD ⊥ AB).",
          opsi: [
            "AB dengan AD, dan BC dengan DC",
            "AB dengan DC, dan AD dengan DC",
            "AD dengan BC, dan AB dengan DC",
            "AB dengan BC, dan AD dengan AB"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. AB dengan DC, dan AD dengan DC.</strong></p><p>Amati arah sisi dan tanda sudut siku-siku pada trapesium ABCD:</p><div class="formula-box">Garis Sejajar: AB // DC<br>Garis Tegak Lurus: AD ⊥ DC (dan AD ⊥ AB)</div><ol><li>Sisi atas <strong>AB</strong> dan sisi bawah <strong>DC</strong> sama-sama mendatar dengan jarak selalu tetap, sehingga <strong>AB sejajar DC</strong>.</li><li>Sisi tegak <strong>AD</strong> bertemu dengan sisi bawah <strong>DC</strong> di titik D membentuk sudut siku-siku (90°), sehingga <strong>AD tegak lurus DC</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada gambar bangun datar, dua sisi yang jaraknya selalu sama adalah garis sejajar (//), sedangkan dua sisi yang bertemu di tanda kotak siku-siku saling tegak lurus (⊥)."
        },
        {
          id: "b7-s5",
          soal: "Perhatikan bangun segienam beraturan yang dipotong tepat di tengah sepanjang garis putus-putus pada gambar di atas. Hasil dekomposisi bangun datar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Dekomposisi Segienam Beraturan</text>
            <!-- Segienam Beraturan (pusat 300,98; radius 56) -->
            <polygon points="356,98 328,146 272,146 244,98 272,50 328,50" fill="#DCFCE7" stroke="#15803D" stroke-width="2.5"/>
            <!-- Garis Potong Mendatar di Tengah -->
            <line x1="244" y1="98" x2="356" y2="98" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="6,4"/>
          </svg>`,
          gambarCaption: "Segienam beraturan yang dipotong mendatar tepat di tengah menghasilkan 2 bangun trapesium yang sama besar (bagian atas dan bagian bawah).",
          opsi: [
            "2 buah segitiga sama sisi",
            "2 buah jajargenjang",
            "2 buah trapesium",
            "2 buah belah ketupat"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 2 buah trapesium.</strong></p><p>Perhatikan bentuk bagian atas dan bagian bawah setelah segienam dipotong garis putus-putus mendatar:</p><div class="formula-box">1 Segienam Beraturan = 2 Trapesium (bagian atas + bagian bawah)</div><ol><li>Masing-masing potongan (atas dan bawah) memiliki <strong>4 sisi</strong>.</li><li>Setiap potongan memiliki tepat <strong>1 pasang sisi yang sejajar</strong> (sisi luar yang mendatar sejajar dengan garis potong di tengah) dan sepasang sisi miring.</li><li>Bangun segiempat dengan tepat 1 pasang sisi sejajar adalah <strong>trapesium</strong>, sehingga terbentuk <strong>2 buah trapesium</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Hitung dulu jumlah sisi tiap potongan hasil dekomposisi (4 sisi = segiempat), lalu cek berapa pasang sisinya yang sejajar (1 pasang = trapesium)."
        }
      ],
    },

    // =====================================================================
    // BAB 8 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-8",
      nomor: 8,
      judul: "Pengukuran Sudut",

      materi: [
  {
    judul: "Subbab 1: Mengenal Pengertian dan Bagian-Bagian Sudut",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Bagian-Bagian Sudut (∠ABC)</text>

      <!-- Daerah Sudut (Sektor 35 derajat) -->
      <path d="M 140 145 L 195 145 A 55 55 0 0 0 185 113.5 Z" fill="#BFDBFE"/>
      <path d="M 195 145 A 55 55 0 0 0 185 113.5" fill="none" stroke="#2563EB" stroke-width="2"/>

      <!-- Kaki Sudut BA (Horizontal) -->
      <line x1="140" y1="145" x2="320" y2="145" stroke="#1E3A8A" stroke-width="3"/>
      <polygon points="326,145 315,139 315,151" fill="#1E3A8A"/>

      <!-- Kaki Sudut BC (Miring 35 derajat) -->
      <line x1="140" y1="145" x2="288" y2="60" stroke="#1E3A8A" stroke-width="3"/>
      <polygon points="294,57 281,58 287,68" fill="#1E3A8A"/>

      <!-- Titik Sudut B -->
      <circle cx="140" cy="145" r="6" fill="#EF4444"/>
      <text x="122" y="152" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">B</text>
      <text x="336" y="150" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E3A8A">A</text>
      <text x="304" y="54" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E3A8A">C</text>

      <!-- Keterangan di Kanan -->
      <rect x="365" y="42" width="210" height="122" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
      <text x="380" y="66" font-family="sans-serif" font-size="13" font-weight="bold" fill="#DC2626">• Titik Sudut: Titik B</text>
      <text x="380" y="92" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">• Kaki Sudut: BA dan BC</text>
      <text x="380" y="118" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2563EB">• Daerah Sudut: Area biru</text>
      <text x="380" y="146" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">• Nama: ∠ABC atau ∠CBA</text>
    </svg>`,
    gambarCaption: "Sudut terbentuk dari dua sinar garis (kaki sudut) yang bertemu di satu titik pangkal (titik sudut).",
    isi: `
      <p><strong>Sudut</strong> adalah daerah yang dibentuk oleh dua garis lurus (sinar garis) yang bertemu pada satu titik pangkal yang sama. Simbol sudut ditulis dengan tanda <strong>∠</strong>.</p>
      <ul>
        <li><strong>Titik Sudut:</strong> Titik pertemuan kedua garis (pada gambar: titik <strong>B</strong>).</li>
        <li><strong>Kaki Sudut:</strong> Dua garis lurus yang membentuk sudut (pada gambar: garis <strong>BA</strong> dan <strong>BC</strong>).</li>
        <li><strong>Daerah Sudut:</strong> Besar bukaan di antara kedua kaki sudut.</li>
      </ul>
      <div class="formula-box">Aturan Menulis Nama Sudut:<br>Huruf titik sudut WAJIB diletakkan di TENGAH.<br>Contoh: ∠A<strong>B</strong>C, ∠C<strong>B</strong>A, atau cukup ∠<strong>B</strong>.</div>
      <p><strong>Penting:</strong> Besar sudut ditentukan oleh <strong>lebar bukaannya</strong>, bukan oleh panjang pendeknya kaki sudut!</p>
    `,
    catatan: "Jebakan umum: Dua sudut yang kaki garisnya lebih panjang BELUM TENTU sudutnya lebih besar. Selalu lihat lebar bukaannya!"
  },
  {
    judul: "Subbab 2: Jenis-Jenis Sudut",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Empat Jenis Sudut Berdasarkan Besarnya</text>

      <!-- 1. Sudut Lancip -->
      <rect x="18" y="38" width="132" height="132" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
      <path d="M 48 112 L 78 112 A 30 30 0 0 0 69 91 Z" fill="#BFDBFE"/>
      <line x1="48" y1="112" x2="122" y2="112" stroke="#1D4ED8" stroke-width="2.5"/>
      <line x1="48" y1="112" x2="104" y2="56" stroke="#1D4ED8" stroke-width="2.5"/>
      <circle cx="48" cy="112" r="3.5" fill="#1D4ED8"/>
      <text x="84" y="138" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">Sudut Lancip</text>
      <text x="84" y="156" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">0° &lt; sudut &lt; 90°</text>

      <!-- 2. Sudut Siku-Siku -->
      <rect x="162" y="38" width="132" height="132" rx="10" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.5"/>
      <rect x="198" y="96" width="16" height="16" fill="#BBF7D0" stroke="#15803D" stroke-width="1.5"/>
      <line x1="198" y1="112" x2="266" y2="112" stroke="#15803D" stroke-width="2.5"/>
      <line x1="198" y1="112" x2="198" y2="52" stroke="#15803D" stroke-width="2.5"/>
      <circle cx="198" cy="112" r="3.5" fill="#15803D"/>
      <text x="228" y="138" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">Sudut Siku-Siku</text>
      <text x="228" y="156" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Tepat 90°</text>

      <!-- 3. Sudut Tumpul -->
      <rect x="306" y="38" width="132" height="132" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
      <path d="M 372 112 L 400 112 A 28 28 0 0 0 354 90 Z" fill="#FDE68A"/>
      <line x1="372" y1="112" x2="424" y2="112" stroke="#B45309" stroke-width="2.5"/>
      <line x1="372" y1="112" x2="328" y2="62" stroke="#B45309" stroke-width="2.5"/>
      <circle cx="372" cy="112" r="3.5" fill="#B45309"/>
      <text x="372" y="138" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B45309">Sudut Tumpul</text>
      <text x="372" y="156" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">90° &lt; sudut &lt; 180°</text>

      <!-- 4. Sudut Lurus -->
      <rect x="450" y="38" width="132" height="132" rx="10" fill="#FDF2F8" stroke="#EC4899" stroke-width="1.5"/>
      <path d="M 516 102 L 542 102 A 26 26 0 0 0 490 102 Z" fill="#FBCFE8"/>
      <line x1="466" y1="102" x2="566" y2="102" stroke="#BE185D" stroke-width="2.5"/>
      <circle cx="516" cy="102" r="3.5" fill="#BE185D"/>
      <text x="516" y="138" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#BE185D">Sudut Lurus</text>
      <text x="516" y="156" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Tepat 180°</text>
    </svg>`,
    gambarCaption: "Sudut siku-siku (90°) menjadi patokan utama untuk membedakan sudut lancip dan sudut tumpul.",
    isi: `
      <p>Satuan baku untuk mengukur besar sudut adalah <strong>derajat (°)</strong>. Satu putaran penuh memiliki besar sudut <strong>360°</strong>.</p>
      <table>
        <tr><th>Jenis Sudut</th><th>Ukuran Sudut</th><th>Ciri Bentuk &amp; Contoh</th></tr>
        <tr>
          <td><strong>Sudut Lancip</strong></td>
          <td>Antara 0° dan 90°</td>
          <td>Lebih sempit dari siku-siku (contoh: 30°, 45°, 80°; ujung gunting sedikit terbuka).</td>
        </tr>
        <tr>
          <td><strong>Sudut Siku-Siku</strong></td>
          <td>Tepat <strong>90°</strong></td>
          <td>Seperempat putaran, kedua garis tegak lurus (contoh: pojok buku, jam pukul 03.00).</td>
        </tr>
        <tr>
          <td><strong>Sudut Tumpul</strong></td>
          <td>Antara 90° dan 180°</td>
          <td>Lebih lebar dari siku-siku (contoh: 100°, 120°, 150°; jam pukul 04.00).</td>
        </tr>
        <tr>
          <td><strong>Sudut Lurus</strong></td>
          <td>Tepat <strong>180°</strong></td>
          <td>Setengah putaran, membentuk garis lurus (contoh: jam pukul 06.00).</td>
        </tr>
      </table>
    `,
    catatan: "Cara cepat cek tanpa busur: Gunakan pojok kertas atau penggaris! Jika sudutnya lebih kecil dari pojok kertas = lancip, pas = siku-siku, lebih besar = tumpul."
  },
  {
    judul: "Subbab 3: Mengukur dan Menggambar Sudut dengan Busur Derajat",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="225" rx="12" fill="#F8FAFC"/>
      <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Mengukur Sudut 60° Menggunakan Busur Derajat</text>

      <!-- Badan Busur Derajat -->
      <path d="M 165 182 A 135 135 0 0 1 435 182 Z" fill="#EFF6FF" stroke="#64748B" stroke-width="2"/>
      <path d="M 225 182 A 75 75 0 0 1 375 182 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>

      <!-- Garis Skala Busur (0, 30, 60, 90, 120, 150, 180) -->
      <line x1="435" y1="182" x2="420" y2="182" stroke="#334155" stroke-width="1.5"/>
      <line x1="416.9" y1="114.5" x2="404" y2="122" stroke="#334155" stroke-width="1.5"/>
      <line x1="367.5" y1="65.1" x2="360" y2="78" stroke="#DC2626" stroke-width="2"/>
      <line x1="300" y1="47" x2="300" y2="62" stroke="#334155" stroke-width="1.5"/>
      <line x1="232.5" y1="65.1" x2="240" y2="78" stroke="#334155" stroke-width="1.5"/>
      <line x1="183.1" y1="114.5" x2="196" y2="122" stroke="#334155" stroke-width="1.5"/>
      <line x1="165" y1="182" x2="180" y2="182" stroke="#334155" stroke-width="1.5"/>

      <!-- Angka Skala Dalam (Mulai 0 dari Kanan) -->
      <text x="410" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1D4ED8">0°</text>
      <text x="394" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">30°</text>
      <text x="354" y="92" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">60°</text>
      <text x="300" y="76" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">90°</text>
      <text x="246" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">120°</text>
      <text x="206" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">150°</text>
      <text x="190" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">180°</text>

      <!-- Sektor Sudut 60 Derajat -->
      <path d="M 300 182 L 435 182 A 135 135 0 0 0 367.5 65.1 Z" fill="rgba(59, 130, 246, 0.25)"/>

      <!-- Kaki Sudut 1 (Menunjuk 0 di kanan) -->
      <line x1="300" y1="182" x2="475" y2="182" stroke="#DC2626" stroke-width="3"/>
      <polygon points="482,182 472,176 472,188" fill="#DC2626"/>

      <!-- Kaki Sudut 2 (Menunjuk 60 derajat) -->
      <line x1="300" y1="182" x2="380" y2="43.5" stroke="#DC2626" stroke-width="3"/>
      <polygon points="384,37 374,43 384,49" fill="#DC2626"/>

      <!-- Titik Pusat Busur -->
      <circle cx="300" cy="182" r="5" fill="#DC2626"/>

      <!-- Label Penjelas -->
      <text x="300" y="206" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#DC2626">Titik pusat busur tepat di titik sudut</text>
      <text x="485" y="168" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">Mulai dari 0°</text>
      <text x="456" y="56" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803D">Hasil = 60°</text>
    </svg>`,
    gambarCaption: "Kaki sudut bawah sejajar dengan angka 0° di sebelah kanan, sehingga kita membaca skala dalam dan memperoleh hasil 60°.",
    isi: `
      <p>Alat ukur baku untuk mengukur dan menggambar besar sudut adalah <strong>busur derajat</strong>. Busur derajat memiliki dua deret angka: <strong>skala dalam</strong> (0° di kanan) dan <strong>skala luar</strong> (0° di kiri).</p>
      <p><strong>Langkah Mengukur Sudut:</strong></p>
      <ol>
        <li>Letakkan <strong>titik pusat busur</strong> tepat di atas titik sudut.</li>
        <li>Himpitkan salah satu kaki sudut sejajar dengan garis <strong>0°</strong> pada busur.</li>
        <li>Lihat angka yang ditunjuk oleh kaki sudut lainnya (pastikan membaca dari deret angka yang dimulai dari 0° tadi).</li>
      </ol>
      <p><strong>Langkah Menggambar Sudut (misal 60°):</strong></p>
      <ol>
        <li>Buat satu garis lurus mendatar sebagai kaki sudut pertama dan beri titik sudut di ujungnya.</li>
        <li>Tempelkan titik pusat busur di titik sudut dan sejajarkan garis dengan angka <strong>0°</strong>.</li>
        <li>Beri tanda titik kecil tepat di angka <strong>60°</strong>, lalu hubungkan titik sudut dengan titik tersebut memakai penggaris.</li>
      </ol>
      <div class="formula-box">Aturan Wajib Membaca Busur: Selalu hitung mulai dari angka <strong>0°</strong> tempat kaki sudut pertama menempel!</div>
    `,
    catatan: "Jebakan paling sering: salah membaca skala (sudut lancip 60° malah terbaca 120°)! Cek dulu bentuknya: jika lancip, pasti kurang dari 90°."
  },
  {
    judul: "Subbab 4: Menentukan Besar Sudut pada Bangun Datar",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFC"/>
      <text x="150" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Jumlah Sudut Segitiga = 180°</text>
      <text x="450" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#15803D">Jumlah Sudut Segiempat = 360°</text>

      <!-- Garis Pemisah -->
      <line x1="300" y1="18" x2="300" y2="172" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Kiri: Segitiga (60, 50, ?) -->
      <polygon points="55,142 245,142 135,48" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
      <text x="90" y="132" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">60°</text>
      <text x="206" y="132" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E3A8A">50°</text>
      <text x="136" y="76" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">?</text>
      <text x="150" y="168" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">? = 180° - (60° + 50°) = 70°</text>

      <!-- Kanan: Trapesium Siku-Siku (90, 90, 120, ?) -->
      <polygon points="365,142 535,142 485,54 365,54" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
      <!-- Tanda Siku-Siku -->
      <polyline points="365,128 379,128 379,142" fill="none" stroke="#15803D" stroke-width="1.8"/>
      <polyline points="365,68 379,68 379,54" fill="none" stroke="#15803D" stroke-width="1.8"/>
      <text x="394" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532D">90°</text>
      <text x="394" y="73" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532D">90°</text>
      <text x="470" y="73" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#14532D">120°</text>
      <text x="506" y="132" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#DC2626">?</text>
      <text x="450" y="168" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">? = 360° - (90° + 90° + 120°) = 60°</text>
    </svg>`,
    gambarCaption: "Kita dapat menemukan sudut yang belum diketahui dengan mengurangkan jumlah total sudut bangun datar.",
    isi: `
      <p>Tanpa menggunakan busur derajat, kita bisa menghitung besar salah satu sudut yang belum diketahui pada segitiga dan segiempat dengan mengingat jumlah total sudut dalamnya:</p>
      <div class="formula-box">
        • Jumlah ketiga sudut <strong>Segitiga = 180°</strong><br>
        • Jumlah keempat sudut <strong>Segiempat = 360°</strong>
      </div>
      <p><strong>Contoh 1 (Sudut pada Segitiga):</strong><br>Sebuah segitiga memiliki dua sudut sebesar 60° dan 50°. Berapa besar sudut ketiganya?</p>
      <ol>
        <li>Jumlahkan sudut yang diketahui: 60° + 50° = 110°.</li>
        <li>Kurangkan dari 180°: 180° - 110° = <strong>70°</strong>.</li>
      </ol>
      <p><strong>Contoh 2 (Sudut pada Segiempat):</strong><br>Sebuah trapesium siku-siku memiliki dua sudut siku-siku (90° dan 90°) serta satu sudut tumpul 120°. Berapa besar sudut keempatnya?</p>
      <ol>
        <li>Jumlahkan sudut yang diketahui: 90° + 90° + 120° = 300°.</li>
        <li>Kurangkan dari 360°: 360° - 300° = <strong>60°</strong>.</li>
      </ol>
    `,
    catatan: "Jika melihat tanda kotak kecil di pojok bangun datar, artinya sudut itu adalah sudut siku-siku yang besarnya tepat 90° meskipun angkanya tidak ditulis!"
  }
],
      latihan: [
        {
          id: "b8-l1",
          soal: "Perhatikan gambar sudut di atas. Titik sudut dan kedua kaki sudut yang tepat secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Gambar Sudut</text>
            <!-- Daerah Sudut -->
            <path d="M 210 140 L 265 140 A 55 55 0 0 0 250 102 Z" fill="#BFDBFE"/>
            <path d="M 265 140 A 55 55 0 0 0 250 102" fill="none" stroke="#2563EB" stroke-width="2"/>
            <!-- Kaki Sudut QP (Horizontal) -->
            <line x1="210" y1="140" x2="405" y2="140" stroke="#1E3A8A" stroke-width="3"/>
            <polygon points="412,140 401,134 401,146" fill="#1E3A8A"/>
            <!-- Kaki Sudut QR (Miring) -->
            <line x1="210" y1="140" x2="345" y2="48" stroke="#1E3A8A" stroke-width="3"/>
            <polygon points="351,44 338,46 345,56" fill="#1E3A8A"/>
            <!-- Titik Sudut Q -->
            <circle cx="210" cy="140" r="6" fill="#EF4444"/>
            <text x="192" y="146" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Q</text>
            <text x="424" y="145" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">P</text>
            <text x="364" y="45" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">R</text>
          </svg>`,
          gambarCaption: "Sudut ∠PQR terbentuk dari pertemuan kaki sudut QP dan QR pada titik sudut Q.",
          opsi: [
            "Titik P; kaki sudut PQ dan PR",
            "Titik Q; kaki sudut QP dan QR",
            "Titik R; kaki sudut RP dan RQ",
            "Titik Q; kaki sudut PR dan PQ"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. Titik Q; kaki sudut QP dan QR.</strong></p><p>Identifikasi bagian-bagian sudut pada gambar:</p><div class="formula-box">Titik Sudut = Q | Kaki Sudut = QP dan QR | Nama Sudut = ∠PQR atau ∠RQP</div><ol><li>Titik pertemuan kedua garis berada di huruf <strong>Q</strong>, sehingga <strong>Q</strong> adalah titik sudutnya.</li><li>Dua sinar garis yang berpangkal di Q menuju P dan R adalah kaki sudut <strong>QP dan QR</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Titik sudut adalah titik pangkal pertemuan kedua garis, dan kedua kaki sudut selalu dimulai dari huruf titik sudut tersebut."
        },
        {
          id: "b8-l2",
          soal: "Dina menggambar ∠A dengan kaki sudut sepanjang 5 cm, sedangkan Raka menggambar ∠B dengan kaki sudut sepanjang 10 cm. Jika lebar bukaan kedua sudut tersebut sama persis, pernyataan yang benar adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Besar ∠B dua kali lipat dari ∠A",
            "Besar ∠A lebih kecil daripada ∠B",
            "Besar ∠A sama dengan besar ∠B",
            "Besar ∠A lebih besar daripada ∠B"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. Besar ∠A sama dengan besar ∠B.</strong></p><p>Ingat konsep utama tentang ukuran besar suatu sudut:</p><div class="formula-box">Besar sudut ditentukan oleh LEBAR BUKAANNYA, bukan panjang kaki sudutnya</div><ol><li>Panjang pendeknya kaki sudut (5 cm maupun 10 cm) tidak memengaruhi besar derajat sudut.</li><li>Karena lebar bukaan ∠A dan ∠B sama persis, maka <strong>besar ∠A sama dengan besar ∠B</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jangan terkecoh oleh panjang kaki sudut! Besar sudut hanya bergantung pada seberapa lebar bukaan di antara kedua kakinya."
        },
        {
          id: "b8-l3",
          soal: "Sebuah jam dinding menunjukkan pukul 04.00 tepat. Sudut terkecil yang dibentuk oleh jarum pendek dan jarum panjang pada pukul tersebut termasuk jenis ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sudut tumpul",
            "Sudut lancip",
            "Sudut siku-siku",
            "Sudut lurus"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Sudut tumpul.</strong></p><p>Hitung besar sudut yang dibentuk kedua jarum jam pada pukul 04.00:</p><div class="formula-box">Setiap 1 angka jam = 30°<br>Pukul 04.00 (4 langkah) = 4 × 30° = 120° → Sudut Tumpul</div><ol><li>Pada pukul 04.00, jarum panjang menunjuk angka 12 dan jarum pendek menunjuk angka 4 (terpisah 4 angka).</li><li>Besar sudutnya adalah 4 × 30° = <strong>120°</strong>.</li><li>Karena 120° lebih besar dari 90° dan kurang dari 180°, sudut tersebut adalah <strong>sudut tumpul</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pada jam dinding, pukul 03.00 membentuk sudut siku-siku (90°); maka pukul 04.00 bukaannya lebih lebar dari 90° sehingga pasti sudut tumpul."
        },
        {
          id: "b8-l4",
          soal: "Saat jam dinding menunjukkan pukul 06.00 tepat, jarum pendek dan jarum panjang membentuk garis lurus. Jenis sudut dan besar sudutnya secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sudut siku-siku, 90°",
            "Sudut tumpul, 120°",
            "Sudut penuh, 360°",
            "Sudut lurus, 180°"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. Sudut lurus, 180°.</strong></p><p>Pukul 06.00 membentuk setengah putaran lingkaran jam:</p><div class="formula-box">Setengah putaran = 1/2 × 360° = 180° (Sudut Lurus)</div><ol><li>Jarum panjang menunjuk angka 12 dan jarum pendek menunjuk angka 6 sehingga membentuk garis lurus.</li><li>Sudut yang membentuk garis lurus disebut <strong>sudut lurus</strong> dengan besar tepat <strong>180°</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Garis lurus atau setengah putaran selalu memiliki besar sudut tepat 180°."
        },
        {
          id: "b8-l5",
          soal: "Kelompok ukuran besar sudut berikut yang seluruhnya merupakan sudut lancip adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "30°, 60°, 90°",
            "25°, 45°, 85°",
            "40°, 80°, 100°",
            "95°, 120°, 150°"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 25°, 45°, 85°.</strong></p><p>Periksa syarat besar sudut lancip pada setiap pilihan jawaban:</p><div class="formula-box">Sudut Lancip: lebih dari 0° dan kurang dari 90° (0° &lt; sudut &lt; 90°)</div><ol><li>Opsi A salah karena <strong>90°</strong> adalah sudut siku-siku.</li><li>Opsi C salah karena <strong>100°</strong> adalah sudut tumpul.</li><li>Opsi D seluruhnya lebih dari 90° (sudut tumpul).</li><li>Opsi B (<strong>25°, 45°, 85°</strong>) semuanya kurang dari 90°, sehingga semuanya adalah sudut lancip.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Sudut 90° bukan sudut lancip dan bukan sudut tumpul; sudut lancip harus benar-benar kurang dari 90° (maksimal 89° untuk bilangan bulat)."
        },
        {
          id: "b8-l6",
          soal: "Perhatikan pengukuran sudut menggunakan busur derajat pada gambar di atas. Besar sudut yang ditunjukkan pada gambar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 215" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="215" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Mengukur Sudut dengan Busur Derajat</text>
            <!-- Badan Busur -->
            <path d="M 165 182 A 135 135 0 0 1 435 182 Z" fill="#EFF6FF" stroke="#64748B" stroke-width="2"/>
            <path d="M 225 182 A 75 75 0 0 1 375 182 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
            <!-- Garis Skala 0, 30, 60, 90, 120, 150, 180 -->
            <line x1="435" y1="182" x2="420" y2="182" stroke="#334155" stroke-width="1.5"/>
            <line x1="416.9" y1="114.5" x2="404" y2="122" stroke="#334155" stroke-width="1.5"/>
            <line x1="367.5" y1="65.1" x2="360" y2="78" stroke="#334155" stroke-width="1.5"/>
            <line x1="300" y1="47" x2="300" y2="62" stroke="#334155" stroke-width="1.5"/>
            <line x1="232.5" y1="65.1" x2="240" y2="78" stroke="#334155" stroke-width="1.5"/>
            <line x1="183.1" y1="114.5" x2="196" y2="122" stroke="#334155" stroke-width="1.5"/>
            <line x1="165" y1="182" x2="180" y2="182" stroke="#334155" stroke-width="1.5"/>
            <!-- Angka Skala Dalam (0 dari kanan) -->
            <text x="410" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">0°</text>
            <text x="394" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">30°</text>
            <text x="354" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">60°</text>
            <text x="300" y="76" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">90°</text>
            <text x="246" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">120°</text>
            <text x="206" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">150°</text>
            <text x="190" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">180°</text>
            <!-- Sektor Sudut 120 Derajat -->
            <path d="M 300 182 L 435 182 A 135 135 0 0 0 232.5 65.1 Z" fill="rgba(59, 130, 246, 0.25)"/>
            <!-- Kaki Sudut 1 (0 derajat kanan) -->
            <line x1="300" y1="182" x2="475" y2="182" stroke="#DC2626" stroke-width="3"/>
            <polygon points="482,182 472,176 472,188" fill="#DC2626"/>
            <!-- Kaki Sudut 2 (120 derajat) -->
            <line x1="300" y1="182" x2="220" y2="43.4" stroke="#DC2626" stroke-width="3"/>
            <polygon points="216,37 216,49 226,43" fill="#DC2626"/>
            <!-- Titik Pusat -->
            <circle cx="300" cy="182" r="5" fill="#DC2626"/>
          </svg>`,
          gambarCaption: "Kaki sudut pertama sejajar angka 0° di sebelah kanan dan kaki sudut kedua menunjuk angka 120° (sudut tumpul).",
          opsi: [
            "60°",
            "90°",
            "120°",
            "150°"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 120°.</strong></p><p>Ikuti langkah membaca skala pada busur derajat mulai dari angka 0°:</p><div class="formula-box">Kaki pertama = 0° (kanan) → Kaki kedua = 120°</div><ol><li>Kaki sudut mendatar menempel pada garis <strong>0°</strong> di sebelah kanan.</li><li>Ikuti arah bukaan sudut ke kiri melewati 90° hingga kaki sudut kedua tepat menunjuk angka <strong>120°</strong>.</li><li>Bentuk sudutnya juga terlihat lebih lebar dari siku-siku (tumpul), sehingga pasti <strong>120°</strong> (bukan 60°).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Selalu cocokkan hasil bacaan busur dengan bentuk sudutnya! Jika bukaannya tumpul (lebih lebar dari 90°), pasti jawabannya lebih dari 90°."
        },
        {
          id: "b8-l7",
          soal: "Saat akan mengukur besar sudut menggunakan busur derajat, posisi yang paling tepat untuk meletakkan titik pusat busur dan garis 0° adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Titik pusat busur tepat di titik sudut, dan salah satu kaki sudut berimpit dengan garis 0°",
            "Titik pusat busur di ujung kaki sudut, dan garis 90° berimpit dengan kaki sudut",
            "Titik pusat busur di tengah daerah sudut, dan kedua kaki sudut di garis 180°",
            "Garis tepi bawah busur diletakkan sembarang di atas kedua kaki sudut"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Titik pusat busur tepat di titik sudut, dan salah satu kaki sudut berimpit dengan garis 0°.</strong></p><p>Agar hasil pengukuran sudut akurat, dua hal ini wajib dipastikan:</p><div class="formula-box">1. Titik pusat busur → tepat di titik sudut<br>2. Salah satu kaki sudut → sejajar/berimpit dengan garis 0°</div><ol><li>Jika titik pusat busur meleset dari titik sudut, angka yang terbaca tidak akan akurat.</li><li>Setelah satu kaki sudut menempel di garis 0°, barulah kita membaca angka yang ditunjuk oleh kaki sudut lainnya mulai dari 0° tersebut.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Kunci ketepatan memakai busur derajat adalah: titik pusat di titik sudut, dan mulai menghitung dari angka 0°."
        },
        {
          id: "b8-l8",
          soal: "Perhatikan bangun segitiga pada gambar di atas. Besar sudut X yang belum diketahui adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Menentukan Besar Sudut pada Segitiga</text>
            <polygon points="180,145 420,145 315,45" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="225" y="134" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">55°</text>
            <text x="372" y="134" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">75°</text>
            <text x="313" y="75" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">X</text>
          </svg>`,
          gambarCaption: "Segitiga memiliki dua sudut sebesar 55° dan 75°, sehingga sudut ketiganya X = 180° - (55° + 75°) = 50°.",
          opsi: [
            "40°",
            "45°",
            "60°",
            "50°"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 50°.</strong></p><p>Ingat bahwa jumlah ketiga sudut dalam setiap segitiga adalah 180°:</p><div class="formula-box">X = 180° - (55° + 75°)<br>X = 180° - 130° = 50°</div><ol><li>Jumlahkan dua sudut yang sudah diketahui: 55° + 75° = <strong>130°</strong>.</li><li>Kurangkan dari jumlah total sudut segitiga (180°): 180° - 130° = <strong>50°</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jumlah ketiga sudut dalam segitiga selalu tepat 180°, apa pun bentuk segitiganya."
        },
        {
          id: "b8-l9",
          soal: "Sebuah segitiga siku-siku memiliki salah satu sudut lancip yang besarnya 35°. Besar sudut lancip lainnya pada segitiga tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "45°",
            "55°",
            "65°",
            "75°"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 55°.</strong></p><p>Pada segitiga siku-siku, salah satu sudutnya pasti sebesar 90°:</p><div class="formula-box">Sudut ketiga = 180° - (90° + 35°) = 180° - 125° = 55°</div><ol><li>Jumlahkan sudut siku-siku (90°) dengan sudut yang diketahui (35°): 90° + 35° = <strong>125°</strong>.</li><li>Kurangkan dari 180°: 180° - 125° = <strong>55°</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Pada segitiga siku-siku, jumlah kedua sudut lancipnya selalu 90°! Jadi cukup hitung 90° - 35° = 55°."
        },
        {
          id: "b8-l10",
          soal: "Perhatikan bangun segiempat pada gambar di atas. Besar sudut Y yang belum diketahui adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Menentukan Besar Sudut pada Segiempat</text>
            <polygon points="200,145 410,145 345,50 200,50" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
            <!-- Tanda Siku-Siku (90 derajat) -->
            <polyline points="200,130 215,130 215,145" fill="none" stroke="#15803D" stroke-width="2"/>
            <polyline points="200,65 215,65 215,50" fill="none" stroke="#15803D" stroke-width="2"/>
            <text x="330" y="72" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532D">115°</text>
            <text x="378" y="134" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Y</text>
          </svg>`,
          gambarCaption: "Segiempat (trapesium siku-siku) memiliki dua tanda sudut siku-siku (90° dan 90°) serta sudut 115°, sehingga Y = 360° - (90° + 90° + 115°) = 65°.",
          opsi: [
            "55°",
            "75°",
            "65°",
            "85°"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 65°.</strong></p><p>Ingat bahwa tanda kotak di pojok bangun menunjukkan sudut siku-siku (90°) dan jumlah keempat sudut segiempat adalah 360°:</p><div class="formula-box">Y = 360° - (90° + 90° + 115°)<br>Y = 360° - 295° = 65°</div><ol><li>Dua sudut di sisi kiri bertanda kotak siku-siku, masing-masing besarnya <strong>90°</strong>.</li><li>Jumlahkan ketiga sudut yang diketahui: 90° + 90° + 115° = <strong>295°</strong>.</li><li>Kurangkan dari 360°: 360° - 295° = <strong>65°</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jumlah keempat sudut dalam segiempat selalu tepat 360°, dan tanda kotak kecil di pojok selalu berarti 90° meski angkanya tidak ditulis."
        }
      ],
      sas: [
        {
          id: "b8-s1",
          soal: "Perhatikan gambar sudut di atas. Penulisan nama sudut yang tepat untuk gambar tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Gambar Sudut</text>
            <!-- Daerah Sudut -->
            <path d="M 300 140 L 348 140 A 48 48 0 0 0 262.7 109.8 Z" fill="#FDE68A"/>
            <path d="M 348 140 A 48 48 0 0 0 262.7 109.8" fill="none" stroke="#D97706" stroke-width="2"/>
            <!-- Kaki Sudut MK (Horizontal ke kanan) -->
            <line x1="300" y1="140" x2="455" y2="140" stroke="#1E3A8A" stroke-width="3"/>
            <polygon points="462,140 451,134 451,146" fill="#1E3A8A"/>
            <!-- Kaki Sudut ML (Miring ke kiri atas) -->
            <line x1="300" y1="140" x2="195" y2="55" stroke="#1E3A8A" stroke-width="3"/>
            <polygon points="189,50 194,62 202,52" fill="#1E3A8A"/>
            <!-- Titik Sudut M -->
            <circle cx="300" cy="140" r="6" fill="#EF4444"/>
            <text x="300" y="162" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">M</text>
            <text x="476" y="145" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">K</text>
            <text x="176" y="50" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E293B">L</text>
          </svg>`,
          gambarCaption: "Sudut dengan titik sudut M serta kaki sudut MK dan ML dinamai ∠KML, ∠LMK, atau ∠M.",
          opsi: [
            "∠MKL atau ∠MLK",
            "∠KLM atau ∠MLK",
            "∠KML atau ∠LMK",
            "∠LKM atau ∠MKL"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. ∠KML atau ∠LMK.</strong></p><p>Perhatikan posisi titik pertemuan kedua kaki sudut pada gambar:</p><div class="formula-box">Aturan Penulisan: Huruf titik sudut WAJIB berada di TENGAH<br>Titik sudut = M → Nama sudut = ∠KML atau ∠LMK</div><ol><li>Kedua sinar garis (MK dan ML) bertemu pada titik sudut <strong>M</strong>.</li><li>Karena M adalah titik sudutnya, huruf M harus ditulis di tengah di antara K dan L, yaitu <strong>∠KML</strong> atau <strong>∠LMK</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Saat menuliskan nama sudut dengan tiga huruf, huruf titik sudut selalu diletakkan di tengah."
        },
        {
          id: "b8-s2",
          soal: "Jarum jam dinding menunjukkan pukul 02.00 tepat, lalu tiga jam kemudian menunjukkan pukul 05.00 tepat. Jenis sudut terkecil yang dibentuk kedua jarum jam pada pukul 02.00 dan pukul 05.00 secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sudut lancip dan sudut tumpul",
            "Sudut lancip dan sudut siku-siku",
            "Sudut siku-siku dan sudut tumpul",
            "Sudut tumpul dan sudut lurus"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Sudut lancip dan sudut tumpul.</strong></p><p>Hitung besar sudut terkecil pada masing-masing waktu dengan mengingat setiap 1 langkah angka jam bernilai 30°:</p><div class="formula-box">Pukul 02.00 = 2 × 30° = 60° (Sudut Lancip)<br>Pukul 05.00 = 5 × 30° = 150° (Sudut Tumpul)</div><ol><li>Pada pukul 02.00, jarum panjang di 12 dan jarum pendek di 2 (2 langkah) = <strong>60°</strong> (&lt; 90°), sehingga termasuk <strong>sudut lancip</strong>.</li><li>Pada pukul 05.00, jarum panjang di 12 dan jarum pendek di 5 (5 langkah) = <strong>150°</strong> (antara 90° dan 180°), sehingga termasuk <strong>sudut tumpul</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Gunakan patokan pukul 03.00 = 90° (siku-siku): pukul 02.00 lebih sempit dari 03.00 (lancip), sedangkan pukul 05.00 lebih lebar dari 03.00 (tumpul)."
        },
        {
          id: "b8-s3",
          soal: "Perhatikan pengukuran sudut menggunakan busur derajat pada gambar di atas. Besar sudut yang ditunjukkan oleh kedua kaki sudut tersebut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 215" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="215" rx="12" fill="#F8FAFC"/>
            <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Mengukur Sudut dengan Busur Derajat</text>
            <!-- Badan Busur -->
            <path d="M 165 182 A 135 135 0 0 1 435 182 Z" fill="#EFF6FF" stroke="#64748B" stroke-width="2"/>
            <path d="M 225 182 A 75 75 0 0 1 375 182 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
            <!-- Garis Skala 0, 30, 60, 90, 120, 150, 180 (0 dari kiri) -->
            <line x1="165" y1="182" x2="180" y2="182" stroke="#334155" stroke-width="1.5"/>
            <line x1="183.1" y1="114.5" x2="196" y2="122" stroke="#334155" stroke-width="1.5"/>
            <line x1="232.5" y1="65.1" x2="240" y2="78" stroke="#334155" stroke-width="1.5"/>
            <line x1="300" y1="47" x2="300" y2="62" stroke="#334155" stroke-width="1.5"/>
            <line x1="367.5" y1="65.1" x2="360" y2="78" stroke="#334155" stroke-width="1.5"/>
            <line x1="416.9" y1="114.5" x2="404" y2="122" stroke="#334155" stroke-width="1.5"/>
            <line x1="435" y1="182" x2="420" y2="182" stroke="#334155" stroke-width="1.5"/>
            <!-- Angka Skala (Mulai 0 dari Kiri) -->
            <text x="190" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">0°</text>
            <text x="206" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">30°</text>
            <text x="246" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">60°</text>
            <text x="300" y="76" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">90°</text>
            <text x="354" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">120°</text>
            <text x="394" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">150°</text>
            <text x="410" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">180°</text>
            <!-- Sektor Sudut 150 Derajat dari Kiri -->
            <path d="M 300 182 L 165 182 A 135 135 0 0 1 416.9 114.5 Z" fill="rgba(34, 197, 94, 0.25)"/>
            <!-- Kaki Sudut 1 (0 derajat di kiri) -->
            <line x1="300" y1="182" x2="125" y2="182" stroke="#DC2626" stroke-width="3"/>
            <polygon points="118,182 128,176 128,188" fill="#DC2626"/>
            <!-- Kaki Sudut 2 (150 derajat) -->
            <line x1="300" y1="182" x2="451" y2="95" stroke="#DC2626" stroke-width="3"/>
            <polygon points="458,91 446,91 452,101" fill="#DC2626"/>
            <!-- Titik Pusat -->
            <circle cx="300" cy="182" r="5" fill="#DC2626"/>
          </svg>`,
          gambarCaption: "Kaki sudut pertama berimpit dengan angka 0° di sebelah kiri dan kaki sudut kedua menunjuk angka 150° (sudut tumpul).",
          opsi: [
            "30°",
            "120°",
            "135°",
            "150°"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 150°.</strong></p><p>Baca skala busur derajat dimulai dari angka 0° tempat kaki sudut pertama menempel:</p><div class="formula-box">Kaki pertama = 0° (kiri) → Kaki kedua = 150°</div><ol><li>Kaki sudut mendatar mengarah ke kiri tepat pada garis <strong>0°</strong>.</li><li>Ikuti daerah arsiran hijau searah jarum jam melewati 90° hingga kaki sudut kedua tepat menunjuk angka <strong>150°</strong>.</li><li>Karena bukaannya jauh lebih lebar dari 90° (tumpul), besar sudutnya pasti <strong>150°</strong>, bukan 30°.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Selalu mulai membaca skala busur dari angka 0° di sisi tempat kaki sudut mendatar berada, baik dari kanan maupun dari kiri."
        },
        {
          id: "b8-s4",
          soal: "Perhatikan bangun segitiga pada gambar di atas. Besar sudut P yang belum diketahui adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Menentukan Sudut P pada Segitiga</text>
            <polygon points="150,145 400,145 255,55" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
            <text x="194" y="134" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400E">40°</text>
            <text x="256" y="83" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400E">105°</text>
            <text x="358" y="134" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">P</text>
          </svg>`,
          gambarCaption: "Segitiga memiliki dua sudut sebesar 40° dan 105°, sehingga sudut ketiganya P = 180° - (40° + 105°) = 35°.",
          opsi: [
            "25°",
            "35°",
            "45°",
            "55°"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 35°.</strong></p><p>Gunakan sifat jumlah ketiga sudut dalam segitiga yang selalu sama dengan 180°:</p><div class="formula-box">P = 180° - (105° + 40°)<br>P = 180° - 145° = 35°</div><ol><li>Jumlahkan kedua sudut yang sudah diketahui: 105° + 40° = <strong>145°</strong>.</li><li>Kurangkan dari 180°: 180° - 145° = <strong>35°</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jumlah ketiga sudut dalam segitiga selalu tepat 180°, termasuk pada segitiga tumpul."
        },
        {
          id: "b8-s5",
          soal: "Perhatikan bangun datar segiempat pada gambar di atas. Besar sudut Q yang belum diketahui adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Menentukan Sudut Q pada Segiempat</text>
            <polygon points="185,145 415,145 370,50 215,65" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="218" y="132" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">70°</text>
            <text x="242" y="88" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">115°</text>
            <text x="344" y="76" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">95°</text>
            <text x="380" y="132" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Q</text>
          </svg>`,
          gambarCaption: "Bangun segiempat memiliki tiga sudut sebesar 70°, 115°, dan 95°, sehingga sudut keempatnya Q = 360° - (70° + 115° + 95°) = 80°.",
          opsi: [
            "70°",
            "75°",
            "80°",
            "90°"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 80°.</strong></p><p>Ingat bahwa jumlah keempat sudut dalam setiap bangun segiempat adalah 360°:</p><div class="formula-box">Q = 360° - (70° + 115° + 95°)<br>Q = 360° - 280° = 80°</div><ol><li>Jumlahkan ketiga sudut yang sudah diketahui: 70° + 115° + 95° = <strong>280°</strong>.</li><li>Kurangkan dari 360°: 360° - 280° = <strong>80°</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Jumlah keempat sudut dalam segiempat apa pun selalu tepat 360°."
        }
      ],
    },

    // =====================================================================
    // BAB 9 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-9",
      nomor: 9,
      judul: "Penyajian dan Analisis Data",

      materi: [
  {
    judul: "Subbab 1: Mengumpulkan, Mengurutkan, dan Menyajikan Data dalam Tabel",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Data</strong> adalah kumpulan informasi atau keterangan nyata yang diperoleh dari hasil pengamatan, wawancara/survei, atau pengukuran (misalnya tinggi badan, nilai ulangan, atau buah kesukaan teman sekelas).</p>
      <p>Agar mudah dibaca, data mentah yang masih acak sebaiknya <strong>diurutkan</strong> terlebih dahulu, lalu disajikan dalam bentuk <strong>tabel</strong> menggunakan <strong>turus</strong> (tanda garis hitung berkelompok 5).</p>
      <p><strong>Contoh Tabel Buah Kesukaan Siswa Kelas 4:</strong></p>
      <table>
        <tr><th>Jenis Buah</th><th>Turus</th><th>Banyak Siswa</th></tr>
        <tr><td>Mangga</td><td><s>||||</s></td><td>5</td></tr>
        <tr><td>Apel</td><td>|||</td><td>3</td></tr>
        <tr><td>Jeruk</td><td><s>||||</s> |</td><td>6</td></tr>
        <tr><td>Pisang</td><td>||||</td><td>4</td></tr>
        <tr><td><strong>Jumlah Total</strong></td><td>—</td><td><strong>18</strong></td></tr>
      </table>
      <div class="formula-box">Aturan Turus:<br>Setiap 4 garis tegak lalu 1 garis miring (<s>||||</s>) bernilai <strong>5</strong>. Ini memudahkan kita menghitung cepat secara kelipatan 5!</div>
    `,
    catatan: "Setelah selesai membuat tabel, selalu jumlahkan kolom 'Banyak Siswa' dan cocokkan dengan jumlah seluruh data awal agar tidak ada data yang terlewat."
  },
  {
    judul: "Subbab 2: Membaca dan Menyajikan Data dalam Diagram Gambar (Piktogram)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="220" rx="12" fill="#F8FAFC"/>
      <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Piktogram: Buah Kesukaan Siswa Kelas 4</text>

      <!-- Bingkai Tabel Piktogram -->
      <rect x="40" y="38" width="520" height="140" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <line x1="165" y1="38" x2="165" y2="178" stroke="#CBD5E1" stroke-width="1.5"/>
      <line x1="40" y1="73" x2="560" y2="73" stroke="#E2E8F0" stroke-width="1.2"/>
      <line x1="40" y1="108" x2="560" y2="108" stroke="#E2E8F0" stroke-width="1.2"/>
      <line x1="40" y1="143" x2="560" y2="143" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Baris 1: Mangga (5) -->
      <text x="102" y="60" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Mangga</text>
      <circle cx="205" cy="55" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <circle cx="255" cy="55" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <circle cx="305" cy="55" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <circle cx="355" cy="55" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <circle cx="405" cy="55" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>

      <!-- Baris 2: Apel (3) -->
      <text x="102" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Apel</text>
      <circle cx="205" cy="90" r="11" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
      <circle cx="255" cy="90" r="11" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
      <circle cx="305" cy="90" r="11" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>

      <!-- Baris 3: Jeruk (6) -->
      <text x="102" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Jeruk</text>
      <circle cx="205" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <circle cx="255" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <circle cx="305" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <circle cx="355" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <circle cx="405" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <circle cx="455" cy="125" r="11" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>

      <!-- Baris 4: Pisang (4) -->
      <text x="102" y="165" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Pisang</text>
      <circle cx="205" cy="160" r="11" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
      <circle cx="255" cy="160" r="11" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
      <circle cx="305" cy="160" r="11" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
      <circle cx="355" cy="160" r="11" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>

      <!-- Keterangan Skala -->
      <circle cx="208" cy="200" r="7" fill="#64748B"/>
      <text x="322" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">Keterangan: 1 gambar mewakili 1 siswa</text>
    </svg>`,
    gambarCaption: "Diagram gambar (piktogram) menampilkan jumlah data menggunakan simbol gambar yang sejajar dan sama besar.",
    isi: `
      <p><strong>Diagram gambar (piktogram)</strong> adalah cara menyajikan data menggunakan gambar atau simbol tertentu untuk mewakili jumlah data.</p>
      <p><strong>Cara membaca piktogram:</strong></p>
      <ol>
        <li>Perhatikan bagian <strong>Keterangan</strong> di bawah diagram untuk mengetahui nilai 1 gambar.</li>
        <li>Hitung jumlah gambar pada setiap baris kategori.</li>
        <li>Kalikan jumlah gambar dengan nilai pada keterangan.</li>
      </ol>
      <div class="formula-box">Banyak Data = Jumlah Gambar × Nilai 1 Gambar</div>
      <p><strong>Contoh:</strong> Jika pada keterangan tertulis <strong>1 gambar mewakili 2 siswa</strong> dan pada baris Jeruk terdapat 4 gambar, maka banyak siswa penyuka jeruk = 4 × 2 = <strong>8 siswa</strong>.</p>
    `,
    catatan: "Jebakan paling sering di piktogram: lupa membaca Keterangan! Cek dulu apakah 1 gambar mewakili 1 siswa, 2 siswa, atau 5 siswa."
  },
  {
    judul: "Subbab 3: Membaca dan Menyajikan Data dalam Diagram Batang",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
      <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Diagram Batang: Makanan Kesukaan Siswa Kelas 4</text>

      <!-- Garis Bantu Horizontal (1 sampai 6) -->
      <line x1="90" y1="65" x2="545" y2="65" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="90" y1="85" x2="545" y2="85" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="90" y1="105" x2="545" y2="105" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="90" y1="125" x2="545" y2="125" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="90" y1="145" x2="545" y2="145" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="90" y1="165" x2="545" y2="165" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/>

      <!-- Sumbu Tegak & Mendatar -->
      <line x1="90" y1="48" x2="90" y2="185" stroke="#334155" stroke-width="2.2"/>
      <line x1="90" y1="185" x2="550" y2="185" stroke="#334155" stroke-width="2.2"/>

      <!-- Angka Skala Sumbu Tegak (0 - 6) -->
      <text x="76" y="189" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">0</text>
      <text x="76" y="169" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">1</text>
      <text x="76" y="149" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">2</text>
      <text x="76" y="129" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">3</text>
      <text x="76" y="109" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">4</text>
      <text x="76" y="89" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">5</text>
      <text x="76" y="69" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">6</text>

      <!-- Judul Sumbu Tegak -->
      <text x="36" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 36 122)">Banyak Siswa</text>

      <!-- Batang 1: Soto (3) -->
      <rect x="125" y="125" width="64" height="60" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
      <text x="157" y="118" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">3</text>
      <text x="157" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Soto</text>

      <!-- Batang 2: Sate (5) -->
      <rect x="235" y="85" width="64" height="100" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <text x="267" y="78" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803D">5</text>
      <text x="267" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Sate</text>

      <!-- Batang 3: Sop (6) -->
      <rect x="345" y="65" width="64" height="120" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <text x="377" y="58" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B45309">6</text>
      <text x="377" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Sop</text>

      <!-- Batang 4: Bakso (4) -->
      <rect x="455" y="105" width="64" height="80" rx="4" fill="#EC4899" stroke="#BE185D" stroke-width="1.5"/>
      <text x="487" y="98" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#BE185D">4</text>
      <text x="487" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Bakso</text>

      <!-- Judul Sumbu Mendatar -->
      <text x="320" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Jenis Makanan</text>
    </svg>`,
    gambarCaption: "Tinggi setiap batang menunjukkan banyak data sesuai angka pada sumbu tegak (skala satu satuan).",
    isi: `
      <p><strong>Diagram batang</strong> menyajikan data menggunakan persegi panjang (batang) yang lebarnya sama. Semakin tinggi batang, semakin banyak jumlah datanya.</p>
      <ul>
        <li><strong>Sumbu Mendatar (Bawah):</strong> Menunjukkan nama kategori data (contoh: jenis makanan).</li>
        <li><strong>Sumbu Tegak (Kiri):</strong> Menunjukkan banyak data dengan skala yang teratur (contoh: 0, 1, 2, 3, 4, 5, 6).</li>
      </ul>
      <p><strong>Langkah membuat diagram batang:</strong></p>
      <ol>
        <li>Buat sumbu mendatar dan sumbu tegak yang saling tegak lurus.</li>
        <li>Tulis kategori di sumbu mendatar dan angka skala berjarak sama di sumbu tegak (mulai dari 0).</li>
        <li>Gambar batang untuk setiap kategori dengan tinggi tepat sesuai nilainya, dan beri jarak antar batang.</li>
      </ol>
    `,
    catatan: "Saat membaca tinggi batang yang agak jauh dari sumbu kiri, ikuti garis putus-putus mendatar (atau gunakan penggaris) agar tidak salah melihat angka!"
  },
  {
    judul: "Subbab 4: Menganalisis dan Menafsirkan Informasi dari Data",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Setelah membaca tabel, piktogram, atau diagram batang, kita dapat <strong>menganalisis dan menarik kesimpulan</strong> dari data tersebut.</p>
      <p>Berdasarkan <strong>Diagram Batang Makanan Kesukaan</strong> di Subbab 3 (Soto = 3, Sate = 5, Sop = 6, Bakso = 4), perhatikan cara menjawab pertanyaan analisis berikut:</p>
      <table>
        <tr><th>Jenis Pertanyaan</th><th>Cara Mencari</th><th>Hasil Analisis</th></tr>
        <tr>
          <td><strong>Data Paling Banyak</strong></td>
          <td>Cari batang paling tinggi / angka terbesar.</td>
          <td><strong>Sop</strong> (6 siswa)</td>
        </tr>
        <tr>
          <td><strong>Data Paling Sedikit</strong></td>
          <td>Cari batang paling pendek / angka terkecil.</td>
          <td><strong>Soto</strong> (3 siswa)</td>
        </tr>
        <tr>
          <td><strong>Selisih Dua Data</strong></td>
          <td>Nilai lebih besar dikurangi nilai lebih kecil.</td>
          <td>Selisih Sop &amp; Soto = 6 - 3 = <strong>3 siswa</strong></td>
        </tr>
        <tr>
          <td><strong>Jumlah Total Data</strong></td>
          <td>Jumlahkan nilai seluruh kategori.</td>
          <td>3 + 5 + 6 + 4 = <strong>18 siswa</strong></td>
        </tr>
      </table>
      <div class="formula-box">
        Kata Kunci Soal Analisis Data:<br>
        • <strong>Selisih / lebih banyak berapa</strong> → Kurangkan (Besar - Kecil)<br>
        • <strong>Jumlah seluruhnya / total</strong> → Tambahkan semua kategori
      </div>
    `,
    catatan: "Baca pertanyaan dengan teliti! Jika ditanya 'makanan apa', jawab namanya (Sop). Jika ditanya 'berapa banyak siswa', jawab angkanya (6 siswa)."
  }
],
      latihan: [
        {
          id: "b9-l1",
          soal: "Hasil nilai ulangan Matematika 10 siswa kelas 4 adalah sebagai berikut: 80, 70, 90, 80, 100, 70, 80, 90, 80, 70. Banyak siswa yang memperoleh nilai 80 adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "2 siswa",
            "3 siswa",
            "4 siswa",
            "5 siswa"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 4 siswa.</strong></p><p>Urutkan data nilai ulangan dari yang terkecil ke terbesar agar mudah dihitung:</p><div class="formula-box">70, 70, 70, 80, 80, 80, 80, 90, 90, 100</div><ol><li>Nilai 70 muncul sebanyak 3 kali.</li><li>Nilai 80 muncul sebanyak <strong>4 kali</strong>.</li><li>Nilai 90 muncul sebanyak 2 kali dan nilai 100 sebanyak 1 kali (total 3 + 4 + 2 + 1 = 10 siswa).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Selalu urutkan data mentah dari terkecil ke terbesar atau coret angka yang sudah dihitung agar tidak ada data yang terlewat."
        },
        {
          id: "b9-l2",
          soal: "Perhatikan tabel turus data ekstrakurikuler siswa kelas 4 pada gambar di atas. Banyak siswa yang mengikuti ekstrakurikuler Futsal (huruf X) adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="220" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Tabel Data Ekstrakurikuler Siswa Kelas 4</text>
            <!-- Bingkai Tabel -->
            <rect x="40" y="42" width="520" height="160" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <rect x="40" y="42" width="520" height="32" rx="6" fill="#DBEAFE"/>
            <line x1="40" y1="74" x2="560" y2="74" stroke="#93C5FD" stroke-width="1.5"/>
            <line x1="40" y1="106" x2="560" y2="106" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="138" x2="560" y2="138" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="170" x2="560" y2="170" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="195" y1="42" x2="195" y2="202" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="435" y1="42" x2="435" y2="202" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Header -->
            <text x="117" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Ekstrakurikuler</text>
            <text x="315" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Turus</text>
            <text x="497" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Banyak Siswa</text>
            <!-- Baris 1: Pramuka (12) -->
            <text x="117" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Pramuka</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="81" x2="215" y2="99"/><line x1="222" y1="81" x2="222" y2="99"/><line x1="229" y1="81" x2="229" y2="99"/><line x1="236" y1="81" x2="236" y2="99"/><line x1="211" y1="97" x2="240" y2="83"/>
              <line x1="258" y1="81" x2="258" y2="99"/><line x1="265" y1="81" x2="265" y2="99"/><line x1="272" y1="81" x2="272" y2="99"/><line x1="279" y1="81" x2="279" y2="99"/><line x1="254" y1="97" x2="283" y2="83"/>
              <line x1="301" y1="81" x2="301" y2="99"/><line x1="308" y1="81" x2="308" y2="99"/>
            </g>
            <text x="497" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">12</text>
            <!-- Baris 2: Melukis (8) -->
            <text x="117" y="127" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Melukis</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="113" x2="215" y2="131"/><line x1="222" y1="113" x2="222" y2="131"/><line x1="229" y1="113" x2="229" y2="131"/><line x1="236" y1="113" x2="236" y2="131"/><line x1="211" y1="129" x2="240" y2="115"/>
              <line x1="258" y1="113" x2="258" y2="131"/><line x1="265" y1="113" x2="265" y2="131"/><line x1="272" y1="113" x2="272" y2="131"/>
            </g>
            <text x="497" y="127" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">8</text>
            <!-- Baris 3: Futsal (14) -->
            <text x="117" y="159" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Futsal</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="145" x2="215" y2="163"/><line x1="222" y1="145" x2="222" y2="163"/><line x1="229" y1="145" x2="229" y2="163"/><line x1="236" y1="145" x2="236" y2="163"/><line x1="211" y1="161" x2="240" y2="147"/>
              <line x1="258" y1="145" x2="258" y2="163"/><line x1="265" y1="145" x2="265" y2="163"/><line x1="272" y1="145" x2="272" y2="163"/><line x1="279" y1="145" x2="279" y2="163"/><line x1="254" y1="161" x2="283" y2="147"/>
              <line x1="301" y1="145" x2="301" y2="163"/><line x1="308" y1="145" x2="308" y2="163"/><line x1="315" y1="145" x2="315" y2="163"/><line x1="322" y1="145" x2="322" y2="163"/>
            </g>
            <text x="497" y="159" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">X</text>
            <!-- Baris 4: Menari (6) -->
            <text x="117" y="191" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Menari</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="177" x2="215" y2="195"/><line x1="222" y1="177" x2="222" y2="195"/><line x1="229" y1="177" x2="229" y2="195"/><line x1="236" y1="177" x2="236" y2="195"/><line x1="211" y1="193" x2="240" y2="179"/>
              <line x1="258" y1="177" x2="258" y2="195"/>
            </g>
            <text x="497" y="191" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">6</text>
          </svg>`,
          gambarCaption: "Baris Futsal memuat 2 kelompok turus penuh (masing-masing bernilai 5) ditambah 4 garis tegak, sehingga X = 5 + 5 + 4 = 14 siswa.",
          opsi: [
            "12 siswa",
            "14 siswa",
            "13 siswa",
            "15 siswa"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 14 siswa.</strong></p><p>Setiap 1 ikat turus (4 garis tegak dan 1 garis miring) bernilai 5:</p><div class="formula-box">X = (2 × 5) + 4 = 10 + 4 = 14 siswa</div><ol><li>Pada baris Futsal terdapat <strong>2 ikat penuh</strong> turus = 2 × 5 = 10.</li><li>Di sebelahnya terdapat <strong>4 garis tegak</strong> = 4.</li><li>Jumlahkan keduanya: 10 + 4 = <strong>14 siswa</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Setiap satu ikat turus yang dicoret miring selalu bernilai 5, sehingga kamu cukup menghitung kelipatan 5 lalu menambahkan sisa garis tegaknya."
        },
        {
          id: "b9-l3",
          soal: "Jumlah seluruh siswa kelas 4A adalah 28 siswa. Berdasarkan tabel data hobi siswa, terdapat 7 siswa hobi membaca, 6 siswa hobi menggambar, 9 siswa hobi bermain bola, dan sisanya hobi bersepeda. Banyak siswa yang hobi bersepeda adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "6 siswa",
            "5 siswa",
            "7 siswa",
            "8 siswa"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 6 siswa.</strong></p><p>Jumlahkan banyak siswa dari hobi yang sudah diketahui, lalu kurangkan dari jumlah seluruh siswa kelas 4A:</p><div class="formula-box">Hobi diketahui = 7 + 6 + 9 = 22 siswa<br>Hobi bersepeda = 28 - 22 = 6 siswa</div><ol><li>Total siswa yang hobinya diketahui: 7 + 6 + 9 = <strong>22 siswa</strong>.</li><li>Banyak siswa yang hobi bersepeda: 28 - 22 = <strong>6 siswa</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Jumlah semua kategori dalam tabel harus sama dengan total keseluruhan data; kategori yang hilang dicari dengan mengurangkan total terhadap jumlah kategori lainnya."
        },
        {
          id: "b9-l4",
          soal: "Perhatikan diagram gambar (piktogram) peminjaman buku perpustakaan pada gambar di atas. Banyak buku yang dipinjam siswa pada hari Rabu adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="220" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Piktogram: Peminjaman Buku Perpustakaan</text>
            <!-- Bingkai Tabel -->
            <rect x="40" y="38" width="520" height="140" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="165" y1="38" x2="165" y2="178" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="40" y1="73" x2="560" y2="73" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="108" x2="560" y2="108" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="143" x2="560" y2="143" stroke="#E2E8F0" stroke-width="1.2"/>
            <!-- Senin (4 buku) -->
            <text x="102" y="60" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Senin</text>
            <g fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5">
              <rect x="195" y="46" width="24" height="18" rx="2"/><rect x="245" y="46" width="24" height="18" rx="2"/><rect x="295" y="46" width="24" height="18" rx="2"/><rect x="345" y="46" width="24" height="18" rx="2"/>
            </g>
            <!-- Selasa (3 buku) -->
            <text x="102" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Selasa</text>
            <g fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5">
              <rect x="195" y="81" width="24" height="18" rx="2"/><rect x="245" y="81" width="24" height="18" rx="2"/><rect x="295" y="81" width="24" height="18" rx="2"/>
            </g>
            <!-- Rabu (5 buku) -->
            <text x="102" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Rabu</text>
            <g fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5">
              <rect x="195" y="116" width="24" height="18" rx="2"/><rect x="245" y="116" width="24" height="18" rx="2"/><rect x="295" y="116" width="24" height="18" rx="2"/><rect x="345" y="116" width="24" height="18" rx="2"/><rect x="395" y="116" width="24" height="18" rx="2"/>
            </g>
            <!-- Kamis (2 buku) -->
            <text x="102" y="165" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Kamis</text>
            <g fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5">
              <rect x="195" y="151" width="24" height="18" rx="2"/><rect x="245" y="151" width="24" height="18" rx="2"/>
            </g>
            <!-- Keterangan -->
            <rect x="172" y="191" width="20" height="15" rx="2" fill="#3B82F6" stroke="#1E40AF" stroke-width="1.5"/>
            <text x="322" y="203" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">Keterangan: 1 gambar mewakili 2 buku</text>
          </svg>`,
          gambarCaption: "Baris hari Rabu memuat 5 simbol buku dengan keterangan 1 gambar mewakili 2 buku, sehingga banyak bukunya adalah 5 × 2 = 10 buku.",
          opsi: [
            "5 buku",
            "8 buku",
            "12 buku",
            "10 buku"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 10 buku.</strong></p><p>Perhatikan jumlah gambar pada baris Rabu dan nilai skala pada bagian keterangan:</p><div class="formula-box">Banyak Buku = Jumlah Gambar × Nilai 1 Gambar<br>Rabu = 5 × 2 = 10 buku</div><ol><li>Pada baris hari Rabu terdapat <strong>5</strong> gambar buku.</li><li>Pada keterangan tertulis 1 gambar mewakili <strong>2 buku</strong>.</li><li>Kalikan keduanya: 5 × 2 = <strong>10 buku</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Jangan lupa membaca Keterangan di bawah piktogram! Karena 1 gambar mewakili 2 buku, jawabannya adalah 10 buku, bukan 5 buku."
        },
        {
          id: "b9-l5",
          soal: "Pada sebuah piktogram data warna kesukaan siswa SD, keterangan menuliskan bahwa 1 gambar bintang mewakili 5 siswa. Jika pada baris warna Biru terdapat 6 gambar bintang, banyak siswa yang menyukai warna Biru adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "11 siswa",
            "25 siswa",
            "30 siswa",
            "35 siswa"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 30 siswa.</strong></p><p>Kalikan banyaknya gambar bintang dengan nilai perwakilan satu gambar:</p><div class="formula-box">Banyak Siswa = 6 gambar × 5 siswa = 30 siswa</div><ol><li>Jumlah simbol bintang pada warna Biru = <strong>6</strong>.</li><li>Setiap 1 simbol mewakili <strong>5 siswa</strong>.</li><li>Total penyuka warna Biru = 6 × 5 = <strong>30 siswa</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada piktogram, banyak data sebenarnya selalu diperoleh dari (Jumlah Gambar) × (Nilai 1 Gambar)."
        },
        {
          id: "b9-l6",
          soal: "Saat membuat diagram batang tegak untuk menyajikan data 'Jumlah Pengunjung Perpustakaan per Hari', keterangan nama hari (Senin sampai Jumat) dan angka skala banyak pengunjung secara berturut-turut diletakkan pada ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sumbu mendatar dan sumbu tegak",
            "Sumbu tegak dan sumbu mendatar",
            "Keduanya pada sumbu mendatar",
            "Keduanya pada sumbu tegak"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. Sumbu mendatar dan sumbu tegak.</strong></p><p>Ingat fungsi kedua sumbu pada diagram batang tegak:</p><div class="formula-box">Sumbu Mendatar (bawah) → Nama Kategori (Senin, Selasa, ...)<br>Sumbu Tegak (kiri) → Skala Banyak Data (0, 2, 4, ...)</div><ol><li>Nama kategori (nama hari) diletakkan berjajar di <strong>sumbu mendatar</strong>.</li><li>Angka skala banyak pengunjung diletakkan berurutan dari 0 ke atas di <strong>sumbu tegak</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada diagram batang tegak, kategori selalu di sumbu mendatar (bawah), sedangkan tinggi batang mengikuti skala angka di sumbu tegak (kiri)."
        },
        {
          id: "b9-l7",
          soal: "Perhatikan diagram batang hasil panen buah di kebun Pak Tani pada gambar di atas. Berat hasil panen buah Apel adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Diagram Batang: Hasil Panen Buah Pak Tani (kg)</text>
            <!-- Garis Bantu Horizontal (2 sampai 12) -->
            <line x1="90" y1="65" x2="545" y2="65" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="85" x2="545" y2="85" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="105" x2="545" y2="105" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="125" x2="545" y2="125" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="145" x2="545" y2="145" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="165" x2="545" y2="165" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Sumbu Tegak & Mendatar -->
            <line x1="90" y1="48" x2="90" y2="185" stroke="#334155" stroke-width="2.2"/>
            <line x1="90" y1="185" x2="550" y2="185" stroke="#334155" stroke-width="2.2"/>
            <!-- Skala Sumbu Tegak (0 - 12, kelipatan 2) -->
            <text x="76" y="189" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">0</text>
            <text x="76" y="169" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">2</text>
            <text x="76" y="149" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">4</text>
            <text x="76" y="129" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">6</text>
            <text x="76" y="109" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">8</text>
            <text x="76" y="89" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">10</text>
            <text x="76" y="69" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">12</text>
            <text x="36" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 36 122)">Berat (kg)</text>
            <!-- Batang 1: Mangga (10) -->
            <rect x="125" y="85" width="64" height="100" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <text x="157" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Mangga</text>
            <!-- Batang 2: Jeruk (6) -->
            <rect x="235" y="125" width="64" height="60" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <text x="267" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Jeruk</text>
            <!-- Batang 3: Apel (8) -->
            <rect x="345" y="105" width="64" height="80" rx="4" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
            <text x="377" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Apel</text>
            <!-- Batang 4: Jambu (4) -->
            <rect x="455" y="145" width="64" height="40" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
            <text x="487" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Jambu</text>
            <text x="320" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Jenis Buah</text>
          </svg>`,
          gambarCaption: "Diagram batang menunjukkan hasil panen Mangga = 10 kg, Jeruk = 6 kg, Apel = 8 kg, dan Jambu = 4 kg.",
          opsi: [
            "6 kg",
            "8 kg",
            "10 kg",
            "4 kg"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 8 kg.</strong></p><p>Ikuti garis putus-putus mendatar dari puncak batang Apel ke arah angka di sumbu tegak sebelah kiri:</p><div class="formula-box">Mangga = 10 kg | Jeruk = 6 kg | Apel = 8 kg | Jambu = 4 kg</div><ol><li>Temukan batang berwarna merah dengan label <strong>Apel</strong> di sumbu mendatar.</li><li>Tarik garis lurus dari puncak batang Apel ke sumbu tegak kiri; garis tersebut tepat menunjuk angka <strong>8</strong>.</li><li>Jadi berat hasil panen buah Apel adalah <strong>8 kg</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Ikuti garis bantu putus-putus dari puncak batang langsung ke sumbu tegak di sebelah kiri agar tidak salah membaca angka skalanya."
        },
        {
          id: "b9-l8",
          soal: "Data banyak kendaraan yang melintas di depan sekolah dalam 15 menit adalah: Sepeda 14 buah, Sepeda motor 25 buah, Mobil 11 buah, dan Angkutan umum 8 buah. Jenis kendaraan yang paling banyak dan paling sedikit melintas secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Sepeda motor dan Mobil",
            "Sepeda dan Angkutan umum",
            "Mobil dan Sepeda motor",
            "Sepeda motor dan Angkutan umum"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. Sepeda motor dan Angkutan umum.</strong></p><p>Bandingkan jumlah keempat jenis kendaraan tersebut:</p><div class="formula-box">25 (Sepeda motor) &gt; 14 (Sepeda) &gt; 11 (Mobil) &gt; 8 (Angkutan umum)</div><ol><li>Angka terbesar adalah 25, yaitu <strong>Sepeda motor</strong> (paling banyak).</li><li>Angka terkecil adalah 8, yaitu <strong>Angkutan umum</strong> (paling sedikit).</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Perhatikan urutan yang diminta soal: 'paling banyak' disebut lebih dulu, baru diikuti 'paling sedikit'."
        },
        {
          id: "b9-l9",
          soal: "Hasil survei minuman kesukaan siswa kelas 4 mencatat: Susu cokelat 12 siswa, Jus mangga 9 siswa, Es jeruk 15 siswa, dan Teh manis 6 siswa. Selisih banyak siswa yang menyukai Es jeruk dan Teh manis adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "6 siswa",
            "9 siswa",
            "11 siswa",
            "21 siswa"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 9 siswa.</strong></p><p>Kata <em>selisih</em> berarti mengurangkan nilai yang lebih besar dengan nilai yang lebih kecil:</p><div class="formula-box">Selisih = Es jeruk - Teh manis = 15 - 6 = 9 siswa</div><ol><li>Banyak siswa penyuka Es jeruk = <strong>15 siswa</strong>.</li><li>Banyak siswa penyuka Teh manis = <strong>6 siswa</strong>.</li><li>Selisih keduanya = 15 - 6 = <strong>9 siswa</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Kata 'selisih' atau 'lebih banyak berapa' dalam analisis data selalu dihitung dengan pengurangan (Besar - Kecil)."
        },
        {
          id: "b9-l10",
          soal: "Sebuah toko kue mencatat penjualan donat selama empat hari berturut-turut: Senin terjual 18 donat, Selasa 24 donat, Rabu 16 donat, dan Kamis 22 donat. Jumlah seluruh donat yang terjual selama empat hari tersebut adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "70 donat",
            "78 donat",
            "80 donat",
            "82 donat"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 80 donat.</strong></p><p>Jumlahkan seluruh data penjualan dari Senin sampai Kamis:</p><div class="formula-box">Total = 18 + 24 + 16 + 22 = 80 donat</div><ol><li>Kelompokkan pasangan yang menghasilkan puluhan bulat agar cepat: (18 + 22) = <strong>40</strong>.</li><li>Jumlahkan pasangan lainnya: (24 + 16) = <strong>40</strong>.</li><li>Total seluruhnya = 40 + 40 = <strong>80 donat</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Saat menjumlahkan banyak angka, pasangkan angka yang satuannya berjumlah 10 (seperti 18 + 22 = 40 dan 24 + 16 = 40) agar lebih cepat dan bebas salah hitung."
        }
      ],
      sas: [
        {
          id: "b9-s1",
          soal: "Perhatikan tabel data ukuran sepatu 32 siswa kelas 4B pada gambar di atas. Banyak siswa yang memakai ukuran sepatu 35 (huruf P) adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 250" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="250" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Tabel Data Ukuran Sepatu Siswa Kelas 4B</text>
            <!-- Bingkai Tabel -->
            <rect x="40" y="42" width="520" height="192" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <rect x="40" y="42" width="520" height="32" rx="6" fill="#DBEAFE"/>
            <rect x="40" y="202" width="520" height="32" rx="6" fill="#F1F5F9"/>
            <line x1="40" y1="74" x2="560" y2="74" stroke="#93C5FD" stroke-width="1.5"/>
            <line x1="40" y1="106" x2="560" y2="106" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="138" x2="560" y2="138" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="170" x2="560" y2="170" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="202" x2="560" y2="202" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="195" y1="42" x2="195" y2="234" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="435" y1="42" x2="435" y2="234" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Header -->
            <text x="117" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Ukuran Sepatu</text>
            <text x="315" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Turus</text>
            <text x="497" y="63" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Banyak Siswa</text>
            <!-- Baris 1: 33 (7) -->
            <text x="117" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">33</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="81" x2="215" y2="99"/><line x1="222" y1="81" x2="222" y2="99"/><line x1="229" y1="81" x2="229" y2="99"/><line x1="236" y1="81" x2="236" y2="99"/><line x1="211" y1="97" x2="240" y2="83"/>
              <line x1="258" y1="81" x2="258" y2="99"/><line x1="265" y1="81" x2="265" y2="99"/>
            </g>
            <text x="497" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">7</text>
            <!-- Baris 2: 34 (11) -->
            <text x="117" y="127" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">34</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="113" x2="215" y2="131"/><line x1="222" y1="113" x2="222" y2="131"/><line x1="229" y1="113" x2="229" y2="131"/><line x1="236" y1="113" x2="236" y2="131"/><line x1="211" y1="129" x2="240" y2="115"/>
              <line x1="258" y1="113" x2="258" y2="131"/><line x1="265" y1="113" x2="265" y2="131"/><line x1="272" y1="113" x2="272" y2="131"/><line x1="279" y1="113" x2="279" y2="131"/><line x1="254" y1="129" x2="283" y2="115"/>
              <line x1="301" y1="113" x2="301" y2="131"/>
            </g>
            <text x="497" y="127" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">11</text>
            <!-- Baris 3: 35 (P = 9) -->
            <text x="117" y="159" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">35</text>
            <text x="315" y="159" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#94A3B8">...</text>
            <text x="497" y="159" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#DC2626">P</text>
            <!-- Baris 4: 36 (5) -->
            <text x="117" y="191" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">36</text>
            <g stroke="#1E293B" stroke-width="2">
              <line x1="215" y1="177" x2="215" y2="195"/><line x1="222" y1="177" x2="222" y2="195"/><line x1="229" y1="177" x2="229" y2="195"/><line x1="236" y1="177" x2="236" y2="195"/><line x1="211" y1="193" x2="240" y2="179"/>
            </g>
            <text x="497" y="191" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">5</text>
            <!-- Baris Total -->
            <text x="117" y="223" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E3A8A">Jumlah Total</text>
            <text x="315" y="223" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748B">—</text>
            <text x="497" y="223" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E3A8A">32</text>
          </svg>`,
          gambarCaption: "Dari total 32 siswa, ukuran 33 ada 7 siswa, ukuran 34 ada 11 siswa, dan ukuran 36 ada 5 siswa, sehingga P = 32 - (7 + 11 + 5) = 9 siswa.",
          opsi: [
            "7 siswa",
            "8 siswa",
            "9 siswa",
            "10 siswa"
          ],
          kunci: 2,
          pembahasan: `<p><strong>Jawaban benar: C. 9 siswa.</strong></p><p>Jumlahkan banyak siswa yang sudah diketahui pada tabel, lalu kurangkan dari jumlah total 32 siswa:</p><div class="formula-box">Diketahui = 7 + 11 + 5 = 23 siswa<br>P = 32 - 23 = 9 siswa</div><ol><li>Ukuran 33 = 7 siswa, ukuran 34 = 11 siswa, dan ukuran 36 = 5 siswa.</li><li>Jumlah ketiganya = 7 + 11 + 5 = <strong>23 siswa</strong>.</li><li>Banyak siswa berukuran sepatu 35 (huruf P) = 32 - 23 = <strong>9 siswa</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Untuk mencari data yang kosong pada tabel frekuensi, kurangkan jumlah total seluruh data dengan jumlah kategori yang sudah diketahui."
        },
        {
          id: "b9-s2",
          soal: "Perhatikan diagram gambar (piktogram) penjualan kue bolu di Toko Makmur pada gambar di atas. Jumlah seluruh kue bolu yang terjual pada hari Selasa dan Kamis adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="220" rx="12" fill="#F8FAFC"/>
            <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Piktogram: Penjualan Kue Bolu Toko Makmur</text>
            <!-- Bingkai Tabel -->
            <rect x="40" y="38" width="520" height="140" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="165" y1="38" x2="165" y2="178" stroke="#CBD5E1" stroke-width="1.5"/>
            <line x1="40" y1="73" x2="560" y2="73" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="108" x2="560" y2="108" stroke="#E2E8F0" stroke-width="1.2"/>
            <line x1="40" y1="143" x2="560" y2="143" stroke="#E2E8F0" stroke-width="1.2"/>
            <!-- Senin (3) -->
            <text x="102" y="60" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Senin</text>
            <g fill="#F59E0B" stroke="#B45309" stroke-width="1.5">
              <rect x="195" y="46" width="22" height="18" rx="3"/><rect x="245" y="46" width="22" height="18" rx="3"/><rect x="295" y="46" width="22" height="18" rx="3"/>
            </g>
            <!-- Selasa (5) -->
            <text x="102" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Selasa</text>
            <g fill="#F59E0B" stroke="#B45309" stroke-width="1.5">
              <rect x="195" y="81" width="22" height="18" rx="3"/><rect x="245" y="81" width="22" height="18" rx="3"/><rect x="295" y="81" width="22" height="18" rx="3"/><rect x="345" y="81" width="22" height="18" rx="3"/><rect x="395" y="81" width="22" height="18" rx="3"/>
            </g>
            <!-- Rabu (4) -->
            <text x="102" y="130" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Rabu</text>
            <g fill="#F59E0B" stroke="#B45309" stroke-width="1.5">
              <rect x="195" y="116" width="22" height="18" rx="3"/><rect x="245" y="116" width="22" height="18" rx="3"/><rect x="295" y="116" width="22" height="18" rx="3"/><rect x="345" y="116" width="22" height="18" rx="3"/>
            </g>
            <!-- Kamis (6) -->
            <text x="102" y="165" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Kamis</text>
            <g fill="#F59E0B" stroke="#B45309" stroke-width="1.5">
              <rect x="195" y="151" width="22" height="18" rx="3"/><rect x="245" y="151" width="22" height="18" rx="3"/><rect x="295" y="151" width="22" height="18" rx="3"/><rect x="345" y="151" width="22" height="18" rx="3"/><rect x="395" y="151" width="22" height="18" rx="3"/><rect x="445" y="151" width="22" height="18" rx="3"/>
            </g>
            <!-- Keterangan -->
            <rect x="168" y="191" width="18" height="15" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <text x="322" y="203" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">Keterangan: 1 gambar mewakili 4 kotak</text>
          </svg>`,
          gambarCaption: "Selasa memuat 5 gambar (5 × 4 = 20 kotak) dan Kamis memuat 6 gambar (6 × 4 = 24 kotak), sehingga jumlah keduanya 44 kotak.",
          opsi: [
            "44 kotak",
            "40 kotak",
            "36 kotak",
            "11 kotak"
          ],
          kunci: 0,
          pembahasan: `<p><strong>Jawaban benar: A. 44 kotak.</strong></p><p>Hitung penjualan pada hari Selasa dan Kamis menggunakan skala 1 gambar = 4 kotak:</p><div class="formula-box">Selasa = 5 × 4 = 20 kotak<br>Kamis = 6 × 4 = 24 kotak<br>Jumlah = 20 + 24 = 44 kotak</div><ol><li>Hari Selasa terdapat 5 gambar = 5 × 4 = <strong>20 kotak</strong>.</li><li>Hari Kamis terdapat 6 gambar = 6 × 4 = <strong>24 kotak</strong>.</li><li>Jumlah seluruhnya pada Selasa dan Kamis = 20 + 24 = <strong>44 kotak</strong>.</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Kamu juga bisa menjumlahkan gambarnya dulu (5 + 6 = 11 gambar), baru dikalikan skala (11 × 4 = 44 kotak) agar lebih cepat."
        },
        {
          id: "b9-s3",
          soal: "Perhatikan diagram batang data penanaman bibit pohon oleh siswa SD Harapan pada gambar di atas. Banyak bibit pohon Trembesi dan Jati yang ditanam secara berturut-turut adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Diagram Batang: Penanaman Bibit Pohon</text>
            <!-- Garis Bantu Horizontal (5 sampai 30) -->
            <line x1="90" y1="65" x2="545" y2="65" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="85" x2="545" y2="85" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="105" x2="545" y2="105" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="125" x2="545" y2="125" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="145" x2="545" y2="145" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="165" x2="545" y2="165" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Sumbu -->
            <line x1="90" y1="48" x2="90" y2="185" stroke="#334155" stroke-width="2.2"/>
            <line x1="90" y1="185" x2="550" y2="185" stroke="#334155" stroke-width="2.2"/>
            <!-- Skala Sumbu Tegak (0 - 30, kelipatan 5) -->
            <text x="76" y="189" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">0</text>
            <text x="76" y="169" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">5</text>
            <text x="76" y="149" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">10</text>
            <text x="76" y="129" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">15</text>
            <text x="76" y="109" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">20</text>
            <text x="76" y="89" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">25</text>
            <text x="76" y="69" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">30</text>
            <text x="36" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 36 122)">Banyak Bibit</text>
            <!-- Batang 1: Jati (15) -->
            <rect x="125" y="125" width="64" height="60" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
            <text x="157" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Jati</text>
            <!-- Batang 2: Mahoni (25) -->
            <rect x="235" y="85" width="64" height="100" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <text x="267" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Mahoni</text>
            <!-- Batang 3: Trembesi (20) -->
            <rect x="345" y="105" width="64" height="80" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <text x="377" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Trembesi</text>
            <!-- Batang 4: Mangga (30) -->
            <rect x="455" y="65" width="64" height="120" rx="4" fill="#EC4899" stroke="#BE185D" stroke-width="1.5"/>
            <text x="487" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Mangga</text>
            <text x="320" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Jenis Pohon</text>
          </svg>`,
          gambarCaption: "Diagram batang menunjukkan penanaman bibit Jati = 15, Mahoni = 25, Trembesi = 20, dan Mangga = 30.",
          opsi: [
            "15 bibit dan 20 bibit",
            "20 bibit dan 15 bibit",
            "25 bibit dan 15 bibit",
            "20 bibit dan 25 bibit"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. 20 bibit dan 15 bibit.</strong></p><p>Baca tinggi masing-masing batang sesuai urutan yang ditanyakan soal (Trembesi lebih dulu, lalu Jati):</p><div class="formula-box">Trembesi = 20 bibit | Jati = 15 bibit</div><ol><li>Puncak batang <strong>Trembesi</strong> sejajar dengan angka <strong>20</strong> pada sumbu tegak.</li><li>Puncak batang <strong>Jati</strong> sejajar dengan angka <strong>15</strong> pada sumbu tegak.</li><li>Maka secara berturut-turut hasilnya adalah <strong>20 bibit dan 15 bibit</strong>.</li></ol>`,
          highlightTipe: "Kata Kunci",
          highlightIsi: "Perhatikan kata 'secara berturut-turut'! Karena Trembesi disebut pertama, angkanya (20) harus ditulis di depan Jati (15)."
        },
        {
          id: "b9-s4",
          soal: "Perhatikan diagram batang data pekerjaan orang tua siswa kelas 4 pada gambar di atas. Selisih banyak orang tua yang bekerja pada profesi paling banyak dan paling sedikit adalah ....",
          gambar: "",
          gambarSvg: `<svg viewBox="0 0 600 235" width="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="235" rx="12" fill="#F8FAFC"/>
            <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E293B">Diagram Batang: Pekerjaan Orang Tua Siswa</text>
            <!-- Garis Bantu Horizontal (3 sampai 18) -->
            <line x1="90" y1="65" x2="545" y2="65" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="85" x2="545" y2="85" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="105" x2="545" y2="105" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="125" x2="545" y2="125" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="145" x2="545" y2="145" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="90" y1="165" x2="545" y2="165" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Sumbu -->
            <line x1="90" y1="48" x2="90" y2="185" stroke="#334155" stroke-width="2.2"/>
            <line x1="90" y1="185" x2="550" y2="185" stroke="#334155" stroke-width="2.2"/>
            <!-- Skala Sumbu Tegak (0 - 18, kelipatan 3) -->
            <text x="76" y="189" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">0</text>
            <text x="76" y="169" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">3</text>
            <text x="76" y="149" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">6</text>
            <text x="76" y="129" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">9</text>
            <text x="76" y="109" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">12</text>
            <text x="76" y="89" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">15</text>
            <text x="76" y="69" text-anchor="end" font-family="sans-serif" font-size="12" fill="#475569">18</text>
            <text x="36" y="122" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 36 122)">Banyak Orang Tua</text>
            <!-- Batang 1: Petani (15) -->
            <rect x="125" y="85" width="64" height="100" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
            <text x="157" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Petani</text>
            <!-- Batang 2: Pedagang (18) -->
            <rect x="235" y="65" width="64" height="120" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
            <text x="267" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Pedagang</text>
            <!-- Batang 3: Guru (6) -->
            <rect x="345" y="145" width="64" height="40" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <text x="377" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Guru</text>
            <!-- Batang 4: Karyawan (12) -->
            <rect x="455" y="105" width="64" height="80" rx="4" fill="#8B5CF6" stroke="#6D28D9" stroke-width="1.5"/>
            <text x="487" y="204" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1E293B">Karyawan</text>
            <text x="320" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Jenis Pekerjaan</text>
          </svg>`,
          gambarCaption: "Pekerjaan terbanyak adalah Pedagang (18 orang) dan tersedikit adalah Guru (6 orang), sehingga selisihnya 18 - 6 = 12 orang.",
          opsi: [
            "6 orang",
            "9 orang",
            "15 orang",
            "12 orang"
          ],
          kunci: 3,
          pembahasan: `<p><strong>Jawaban benar: D. 12 orang.</strong></p><p>Cari batang paling tinggi (terbanyak) dan batang paling pendek (tersedikit), lalu hitung selisihnya:</p><div class="formula-box">Terbanyak (Pedagang) = 18 orang<br>Tersedikit (Guru) = 6 orang<br>Selisih = 18 - 6 = 12 orang</div><ol><li>Batang tertinggi adalah <strong>Pedagang</strong> yang sejajar dengan angka <strong>18</strong>.</li><li>Batang terpendek adalah <strong>Guru</strong> yang sejajar dengan angka <strong>6</strong>.</li><li>Hitung selisih keduanya: 18 - 6 = <strong>12 orang</strong>.</li></ol>`,
          highlightTipe: "Konsep Kunci",
          highlightIsi: "Pada diagram batang, nilai terbesar langsung terlihat dari batang tertinggi dan nilai terkecil dari batang terpendek."
        },
        {
          id: "b9-s5",
          soal: "Empat regu pramuka mengumpulkan botol plastik bekas untuk kegiatan daur ulang: Regu Elang mengumpulkan 26 botol, Regu Rajawali 34 botol, Regu Mawar 28 botol, dan Regu Melati 32 botol. Berdasarkan data tersebut, pernyataan yang benar adalah ....",
          gambar: "",
          gambarSvg: ``,
          gambarCaption: "",
          opsi: [
            "Jumlah seluruh botol plastik yang terkumpul adalah 110 botol",
            "Jumlah seluruh botol plastik yang terkumpul adalah 120 botol",
            "Regu Melati mengumpulkan botol plastik paling banyak",
            "Selisih botol Regu Rajawali dan Regu Elang adalah 12 botol"
          ],
          kunci: 1,
          pembahasan: `<p><strong>Jawaban benar: B. Jumlah seluruh botol plastik yang terkumpul adalah 120 botol.</strong></p><p>Periksa kebenaran setiap pernyataan berdasarkan data keempat regu pramuka:</p><div class="formula-box">Total = 26 + 34 + 28 + 32 = (26 + 34) + (28 + 32) = 60 + 60 = 120 botol</div><ol><li>Jumlah seluruh botol = 26 + 34 + 28 + 32 = <strong>120 botol</strong> (opsi B benar, opsi A salah).</li><li>Regu paling banyak adalah <strong>Regu Rajawali</strong> (34 botol), bukan Regu Melati (opsi C salah).</li><li>Selisih Regu Rajawali dan Regu Elang = 34 - 26 = <strong>8 botol</strong>, bukan 12 botol (opsi D salah).</li></ol>`,
          highlightTipe: "Trik Menjawab",
          highlightIsi: "Untuk mengecek total data dengan cepat, pasangkan bilangan yang angka satuannya berjumlah 10: (26 + 34 = 60) dan (28 + 32 = 60)."
        }
      ],
    },

  ]
});