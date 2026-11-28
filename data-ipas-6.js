window.EXTERNAL_PACKAGES = window.EXTERNAL_PACKAGES || [];

window.EXTERNAL_PACKAGES.push({
  // ================= IDENTITAS MAPEL (EDIT SESUAI MAPEL) =================
  id: "ipas-6-ganjil",              // Ganti ID unik (huruf kecil, tanpa spasi)
  jenjang: "sd",                    // Pilih: "sd" atau "smp"
  kelas: "Kelas 6",                 // Contoh: "Kelas 6" atau "Kelas 9"
  mapel: "IPAS",                    // Nama mata pelajaran
  deskripsi: "Latihan soal & ringkasan materi lengkap semester ganjil.",
  lynkUrl: "https://lynk.id/buguruisma", // Ganti dengan link produk Lynk.id

  bab: [
    // =====================================================================
    // BAB 1
    // =====================================================================
    {
      id: "bab-1",
      nomor: 1,
      judul: "Sistem Gerak dan Kesehatan Tubuh Manusia",

      // GANTI baris 'materi: [],' di bawah dengan hasil kode materi Bab 1 (akhiri dengan koma)
      materi: [
  {
    judul: "1. Rangka: Alat Gerak Pasif Manusia",
    gambar: "img/ipas6-bab1-rangka-manusia.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi rangka manusia yang menunjukkan rangka kepala (tengkorak), rangka badan, dan rangka anggota gerak atas serta bawah.",
    isi: `
      <p>Tubuh manusia dapat berdiri tegak dan bergerak karena memiliki <strong>rangka</strong>, yaitu susunan tulang yang saling berhubungan. Tulang disebut <strong>alat gerak pasif</strong> karena tidak bisa bergerak sendiri tanpa bantuan otot.</p>
      <p>Fungsi utama rangka bagi tubuh manusia:</p>
      <ul>
        <li><strong>Memberi bentuk dan menegakkan tubuh</strong> agar kita bisa berdiri, duduk, dan berjalan.</li>
        <li><strong>Melindungi organ penting</strong>, seperti tengkorak melindungi otak serta tulang rusuk melindungi jantung dan paru-paru.</li>
        <li><strong>Tempat melekatnya otot</strong> agar bagian tubuh bisa digerakkan.</li>
        <li><strong>Tempat pembentukan sel darah</strong> di dalam sumsum tulang.</li>
      </ul>
      <p>Secara garis besar, rangka manusia dibagi menjadi tiga bagian: <strong>rangka kepala (tengkorak)</strong>, <strong>rangka badan</strong> (tulang belakang, dada, rusuk, bahu, dan panggul), serta <strong>rangka anggota gerak</strong> (tangan dan kaki).</p>
      <div class="formula-box">Rangka (Tulang) = Alat Gerak Pasif &rarr; Digerakkan oleh Otot</div>
    `,
    catatan: "Ingat fungsi tulang rusuk dan tengkorak! Soal ujian sering menanyakan organ lunak apa yang dilindungi oleh kedua rangka tersebut."
  },
  {
    judul: "2. Sendi: Penghubung Antartulang",
    gambar: "img/ipas6-bab1-jenis-sendi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi letak lima jenis sendi gerak pada tubuh manusia: sendi putar, sendi peluru, sendi engsel, sendi pelana, dan sendi geser.",
    isi: `
      <p><strong>Sendi</strong> adalah tempat bertemunya dua tulang atau lebih sehingga tulang dapat dihubungkan dan digerakkan dengan luwes. Berdasarkan sifat geraknya, ada <strong>sendi mati</strong> (tengkorak), <strong>sendi kaku</strong> (tulang belakang), dan <strong>sendi gerak</strong>.</p>
      <p>Berikut lima jenis sendi gerak yang paling sering digunakan dalam aktivitas sehari-hari:</p>
      <table>
        <tr>
          <th>Jenis Sendi</th>
          <th>Arah Gerakan</th>
          <th>Contoh pada Tubuh</th>
        </tr>
        <tr>
          <td><strong>Sendi Engsel</strong></td>
          <td>Satu arah (seperti pintu)</td>
          <td>Siku, lutut, dan ruas jari</td>
        </tr>
        <tr>
          <td><strong>Sendi Peluru</strong></td>
          <td>Ke segala arah</td>
          <td>Bahu (lengan atas) dan pinggul (paha)</td>
        </tr>
        <tr>
          <td><strong>Sendi Putar</strong></td>
          <td>Memutar pada poros</td>
          <td>Leher (tulang tengkorak dan tulang leher)</td>
        </tr>
        <tr>
          <td><strong>Sendi Pelana</strong></td>
          <td>Dua arah (maju-mundur, kanan-kiri)</td>
          <td>Pangkal ibu jari tangan</td>
        </tr>
        <tr>
          <td><strong>Sendi Geser</strong></td>
          <td>Menggeser terbatas</td>
          <td>Pergelangan tangan dan pergelangan kaki</td>
        </tr>
      </table>
    `,
    catatan: "Kata kunci cepat: Engsel = 1 arah (siku/lutut), Pelana = 2 arah (jempol), Peluru = segala arah (bahu/pinggul)."
  },
  {
    judul: "3. Otot: Alat Gerak Aktif Manusia",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Otot</strong> adalah jaringan yang menempel pada tulang dan mampu memendek (<strong>kontraksi</strong>) serta memanjang kembali (<strong>relaksasi</strong>). Kemampuan inilah yang membuat otot disebut <strong>alat gerak aktif</strong>.</p>
      <div class="formula-box">Otot Berkontraksi (Menegang/Memendek) &rarr; Tulang Tertarik &rarr; Terjadi Gerakan</div>
      <p>Berdasarkan bentuk dan cara kerjanya, otot manusia terbagi menjadi tiga jenis:</p>
      <table>
        <tr>
          <th>Aspek</th>
          <th>Otot Lurik (Rangka)</th>
          <th>Otot Polos</th>
          <th>Otot Jantung</th>
        </tr>
        <tr>
          <td><strong>Letak</strong></td>
          <td>Melekat pada tulang/rangka</td>
          <td>Organ dalam (lambung, usus, pembuluh darah)</td>
          <td>Dinding jantung</td>
        </tr>
        <tr>
          <td><strong>Cara Kerja</strong></td>
          <td>Sadar (sesuai perintah kita), cepat lelah</td>
          <td>Tidak sadar (otomatis), lambat dan tidak cepat lelah</td>
          <td>Tidak sadar (otomatis), bekerja terus-menerus</td>
        </tr>
        <tr>
          <td><strong>Bentuk</strong></td>
          <td>Silindris memanjang, bercorak gelap-terang</td>
          <td>Gelendong dengan ujung meruncing</td>
          <td>Silindris bercabang, bercorak lurik</td>
        </tr>
      </table>
    `,
    catatan: "Hanya otot lurik yang bekerja secara sadar. Otot polos dan otot jantung bekerja otomatis walaupun kita sedang tidur."
  },
  {
    judul: "4. Sistem Saraf: Pusat Kendali Gerak",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="arrow-b1-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect width="600" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  
  <text x="16" y="24" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">GERAK SADAR (Contoh: menulis, menendang bola)</text>
  <rect x="16" y="34" width="94" height="46" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="63" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">Rangsang</text>
  <line x1="110" y1="57" x2="134" y2="57" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-b1-blue)"/>
  
  <rect x="138" y="34" width="98" height="46" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="187" y="53" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">Saraf</text>
  <text x="187" y="68" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e3a8a">Sensorik</text>
  <line x1="236" y1="57" x2="260" y2="57" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-b1-blue)"/>
  
  <rect x="264" y="34" width="96" height="46" rx="8" fill="#1d4ed8"/>
  <text x="312" y="61" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff">OTAK</text>
  <line x1="360" y1="57" x2="384" y2="57" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-b1-blue)"/>
  
  <rect x="388" y="34" width="96" height="46" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="436" y="53" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">Saraf</text>
  <text x="436" y="68" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e3a8a">Motorik</text>
  <line x1="484" y1="57" x2="506" y2="57" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-b1-blue)"/>
  
  <rect x="510" y="34" width="74" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="547" y="53" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Otot /</text>
  <text x="547" y="68" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#166534">Gerak</text>

  <line x1="16" y1="104" x2="584" y2="104" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 4"/>

  <text x="16" y="128" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9a3412">GERAK REFLEKS (Contoh: menarik tangan saat menyentuh benda panas)</text>
  <rect x="16" y="138" width="94" height="52" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="63" y="168" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Rangsang</text>
  <line x1="110" y1="164" x2="132" y2="164" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-b1-orange)"/>
  
  <rect x="136" y="138" width="92" height="52" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="182" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Saraf</text>
  <text x="182" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Sensorik</text>
  <line x1="228" y1="164" x2="248" y2="164" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-b1-orange)"/>
  
  <rect x="252" y="138" width="120" height="52" rx="8" fill="#ea580c"/>
  <text x="312" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">Sumsum Tulang</text>
  <text x="312" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">Belakang</text>
  <line x1="372" y1="164" x2="392" y2="164" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-b1-orange)"/>
  
  <rect x="396" y="138" width="90" height="52" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="441" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Saraf</text>
  <text x="441" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Motorik</text>
  <line x1="486" y1="164" x2="506" y2="164" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-b1-orange)"/>
  
  <rect x="510" y="138" width="74" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="547" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Otot /</text>
  <text x="547" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#166534">Gerak</text>
</svg>`,
    gambarCaption: "Skema perbedaan jalur pesan saraf pada gerak sadar (diolah di otak) dan gerak refleks (langsung diolah di sumsum tulang belakang).",
    isi: `
      <p>Agar tulang, sendi, dan otot dapat bekerja sama secara teratur, tubuh memiliki <strong>sistem saraf</strong> sebagai pusat kendali dan pengirim pesan (impuls) ke seluruh tubuh.</p>
      <ul>
        <li><strong>Otak:</strong> Pusat kendali utama untuk berpikir, mengingat, merasakan, dan mengatur gerakan sadar.</li>
        <li><strong>Sumsum Tulang Belakang:</strong> Menghubungkan otak dengan saraf di seluruh tubuh serta menjadi pusat kendali <strong>gerak refleks</strong>.</li>
        <li><strong>Sel dan Serabut Saraf:</strong> Berfungsi seperti kabel listrik yang menerima rangsangan dari pancaindra (saraf sensorik) dan membawa perintah gerak ke otot (saraf motorik).</li>
      </ul>
    `,
    catatan: "Gerak refleks terjadi sangat cepat untuk melindungi tubuh dari bahaya karena perintahnya diproses di sumsum tulang belakang, bukan di otak."
  },
  {
    judul: "5. Gangguan dan Penyakit pada Sistem Gerak",
    gambar: "img/ipas6-bab1-kelainan-tulang.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan tulang belakang normal dengan kelainan kifosis (membungkuk ke belakang), lordosis (melengkung ke depan), dan skoliosis (membengkok ke samping).",
    isi: `
      <p>Kebiasaan postur yang salah, kekurangan gizi, cedera, atau infeksi dapat mengganggu kerja tulang dan otot.</p>
      <p><strong>A. Kelainan Bentuk Tulang Belakang (akibat kebiasaan duduk atau membawa beban yang salah):</strong></p>
      <ul>
        <li><strong>Kifosis:</strong> Tulang belakang melengkung ke belakang sehingga tubuh tampak membungkuk.</li>
        <li><strong>Lordosis:</strong> Tulang belakang bagian pinggang melengkung berlebihan ke depan.</li>
        <li><strong>Skoliosis:</strong> Tulang belakang membengkok ke arah samping membentuk huruf <strong>S</strong> atau <strong>C</strong>.</li>
      </ul>
      <p><strong>B. Gangguan Lain pada Tulang dan Otot:</strong></p>
      <ul>
        <li><strong>Osteoporosis:</strong> Pengeroposan tulang sehingga tulang rapuh dan mudah patah akibat kekurangan kalsium.</li>
        <li><strong>Rakitis:</strong> Pertumbuhan tulang kaki terganggu (berbentuk huruf O atau X) karena kekurangan <strong>vitamin D</strong>.</li>
        <li><strong>Kram dan Keseleo:</strong> Otot menegang tiba-tiba karena kelelahan/kurang pemanasan (kram), atau sendi terpelintir akibat cedera (keseleo).</li>
        <li><strong>Tetanus:</strong> Otot menjadi kaku dan kejang akibat infeksi bakteri <em>Clostridium tetani</em> yang masuk melalui luka.</li>
      </ul>
    `,
    catatan: "Trik hafal kelainan tulang belakang: Skoliosis = huruf S (ke Samping), Kifosis = bungkuk (seperti aki-aki), Lordosis = melengkung ke depan."
  },
  {
    judul: "6. Menjaga Kesehatan Sistem Gerak dan Tubuh",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Sistem gerak bekerja berdampingan dengan organ tubuh lainnya (seperti jantung, paru-paru, dan sistem pencernaan). Merawat tubuh sejak dini membuat rangka tumbuh kuat dan seluruh organ bekerja optimal.</p>
      <ul>
        <li><strong>Makan makanan bergizi seimbang:</strong> Perbanyak sumber <strong>kalsium</strong> (susu, ikan teri, tahu, bayam) untuk kepadatan tulang dan <strong>protein</strong> (telur, daging, tempe) untuk pertumbuhan otot.</li>
        <li><strong>Berjemur di bawah sinar matahari pagi:</strong> Sinar matahari pagi (sekitar pukul 07.00&ndash;09.00) membantu tubuh membentuk <strong>vitamin D</strong> agar kalsium terserap dengan baik.</li>
        <li><strong>Olahraga teratur dan pemanasan:</strong> Melakukan pemanasan sebelum berolahraga mencegah kram otot dan keseleo, sekaligus menyehatkan jantung dan paru-paru.</li>
        <li><strong>Menjaga postur tubuh yang benar:</strong> Duduk dengan punggung tegak saat belajar, hindari membaca sambil tiduran, dan gunakan tas ransel pada kedua bahu agar beban seimbang.</li>
        <li><strong>Istirahat cukup dan jaga kebersihan:</strong> Tidur cukup memulihkan otot yang lelah, sedangkan mencuci tangan pakai sabun dan merawat luka dengan bersih mencegah infeksi penyakit.</li>
      </ul>
      <div class="formula-box">Gizi Seimbang + Matahari Pagi + Olahraga Rutin + Postur Benar = Tubuh Kuat &amp; Sehat</div>
    `,
    catatan: "Dalam soal cerita tentang pola hidup sehat, selalu kaitkan kebiasaan sehari-hari (misalnya duduk membungkuk atau malas berjemur) dengan dampak spesifiknya pada organ tubuh."
  }
],

      // GANTI baris 'latihan: [],' di bawah dengan hasil kode latihan Bab 1 (akhiri dengan koma)
      latihan: [
  {
    id: "b1-l1",
    soal: "Saat bermain sepak bola, bola mengenai dada Raka cukup keras, tetapi jantung dan paru-parunya tetap aman dari cedera. Bagian rangka yang berperan melindungi kedua organ vital tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Tulang tengkorak",
      "Tulang panggul",
      "Tulang rusuk dan tulang dada",
      "Tulang belakang dan tulang bahu"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Salah satu fungsi utama rangka adalah melindungi organ-organ lunak yang penting di dalam tubuh:</p>
      <ul>
        <li><strong>Tulang rusuk dan tulang dada</strong> membentuk rongga dada yang melindungi <strong>jantung dan paru-paru</strong>.</li>
        <li>Tulang tengkorak melindungi otak, sedangkan tulang panggul melindungi organ pencernaan bagian bawah dan organ reproduksi.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tengkorak melindungi otak, sedangkan tulang rusuk dan tulang dada melindungi jantung serta paru-paru."
  },
  {
    id: "b1-l2",
    soal: "Dalam sistem gerak manusia, tulang disebut sebagai alat gerak pasif. Alasan yang paling tepat untuk pernyataan tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Tulang tidak dapat bergerak sendiri tanpa bantuan tarikan dari otot",
      "Tulang memiliki struktur yang sangat keras sehingga sulit ditekuk",
      "Tulang hanya berfungsi sebagai tempat pembentukan sel darah",
      "Tulang tidak terhubung dengan sistem saraf pusat di otak"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Sistem gerak manusia merupakan kerja sama antara tulang dan otot:</p>
      <ul>
        <li><strong>Tulang (alat gerak pasif):</strong> Tidak memiliki kemampuan untuk memendek atau memanjang sendiri. Tulang baru bisa berpindah posisi jika ditarik oleh otot yang melekat padanya.</li>
        <li><strong>Otot (alat gerak aktif):</strong> Mampu berkontraksi dan berelaksasi sehingga dapat menggerakkan tulang.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pasif = tidak bisa bergerak sendiri (tulang); Aktif = mampu menggerakkan (otot)."
  },
  {
    id: "b1-l3",
    soal: "Ketika bermain bulu tangkis, Lani memutar lengan atasnya ke segala arah untuk melakukan pukulan smash, sementara sikunya hanya menekuk dan melurus ke satu arah. Jenis sendi yang bekerja pada bahu dan siku Lani secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sendi putar dan sendi geser",
      "Sendi pelana dan sendi engsel",
      "Sendi engsel dan sendi peluru",
      "Sendi peluru dan sendi engsel"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Perhatikan arah gerakan pada masing-masing bagian tubuh yang disebutkan dalam soal:</p>
      <ul>
        <li><strong>Bahu (lengan atas):</strong> Dapat bergerak bebas ke segala arah karena dihubungkan oleh <strong>sendi peluru</strong>.</li>
        <li><strong>Siku:</strong> Hanya dapat bergerak satu arah (menekuk dan melurus seperti pintu) karena dihubungkan oleh <strong>sendi engsel</strong>.</li>
        <li>Opsi C terbalik urutannya, sehingga jawaban yang tepat adalah D.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Perhatikan urutan pertanyaan ('secara berurutan'): Bahu = Peluru (segala arah), Siku = Engsel (1 arah)."
  },
  {
    id: "b1-l4",
    soal: "Perhatikan gambar bagian tangan yang ditunjuk oleh tanda panah! Sendi tersebut memudahkan kita saat memegang pensil atau mengetik karena dapat digerakkan ke dua arah (maju-mundur dan kanan-kiri). Nama sendi yang dimaksud adalah...",
    gambar: "img/ipas6-bab1-soal-sendi-pelana.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi telapak tangan manusia dengan tanda panah menunjuk tepat pada bagian pangkal ibu jari tangan.",
    opsi: [
      "Sendi geser",
      "Sendi pelana",
      "Sendi putar",
      "Sendi engsel"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Berdasarkan letak dan arah geraknya:</p>
      <ul>
        <li>Pangkal ibu jari tangan memiliki <strong>sendi pelana</strong> yang memungkinkan gerakan ke <strong>dua arah</strong> (maju-mundur dan ke samping kanan-kiri).</li>
        <li>Sendi geser berada di pergelangan tangan/kaki, sendi putar di leher, dan sendi engsel di ruas jari, siku, serta lutut.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pangkal ibu jari (jempol) + gerak 2 arah = Sendi Pelana."
  },
  {
    id: "b1-l5",
    soal: "Sebelum menyeberang jalan, Budi menolehkan kepalanya ke kanan dan ke kiri untuk memastikan tidak ada kendaraan yang melintas. Gerakan memutar kepala tersebut dapat terjadi karena adanya...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sendi putar antara tulang tengkorak dan tulang leher",
      "Sendi mati yang menyatukan tulang-tulang tengkorak",
      "Sendi kaku pada ruas-ruas tulang belakang bagian pinggang",
      "Sendi peluru yang menghubungkan leher dengan tulang dada"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Gerakan menoleh ke kanan dan ke kiri merupakan gerakan memutar pada satu poros:</p>
      <ul>
        <li><strong>Sendi putar</strong> terletak di antara tulang tengkorak dan tulang leher (atlas) sehingga kepala dapat berputar.</li>
        <li>Sendi mati pada tengkorak tidak dapat digerakkan sama sekali, sedangkan sendi kaku hanya memungkinkan sedikit gerakan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Sendi putar bekerja seperti poros; contoh utamanya adalah pertemuan tulang tengkorak dan tulang leher."
  },
  {
    id: "b1-l6",
    soal: "Saat Dino mengangkat tas sekolah yang cukup berat, otot pada lengan atas bagian depannya terasa mengeras, memendek, dan membesar. Kondisi yang sedang dialami oleh otot tersebut disebut...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Relaksasi",
      "Adaptasi",
      "Kontraksi",
      "Oksidasi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Otot menggerakkan tulang melalui dua cara kerja utama:</p>
      <ul>
        <li><strong>Kontraksi:</strong> Otot menegang, memendek, dan tampak membesar sehingga menarik tulang untuk bergerak.</li>
        <li><strong>Relaksasi:</strong> Otot mengendur dan memanjang kembali ke bentuk semula saat tidak menarik beban.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Memendek & menegang = Kontraksi; Memanjang & mengendur = Relaksasi."
  },
  {
    id: "b1-l7",
    soal: "Meskipun kita sedang tidur pulas pada malam hari, jantung tetap memompa darah dan lambung tetap mencerna makanan secara otomatis. Jenis otot yang menyusun organ jantung dan lambung secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Otot lurik dan otot polos",
      "Otot jantung dan otot polos",
      "Otot polos dan otot lurik",
      "Otot jantung dan otot lurik"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Setiap jenis otot memiliki letak dan cara kerja yang berbeda:</p>
      <ul>
        <li><strong>Otot jantung:</strong> Hanya terdapat pada dinding jantung, bekerja secara tidak sadar (otomatis) dan terus-menerus.</li>
        <li><strong>Otot polos:</strong> Terdapat pada organ dalam seperti lambung, usus, dan pembuluh darah; juga bekerja secara tidak sadar.</li>
        <li>Otot lurik melekat pada rangka dan bekerja secara sadar, sehingga tidak menyusun jantung maupun lambung.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Otot jantung dan otot polos sama-sama bekerja otomatis (tidak sadar) bahkan saat kita tidur."
  },
  {
    id: "b1-l8",
    soal: "Setelah berlari mengelilingi lapangan sebanyak tiga putaran, kaki Sari terasa pegal dan lelah sehingga ia harus berhenti istirahat. Namun, jantungnya tetap berdetak kuat tanpa berhenti. Hal ini terjadi karena otot pada kaki merupakan...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Otot polos yang bekerja lambat dan tidak pernah lelah",
      "Otot jantung yang hanya bekerja saat kita berolahraga",
      "Otot polos yang melekat kuat pada tulang kaki",
      "Otot lurik yang bekerja secara sadar dan sifatnya cepat lelah"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Otot yang melekat pada tulang kaki adalah <strong>otot lurik (otot rangka)</strong>:</p>
      <ul>
        <li>Ciri utama otot lurik adalah bekerja secara <strong>sadar</strong> (sesuai perintah kita), gerakannya cepat, tetapi <strong>mudah/cepat lelah</strong>.</li>
        <li>Sebaliknya, otot jantung bekerja otomatis dan tahan terhadap kelelahan agar peredaran darah tetap berjalan sepanjang hidup.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Otot yang menempel pada tulang/rangka (tangan dan kaki) selalu disebut otot lurik, bekerja sadar, dan cepat lelah."
  },
  {
    id: "b1-l9",
    soal: "Saat membantu ibu memasak, jari Siti tidak sengaja menyentuh pinggiran panci panas. Seketika itu juga Siti langsung menarik tangannya dengan sangat cepat. Perhatikan skema jalur pesan saraf pada peristiwa tersebut! Bagian bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 110" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b1-9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect width="600" height="110" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>
  <rect x="16" y="30" width="94" height="50" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="63" y="52" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Rangsang</text>
  <text x="63" y="67" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#9a3412">(Panas)</text>
  <line x1="110" y1="55" x2="132" y2="55" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-soal-b1-9)"/>

  <rect x="136" y="30" width="96" height="50" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="184" y="52" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Saraf</text>
  <text x="184" y="67" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Sensorik</text>
  <line x1="232" y1="55" x2="254" y2="55" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-soal-b1-9)"/>

  <rect x="258" y="28" width="104" height="54" rx="8" fill="#ea580c"/>
  <text x="310" y="61" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff">X</text>
  <line x1="362" y1="55" x2="384" y2="55" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-soal-b1-9)"/>

  <rect x="388" y="30" width="96" height="50" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="436" y="52" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Saraf</text>
  <text x="436" y="67" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Motorik</text>
  <line x1="484" y1="55" x2="506" y2="55" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-soal-b1-9)"/>

  <rect x="510" y="30" width="74" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="547" y="52" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Otot</text>
  <text x="547" y="67" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">(Menarik)</text>
</svg>`,
    gambarCaption: "Skema jalur impuls saraf pada gerak refleks saat tangan menyentuh benda panas.",
    opsi: [
      "Sumsum tulang belakang",
      "Otak besar",
      "Otot lurik",
      "Sendi engsel"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Menarik tangan secara tiba-tiba saat menyentuh benda panas adalah contoh <strong>gerak refleks</strong>:</p>
      <ul>
        <li>Pada gerak refleks, rangsangan langsung diproses oleh <strong>sumsum tulang belakang</strong> agar tubuh dapat bereaksi sangat cepat menghindari bahaya.</li>
        <li>Jika diproses di otak (gerak sadar), waktu reaksinya lebih lama karena harus dipikirkan terlebih dahulu.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pusat gerak sadar = Otak; Pusat gerak refleks = Sumsum tulang belakang."
  },
  {
    id: "b1-l10",
    soal: "Ketika guru mendiktekan soal, telinga Bayu mendengar suara guru, lalu tangannya bergerak menuliskan jawaban di buku. Dalam peristiwa gerak sadar tersebut, fungsi saraf sensorik dan saraf motorik yang tepat adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Saraf sensorik menggerakkan otot tangan, sedangkan saraf motorik menerima suara",
      "Saraf sensorik dan saraf motorik sama-sama menyimpan ingatan di dalam otak",
      "Saraf sensorik menghantarkan rangsang suara ke otak, sedangkan saraf motorik membawa perintah gerak dari otak ke otot tangan",
      "Saraf sensorik langsung memerintahkan otot tangan menulis tanpa melewati otak"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Alur gerak sadar berjalan secara runtut sebagai berikut:</p>
      <ul>
        <li><strong>Saraf sensorik:</strong> Menerima rangsangan dari pancaindra (telinga) lalu mengirimkannya ke pusat kendali (otak).</li>
        <li><strong>Saraf motorik:</strong> Membawa perintah dari otak menuju otot tangan agar melakukan gerakan menulis.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Sensorik = menerima rangsang dari indra (seperti sensor); Motorik = menggerakkan otot (seperti motor)."
  },
  {
    id: "b1-l11",
    soal: "Perhatikan gambar kebiasaan duduk dan bentuk tulang belakang berikut! Jika kebiasaan duduk miring ke satu sisi dilakukan terus-menerus, tulang belakang dapat membengkok ke samping membentuk huruf S. Kelainan tulang belakang tersebut dinamakan...",
    gambar: "img/ipas6-bab1-soal-skoliosis.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi tulang belakang manusia yang membengkok ke arah samping menyerupai huruf S akibat kebiasaan duduk miring.",
    opsi: [
      "Kifosis",
      "Skoliosis",
      "Lordosis",
      "Osteoporosis"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kelainan bentuk tulang belakang dibedakan berdasarkan arah lengkungannya:</p>
      <ul>
        <li><strong>Skoliosis:</strong> Tulang belakang membengkok ke <strong>samping</strong> membentuk huruf S atau C.</li>
        <li><strong>Kifosis:</strong> Tulang belakang melengkung ke belakang (tampak membungkuk).</li>
        <li><strong>Lordosis:</strong> Tulang belakang bagian pinggang melengkung berlebihan ke depan.</li>
        <li>Osteoporosis adalah pengeroposan tulang akibat kekurangan kalsium, bukan kelainan postur duduk.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat huruf awalnya: Skoliosis = huruf S (membengkok ke Samping)."
  },
  {
    id: "b1-l12",
    soal: "Seorang anak mengalami gangguan pertumbuhan tulang sehingga kedua tulang kakinya melengkung menyerupai huruf O. Dokter menjelaskan bahwa kondisi ini disebabkan oleh kekurangan vitamin D. Nama penyakit pada sistem gerak tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Tetanus",
      "Keseleo",
      "Kram otot",
      "Rakitis"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Mari kita kenali perbedaan masing-masing gangguan sistem gerak:</p>
      <ul>
        <li><strong>Rakitis:</strong> Penyakit pertumbuhan tulang pada anak yang membuat tulang kaki melengkung (bentuk O atau X) akibat kekurangan <strong>vitamin D</strong>.</li>
        <li><strong>Tetanus:</strong> Otot kaku dan kejang karena infeksi bakteri melalui luka.</li>
        <li><strong>Keseleo</strong> terjadi karena sendi terpelintir, sedangkan <strong>kram otot</strong> karena otot menegang tiba-tiba.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Tulang kaki berbentuk O atau X + kurang vitamin D = Rakitis."
  },
  {
    id: "b1-l13",
    soal: "Pada pelajaran olahraga, Dimas langsung berlari kencang tanpa melakukan pemanasan terlebih dahulu. Akibatnya, otot betis Dimas tiba-tiba menegang keras dan terasa sangat nyeri. Gangguan otot yang dialami Dimas adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Kram otot karena otot bekerja mendadak tanpa pemanasan",
      "Osteoporosis karena tulang betis Dimas mulai mengeropos",
      "Tetanus karena otot betis terkena infeksi bakteri",
      "Lordosis karena posisi tubuh saat berlari terlalu tegak"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Gejala otot menegang tiba-tiba dan terasa nyeri saat berolahraga merupakan ciri khas <strong>kram otot</strong>:</p>
      <ul>
        <li>Kram otot sering terjadi akibat kelelahan otot atau langsung melakukan aktivitas fisik berat tanpa <strong>pemanasan</strong>.</li>
        <li>Osteoporosis menyerang kepadatan tulang, tetanus disebabkan infeksi luka, dan lordosis adalah kelainan tulang belakang.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pemanasan sebelum berolahraga sangat penting untuk menyiapkan otot dan sendi agar terhindar dari kram serta keseleo."
  },
  {
    id: "b1-l14",
    soal: "Ibu selalu mengingatkan Nisa untuk rutin minum susu dan berjemur di bawah sinar matahari pagi sekitar pukul 07.00–09.00. Hubungan yang tepat antara kedua kebiasaan tersebut bagi kesehatan tulang adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sinar matahari pagi menggantikan fungsi protein untuk memperbesar otot",
      "Susu mengandung vitamin D yang hanya aktif jika kita tidur siang",
      "Sinar matahari pagi membantu tubuh membentuk vitamin D agar kalsium dari susu terserap optimal oleh tulang",
      "Berjemur di pagi hari membuat sendi-sendi tubuh berubah menjadi sendi peluru"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Menjaga kepadatan dan kekuatan tulang membutuhkan kerja sama zat gizi:</p>
      <ul>
        <li><strong>Susu</strong> (serta ikan teri, tahu, bayam) kaya akan <strong>kalsium</strong> yang dibutuhkan untuk memadatkan tulang.</li>
        <li><strong>Sinar matahari pagi</strong> membantu tubuh membentuk <strong>vitamin D</strong>, yang berperan penting agar kalsium dapat diserap dengan baik oleh tulang.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kalsium menguatkan tulang, sedangkan Vitamin D (dibantu matahari pagi) memaksimalkan penyerapan kalsium."
  },
  {
    id: "b1-l15",
    soal: "Perhatikan beberapa kebiasaan pelajar berikut ini:\n(1) Menggunakan tas ransel pada kedua bahu secara seimbang.\n(2) Membaca buku sambil tiduran di tempat tidur.\n(3) Duduk dengan posisi punggung tegak saat belajar.\n(4) Membawa tas selempang berat di satu bahu setiap hari.\nKebiasaan yang tepat untuk mencegah kelainan tulang belakang ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (2)",
      "(1) dan (3)",
      "(2) dan (4)",
      "(3) dan (4)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Mari kita evaluasi setiap kebiasaan terhadap kesehatan tulang belakang:</p>
      <ul>
        <li><strong>Nomor (1) dan (3) benar:</strong> Memakai tas ransel di kedua bahu membagi beban secara merata, dan duduk tegak menjaga kelengkungan tulang belakang tetap normal.</li>
        <li><strong>Nomor (2) dan (4) salah:</strong> Membaca sambil tiduran dan membawa beban berat hanya di satu bahu dapat memicu kelainan tulang belakang seperti skoliosis atau kifosis.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Untuk soal nomor pernyataan, cari kebiasaan yang menjaga beban tubuh tetap seimbang dan posisi punggung tetap tegak."
  }
],

      // GANTI baris 'sas: [],' di bawah dengan hasil kode sas Bab 1 (akhiri dengan koma)
      sas: [
  {
    id: "b1-s1",
    soal: "Seorang pengendara sepeda motor wajib mengenakan helm berstandar SNI saat berkendara di jalan raya. Jika ditinjau dari fungsi rangka manusia, penggunaan helm bertujuan untuk memberikan perlindungan tambahan bagi...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Tulang rusuk agar mampu memproduksi sel darah merah secara optimal",
      "Tulang tengkorak dalam melindungi organ lunak otak dari benturan keras",
      "Tulang leher agar dapat melakukan gerakan memutar ke segala arah",
      "Tulang punggung agar tetap tegak dan tidak mengalami pengeroposan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Helm dipasang di kepala untuk melindungi bagian rangka kepala:</p>
      <ul>
        <li>Secara alami, <strong>tulang tengkorak</strong> berfungsi melindungi <strong>otak</strong> sebagai pusat kendali tubuh.</li>
        <li>Saat terjadi benturan keras di jalan raya, helm membantu meredam guncangan sehingga tulang tengkorak dan otak tetap aman dari cedera fatal.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Rangka kepala (tengkorak) berfungsi utama melindungi otak dari benturan luar."
  },
  {
    id: "b1-s2",
    soal: "Perhatikan tabel pasangan bagian tubuh, contoh aktivitas, dan jenis sendi berikut!\n(1) Pergelangan tangan — Memutar pergelangan saat menari — Sendi geser\n(2) Pinggul (paha) — Mengayunkan kaki ke depan, belakang, dan samping — Sendi peluru\n(3) Lutut — Menekuk kaki saat duduk bersila — Sendi putar\n(4) Ruas jari tangan — Menggenggam pegangan pintu — Sendi engsel\nPasangan yang tepat ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (3)",
      "(1), (3), dan (4)",
      "(2), (3), dan (4)",
      "(1), (2), dan (4)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Mari kita periksa kebenaran setiap pasangan pada pernyataan:</p>
      <ul>
        <li><strong>(1) Benar:</strong> Pergelangan tangan dan kaki dihubungkan oleh <strong>sendi geser</strong> (gerak menggeser terbatas).</li>
        <li><strong>(2) Benar:</strong> Sendi pada pinggul (paha) adalah <strong>sendi peluru</strong> yang bergerak bebas ke segala arah.</li>
        <li><strong>(3) Salah:</strong> Lutut hanya bergerak satu arah, sehingga termasuk <strong>sendi engsel</strong>, bukan sendi putar.</li>
        <li><strong>(4) Benar:</strong> Ruas-ruas jari tangan bergerak satu arah menggunakan <strong>sendi engsel</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cukup temukan satu pernyataan yang pasti salah (lutut = sendi engsel, bukan putar), lalu eliminasi semua opsi yang memuat nomor (3)."
  },
  {
    id: "b1-s3",
    soal: "Perhatikan gambar rangka manusia berikut! Ketika seorang atlet renang menggerakkan tungkainya untuk mengayuh air, bagian sendi yang ditunjuk oleh huruf P dan Q secara berurutan memungkinkan gerakan...",
    gambar: "img/ipas6-bab1-sas-sendi-kaki.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi rangka anggota gerak bawah manusia dengan label huruf P menunjuk pada sendi pinggul (pangkal paha) dan huruf Q menunjuk pada sendi lutut.",
    opsi: [
      "P ke segala arah, sedangkan Q hanya ke satu arah",
      "P ke satu arah, sedangkan Q ke dua arah",
      "P memutar pada poros, sedangkan Q menggeser terbatas",
      "P ke dua arah, sedangkan Q ke segala arah"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Identifikasi terlebih dahulu letak sendi pada gambar anggota gerak bawah:</p>
      <ul>
        <li><strong>Huruf P (sendi pinggul/paha):</strong> Merupakan <strong>sendi peluru</strong> yang memungkinkan gerakan bebas <strong>ke segala arah</strong>.</li>
        <li><strong>Huruf Q (sendi lutut):</strong> Merupakan <strong>sendi engsel</strong> yang hanya memungkinkan gerakan <strong>satu arah</strong> (menekuk ke belakang dan melurus).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Anggota gerak bawah memiliki sendi peluru di pinggul (segala arah) dan sendi engsel di lutut (satu arah)."
  },
  {
    id: "b1-s4",
    soal: "Seorang siswa mengamati tiga jenis jaringan otot melalui mikroskop dan mencatat ciri-cirinya:\n- Jaringan X: berbentuk gelendong dengan ujung meruncing, bekerja tidak sadar.\n- Jaringan Y: berbentuk silindris bercabang, bercorak lurik, bekerja otomatis terus-menerus.\n- Jaringan Z: berbentuk silindris memanjang, bercorak gelap-terang, bekerja di bawah kesadaran.\nBerdasarkan ciri tersebut, letak jaringan X, Y, dan Z secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Lengan atas, usus halus, dan dinding jantung",
      "Dinding jantung, lambung, dan tulang betis",
      "Usus halus, dinding jantung, dan lengan atas",
      "Pembuluh darah, tulang paha, dan dinding jantung"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Cocokkan ciri-ciri hasil pengamatan dengan tiga jenis otot manusia:</p>
      <ul>
        <li><strong>Jaringan X (Otot polos):</strong> Berbentuk gelendong dan bekerja tidak sadar &rarr; terletak di organ dalam seperti <strong>usus halus</strong>, lambung, dan pembuluh darah.</li>
        <li><strong>Jaringan Y (Otot jantung):</strong> Silindris bercabang dan bekerja terus-menerus &rarr; hanya terletak di <strong>dinding jantung</strong>.</li>
        <li><strong>Jaringan Z (Otot lurik):</strong> Silindris memanjang dan bekerja sadar &rarr; melekat pada rangka seperti <strong>lengan atas</strong>.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Gelendong = Otot polos (organ dalam); Silindris bercabang = Otot jantung; Bekerja sadar = Otot lurik (rangka)."
  },
  {
    id: "b1-s5",
    soal: "Perhatikan perbandingan dua skema jalur pesan saraf berikut! Contoh aktivitas sehari-hari yang tepat untuk menggambarkan Jalur 1 dan Jalur 2 secara berurutan adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-sas-b1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="arrow-sas-b1-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect width="600" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="16" y="23" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a">JALUR 1</text>
  <rect x="16" y="31" width="94" height="40" rx="7" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="63" y="55" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">Rangsang</text>
  <line x1="110" y1="51" x2="134" y2="51" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-sas-b1-blue)"/>

  <rect x="138" y="31" width="96" height="40" rx="7" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="186" y="55" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e3a8a">Sensorik</text>
  <line x1="234" y1="51" x2="258" y2="51" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-sas-b1-blue)"/>

  <rect x="262" y="31" width="102" height="40" rx="7" fill="#1d4ed8"/>
  <text x="313" y="55" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">OTAK</text>
  <line x1="364" y1="51" x2="388" y2="51" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-sas-b1-blue)"/>

  <rect x="392" y="31" width="92" height="40" rx="7" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="438" y="55" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e3a8a">Motorik</text>
  <line x1="484" y1="51" x2="506" y2="51" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrow-sas-b1-blue)"/>

  <rect x="510" y="31" width="74" height="40" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="547" y="55" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Gerak</text>

  <line x1="16" y1="88" x2="584" y2="88" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 4"/>

  <text x="16" y="109" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#9a3412">JALUR 2</text>
  <rect x="16" y="117" width="94" height="42" rx="7" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="63" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Rangsang</text>
  <line x1="110" y1="138" x2="132" y2="138" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-sas-b1-orange)"/>

  <rect x="136" y="117" width="90" height="42" rx="7" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="181" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Sensorik</text>
  <line x1="226" y1="138" x2="246" y2="138" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-sas-b1-orange)"/>

  <rect x="250" y="117" width="124" height="42" rx="7" fill="#ea580c"/>
  <text x="312" y="135" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">Sumsum Tulang</text>
  <text x="312" y="149" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">Belakang</text>
  <line x1="374" y1="138" x2="394" y2="138" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-sas-b1-orange)"/>

  <rect x="398" y="117" width="88" height="42" rx="7" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="442" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9a3412">Motorik</text>
  <line x1="486" y1="138" x2="506" y2="138" stroke="#ea580c" stroke-width="2" marker-end="url(#arrow-sas-b1-orange)"/>

  <rect x="510" y="117" width="74" height="42" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="547" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Gerak</text>
</svg>`,
    gambarCaption: "Skema perbandingan dua jalur hantaran rangsang pada sistem saraf manusia.",
    opsi: [
      "Jalur 1: mengedipkan mata saat terkena debu; Jalur 2: mengambil buku di rak",
      "Jalur 1: mengangkat kaki saat menginjak duri; Jalur 2: mengetik tugas di komputer",
      "Jalur 1: menarik tangan saat tersengat listrik; Jalur 2: menutup mata saat silau",
      "Jalur 1: mengayuh sepeda menuju sekolah; Jalur 2: langsung menutup mata saat ada benda melayang ke wajah"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Analisis pusat kendali pada kedua skema terlebih dahulu:</p>
      <ul>
        <li><strong>Jalur 1 (diolah di Otak):</strong> Merupakan <strong>gerak sadar</strong>, yaitu gerakan yang kita rencanakan, seperti <em>mengayuh sepeda menuju sekolah</em>.</li>
        <li><strong>Jalur 2 (diolah di Sumsum Tulang Belakang):</strong> Merupakan <strong>gerak refleks</strong>, yaitu gerakan spontan dan sangat cepat untuk melindungi diri, seperti <em>langsung menutup mata saat ada benda melayang ke wajah</em>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jalur lewat Otak = gerak yang disengaja/sadar; Jalur lewat Sumsum Tulang Belakang = gerak spontan/refleks."
  },
  {
    id: "b1-s6",
    soal: "Perhatikan gambar perbandingan dua kelainan tulang belakang berikut! Edo memiliki kebiasaan duduk terlalu membungkuk saat bermain gim di meja yang rendah, sedangkan Tono sering duduk dengan membusungkan dada dan melengkungkan pinggang terlalu jauh ke depan. Kelainan tulang belakang yang berisiko dialami Edo (Gambar A) dan Tono (Gambar B) secara berurutan adalah...",
    gambar: "img/ipas6-bab1-sas-kifosis-lordosis.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi tampak samping dua kelainan tulang belakang: Gambar A melengkung ke belakang (membungkuk) dan Gambar B melengkung berlebihan ke depan pada bagian pinggang.",
    opsi: [
      "Kifosis dan lordosis",
      "Lordosis dan kifosis",
      "Skoliosis dan kifosis",
      "Kifosis dan skoliosis"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Cocokkan kebiasaan duduk dan bentuk tulang belakang pada gambar:</p>
      <ul>
        <li><strong>Gambar A (Edo):</strong> Tulang belakang melengkung ke belakang sehingga tampak membungkuk disebut <strong>kifosis</strong>.</li>
        <li><strong>Gambar B (Tono):</strong> Tulang belakang bagian pinggang melengkung berlebihan ke depan disebut <strong>lordosis</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Kifosis = bungkuk ke belakang; Lordosis = pinggang melengkung ke depan; Skoliosis = bengkok ke samping."
  },
  {
    id: "b1-s7",
    soal: "Saat bekerja bakti membersihkan halaman, kaki Pak Anton tertusuk paku berkarat, tetapi ia tidak segera membersihkan dan mengobati lukanya. Beberapa hari kemudian, otot rahang dan tubuhnya menjadi kaku serta kejang. Gangguan sistem gerak yang dialami Pak Anton disebabkan oleh...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Kekurangan kalsium yang menyebabkan pengeroposan tulang (osteoporosis)",
      "Cedera sendi akibat beban kerja bakti yang terlalu berat (keseleo)",
      "Infeksi bakteri Clostridium tetani yang masuk melalui luka terbuka (tetanus)",
      "Kekurangan vitamin D sehingga pertumbuhan tulang terganggu (rakitis)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Perhatikan kronologi kasus pada soal:</p>
      <ul>
        <li>Luka tusuk dari benda kotor/berkarat yang tidak dirawat dengan bersih dapat menjadi jalan masuk bakteri <strong><em>Clostridium tetani</em></strong>.</li>
        <li>Infeksi bakteri tersebut menyebabkan penyakit <strong>tetanus</strong> dengan gejala khas berupa otot menjadi kaku dan kejang.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Luka kotor/tertusuk paku + otot kaku & kejang = Tetanus (bakteri Clostridium tetani)."
  },
  {
    id: "b1-s8",
    soal: "Nenek Ani yang berusia 68 tahun mengeluhkan nyeri punggung dan hasil pemeriksaan dokter menunjukkan kepadatan tulangnya menurun sehingga mudah rapuh (osteoporosis). Saran pola hidup sehat yang paling tepat untuk membantu menjaga kekuatan tulang dan otot sejak usia muda adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menghindari sinar matahari sepenuhnya dan memperbanyak tidur sepanjang hari",
      "Rutin mengonsumsi makanan kaya kalsium serta protein, berjemur di pagi hari, dan berolahraga teratur",
      "Mengurangi konsumsi air putih dan hanya makan makanan berkarbohidrat tinggi",
      "Berolahraga angkat beban seberat mungkin setiap hari tanpa melakukan pemanasan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Pencegahan osteoporosis dan pemeliharaan sistem gerak dilakukan secara menyeluruh:</p>
      <ul>
        <li><strong>Kalsium</strong> (susu, ikan teri, tahu, bayam) menjaga kepadatan tulang, sedangkan <strong>protein</strong> (telur, tempe, daging) membangun otot.</li>
        <li><strong>Berjemur pagi hari</strong> menghasilkan vitamin D untuk membantu penyerapan kalsium, dan <strong>olahraga teratur</strong> melatih kekuatan tulang serta otot.</li>
        <li>Opsi lain justru merugikan kesehatan tulang dan berisiko menimbulkan cedera.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tulang kuat dan terhindar dari osteoporosis = Kalsium + Protein + Matahari Pagi (Vitamin D) + Olahraga Rutin."
  }
],
    },

    // =====================================================================
    // BAB 2
    // =====================================================================
    {
      id: "bab-2",
      nomor: 2,
      judul: "Sejarah Perjuangan Bangsa dan Para Pahlawan Indonesia",

      materi: [
  {
    judul: "1. Kedatangan Bangsa Asing ke Nusantara",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 195" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b2-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect width="600" height="195" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#78350f">SEMBOYAN 3G: TUJUAN BANGSA EROPA KE NUSANTARA</text>

  <rect x="20" y="42" width="174" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="107" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400e">GOLD</text>
  <text x="107" y="83" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">Mencari kekayaan</text>
  <text x="107" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">(rempah-rempah &amp; emas)</text>

  <rect x="213" y="42" width="174" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="300" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400e">GLORY</text>
  <text x="300" y="83" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">Mencari kejayaan &amp;</text>
  <text x="300" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">memperluas wilayah</text>

  <rect x="406" y="42" width="174" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="493" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400e">GOSPEL</text>
  <text x="493" y="83" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">Menyebarkan ajaran</text>
  <text x="493" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78350f">agama (Nasrani)</text>

  <line x1="107" y1="114" x2="107" y2="132" stroke="#b45309" stroke-width="1.5"/>
  <line x1="300" y1="114" x2="300" y2="142" stroke="#b45309" stroke-width="1.8" marker-end="url(#arrow-b2-gold)"/>
  <line x1="493" y1="114" x2="493" y2="132" stroke="#b45309" stroke-width="1.5"/>
  <line x1="107" y1="132" x2="493" y2="132" stroke="#b45309" stroke-width="1.5"/>

  <rect x="75" y="148" width="450" height="32" rx="8" fill="#b45309"/>
  <text x="300" y="169" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">Urutan Kedatangan: Portugis (1511) &rarr; Spanyol (1521) &rarr; Belanda (1596) &rarr; Inggris</text>
</svg>`,
    gambarCaption: "Skema semboyan 3G yang mendorong penjelajahan samudra bangsa Eropa serta urutan kedatangannya ke Nusantara.",
    isi: `
      <p>Kekayaan <strong>rempah-rempah</strong> (cengkih, pala, lada) yang harganya semahal emas di Eropa membuat bangsa-bangsa Eropa berlayar mencari jalan langsung menuju Nusantara.</p>
      <ul>
        <li><strong>Portugis (1511):</strong> Dipimpin Alfonso de Albuquerque, berhasil menguasai Malaka lalu menuju Maluku.</li>
        <li><strong>Spanyol (1521):</strong> Tiba di Tidore (Maluku) dan sempat bersaing dagang dengan Portugis.</li>
        <li><strong>Belanda (1596):</strong> Pertama kali mendarat di Banten dipimpin <strong>Cornelis de Houtman</strong>. Tahun 1602, Belanda mendirikan kongsi dagang <strong>VOC</strong> untuk memonopoli perdagangan rempah.</li>
        <li><strong>Inggris:</strong> Mendirikan kongsi dagang EIC dan sempat memerintah Nusantara pada 1811&ndash;1816 di bawah Thomas Stamford Raffles.</li>
      </ul>
      <div class="formula-box">Awalnya Berdagang &rarr; Monopoli Rempah &rarr; Penjajahan Nusantara</div>
    `,
    catatan: "Ingat baik-baik arti 3G: Gold (kekayaan), Glory (kejayaan/kekuasaan), dan Gospel (penyebaran agama). Jangan sampai tertukar!"
  },
  {
    judul: "2. Dampak Penjajahan Belanda dan Jepang",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Selama ratusan tahun, rakyat Nusantara mengalami penderitaan akibat berbagai kebijakan penjajah yang menguras kekayaan alam dan tenaga rakyat.</p>
      <table>
        <tr>
          <th>Masa Penjajahan</th>
          <th>Kebijakan Utama</th>
          <th>Dampak bagi Rakyat</th>
        </tr>
        <tr>
          <td><strong>VOC (Belanda)</strong></td>
          <td>Monopoli dagang &amp; <strong>Devide et Impera</strong> (politik adu domba)</td>
          <td>Kerajaan lokal terpecah belah, petani dipaksa menjual hasil bumi dengan harga sangat murah.</td>
        </tr>
        <tr>
          <td><strong>Hindia Belanda (Daendels)</strong></td>
          <td><strong>Kerja Rodi</strong> (kerja paksa tanpa upah)</td>
          <td>Rakyat dipaksa membangun Jalan Raya Pos (Anyer&ndash;Panarukan), ribuan orang jatuh sakit dan wafat.</td>
        </tr>
        <tr>
          <td><strong>Hindia Belanda (Van den Bosch)</strong></td>
          <td><strong>Tanam Paksa</strong> (<em>Cultuurstelsel</em>)</td>
          <td>Petani wajib menanam tanaman ekspor (kopi, tebu, nila) sehingga sawah padi terbengkalai dan terjadi kelaparan.</td>
        </tr>
        <tr>
          <td><strong>Jepang (1942&ndash;1945)</strong></td>
          <td><strong>Romusha</strong> (kerja paksa) &amp; perampasan hasil panen</td>
          <td>Rakyat menderita kelaparan hebat, kekurangan pakaian, serta dipaksa bekerja di proyek militer Jepang.</td>
        </tr>
      </table>
      <p>Meski menyengsarakan, pada masa pendudukan Jepang dibentuk organisasi semi-militer seperti <strong>PETA</strong> (Pembela Tanah Air) yang kelak menjadi cikal bakal tentara Indonesia.</p>
    `,
    catatan: "Bedakan istilah kerja paksa: Kerja Rodi pada masa Belanda (Daendels), sedangkan Romusha pada masa Jepang."
  },
  {
    judul: "3. Perjuangan Pahlawan Daerah dan Pahlawan Lokal",
    gambar: "img/ipas6-bab2-peta-perlawanan.png",
    gambarSvg: ``,
    gambarCaption: "Peta persebaran tokoh perlawanan daerah terhadap penjajah di berbagai pulau di Indonesia, mulai dari Aceh hingga Maluku.",
    isi: `
      <p>Penindasan penjajah memicu perlawanan bersenjata di berbagai wilayah Nusantara yang dipimpin oleh raja, ulama, dan tokoh masyarakat setempat.</p>
      <ul>
        <li><strong>Maluku &ndash; Kapitan Pattimura (1817):</strong> Memimpin rakyat menyerbu Benteng Duurstede di Saparua untuk menolak monopoli Belanda.</li>
        <li><strong>Sumatra Barat &ndash; Tuanku Imam Bonjol (1821&ndash;1837):</strong> Memimpin <strong>Perang Padri</strong> melawan pasukan Belanda yang ikut campur urusan adat.</li>
        <li><strong>Jawa &ndash; Pangeran Diponegoro (1825&ndash;1830):</strong> Memimpin <strong>Perang Jawa</strong> menggunakan taktik <em>gerilya</em> (menyerang mendadak lalu bersembunyi).</li>
        <li><strong>Aceh &ndash; Cut Nyak Dien &amp; Teuku Umar:</strong> Berjuang gigih mempertahankan tanah Aceh dalam Perang Aceh yang berlangsung puluhan tahun.</li>
        <li><strong>Sulawesi Selatan &ndash; Sultan Hasanuddin:</strong> Dijuluki <em>Ayam Jantan dari Timur</em> karena keberaniannya menentang monopoli VOC.</li>
        <li><strong>Kalimantan Selatan &ndash; Pangeran Antasari:</strong> Memimpin Perang Banjar melawan campur tangan Belanda di Kesultanan Banjar.</li>
      </ul>
      <p>Selain tokoh terkenal di atas, setiap kota dan daerah juga memiliki <strong>pahlawan lokal</strong> yang berjasa membela atau membangun lingkungan tempat tinggal kita. Mengenal nama jalan, monumen, atau kisah pejuang daerah membantu kita menghargai akar sejarah sekitar.</p>
      <div class="formula-box">Kelemahan Perlawanan Sebelum 1908: Bersifat Kedaerahan &amp; Mudah Diadu Domba</div>
    `,
    catatan: "Hafalkan pasangan pahlawan dan asal daerahnya, serta alasan mengapa perlawanan sebelum tahun 1908 sering gagal (masih sendiri-sendiri di tiap daerah)."
  },
  {
    judul: "4. Masa Pergerakan Nasional Menuju Persatuan",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="185" rx="12" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
  <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c4a6e">LINI MASA PERGERAKAN NASIONAL INDONESIA</text>

  <line x1="70" y1="68" x2="530" y2="68" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>

  <circle cx="105" cy="68" r="10" fill="#0369a1" stroke="#ffffff" stroke-width="2.5"/>
  <text x="105" y="48" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0369a1">20 Mei 1908</text>
  <rect x="22" y="88" width="166" height="78" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="105" y="108" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0c4a6e">Budi Utomo</text>
  <text x="105" y="125" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Organisasi modern pertama.</text>
  <text x="105" y="140" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Diperingati sebagai Hari</text>
  <text x="105" y="155" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#0369a1">Kebangkitan Nasional</text>

  <circle cx="300" cy="68" r="10" fill="#0369a1" stroke="#ffffff" stroke-width="2.5"/>
  <text x="300" y="48" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0369a1">28 Okt 1928</text>
  <rect x="217" y="88" width="166" height="78" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="300" y="108" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0c4a6e">Sumpah Pemuda</text>
  <text x="300" y="125" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Ikrar persatuan pemuda:</text>
  <text x="300" y="140" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Satu Tanah Air, Satu Bangsa,</text>
  <text x="300" y="155" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#0369a1">Satu Bahasa Indonesia</text>

  <circle cx="495" cy="68" r="10" fill="#dc2626" stroke="#ffffff" stroke-width="2.5"/>
  <text x="495" y="48" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">17 Agt 1945</text>
  <rect x="412" y="88" width="166" height="78" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <text x="495" y="108" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#991b1b">Proklamasi</text>
  <text x="495" y="125" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Puncak perjuangan bangsa:</text>
  <text x="495" y="140" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Indonesia menyatakan</text>
  <text x="495" y="155" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#b91c1c">Kemerdekaan</text>
</svg>`,
    gambarCaption: "Lini masa perubahan strategi perjuangan dari organisasi modern (1908), persatuan pemuda (1928), hingga kemerdekaan (1945).",
    isi: `
      <p>Memasuki abad ke-20, golongan terpelajar menyadari bahwa penjajahan tidak cukup dilawan dengan senjata di daerah masing-masing. Strategi perjuangan berubah menggunakan <strong>organisasi modern, pendidikan, dan persatuan nasional</strong>.</p>
      <ul>
        <li><strong>Budi Utomo (20 Mei 1908):</strong> Didirikan oleh dr. Soetomo dan para pelajar STOVIA atas gagasan dr. Wahidin Soedirohoesodo. Peristiwa ini menandai lahirnya <strong>Kebangkitan Nasional</strong>.</li>
        <li><strong>Sumpah Pemuda (28 Oktober 1928):</strong> Para pemuda dari berbagai daerah (Jawa, Sumatra, Sulawesi, dll.) bersatu mengikrarkan bertumpah darah satu (Indonesia), berbangsa satu (Indonesia), dan menjunjung bahasa persatuan (Bahasa Indonesia). Pada kongres ini pula lagu <em>Indonesia Raya</em> ciptaan W.R. Supratman pertama kali diperdengarkan.</li>
        <li><strong>Peran Pendidikan:</strong> Ki Hajar Dewantara mendirikan <strong>Taman Siswa</strong> agar rakyat pribumi memperoleh pendidikan yang setara dan mencerdaskan bangsa.</li>
      </ul>
    `,
    catatan: "Perhatikan perubahan strategi setelah tahun 1908: dari perang fisik kedaerahan menjadi perjuangan diplomasi, organisasi, dan persatuan seluruh bangsa."
  },
  {
    judul: "5. Peristiwa Proklamasi Kemerdekaan Indonesia",
    gambar: "img/ipas6-bab2-proklamasi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi peristiwa pembacaan teks Proklamasi Kemerdekaan Indonesia oleh Ir. Soekarno didampingi Drs. Mohammad Hatta pada 17 Agustus 1945.",
    isi: `
      <p>Menjelang kemerdekaan, dibentuk <strong>BPUPKI</strong> (merumuskan dasar negara Pancasila dan rancangan UUD) dan <strong>PPKI</strong> (mempersiapkan kemerdekaan). Kesempatan emas datang saat Jepang menyerah tanpa syarat kepada Sekutu setelah kota Hiroshima dan Nagasaki dibom atom pada Agustus 1945.</p>
      <p><strong>Urutan peristiwa penting menjelang Proklamasi:</strong></p>
      <ul>
        <li><strong>Peristiwa Rengasdengklok (16 Agustus 1945):</strong> Golongan muda mengamankan Ir. Soekarno dan Drs. Moh. Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan tanpa pengaruh Jepang.</li>
        <li><strong>Perumusan Naskah (Malam 16 Agustus 1945):</strong> Teks proklamasi disusun oleh Soekarno, Moh. Hatta, dan Ahmad Soebardjo di rumah Laksamana Tadashi Maeda, lalu diketik rapi oleh <strong>Sayuti Melik</strong>.</li>
        <li><strong>Pembacaan Proklamasi (17 Agustus 1945, pukul 10.00 WIB):</strong> Dibacakan oleh <strong>Ir. Soekarno</strong> didampingi <strong>Drs. Moh. Hatta</strong> di Jalan Pegangsaan Timur No. 56, Jakarta.</li>
        <li><strong>Pengibaran Bendera:</strong> Bendera Merah Putih yang dijahit oleh <strong>Ibu Fatmawati</strong> dikibarkan oleh Latief Hendraningrat, Suhud, dan Trimurti diiringi lagu <em>Indonesia Raya</em>.</li>
      </ul>
      <div class="formula-box">Jepang Menyerah (15 Agt) &rarr; Rengasdengklok (16 Agt) &rarr; Proklamasi (17 Agt 1945)</div>
    `,
    catatan: "Sering keluar di ujian: Sayuti Melik (pengetik naskah), Ibu Fatmawati (penjahit bendera pusaka), dan Ahmad Soebardjo (penengah peristiwa Rengasdengklok & penyusun naskah)."
  },
  {
    judul: "6. Meneladani Nilai Kepahlawanan di Masa Kini",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Kemerdekaan yang kita nikmati hari ini bukanlah hadiah, melainkan hasil pengorbanan para pahlawan. Sebagai generasi penerus, kita wajib menjaga dan mengisi kemerdekaan dengan tindakan nyata.</p>
      <p><strong>Nilai-nilai kepahlawanan yang perlu diteladani:</strong></p>
      <ul>
        <li><strong>Cinta tanah air dan persatuan:</strong> Mengutamakan kepentingan bangsa di atas kepentingan pribadi atau golongan.</li>
        <li><strong>Rela berkorban dan pantang menyerah:</strong> Gigih berusaha meski menghadapi rintangan.</li>
        <li><strong>Keberanian dan tanggung jawab:</strong> Berani membela kebenaran serta menjalankan tugas dengan sungguh-sungguh.</li>
      </ul>
      <p><strong>Cara pelajar SD memaknai dan mengisi kemerdekaan:</strong></p>
      <ul>
        <li>Belajar dengan tekun dan disiplin untuk meraih cita-cita serta membanggakan bangsa.</li>
        <li>Mengikuti upacara bendera dengan khidmat dan menghargai jasa pahlawan nasional maupun pahlawan lokal.</li>
        <li>Menjaga kerukunan dengan teman yang berbeda suku, agama, dan budaya.</li>
        <li>Mencintai dan menggunakan produk dalam negeri serta menjaga kebersihan lingkungan sekitar.</li>
      </ul>
      <div class="formula-box">Dulu Berjuang Merebut Kemerdekaan &rarr; Kini Berjuang Mengisi Kemerdekaan dengan Prestasi</div>
    `,
    catatan: "Untuk soal cerita sikap pelajar dalam mengisi kemerdekaan, pilih jawaban yang menunjukkan aksi nyata positif di sekolah/rumah, bukan sekadar ucapan."
  }
],
      latihan: [
  {
    id: "b2-l1",
    soal: "Pada abad ke-16, bangsa-bangsa Eropa rela berlayar mengarungi samudra luas menuju Nusantara karena harga cengkih, pala, dan lada di Eropa semahal emas. Dalam semboyan 3G, tujuan utama bangsa Eropa memburu kekayaan rempah-rempah tersebut dikenal dengan istilah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Glory",
      "Gospel",
      "Gold",
      "Global"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Kedatangan bangsa Eropa ke Nusantara didorong oleh semboyan <strong>3G</strong>:</p>
      <ul>
        <li><strong>Gold:</strong> Mencari kekayaan, terutama rempah-rempah dan emas.</li>
        <li><strong>Glory:</strong> Mencari kejayaan serta memperluas wilayah kekuasaan.</li>
        <li><strong>Gospel:</strong> Menyebarkan ajaran agama Nasrani.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Gold = kekayaan/rempah-rempah, Glory = kejayaan/kekuasaan, Gospel = penyebaran agama."
  },
  {
    id: "b2-l2",
    soal: "Pada tahun 1596, rombongan kapal Belanda yang dipimpin Cornelis de Houtman pertama kali mendarat di Banten. Beberapa tahun kemudian (1602), Belanda mendirikan kongsi dagang VOC. Tujuan utama didirikannya VOC di Nusantara adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Memonopoli perdagangan rempah-rempah agar mendapat keuntungan sebesar-besarnya",
      "Membantu petani lokal menjual hasil panen ke berbagai negara Eropa dengan harga tinggi",
      "Mendirikan sekolah-sekolah modern bagi seluruh rakyat pribumi di Nusantara",
      "Menjaga keamanan laut Nusantara dari serangan pasukan Jepang"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Awalnya bangsa Belanda datang untuk berdagang, namun kemudian mereka ingin menguasai pasar rempah sendirian:</p>
      <ul>
        <li><strong>VOC</strong> dibentuk pada tahun 1602 untuk <strong>memonopoli perdagangan rempah-rempah</strong> di Nusantara.</li>
        <li>Akibat monopoli ini, petani lokal dipaksa menjual hasil buminya hanya kepada VOC dengan harga yang sangat murah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "VOC (1602) adalah kongsi dagang Belanda yang bertujuan memonopoli perdagangan rempah-rempah."
  },
  {
    id: "b2-l3",
    soal: "Ketika menghadapi kerajaan lokal yang kuat, VOC sering kali berpura-pura membantu salah satu pihak yang sedang berselisih di dalam kerajaan tersebut agar mereka saling berperang dan melemah. Strategi licik yang digunakan Belanda tersebut dikenal dengan nama...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Cultuurstelsel",
      "Devide et Impera",
      "Taktik Gerilya",
      "Politik Bebas Aktif"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kenali istilah-istilah penting pada masa penjajahan:</p>
      <ul>
        <li><strong>Devide et Impera (politik adu domba):</strong> Strategi memecah belah persatuan kerajaan atau rakyat lokal agar mudah dikuasai.</li>
        <li><em>Cultuurstelsel</em> adalah sistem Tanam Paksa, sedangkan <em>taktik gerilya</em> adalah strategi perang sembunyi-sembunyi yang digunakan pejuang Indonesia seperti Pangeran Diponegoro.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Memecah belah / mengadu domba kerajaan lokal = Devide et Impera."
  },
  {
    id: "b2-l4",
    soal: "Perhatikan pernyataan mengenai kebijakan kerja paksa pada masa penjajahan berikut!\n(1) Pembangunan Jalan Raya Pos dari Anyer hingga Panarukan tanpa upah.\n(2) Petani wajib menanam tanaman ekspor seperti kopi dan tebu sehingga sawah padi terbengkalai.\n(3) Kerja paksa pada masa pendudukan Jepang untuk membangun proyek militer.\nNama kebijakan (1), (2), dan (3) secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Romusha, Kerja Rodi, dan Tanam Paksa",
      "Tanam Paksa, Romusha, dan Kerja Rodi",
      "Kerja Rodi, Romusha, dan Tanam Paksa",
      "Kerja Rodi, Tanam Paksa, dan Romusha"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Cocokkan masing-masing kebijakan dengan ciri khasnya:</p>
      <ul>
        <li><strong>(1) Kerja Rodi:</strong> Kerja paksa masa Belanda (Daendels) untuk membangun Jalan Raya Pos (Anyer–Panarukan).</li>
        <li><strong>(2) Tanam Paksa (<em>Cultuurstelsel</em>):</strong> Kebijakan Van den Bosch yang mewajibkan petani menanam tanaman ekspor (kopi, tebu, nila).</li>
        <li><strong>(3) Romusha:</strong> Kerja paksa pada masa pendudukan Jepang (1942–1945).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat perbedaannya: Kerja Rodi = Belanda (Anyer–Panarukan), Tanam Paksa = tanaman ekspor, Romusha = Jepang."
  },
  {
    id: "b2-l5",
    soal: "Meskipun pendudukan Jepang pada tahun 1942–1945 sangat menyengsarakan rakyat Indonesia, Jepang sempat membentuk organisasi semi-militer bernama PETA (Pembela Tanah Air). Dampak penting keberadaan PETA bagi bangsa Indonesia di kemudian hari adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Para pemuda terlatih secara militer dan kelak menjadi cikal bakal tentara Indonesia",
      "Rakyat Indonesia dibebaskan dari kewajiban menyerahkan hasil panen kepada Jepang",
      "Jepang langsung menyerahkan kemerdekaan kepada Indonesia pada tahun 1942",
      "Para petani Indonesia mendapatkan bibit padi unggul dari pemerintah Jepang"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Awalnya Jepang membentuk PETA untuk membantu kepentingan perang Jepang melawan Sekutu:</p>
      <ul>
        <li>Namun, latihan kemiliteran yang diterima para pemuda Indonesia di dalam PETA justru menjadi bekal berharga dan <strong>cikal bakal terbentuknya tentara nasional Indonesia</strong> setelah merdeka.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "PETA (Pembela Tanah Air) bentukan Jepang menjadi wadah latihan militer pemuda yang kelak menjadi cikal bakal tentara Indonesia."
  },
  {
    id: "b2-l6",
    soal: "Perhatikan wilayah yang ditunjuk oleh tanda panah pada peta Indonesia berikut! Pada tahun 1817, rakyat di wilayah tersebut bangkit menyerbu Benteng Duurstede di Saparua untuk menentang monopoli Belanda di bawah pimpinan...",
    gambar: "img/ipas6-bab2-soal-peta-maluku.png",
    gambarSvg: ``,
    gambarCaption: "Peta wilayah Indonesia dengan tanda panah menunjuk tepat pada kawasan Kepulauan Maluku.",
    opsi: [
      "Pangeran Diponegoro",
      "Tuanku Imam Bonjol",
      "Kapitan Pattimura",
      "Pangeran Antasari"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Perhatikan petunjuk lokasi dan peristiwa pada soal:</p>
      <ul>
        <li>Wilayah Kepulauan Maluku (Saparua) dan penyerbuan Benteng Duurstede tahun 1817 dipimpin oleh <strong>Kapitan Pattimura</strong>.</li>
        <li>Pangeran Diponegoro berasal dari Jawa, Tuanku Imam Bonjol dari Sumatra Barat, dan Pangeran Antasari dari Kalimantan Selatan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Maluku + Saparua + Benteng Duurstede = Kapitan Pattimura."
  },
  {
    id: "b2-l7",
    soal: "Sebelum tahun 1908, banyak pahlawan daerah seperti Sultan Hasanuddin, Pangeran Diponegoro, dan Cut Nyak Dien berjuang gigih mengangkat senjata melawan penjajah. Namun, perlawanan tersebut sering kali berhasil dipatahkan oleh Belanda karena...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Rakyat di daerah tidak memiliki keberanian untuk menghadapi pasukan penjajah",
      "Perlawanan masih bersifat kedaerahan (sendiri-sendiri) sehingga mudah diadu domba",
      "Para pahlawan daerah menolak menggunakan taktik perang gerilya",
      "Seluruh kerajaan di Nusantara sudah menandatangani perjanjian damai dengan VOC"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kelemahan utama perjuangan bangsa Indonesia sebelum masa Pergerakan Nasional (1908) antara lain:</p>
      <ul>
        <li>Perjuangan masih <strong>bersifat kedaerahan</strong> (belum bersatu secara nasional) dan sangat bergantung pada satu pemimpin.</li>
        <li>Akibatnya, Belanda mudah memadamkan perlawanan satu per satu serta memecah belah mereka dengan politik adu domba.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Sebelum 1908: perjuangan bersifat kedaerahan & bersenjata. Setelah 1908: bersatu secara nasional melalui organisasi modern."
  },
  {
    id: "b2-l8",
    soal: "Di kota tempat tinggal Rina, terdapat nama jalan utama, taman kota, dan monumen kecil yang menggunakan nama tokoh pejuang setempat yang berjasa membela warga pada masa penjajahan. Sikap yang tepat sebagai pelajar dalam menghargai pahlawan lokal tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menganggap hanya pahlawan yang ada di buku sejarah nasional yang perlu dihormati",
      "Mengubah nama jalan tersebut dengan nama tokoh yang lebih populer di media sosial",
      "Membiarkan monumen tersebut kotor karena bukan bagian dari tugas pelajar",
      "Mencari tahu kisah perjuangannya serta ikut menjaga kebersihan monumen di lingkungan sekitar"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Selain pahlawan nasional, setiap daerah memiliki <strong>pahlawan lokal</strong> yang berjasa besar bagi masyarakat setempat:</p>
      <ul>
        <li>Mengenal kisah perjuangan mereka melalui nama jalan atau monumen serta ikut merawat peninggalan sejarah tersebut adalah bentuk nyata menghargai akar sejarah daerah kita.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Untuk soal sikap menghargai sejarah, pilih tindakan nyata yang menunjukkan rasa ingin tahu, hormat, dan kepedulian merawat lingkungan."
  },
  {
    id: "b2-l9",
    soal: "Perhatikan lini masa Pergerakan Nasional Indonesia berikut! Peristiwa penting pada tanggal 28 Oktober 1928 yang ditunjukkan oleh kotak bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="135" rx="12" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
  <line x1="80" y1="45" x2="520" y2="45" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>

  <circle cx="105" cy="45" r="9" fill="#0369a1" stroke="#ffffff" stroke-width="2"/>
  <text x="105" y="26" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0369a1">20 Mei 1908</text>
  <rect x="25" y="64" width="160" height="52" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="105" y="86" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0c4a6e">Budi Utomo</text>
  <text x="105" y="103" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Kebangkitan Nasional</text>

  <circle cx="300" cy="45" r="9" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
  <text x="300" y="26" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0369a1">28 Okt 1928</text>
  <rect x="220" y="64" width="160" height="52" rx="8" fill="#0284c7"/>
  <text x="300" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">X</text>

  <circle cx="495" cy="45" r="9" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
  <text x="495" y="26" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#b91c1c">17 Agt 1945</text>
  <rect x="415" y="64" width="160" height="52" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <text x="495" y="86" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#991b1b">Proklamasi</text>
  <text x="495" y="103" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Kemerdekaan RI</text>
</svg>`,
    gambarCaption: "Lini masa tiga tonggak penting persatuan dan kemerdekaan bangsa Indonesia.",
    opsi: [
      "Peristiwa Rengasdengklok",
      "Sumpah Pemuda",
      "Berdirinya Taman Siswa",
      "Pembentukan BPUPKI"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan urutan tonggak sejarah pada lini masa:</p>
      <ul>
        <li><strong>20 Mei 1908:</strong> Berdirinya Budi Utomo (Hari Kebangkitan Nasional).</li>
        <li><strong>28 Oktober 1928:</strong> Ikrar <strong>Sumpah Pemuda</strong> (Satu Tanah Air, Satu Bangsa, Satu Bahasa Indonesia), di mana lagu <em>Indonesia Raya</em> juga pertama kali diperdengarkan.</li>
        <li><strong>17 Agustus 1945:</strong> Proklamasi Kemerdekaan Indonesia.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "20 Mei 1908 = Budi Utomo; 28 Oktober 1928 = Sumpah Pemuda; 17 Agustus 1945 = Proklamasi."
  },
  {
    id: "b2-l10",
    soal: "Pada masa penjajahan Belanda, rakyat pribumi sangat sulit mendapatkan pendidikan yang layak. Melihat kondisi tersebut, Ki Hajar Dewantara mendirikan perguruan Taman Siswa. Tujuan utama perjuangan beliau di bidang pendidikan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Agar rakyat pribumi memperoleh pendidikan yang setara sehingga cerdas dan sadar akan kemerdekaan",
      "Melatih anak-anak pribumi agar bisa bekerja sebagai tentara bayaran Belanda",
      "Menggantikan seluruh bahasa daerah di Indonesia dengan bahasa Belanda",
      "Menyiapkan tenaga kerja terampil untuk dikirim ke proyek Romusha"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Pada masa Pergerakan Nasional, pendidikan menjadi senjata utama untuk mencerdaskan bangsa:</p>
      <ul>
        <li><strong>Ki Hajar Dewantara</strong> mendirikan <strong>Taman Siswa</strong> agar seluruh rakyat pribumi memiliki hak pendidikan yang setara tanpa dibeda-bedakan oleh penjajah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Ki Hajar Dewantara berjuang lewat jalur pendidikan dengan mendirikan Taman Siswa untuk mencerdaskan rakyat pribumi."
  },
  {
    id: "b2-l11",
    soal: "Sehari sebelum Proklamasi Kemerdekaan, tepatnya pada 16 Agustus 1945, golongan muda mengamankan Ir. Soekarno dan Drs. Mohammad Hatta ke Rengasdengklok. Alasan utama golongan muda melakukan tindakan tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menghindari serangan mendadak dari pasukan Belanda yang mendarat di Jakarta",
      "Menunggu persetujuan resmi dari Kaisar Jepang sebelum membacakan teks proklamasi",
      "Mendesak Soekarno dan Hatta agar segera memproklamasikan kemerdekaan tanpa pengaruh Jepang",
      "Memindahkan ibu kota negara Indonesia dari Jakarta ke wilayah Rengasdengklok"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Setelah Jepang menyerah kepada Sekutu pada 15 Agustus 1945, terjadi perbedaan pendapat antara golongan tua dan golongan muda:</p>
      <ul>
        <li>Golongan muda ingin kemerdekaan segera diproklamasikan atas usaha bangsa sendiri <strong>tanpa campur tangan atau pengaruh Jepang</strong>.</li>
        <li>Oleh karena itu, mereka mengamankan Soekarno dan Hatta ke Rengasdengklok agar terhindar dari tekanan pihak Jepang di Jakarta.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tujuan Peristiwa Rengasdengklok (16 Agt 1945) = menjauhkan Soekarno-Hatta dari pengaruh Jepang agar segera memproklamasikan kemerdekaan."
  },
  {
    id: "b2-l12",
    soal: "Perhatikan alur peristiwa bersejarah pada bulan Agustus 1945 berikut! Peristiwa yang tepat untuk mengisi kotak bertanda huruf Y sebelum pembacaan Proklamasi adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b2-12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect width="600" height="120" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>

  <rect x="16" y="26" width="122" height="68" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="77" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">15 Agt 1945</text>
  <text x="77" y="65" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Jepang menyerah</text>
  <text x="77" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">kepada Sekutu</text>
  <line x1="138" y1="60" x2="158" y2="60" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b2-12)"/>

  <rect x="162" y="26" width="122" height="68" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="223" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">16 Agt (Pagi)</text>
  <text x="223" y="65" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Peristiwa</text>
  <text x="223" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Rengasdengklok</text>
  <line x1="284" y1="60" x2="304" y2="60" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b2-12)"/>

  <rect x="308" y="26" width="126" height="68" rx="8" fill="#dc2626"/>
  <text x="371" y="46" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#fee2e2">16 Agt (Malam)</text>
  <text x="371" y="74" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">Y</text>
  <line x1="434" y1="60" x2="454" y2="60" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b2-12)"/>

  <rect x="458" y="26" width="126" height="68" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="521" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">17 Agt 1945</text>
  <text x="521" y="65" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Pembacaan</text>
  <text x="521" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Proklamasi RI</text>
</svg>`,
    gambarCaption: "Alur urutan peristiwa penting menjelang Proklamasi Kemerdekaan Indonesia pada Agustus 1945.",
    opsi: [
      "Pembentukan organisasi Budi Utomo di STOVIA",
      "Kongres Pemuda II yang melahirkan Sumpah Pemuda",
      "Sidang pertama BPUPKI untuk merumuskan dasar negara",
      "Perumusan dan pengetikan naskah Proklamasi di rumah Laksamana Maeda"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Setelah kembali dari Rengasdengklok pada malam 16 Agustus 1945:</p>
      <ul>
        <li>Ir. Soekarno, Drs. Moh. Hatta, dan Ahmad Soebardjo <strong>merumuskan naskah Proklamasi</strong> di rumah Laksamana Tadashi Maeda, kemudian diketik rapi oleh Sayuti Melik.</li>
        <li>Keesokan paginya (17 Agustus 1945 pukul 10.00 WIB), teks tersebut dibacakan di Jalan Pegangsaan Timur No. 56, Jakarta.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Urutan detik-detik Proklamasi: Jepang Menyerah (15 Agt) → Rengasdengklok (16 Agt pagi) → Perumusan Naskah (16 Agt malam) → Proklamasi (17 Agt)."
  },
  {
    id: "b2-l13",
    soal: "Dalam peristiwa Proklamasi Kemerdekaan 17 Agustus 1945, banyak tokoh yang memiliki peran penting di balik layar. Pasangan tokoh dan perannya yang paling tepat adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sayuti Melik mengetik naskah proklamasi, sedangkan Ibu Fatmawati menjahit bendera Merah Putih",
      "Ibu Fatmawati mengetik naskah proklamasi, sedangkan Sayuti Melik mengibarkan bendera",
      "Ahmad Soebardjo menciptakan lagu Indonesia Raya, sedangkan W.R. Supratman menjahit bendera",
      "Latief Hendraningrat menyusun teks proklamasi, sedangkan Sayuti Melik membacakannya"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Mari kita ingat peran masing-masing tokoh dalam peristiwa Proklamasi:</p>
      <ul>
        <li><strong>Sayuti Melik:</strong> Pengetik naskah Proklamasi.</li>
        <li><strong>Ibu Fatmawati:</strong> Penjahit Bendera Pusaka Merah Putih.</li>
        <li><strong>Ir. Soekarno &amp; Drs. Moh. Hatta:</strong> Pembaca dan penandatangan teks Proklamasi.</li>
        <li><strong>Latief Hendraningrat, Suhud, dan Trimurti:</strong> Pengibar bendera Merah Putih.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Sayuti Melik = pengetik naskah; Ibu Fatmawati = penjahit bendera pusaka."
  },
  {
    id: "b2-l14",
    soal: "Tim lomba cerdas cermat dari SD Nusantara sempat tertinggal poin pada babak pertama. Namun, mereka tidak putus asa, tetap saling menyemangati, dan terus berusaha menjawab soal hingga akhirnya berhasil meraih juara. Nilai kepahlawanan yang diteladani oleh tim tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mementingkan diri sendiri dan ingin menang sendiri",
      "Menolak bekerja sama dengan teman yang berbeda pendapat",
      "Pantang menyerah dan menjaga kekompakan dalam persatuan",
      "Mudah mengeluh ketika menghadapi rintangan yang berat"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Nilai-nilai luhur para pahlawan dapat kita terapkan dalam kehidupan sehari-hari di sekolah:</p>
      <ul>
        <li>Tetap berjuang meski sempat tertinggal mencerminkan sikap <strong>pantang menyerah</strong>.</li>
        <li>Saling menyemangati sebagai tim mencerminkan nilai <strong>persatuan dan kerja sama</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Nilai kepahlawanan meliputi cinta tanah air, persatuan, rela berkorban, keberanian, tanggung jawab, dan pantang menyerah."
  },
  {
    id: "b2-l15",
    soal: "Perhatikan beberapa tindakan pelajar berikut ini:\n(1) Belajar dengan tekun dan disiplin untuk meraih prestasi.\n(2) Memilih-milih teman hanya yang berasal dari suku yang sama.\n(3) Mengikuti upacara bendera hari Senin dengan tertib dan khidmat.\n(4) Lebih bangga membeli produk luar negeri daripada kerajinan dalam negeri.\nTindakan nyata pelajar SD dalam mengisi kemerdekaan ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (2)",
      "(1) dan (3)",
      "(2) dan (4)",
      "(3) dan (4)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Sebagai pelajar, cara mengisi kemerdekaan adalah dengan melakukan aksi positif:</p>
      <ul>
        <li><strong>(1) dan (3) benar:</strong> Belajar tekun untuk berprestasi serta mengikuti upacara bendera dengan khidmat merupakan wujud cinta tanah air dan menghargai jasa pahlawan.</li>
        <li><strong>(2) dan (4) salah:</strong> Memilih-milih teman merusak persatuan, dan tidak mencintai produk dalam negeri tidak mendukung kemajuan bangsa.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cara pelajar mengisi kemerdekaan: belajar tekun, tertib upacara, menjaga kerukunan, dan mencintai produk dalam negeri."
  }
],
      sas: [
  {
    id: "b2-s1",
    soal: "Perhatikan skema tujuan dan urutan kedatangan bangsa Eropa ke Nusantara berikut! Selain memburu kekayaan rempah-rempah (Gold), bangsa Eropa juga membawa misi Glory. Bukti penerapan misi Glory yang dilakukan bangsa Eropa di Nusantara adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-sas-b2-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect width="600" height="130" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#78350f">URUTAN KEDATANGAN BANGSA EROPA (MISI 3G)</text>

  <rect x="20" y="42" width="118" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="79" y="61" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">Portugis</text>
  <text x="79" y="76" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#78350f">(1511)</text>
  <line x1="138" y1="64" x2="162" y2="64" stroke="#b45309" stroke-width="2" marker-end="url(#arrow-sas-b2-1)"/>

  <rect x="166" y="42" width="118" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="225" y="61" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">Spanyol</text>
  <text x="225" y="76" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#78350f">(1521)</text>
  <line x1="284" y1="64" x2="308" y2="64" stroke="#b45309" stroke-width="2" marker-end="url(#arrow-sas-b2-1)"/>

  <rect x="312" y="42" width="118" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="371" y="61" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">Belanda</text>
  <text x="371" y="76" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#78350f">(1596)</text>
  <line x1="430" y1="64" x2="454" y2="64" stroke="#b45309" stroke-width="2" marker-end="url(#arrow-sas-b2-1)"/>

  <rect x="458" y="42" width="122" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="519" y="61" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">Inggris</text>
  <text x="519" y="76" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#78350f">(1811&ndash;1816)</text>

  <text x="300" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#92400e">Semboyan 3G: Gold &bull; Glory &bull; Gospel</text>
</svg>`,
    gambarCaption: "Skema urutan kedatangan bangsa Eropa ke Nusantara yang didorong oleh semboyan 3G.",
    opsi: [
      "Membeli hasil panen petani lokal dengan harga setinggi mungkin",
      "Memperluas wilayah kekuasaan dan mendirikan benteng-benteng pertahanan",
      "Menyebarkan ajaran agama Nasrani kepada penduduk di wilayah pesisir",
      "Mengajarkan teknik pertanian padi modern kepada kerajaan-kerajaan Nusantara"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Pahami makna masing-masing unsur dalam semboyan 3G bangsa Eropa:</p>
      <ul>
        <li><strong>Glory</strong> berarti mencari <strong>kejayaan dan memperluas wilayah kekuasaan</strong>, yang diwujudkan dengan menguasai daerah strategis serta mendirikan benteng pertahanan.</li>
        <li>Menyebarkan ajaran agama merupakan misi <em>Gospel</em> (opsi C), sedangkan mencari kekayaan adalah misi <em>Gold</em>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Glory = kejayaan & perluasan wilayah jajahan; Gold = kekayaan; Gospel = penyebaran agama."
  },
  {
    id: "b2-s2",
    soal: "Pada masa pemerintahan Gubernur Jenderal Van den Bosch, pemerintah Hindia Belanda menerapkan kebijakan Tanam Paksa (Cultuurstelsel) yang mewajibkan petani menanam tanaman ekspor seperti kopi, tebu, dan nila. Dampak paling berat yang dialami rakyat akibat kebijakan tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Petani Nusantara menjadi makmur karena hasil panennya dibeli mahal oleh Belanda",
      "Rakyat Indonesia mendapatkan kebebasan penuh menentukan jenis tanaman di sawahnya",
      "Terbentuknya pasukan semi-militer PETA untuk menjaga lahan perkebunan",
      "Lahan padi terbengkalai sehingga rakyat mengalami kelaparan hebat dan kemiskinan"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Kebijakan <strong>Tanam Paksa (<em>Cultuurstelsel</em>)</strong> sangat merugikan petani pribumi:</p>
      <ul>
        <li>Petani dipaksa menggunakan tanah dan tenaganya untuk menanam tanaman ekspor yang laku di Eropa (kopi, tebu, nila).</li>
        <li>Akibatnya, sawah untuk menanam padi sebagai makanan pokok terbengkalai dan memicu <strong>kelaparan hebat</strong> di berbagai daerah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tanam Paksa (Van den Bosch) = wajib tanam tanaman ekspor (kopi/tebu) → sawah padi terbengkalai → kelaparan."
  },
  {
    id: "b2-s3",
    soal: "Meskipun masa pendudukan Jepang (1942–1945) jauh lebih singkat dibandingkan penjajahan Belanda, penderitaan rakyat Indonesia terasa sangat menyiksa. Persamaan antara kebijakan Kerja Rodi pada masa Belanda (Daendels) dan Romusha pada masa Jepang adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sama-sama memaksa rakyat bekerja berat tanpa upah layak sehingga banyak yang jatuh sakit dan wafat",
      "Sama-sama mewajibkan rakyat menjual rempah-rempah hanya kepada kongsi dagang VOC",
      "Sama-sama bertujuan membangun sekolah dasar bagi anak-anak pribumi di seluruh Nusantara",
      "Sama-sama menerapkan politik adu domba untuk memecah belah kerajaan lokal"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Kerja Rodi dan Romusha sama-sama merupakan bentuk <strong>kerja paksa</strong> yang menyengsarakan rakyat:</p>
      <ul>
        <li><strong>Kerja Rodi (Belanda):</strong> Memaksa rakyat membangun Jalan Raya Pos (Anyer–Panarukan) tanpa upah.</li>
        <li><strong>Romusha (Jepang):</strong> Memaksa rakyat bekerja keras di proyek-proyek militer Jepang dalam kondisi kelaparan.</li>
        <li>Keduanya menyebabkan ribuan rakyat kelelahan, jatuh sakit, hingga wafat.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kerja Rodi (Belanda) dan Romusha (Jepang) sama-sama merupakan kerja paksa tanpa upah yang memakan banyak korban jiwa."
  },
  {
    id: "b2-s4",
    soal: "Perhatikan peta Indonesia berikut! Tanda panah (1) menunjuk wilayah Sumatra Barat tempat terjadinya Perang Padri, sedangkan tanda panah (2) menunjuk wilayah Sulawesi Selatan tempat perjuangan tokoh berjuluk 'Ayam Jantan dari Timur'. Nama kedua pahlawan daerah tersebut secara berurutan adalah...",
    gambar: "img/ipas6-bab2-sas-peta-padri-gowa.png",
    gambarSvg: ``,
    gambarCaption: "Peta Indonesia dengan tanda panah (1) menunjuk Provinsi Sumatra Barat dan tanda panah (2) menunjuk Provinsi Sulawesi Selatan.",
    opsi: [
      "Cut Nyak Dien dan Kapitan Pattimura",
      "Pangeran Diponegoro dan Pangeran Antasari",
      "Tuanku Imam Bonjol dan Sultan Hasanuddin",
      "Sultan Hasanuddin dan Tuanku Imam Bonjol"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Cocokkan petunjuk wilayah dan julukan pahlawan pada soal secara berurutan:</p>
      <ul>
        <li><strong>Nomor (1) Sumatra Barat (Perang Padri 1821–1837):</strong> Dipimpin oleh <strong>Tuanku Imam Bonjol</strong>.</li>
        <li><strong>Nomor (2) Sulawesi Selatan (Ayam Jantan dari Timur):</strong> Julukan bagi <strong>Sultan Hasanuddin</strong> yang berani menentang monopoli VOC.</li>
        <li>Opsi D terbalik urutannya, sehingga jawaban yang tepat adalah C.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Sumatra Barat + Perang Padri = Tuanku Imam Bonjol; Sulawesi Selatan + Ayam Jantan dari Timur = Sultan Hasanuddin."
  },
  {
    id: "b2-s5",
    soal: "Setelah berdirinya Budi Utomo (20 Mei 1908) dan diucapkannya ikrar Sumpah Pemuda (28 Oktober 1928), arah perjuangan bangsa Indonesia memasuki babak baru. Perbedaan mendasar strategi perjuangan sesudah tahun 1908 dibandingkan sebelumnya adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mengutamakan persatuan nasional melalui organisasi modern, pendidikan, dan diplomasi",
      "Mengandalkan perlawanan bersenjata secara sendiri-sendiri di tiap kerajaan daerah",
      "Dipimpin sepenuhnya oleh para raja tanpa melibatkan golongan terpelajar dan pemuda",
      "Menolak penggunaan Bahasa Indonesia sebagai bahasa pemersatu bangsa"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Tahun 1908 menjadi tonggak perubahan strategi perjuangan dari kedaerahan menjadi <strong>Pergerakan Nasional</strong>:</p>
      <ul>
        <li><strong>Sebelum 1908:</strong> Perang fisik/senjata, bersifat kedaerahan, dan mudah diadu domba.</li>
        <li><strong>Sesudah 1908:</strong> Dipelopori kaum terpelajar menggunakan <strong>organisasi modern, pendidikan, diplomasi, dan persatuan seluruh bangsa</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pergerakan Nasional (mulai 1908) mengubah perjuangan fisik kedaerahan menjadi perjuangan persatuan lewat organisasi modern dan pendidikan."
  },
  {
    id: "b2-s6",
    soal: "Pada Agustus 1945, kota Hiroshima dan Nagasaki di Jepang dijatuhi bom atom oleh Sekutu. Dampak langsung peristiwa tersebut terhadap jalan kemerdekaan bangsa Indonesia adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Belanda langsung mengambil alih kekuasaan di Jakarta pada 15 Agustus 1945",
      "Jepang menyerah tanpa syarat kepada Sekutu sehingga bangsa Indonesia segera memanfaatkan kesempatan untuk memproklamasikan kemerdekaan",
      "BPUPKI baru dibentuk setelah peristiwa bom atom tersebut untuk menyusun dasar negara",
      "Golongan muda dan golongan tua sepakat menunda Proklamasi hingga akhir tahun 1945"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan hubungan sebab-akibat peristiwa Agustus 1945:</p>
      <ul>
        <li>Dibomnya Hiroshima dan Nagasaki membuat <strong>Jepang menyerah tanpa syarat kepada Sekutu</strong> pada 15 Agustus 1945.</li>
        <li>Kesempatan emas tersebut segera dimanfaatkan oleh para pendiri bangsa untuk memproklamasikan kemerdekaan Indonesia pada 17 Agustus 1945.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bom atom Hiroshima & Nagasaki → Jepang menyerah kepada Sekutu → kesempatan emas Proklamasi Kemerdekaan RI."
  },
  {
    id: "b2-s7",
    soal: "Perhatikan tiga peran penting tokoh dalam rangkaian peristiwa Proklamasi Kemerdekaan Indonesia berikut:\n(1) Menjadi penengah dalam Peristiwa Rengasdengklok dan ikut menyusun naskah Proklamasi.\n(2) Membacakan teks Proklamasi pada 17 Agustus 1945 di Jalan Pegangsaan Timur No. 56, Jakarta.\n(3) Mengibarkan Bendera Merah Putih diiringi lagu Indonesia Raya.\nTokoh yang sesuai dengan peran (1), (2), dan (3) secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sayuti Melik, Drs. Mohammad Hatta, dan Ibu Fatmawati",
      "Ir. Soekarno, Ahmad Soebardjo, dan W.R. Supratman",
      "dr. Soetomo, Ir. Soekarno, dan Ki Hajar Dewantara",
      "Ahmad Soebardjo, Ir. Soekarno, dan Latief Hendraningrat"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Cocokkan masing-masing tokoh dengan perannya pada peristiwa Proklamasi:</p>
      <ul>
        <li><strong>(1) Ahmad Soebardjo:</strong> Penengah Peristiwa Rengasdengklok sekaligus ikut merumuskan naskah Proklamasi bersama Soekarno dan Hatta.</li>
        <li><strong>(2) Ir. Soekarno:</strong> Pembaca teks Proklamasi didampingi Drs. Moh. Hatta.</li>
        <li><strong>(3) Latief Hendraningrat:</strong> Salah satu pengibar Bendera Merah Putih bersama Suhud dan Trimurti.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cek tokoh yang paling pasti terlebih dahulu: pembaca teks Proklamasi (nomor 2) adalah Ir. Soekarno, lalu cocokkan nomor 1 (Ahmad Soebardjo) dan nomor 3 (Latief Hendraningrat)."
  },
  {
    id: "b2-s8",
    soal: "Di kelas 6, ada siswa baru pindahan dari luar pulau yang memiliki logat bahasa daerah berbeda. Beberapa teman sempat menertawakan cara bicaranya. Jika kamu meneladani nilai kepahlawanan dan semangat persatuan Sumpah Pemuda, sikap paling bijak yang seharusnya kamu lakukan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Ikut menertawakannya agar tetap diterima dalam kelompok teman-teman lama",
      "Membiarkan kejadian tersebut karena tidak ingin ikut campur urusan orang lain",
      "Menegur teman dengan sopan, mengajak siswa baru berteman, dan menghargai perbedaan daerah asalnya",
      "Menyarankan siswa baru tersebut pindah ke sekolah lain yang teman-temannya satu suku"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Meneladani nilai kepahlawanan di masa kini berarti menerapkan <strong>persatuan, keberanian membela kebenaran, dan saling menghargai</strong>:</p>
      <ul>
        <li>Menegur teman dengan sopan menunjukkan keberanian membela kebenaran.</li>
        <li>Mengajak siswa baru berteman dan menghargai perbedaan logat/suku merupakan wujud nyata menjaga kerukunan dan persatuan bangsa di lingkungan sekolah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Nilai kepahlawanan di sekolah: berani membela yang benar, menjaga kerukunan, dan menghargai teman yang berbeda suku serta budaya."
  }
],
    },

    // =====================================================================
    // BAB 3
    // =====================================================================
    {
      id: "bab-3",
      nomor: 3,
      judul: "Kondisi Geografis Dunia dan Enam Benua",

      materi: [
  {
    judul: "1. Mengenal Pembagian Enam Benua di Dunia",
    gambar: "img/ipas6-bab3-peta-enam-benua.png",
    gambarSvg: ``,
    gambarCaption: "Peta dunia yang menampilkan pembagian enam benua (Asia, Amerika, Afrika, Antartika, Eropa, dan Australia) beserta samudra yang mengelilinginya.",
    isi: `
      <p>Permukaan Bumi terdiri atas lautan (sekitar 70%) dan daratan (sekitar 30%). Daratan yang sangat luas di permukaan Bumi disebut <strong>benua</strong>. Dalam pembagian geografis yang dipelajari di kelas 6, dunia terbagi menjadi <strong>enam benua</strong>.</p>
      <p>Urutan enam benua dari yang <strong>terluas hingga terkecil</strong>:</p>
      <ul>
        <li><strong>Benua Asia:</strong> Benua terluas sekaligus memiliki jumlah penduduk terbanyak di dunia.</li>
        <li><strong>Benua Amerika:</strong> Benua terluas kedua yang membentang panjang dari utara ke selatan (sering juga dibagi menjadi Amerika Utara dan Amerika Selatan).</li>
        <li><strong>Benua Afrika:</strong> Benua terluas ketiga dengan jumlah negara terbanyak di dunia.</li>
        <li><strong>Benua Antartika:</strong> Benua di Kutub Selatan yang hampir seluruhnya tertutup lapisan es tebal.</li>
        <li><strong>Benua Eropa:</strong> Daratannya menyatu dengan Asia (disebut <em>Eurasia</em>), dibatasi oleh Pegunungan Ural.</li>
        <li><strong>Benua Australia:</strong> Benua terkecil di dunia yang sekaligus merupakan satu negara besar.</li>
      </ul>
      <div class="formula-box">Urutan Luas: Asia &gt; Amerika &gt; Afrika &gt; Antartika &gt; Eropa &gt; Australia</div>
    `,
    catatan: "Trik hafal urutan benua dari terluas ke terkecil: A-A-A-A-E-A (Asia, Amerika, Afrika, Antartika, Eropa, Australia). Ingat huruf kedua: s-m-f-n-r-u!"
  },
  {
    judul: "2. Karakteristik Benua Asia, Afrika, dan Amerika",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Setiap benua memiliki julukan, bentang alam khas, dan iklim yang berbeda karena letak geografisnya masing-masing.</p>
      <table>
        <tr>
          <th>Benua</th>
          <th>Ciri Khas &amp; Julukan</th>
          <th>Bentang Alam Terkenal</th>
          <th>Contoh Negara</th>
        </tr>
        <tr>
          <td><strong>Asia</strong></td>
          <td>Benua terbesar &amp; terpadat; memiliki banyak gunung api aktif dan beragam budaya.</td>
          <td>Gunung Everest (tertinggi di dunia), Sungai Yangtze, Gurun Gobi.</td>
          <td>Indonesia, Jepang, Tiongkok, India, Arab Saudi.</td>
        </tr>
        <tr>
          <td><strong>Afrika</strong></td>
          <td>Dijuluki <em>Benua Hitam</em>; sebagian besar beriklim panas, kaya satwa liar (sabana) dan tambang.</td>
          <td>Gurun Sahara (terluas di dunia), Sungai Nil (terpanjang), Gunung Kilimanjaro.</td>
          <td>Mesir, Afrika Selatan, Kenya, Maroko, Nigeria.</td>
        </tr>
        <tr>
          <td><strong>Amerika</strong></td>
          <td>Dijuluki <em>Benua Merah</em>; wilayahnya membentang dari kutub utara hingga dekat kutub selatan sehingga iklimnya lengkap.</td>
          <td>Sungai &amp; Hutan Amazon (paru-paru dunia), Pegunungan Andes, Air Terjun Niagara.</td>
          <td>Amerika Serikat, Kanada, Brasil, Argentina, Meksiko.</td>
        </tr>
      </table>
    `,
    catatan: "Jangan tertukar! Gurun terluas (Sahara) dan sungai terpanjang (Nil) ada di Afrika, sedangkan hutan hujan tropis terluas (Amazon) ada di Amerika Selatan."
  },
  {
    judul: "3. Karakteristik Benua Eropa, Australia, dan Antartika",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Tiga benua lainnya juga memiliki keunikan alam dan kehidupan sosial yang sangat menonjol di dunia.</p>
      <table>
        <tr>
          <th>Benua</th>
          <th>Ciri Khas &amp; Julukan</th>
          <th>Bentang Alam Terkenal</th>
          <th>Contoh Negara</th>
        </tr>
        <tr>
          <td><strong>Eropa</strong></td>
          <td>Dijuluki <em>Benua Biru</em>; didominasi negara maju, banyak bangunan bersejarah, sebagian besar beriklim sedang (4 musim).</td>
          <td>Pegunungan Alpen, Sungai Danube, Sungai Rhine.</td>
          <td>Belanda, Inggris, Prancis, Jerman, Italia, Denmark.</td>
        </tr>
        <tr>
          <td><strong>Australia</strong></td>
          <td>Dijuluki <em>Benua Hijau</em> / <em>Benua Kanguru</em>; benua terkecil yang sebagian besar tengahnya berupa gurun kering (<em>outback</em>).</td>
          <td>Great Barrier Reef (terumbu karang terbesar), Batu Uluru, Sungai Murray.</td>
          <td>Australia (dan wilayah tetangga Oseania seperti Selandia Baru).</td>
        </tr>
        <tr>
          <td><strong>Antartika</strong></td>
          <td>Benua paling dingin, kering, dan berangin di Kutub Selatan; <strong>tidak berpenghuni tetap</strong> dan bukan milik negara mana pun.</td>
          <td>Lapisan es raksasa, Gunung Vinson, habitat penguin dan anjing laut.</td>
          <td>Tidak ada negara (hanya stasiun penelitian ilmiah dari berbagai negara).</td>
        </tr>
      </table>
    `,
    catatan: "Antartika sering jadi jebakan soal: benua ini TIDAK memiliki penduduk tetap maupun negara, hanya dihuni sementara oleh para peneliti."
  },
  {
    judul: "4. Perbedaan Zona Iklim di Dunia",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="earth-clip-b3">
      <circle cx="145" cy="118" r="82"/>
    </clipPath>
  </defs>
  <rect width="600" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="22" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">PEMBAGIAN ZONA IKLIM BERDASARKAN GARIS LINTANG</text>

  <g clip-path="url(#earth-clip-b3)">
    <rect x="60" y="36" width="170" height="20" fill="#bae6fd"/>
    <rect x="60" y="56" width="170" height="21" fill="#86efac"/>
    <rect x="60" y="77" width="170" height="19" fill="#fde047"/>
    <rect x="60" y="96" width="170" height="44" fill="#fb923c"/>
    <rect x="60" y="140" width="170" height="19" fill="#fde047"/>
    <rect x="60" y="159" width="170" height="21" fill="#86efac"/>
    <rect x="60" y="180" width="170" height="20" fill="#bae6fd"/>
    <line x1="60" y1="118" x2="230" y2="118" stroke="#9a3412" stroke-width="1.5" stroke-dasharray="4 3"/>
  </g>
  <circle cx="145" cy="118" r="82" fill="none" stroke="#334155" stroke-width="2"/>

  <text x="145" y="49" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="bold" fill="#0369a1">Kutub Utara</text>
  <text x="145" y="114" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#7c2d12">0&deg; Khatulistiwa</text>
  <text x="145" y="193" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="bold" fill="#0369a1">Kutub Selatan</text>

  <text x="54" y="60" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">66,5&deg; LU</text>
  <text x="54" y="80" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">40&deg; LU</text>
  <text x="54" y="99" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">23,5&deg; LU</text>
  <text x="54" y="143" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">23,5&deg; LS</text>
  <text x="54" y="162" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">40&deg; LS</text>
  <text x="54" y="182" text-anchor="end" font-family="sans-serif" font-size="9" fill="#475569">66,5&deg; LS</text>

  <rect x="255" y="40" width="328" height="36" rx="7" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
  <text x="267" y="55" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369a1">Iklim Dingin / Kutub (66,5&deg;&ndash;90&deg; LU/LS)</text>
  <text x="267" y="69" font-family="sans-serif" font-size="10" fill="#334155">Suhu sangat dingin, bersalju dan es hampir sepanjang tahun.</text>

  <rect x="255" y="83" width="328" height="36" rx="7" fill="#dcfce7" stroke="#22c55e" stroke-width="1.2"/>
  <text x="267" y="98" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Iklim Sedang (40&deg;&ndash;66,5&deg; LU/LS)</text>
  <text x="267" y="112" font-family="sans-serif" font-size="10" fill="#334155">Memiliki 4 musim jelas: semi, panas, gugur, dan dingin.</text>

  <rect x="255" y="126" width="328" height="36" rx="7" fill="#fef9c3" stroke="#eab308" stroke-width="1.2"/>
  <text x="267" y="141" font-family="sans-serif" font-size="11" font-weight="bold" fill="#854d0e">Iklim Subtropis (23,5&deg;&ndash;40&deg; LU/LS)</text>
  <text x="267" y="155" font-family="sans-serif" font-size="10" fill="#334155">Memiliki 4 musim dengan musim panas hangat &amp; dingin sejuk.</text>

  <rect x="255" y="169" width="328" height="36" rx="7" fill="#ffedd5" stroke="#f97316" stroke-width="1.2"/>
  <text x="267" y="184" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Iklim Tropis (0&deg;&ndash;23,5&deg; LU/LS)</text>
  <text x="267" y="198" font-family="sans-serif" font-size="10" fill="#334155">Cahaya matahari melimpah, 2 musim (hujan &amp; kemarau).</text>
</svg>`,
    gambarCaption: "Skema pembagian empat zona iklim utama di permukaan Bumi berdasarkan garis lintang dari khatulistiwa menuju kutub.",
    isi: `
      <p>Perbedaan jarak suatu wilayah dari <strong>garis khatulistiwa (0&deg;)</strong> menyebabkan jumlah sinar matahari yang diterima berbeda-beda. Hal inilah yang membuat iklim, jenis tumbuhan, dan gaya hidup penduduk antarnegara tidak sama.</p>
      <ul>
        <li><strong>Negara Tropis (seperti Indonesia dan Brasil):</strong> Mendapat sinar matahari sepanjang tahun, memiliki hutan hujan yang lebat, dan hanya mengalami 2 musim (hujan dan kemarau).</li>
        <li><strong>Negara Subtropis &amp; Sedang (seperti Jepang, Eropa, dan AS):</strong> Mengalami 4 musim (semi, panas, gugur, dingin) sehingga pakaian dan pola tanamnya menyesuaikan perubahan musim.</li>
        <li><strong>Negara Dekat Kutub (seperti Islandia dan Norwegia utara):</strong> Suhu udara sangat dingin, sebagian wilayah tertutup salju atau es, serta durasi siang dan malam bisa sangat ekstrem.</li>
      </ul>
    `,
    catatan: "Semakin dekat ke garis khatulistiwa (0°), udara cenderung semakin hangat/panas. Semakin mendekati kutub (90°), suhu semakin dingin."
  },
  {
    judul: "5. Keragaman Kondisi Alam Negara-Negara di Dunia",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Selain iklim, setiap negara memiliki bentuk bentang alam (pegunungan, gurun, kepulauan, atau dataran rendah) yang memengaruhi kehidupan sehari-hari penduduknya.</p>
      <ul>
        <li><strong>Indonesia (Kepulauan &amp; Cincin Api Pasifik):</strong> Berupa ribuan pulau dengan tanah vulkanik yang subur, perairan luas, dan keanekaragaman hayati tinggi, tetapi juga rawan gempa dan letusan gunung berapi.</li>
        <li><strong>Jepang (Kepulauan &amp; Pegunungan):</strong> Wilayahnya didominasi pegunungan dan berada di pertemuan lempeng bumi sehingga sangat sering mengalami gempa bumi dan tsunami.</li>
        <li><strong>Belanda (Dataran Sangat Rendah):</strong> Sekitar seperempat wilayahnya berada di bawah permukaan air laut sehingga rentan banjir pasang dari Laut Utara.</li>
        <li><strong>Mesir (Gurun &amp; Lembah Sungai):</strong> Sebagian besar wilayahnya berupa Gurun Sahara yang tandus, sehingga penduduknya terpusat di sepanjang <strong>Sungai Nil</strong> yang subur.</li>
        <li><strong>Selandia Baru (Perbukitan &amp; Padang Rumput):</strong> Memiliki iklim sejuk dengan padang rumput hijau yang sangat luas serta pemandangan pegunungan bersalju.</li>
      </ul>
      <div class="formula-box">Letak Geografis + Bentang Alam &rarr; Memengaruhi Rumah, Pakaian, Makanan, &amp; Pekerjaan</div>
    `,
    catatan: "Pahami hubungan sebab-akibat kondisi alam! Contoh: wilayah gurun (Mesir) membuat penduduk hidup terkonsentrasi di sekitar sumber air seperti Sungai Nil."
  },
  {
    judul: "6. Memanfaatkan Kondisi Geografis untuk Kemajuan Negara",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Negara yang maju tidak selalu memiliki wilayah paling luas atau sumber daya alam paling melimpah, melainkan negara yang <strong>cerdas mengoptimalkan keunggulan geografis</strong> dan mencari solusi atas kekurangannya.</p>
      <table>
        <tr>
          <th>Negara</th>
          <th>Kondisi Geografis</th>
          <th>Cara Mengoptimalkan Potensi</th>
        </tr>
        <tr>
          <td><strong>Belanda</strong></td>
          <td>Dataran rendah di bawah permukaan laut dan berangin.</td>
          <td>Membangun tanggul raksasa, kincir angin, dan pertanian modern (rumah kaca) hingga menjadi pengekspor bunga dan pangan dunia.</td>
        </tr>
        <tr>
          <td><strong>Denmark</strong></td>
          <td>Wilayah pesisir dengan embusan angin kencang.</td>
          <td>Memanfaatkan turbin angin raksasa sebagai pembangkit listrik ramah lingkungan (energi angin terbesar).</td>
        </tr>
        <tr>
          <td><strong>Singapura</strong></td>
          <td>Wilayah sangat sempit dan minim tambang/pertanian.</td>
          <td>Memanfaatkan letak strategis di Selat Malaka sebagai pelabuhan transit, pusat perdagangan, dan jasa keuangan dunia.</td>
        </tr>
        <tr>
          <td><strong>Jepang</strong></td>
          <td>Rawan gempa dan minim bahan tambang.</td>
          <td>Mengembangkan teknologi bangunan tahan gempa, industri elektronik/otomotif, serta perikanan laut modern.</td>
        </tr>
        <tr>
          <td><strong>Selandia Baru</strong></td>
          <td>Padang rumput luas dan udara sejuk.</td>
          <td>Menjadi pusat peternakan sapi dan domba unggulan (ekspor susu, daging, dan wol) serta wisata alam.</td>
        </tr>
        <tr>
          <td><strong>Indonesia</strong></td>
          <td>Di antara 2 benua &amp; 2 samudra, iklim tropis, laut luas.</td>
          <td>Mengembangkan sektor maritim (perikanan &amp; jalur pelayaran), pertanian/perkebunan tropis, serta pariwisata bahari dan budaya.</td>
        </tr>
      </table>
    `,
    catatan: "Saat menjawab soal studi kasus tentang potensi negara, hubungkan langsung ciri alam negara tersebut (angin, laut, padang rumput, atau jalur perdagangan) dengan bidang ekonomi andalannya."
  }
],
      latihan: [
  {
    id: "b3-l1",
    soal: "Perhatikan grafik urutan luas enam benua di dunia dari yang terluas hingga terkecil berikut! Benua yang tepat untuk mengisi batang bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">PERBANDINGAN URUTAN LUAS ENAM BENUA (TERLUAS KE TERKECIL)</text>

  <line x1="40" y1="148" x2="565" y2="148" stroke="#64748b" stroke-width="1.5"/>

  <rect x="55" y="42" width="64" height="106" rx="5" fill="#2563eb"/>
  <text x="87" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Asia</text>

  <rect x="140" y="50" width="64" height="98" rx="5" fill="#3b82f6"/>
  <text x="172" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Amerika</text>

  <rect x="225" y="75" width="64" height="73" rx="5" fill="#f97316"/>
  <text x="257" y="117" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff">X</text>
  <text x="257" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#c2410c">Benua X</text>

  <rect x="310" y="112" width="64" height="36" rx="5" fill="#60a5fa"/>
  <text x="342" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Antartika</text>

  <rect x="395" y="122" width="64" height="26" rx="5" fill="#93c5fd"/>
  <text x="427" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Eropa</text>

  <rect x="480" y="130" width="64" height="18" rx="5" fill="#bfdbfe"/>
  <text x="512" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b">Australia</text>
</svg>`,
    gambarCaption: "Grafik perbandingan urutan luas enam benua di permukaan Bumi dari yang terbesar hingga terkecil.",
    opsi: [
      "Eurasia",
      "Oseania",
      "Afrika",
      "Pasifik"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Urutan enam benua di dunia dari yang terluas hingga terkecil adalah:</p>
      <ul>
        <li>1. Asia, 2. Amerika, <strong>3. Afrika</strong>, 4. Antartika, 5. Eropa, dan 6. Australia.</li>
        <li>Jadi, benua terluas ketiga yang ditunjukkan huruf X adalah <strong>Benua Afrika</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hafalkan urutan luas 6 benua: Asia > Amerika > Afrika > Antartika > Eropa > Australia."
  },
  {
    id: "b3-l2",
    soal: "Saat mengamati peta dunia, Dita menyadari bahwa daratan Benua Asia dan Benua Eropa sebenarnya saling menyatu tanpa dipisahkan oleh samudra, sehingga sering disebut Eurasia. Kenampakan alam yang menjadi batas pemisah utama antara kedua benua tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Pegunungan Ural",
      "Pegunungan Andes",
      "Gurun Sahara",
      "Sungai Amazon"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Meskipun berada dalam satu daratan besar (Eurasia), Asia dan Eropa dibedakan secara geografis dan budaya:</p>
      <ul>
        <li>Batas alam utama antara Benua Asia dan Benua Eropa adalah <strong>Pegunungan Ural</strong>.</li>
        <li>Pegunungan Andes dan Sungai Amazon berada di Benua Amerika, sedangkan Gurun Sahara berada di Benua Afrika.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Daratan menyatu = Eurasia; Batas Asia dan Eropa = Pegunungan Ural."
  },
  {
    id: "b3-l3",
    soal: "Wilayah Benua Amerika membentang sangat panjang dari dekat Kutub Utara hingga mendekati Kutub Selatan. Dampak langsung dari letak geografis tersebut terhadap kondisi alam di Benua Amerika adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Seluruh wilayahnya hanya mengalami iklim dingin bersalju sepanjang tahun",
      "Tidak memiliki hutan hujan tropis maupun sungai berukuran besar",
      "Sebagian besar wilayahnya berupa gurun pasir kering yang tidak dapat dihuni",
      "Memiliki zona iklim yang lengkap, mulai dari iklim kutub, sedang, subtropis, hingga tropis"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Bentang wilayah dari utara ke selatan membuat Benua Amerika melewati seluruh garis lintang utama di Bumi:</p>
      <ul>
        <li>Bagian utara (Kanada/Alaska) beriklim dingin/sedang, bagian tengah dan Brasil (Hutan Amazon) beriklim tropis, hingga ujung selatan yang dingin kembali.</li>
        <li>Oleh karena itu, Benua Amerika menjadi benua dengan <strong>kondisi iklim paling lengkap</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Karena membentang panjang dari utara ke selatan, Benua Amerika memiliki semua zona iklim (dingin, sedang, subtropis, dan tropis)."
  },
  {
    id: "b3-l4",
    soal: "Rafi mendapat tugas membuat poster tentang bentang alam paling terkenal di Benua Afrika. Pasangan bentang alam yang tepat untuk ia tampilkan pada posternya adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Gunung Everest dan Sungai Yangtze",
      "Gurun Sahara dan Sungai Nil",
      "Hutan Amazon dan Pegunungan Andes",
      "Pegunungan Alpen dan Sungai Danube"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Mari kita cek letak masing-masing bentang alam terkenal dunia:</p>
      <ul>
        <li><strong>Gurun Sahara</strong> (gurun terluas di dunia) dan <strong>Sungai Nil</strong> (sungai terpanjang di dunia) terletak di <strong>Benua Afrika</strong>.</li>
        <li>Gunung Everest &amp; Sungai Yangtze ada di Asia; Hutan Amazon &amp; Andes di Amerika; Pegunungan Alpen &amp; Sungai Danube di Eropa.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jangan tertukar: Gurun Sahara & Sungai Nil = Afrika; Hutan/Sungai Amazon = Amerika; Gunung Everest = Asia."
  },
  {
    id: "b3-l5",
    soal: "Perhatikan wilayah benua yang ditunjuk oleh tanda panah pada peta dunia berikut! Pernyataan yang paling tepat mengenai karakteristik benua tersebut adalah...",
    gambar: "img/ipas6-bab3-soal-peta-antartika.png",
    gambarSvg: ``,
    gambarCaption: "Peta dunia dengan tanda panah menunjuk pada benua yang berada di paling selatan (Kutub Selatan) dan berwarna putih tertutup es.",
    opsi: [
      "Merupakan benua terpadat dengan jumlah negara terbanyak di dunia",
      "Dijuluki Benua Biru dan didominasi oleh negara-negara maju",
      "Tidak memiliki penduduk tetap maupun negara, dan hanya dihuni sementara oleh para peneliti ilmiah",
      "Memiliki terumbu karang terbesar di dunia bernama Great Barrier Reef"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Benua yang terletak di Kutub Selatan adalah <strong>Benua Antartika</strong>:</p>
      <ul>
        <li>Suhunya sangat dingin, kering, berangin, dan hampir seluruhnya tertutup lapisan es tebal.</li>
        <li>Karena kondisi alamnya yang ekstrem, Antartika <strong>tidak berpenghuni tetap</strong>, bukan milik negara mana pun, dan hanya terdapat stasiun penelitian ilmiah dari berbagai negara.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Benua Antartika (Kutub Selatan) = tidak ada negara dan tidak ada penduduk tetap, hanya stasiun penelitian."
  },
  {
    id: "b3-l6",
    soal: "Benua Australia merupakan benua terkecil di dunia yang sekaligus merupakan satu negara besar. Selain dijuluki Benua Kanguru, kekayaan alam unik yang hanya dapat ditemukan di wilayah Australia adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Great Barrier Reef (terumbu karang terbesar di dunia) dan Batu Uluru",
      "Gunung Kilimanjaro dan sabana luas habitat singa serta jerapah",
      "Air Terjun Niagara dan Hutan Hujan Amazon",
      "Gurun Gobi dan puncak tertinggi Gunung Everest"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Ciri khas dan bentang alam terkenal di Benua Australia antara lain:</p>
      <ul>
        <li>Memiliki <strong>Great Barrier Reef</strong> (terumbu karang terbesar di dunia), <strong>Batu Uluru</strong>, Sungai Murray, serta gurun kering di bagian tengahnya (<em>outback</em>).</li>
        <li>Opsi B berada di Afrika, opsi C di Amerika, dan opsi D di Asia.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Australia = Benua terkecil, Benua Kanguru/Hijau, Great Barrier Reef, Batu Uluru, dan gurun outback."
  },
  {
    id: "b3-l7",
    soal: "Perhatikan skema pembagian zona iklim berdasarkan garis lintang berikut! Kota P terletak di dekat garis khatulistiwa (0°–23,5°), sedangkan Kota Q terletak di zona 40°–66,5° LU. Perbedaan musim yang dialami penduduk Kota P dan Kota Q adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="clip-soal-b3-7">
      <circle cx="130" cy="90" r="68"/>
    </clipPath>
  </defs>
  <rect width="600" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <g clip-path="url(#clip-soal-b3-7)">
    <rect x="60" y="22" width="140" height="17" fill="#bae6fd"/>
    <rect x="60" y="39" width="140" height="19" fill="#86efac"/>
    <rect x="60" y="58" width="140" height="15" fill="#fde047"/>
    <rect x="60" y="73" width="140" height="34" fill="#fb923c"/>
    <rect x="60" y="107" width="140" height="15" fill="#fde047"/>
    <rect x="60" y="122" width="140" height="19" fill="#86efac"/>
    <rect x="60" y="141" width="140" height="17" fill="#bae6fd"/>
    <line x1="60" y1="90" x2="200" y2="90" stroke="#9a3412" stroke-width="1.5" stroke-dasharray="4 3"/>
  </g>
  <circle cx="130" cy="90" r="68" fill="none" stroke="#334155" stroke-width="2"/>

  <circle cx="148" cy="48" r="5" fill="#15803d" stroke="#ffffff" stroke-width="1.5"/>
  <text x="158" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d">Q</text>

  <circle cx="115" cy="90" r="5" fill="#9a3412" stroke="#ffffff" stroke-width="1.5"/>
  <text x="125" y="94" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c2d12">P</text>

  <rect x="235" y="28" width="340" height="52" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
  <text x="250" y="49" font-family="sans-serif" font-size="12" font-weight="bold" fill="#166534">Kota Q (40&deg;&ndash;66,5&deg; LU)</text>
  <text x="250" y="67" font-family="sans-serif" font-size="11" fill="#334155">Berada pada zona Iklim Sedang</text>

  <rect x="235" y="96" width="340" height="52" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>
  <text x="250" y="117" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9a3412">Kota P (0&deg;&ndash;23,5&deg; LU/LS)</text>
  <text x="250" y="135" font-family="sans-serif" font-size="11" fill="#334155">Berada pada zona Iklim Tropis (dekat khatulistiwa)</text>
</svg>`,
    gambarCaption: "Skema posisi Kota P (zona tropis) dan Kota Q (zona sedang) pada pembagian garis lintang Bumi.",
    opsi: [
      "Kota P mengalami 4 musim, sedangkan Kota Q hanya mengalami 2 musim",
      "Kota P mengalami 2 musim (hujan dan kemarau), sedangkan Kota Q mengalami 4 musim (semi, panas, gugur, dingin)",
      "Kota P dan Kota Q sama-sama tertutup salju tebal sepanjang tahun",
      "Kota P tidak pernah mendapat sinar matahari, sedangkan Kota Q panas sepanjang tahun"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan zona iklim tempat kedua kota berada:</p>
      <ul>
        <li><strong>Kota P (Iklim Tropis, 0°–23,5°):</strong> Mendapat sinar matahari melimpah sepanjang tahun sehingga hanya mengalami <strong>2 musim</strong> (hujan dan kemarau), seperti di Indonesia.</li>
        <li><strong>Kota Q (Iklim Sedang, 40°–66,5°):</strong> Mengalami <strong>4 musim yang jelas</strong>, yaitu musim semi, panas, gugur, dan dingin.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Iklim Tropis (0°–23,5°) = 2 musim (hujan & kemarau); Iklim Subtropis & Sedang = 4 musim (semi, panas, gugur, dingin)."
  },
  {
    id: "b3-l8",
    soal: "Saat berlibur ke Jepang pada bulan Januari, keluarga Tania harus menyiapkan mantel tebal, sarung tangan, dan syal, padahal di Indonesia pada bulan yang sama mereka cukup memakai pakaian tipis. Hal ini terjadi karena...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Jepang terletak tepat di garis khatulistiwa sehingga suhunya sangat rendah",
      "Indonesia berada di kawasan Kutub Selatan yang selalu hangat",
      "Jepang tidak memiliki lautan di sekitarnya sehingga udaranya membeku",
      "Perbedaan letak garis lintang membuat Jepang mengalami musim dingin, sedangkan Indonesia beriklim tropis"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Gaya hidup dan pakaian penduduk suatu negara sangat dipengaruhi oleh zona iklimnya:</p>
      <ul>
        <li><strong>Jepang</strong> berada di wilayah subtropis/sedang sehingga mengalami 4 musim (pada bulan Januari sedang musim dingin bersalju).</li>
        <li><strong>Indonesia</strong> berada di zona tropis dekat khatulistiwa (0°) sehingga suhu udaranya cenderung hangat sepanjang tahun.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Semakin jauh dari garis khatulistiwa (0°), semakin besar perubahan suhu antar musim dan udaranya semakin dingin."
  },
  {
    id: "b3-l9",
    soal: "Sebagian besar wilayah Negara Mesir berupa Gurun Sahara yang kering dan tandus. Namun, permukiman penduduk, lahan pertanian, dan kota-kota besar di Mesir tetap dapat berkembang pesat di sepanjang wilayah tertentu karena...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Adanya aliran Sungai Nil yang menyediakan sumber air dan tanah subur di lembahnya",
      "Seluruh wilayah Gurun Sahara di Mesir telah berubah menjadi hutan hujan tropis",
      "Mesir memiliki curah hujan tertinggi di dunia setiap harinya",
      "Penduduk Mesir hanya mengandalkan salju yang mencair dari pegunungan es"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Kondisi bentang alam memengaruhi persebaran penduduk di suatu negara:</p>
      <ul>
        <li>Meskipun sebagian besar wilayah Mesir berupa Gurun Sahara yang tandus, keberadaan <strong>Sungai Nil</strong> menyediakan air untuk minum dan irigasi pertanian sehingga penduduk terpusat di sepanjang lembah sungai tersebut.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Di negara bergurun seperti Mesir, kehidupan dan pertanian penduduk terkonsentrasi di sekitar sumber air (Sungai Nil)."
  },
  {
    id: "b3-l10",
    soal: "Indonesia dan Jepang sama-sama merupakan negara kepulauan yang berada di jalur pertemuan lempeng bumi (Cincin Api Pasifik). Dampak geografis yang sama-sama dihadapi oleh kedua negara tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Memiliki wilayah gurun pasir yang sangat luas di bagian tengah negaranya",
      "Sebagian besar daratannya berada di bawah permukaan air laut",
      "Rawan mengalami bencana gempa bumi dan letusan gunung berapi",
      "Tidak memiliki sumber daya perikanan laut yang memadai"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Letak geografis di jalur pertemuan lempeng bumi dan gunung api aktif (<em>Cincin Api Pasifik</em>) membawa konsekuensi yang serupa bagi Indonesia dan Jepang:</p>
      <ul>
        <li>Kedua negara sangat <strong>rawan mengalami gempa bumi, tsunami, dan letusan gunung berapi</strong>.</li>
        <li>Oleh karena itu, mitigasi bencana dan teknologi bangunan tahan gempa sangat penting di kedua negara ini.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pertemuan lempeng bumi / Cincin Api Pasifik (Indonesia & Jepang) = rawan gempa bumi dan gunung berapi."
  },
  {
    id: "b3-l11",
    soal: "Singapura memiliki luas wilayah yang sangat sempit dan hampir tidak memiliki sumber daya tambang maupun lahan pertanian yang luas. Namun, Singapura berhasil menjadi negara yang sangat maju dan makmur. Strategi utama Singapura dalam memanfaatkan kondisi geografisnya adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Membuka padang rumput raksasa untuk mengekspor daging dan wol domba",
      "Mengoptimalkan letak strategisnya di Selat Malaka sebagai pelabuhan transit, pusat perdagangan, dan jasa keuangan dunia",
      "Membangun ratusan tanggul laut untuk menanam bunga tulip di bawah permukaan laut",
      "Menambang batu bara dan minyak bumi dari pegunungan vulkanik di negaranya"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kemajuan negara tidak hanya ditentukan oleh luas wilayah atau kekayaan tambang, melainkan kecerdasan mengoptimalkan potensi geografis:</p>
      <ul>
        <li><strong>Singapura</strong> memanfaatkan posisinya yang sangat strategis di jalur pelayaran internasional (<strong>Selat Malaka</strong>) untuk menjadi pusat <strong>pelabuhan transit, perdagangan, dan jasa keuangan dunia</strong>.</li>
        <li>Opsi A adalah keunggulan Selandia Baru, sedangkan opsi C adalah strategi Belanda.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Singapura minim SDA, tetapi sangat maju karena memanfaatkan letak strategis di Selat Malaka (perdagangan & pelabuhan transit)."
  },
  {
    id: "b3-l12",
    soal: "Perhatikan tabel pasangan negara, kondisi geografis, dan pemanfaatan potensinya berikut!\n(1) Belanda — Dataran rendah di bawah permukaan laut — Tanggul raksasa & pertanian rumah kaca\n(2) Denmark — Pesisir dengan embusan angin kencang — Pembangkit listrik tenaga turbin angin\n(3) Selandia Baru — Padang rumput luas & berudara sejuk — Peternakan sapi & domba unggulan\n(4) Indonesia — Di antara 2 benua & 2 samudra, laut luas — Hanya mengandalkan wisata salju\nPasangan yang tepat ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (4)",
      "(1), (3), dan (4)",
      "(2), (3), dan (4)",
      "(1), (2), dan (3)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Mari kita evaluasi kesesuaian setiap pasangan negara dan pemanfaatan potensinya:</p>
      <ul>
        <li><strong>(1) Benar:</strong> Belanda mengatasi wilayah rendah dengan tanggul dan mengembangkan pertanian modern (rumah kaca).</li>
        <li><strong>(2) Benar:</strong> Denmark memanfaatkan angin pesisir yang kencang untuk energi listrik turbin angin.</li>
        <li><strong>(3) Benar:</strong> Selandia Baru memanfaatkan padang rumput luas sebagai pusat peternakan susu, daging, dan wol.</li>
        <li><strong>(4) Salah:</strong> Indonesia beriklim tropis dan bercorak maritim, sehingga potensinya adalah perikanan, jalur pelayaran, pertanian tropis, serta wisata bahari dan budaya—bukan wisata salju.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Eliminasi pernyataan yang jelas keliru: Indonesia beriklim tropis sehingga nomor (4) pasti salah. Tersisa pilihan yang hanya memuat (1), (2), dan (3)."
  }
],
      sas: [
  {
    id: "b3-s1",
    soal: "Perhatikan peta pembagian benua di dunia berikut! Berdasarkan luas wilayahnya, urutan empat benua yang diberi nomor pada peta dari yang terluas hingga terkecil adalah...",
    gambar: "img/ipas6-bab3-sas-peta-benua.png",
    gambarSvg: ``,
    gambarCaption: "Peta dunia yang menampilkan label angka pada empat benua: (1) Eropa, (2) Asia, (3) Australia, dan (4) Amerika.",
    opsi: [
      "(2), (1), (4), dan (3)",
      "(4), (2), (1), dan (3)",
      "(2), (4), (1), dan (3)",
      "(2), (4), (3), dan (1)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Identifikasi terlebih dahulu nama benua pada masing-masing nomor di peta, lalu urutkan dari yang terluas:</p>
      <ul>
        <li><strong>(2) Asia:</strong> Benua terluas ke-1 di dunia.</li>
        <li><strong>(4) Amerika:</strong> Benua terluas ke-2 di dunia.</li>
        <li><strong>(1) Eropa:</strong> Benua terluas ke-5 di dunia.</li>
        <li><strong>(3) Australia:</strong> Benua terkecil (ke-6) di dunia.</li>
        <li>Maka urutan dari terluas hingga terkecil adalah <strong>(2), (4), (1), dan (3)</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Pastikan Asia selalu di urutan pertama dan Australia selalu di urutan paling akhir saat mengurutkan dari terluas ke terkecil."
  },
  {
    id: "b3-s2",
    soal: "Sebuah acara dokumenter menampilkan perjalanan menyusuri Sungai Danube dan Sungai Rhine, melihat keindahan Pegunungan Alpen yang bersalju, serta mengunjungi bangunan bersejarah di negara-negara maju seperti Jerman, Prancis, dan Italia. Wilayah yang sedang diliput dalam dokumenter tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Benua Eropa yang dijuluki Benua Biru",
      "Benua Amerika yang dijuluki Benua Merah",
      "Benua Australia yang dijuluki Benua Hijau",
      "Benua Afrika yang dijuluki Benua Hitam"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Perhatikan seluruh petunjuk bentang alam dan negara pada soal:</p>
      <ul>
        <li><strong>Pegunungan Alpen, Sungai Danube, dan Sungai Rhine</strong> merupakan bentang alam terkenal di <strong>Benua Eropa</strong>.</li>
        <li>Negara Jerman, Prancis, dan Italia juga berada di Benua Eropa yang dikenal dengan julukan <strong>Benua Biru</strong> dan didominasi negara maju beriklim sedang (4 musim).</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Benua Eropa = Benua Biru, Pegunungan Alpen, Sungai Danube/Rhine, dan didominasi negara maju."
  },
  {
    id: "b3-s3",
    soal: "Perhatikan pernyataan mengenai karakteristik benua-benua di dunia berikut:\n(1) Benua Asia memiliki jumlah penduduk terbanyak di dunia dan puncak tertinggi Gunung Everest.\n(2) Benua Amerika dijuluki Benua Merah dan memiliki Hutan Amazon sebagai paru-paru dunia.\n(3) Benua Afrika dijuluki Benua Hitam dan memiliki jumlah negara terbanyak di dunia.\n(4) Benua Australia memiliki wilayah gurun terluas di dunia bernama Gurun Sahara.\nPernyataan yang benar ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (4)",
      "(1), (3), dan (4)",
      "(2), (3), dan (4)",
      "(1), (2), dan (3)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Mari kita periksa kebenaran setiap pernyataan:</p>
      <ul>
        <li><strong>(1) Benar:</strong> Asia adalah benua terluas, terpadat, dan tempat berdirinya Gunung Everest.</li>
        <li><strong>(2) Benar:</strong> Amerika dijuluki Benua Merah serta memiliki Sungai dan Hutan Amazon.</li>
        <li><strong>(3) Benar:</strong> Afrika dijuluki Benua Hitam dan memiliki jumlah negara terbanyak.</li>
        <li><strong>(4) Salah:</strong> Gurun Sahara berada di Benua Afrika, sedangkan gurun kering di bagian tengah Australia disebut <em>outback</em>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Temukan pernyataan yang pasti salah: Gurun Sahara ada di Afrika, bukan Australia. Eliminasi semua opsi yang memuat nomor (4)."
  },
  {
    id: "b3-s4",
    soal: "Perhatikan skema posisi wilayah berdasarkan garis lintang berikut! Negara X terletak pada garis lintang sekitar 70° LU (seperti bagian utara Norwegia atau dekat Islandia). Kondisi iklim dan lingkungan yang paling tepat menggambarkan Negara X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="155" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">POSISI NEGARA X PADA GARIS LINTANG UTARA</text>

  <rect x="40" y="52" width="130" height="44" fill="#fb923c"/>
  <rect x="170" y="52" width="130" height="44" fill="#fde047"/>
  <rect x="300" y="52" width="130" height="44" fill="#86efac"/>
  <rect x="430" y="52" width="130" height="44" fill="#bae6fd"/>
  <rect x="40" y="52" width="520" height="44" fill="none" stroke="#334155" stroke-width="1.5"/>

  <text x="105" y="78" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c2d12">Tropis</text>
  <text x="235" y="78" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#854d0e">Subtropis</text>
  <text x="365" y="78" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Sedang</text>
  <text x="495" y="78" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369a1">Dingin / Kutub</text>

  <text x="40" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">0&deg;</text>
  <text x="170" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">23,5&deg; LU</text>
  <text x="300" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">40&deg; LU</text>
  <text x="430" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">66,5&deg; LU</text>
  <text x="560" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">90&deg; LU</text>

  <circle cx="482" cy="52" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
  <text x="482" y="40" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#b91c1c">Negara X (70&deg; LU)</text>

  <text x="300" y="138" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">Semakin mendekati 90&deg; (Kutub), intensitas sinar matahari semakin sedikit</text>
</svg>`,
    gambarCaption: "Skema letak Negara X pada zona iklim dingin/kutub (antara 66,5° LU hingga 90° LU).",
    opsi: [
      "Mendapat sinar matahari melimpah sepanjang tahun dengan hutan hujan tropis yang lebat",
      "Bersuhu sangat dingin, sebagian wilayah tertutup salju atau es, serta durasi siang dan malam bisa sangat ekstrem",
      "Hanya mengalami dua musim, yaitu musim kemarau panjang dan musim hujan",
      "Beriklim panas kering dengan hamparan padang pasir yang sangat luas"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan posisi Negara X pada skema garis lintang:</p>
      <ul>
        <li>Garis lintang <strong>70° LU</strong> berada di dalam zona <strong>Iklim Dingin/Kutub (66,5°–90° LU)</strong>.</li>
        <li>Ciri khas negara dekat kutub adalah <strong>suhu udara sangat dingin</strong>, wilayahnya bersalju/es hampir sepanjang tahun, dan memiliki <strong>durasi siang serta malam yang sangat ekstrem</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Zona 66,5°–90° LU/LS adalah Iklim Dingin/Kutub: bersuhu sangat dingin, bersalju/es, dan durasi siang-malam ekstrem."
  },
  {
    id: "b3-s5",
    soal: "Sekitar seperempat wilayah daratan Belanda berada di bawah permukaan air laut sehingga sangat rentan terhadap banjir pasang dari Laut Utara. Namun, Belanda justru berhasil menjadi salah satu negara pengekspor bunga dan hasil pangan terbesar di dunia. Kunci keberhasilan Belanda dalam menyikapi kondisi geografisnya adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Membangun tanggul raksasa, kincir angin, dan mengembangkan teknologi pertanian modern berbasis rumah kaca",
      "Memindahkan seluruh lahan pertaniannya ke wilayah pegunungan vulkanik yang tinggi",
      "Mengubah seluruh daratan rendahnya menjadi kawasan tambang batu bara dan minyak bumi",
      "Mengandalkan impor seluruh bahan pangan dari negara-negara tropis di Asia Tenggara"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Belanda merupakan contoh negara yang cerdas mencari solusi atas keterbatasan geografisnya:</p>
      <ul>
        <li>Untuk mencegah banjir pasang dari Laut Utara, Belanda membangun sistem <strong>tanggul raksasa dan kincir angin</strong>.</li>
        <li>Lahan yang terbatas dimaksimalkan menggunakan <strong>teknologi pertanian modern (rumah kaca)</strong> sehingga menghasilkan panen bunga dan pangan berkualitas ekspor.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Belanda (dataran rendah di bawah laut) → solusi tanggul raksasa, kincir angin, dan pertanian rumah kaca modern."
  },
  {
    id: "b3-s6",
    soal: "Indonesia terletak di posisi silang antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik, beriklim tropis, memiliki ribuan pulau dengan laut yang luas, serta tanah vulkanik yang subur. Strategi pembangunan yang paling sesuai untuk mengoptimalkan keunggulan geografis Indonesia tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menutup jalur pelayaran internasional agar kapal asing tidak melintasi perairan Indonesia",
      "Menebang seluruh hutan tropis untuk dijadikan kawasan industri berat dan tambang",
      "Mengembangkan sektor maritim (perikanan dan jalur pelayaran), pertanian tropis, serta pariwisata bahari dan budaya",
      "Hanya berfokus pada sektor peternakan domba di padang rumput bersalju seperti Selandia Baru"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Pemanfaatan potensi geografis harus selaras dengan ciri alam yang dimiliki Indonesia:</p>
      <ul>
        <li>Laut luas dan posisi di antara 2 samudra sangat ideal untuk <strong>sektor maritim (perikanan &amp; jalur pelayaran)</strong> serta <strong>pariwisata bahari</strong>.</li>
        <li>Iklim tropis dan tanah vulkanik subur sangat mendukung <strong>pertanian serta perkebunan tropis</strong>.</li>
        <li>Keragaman ribuan pulau juga menjadi modal besar bagi <strong>pariwisata budaya</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hubungkan langsung ciri alam Indonesia (kepulauan, laut luas, tropis, tanah subur) dengan sektor unggulannya: maritim, pertanian tropis, dan pariwisata bahari/budaya."
  }
],
    },

    // =====================================================================
    // BAB 4
    // =====================================================================
    {
      id: "bab-4",
      nomor: 4,
      judul: "Keragaman Budaya Nasional, Kearifan Lokal, dan Masyarakat Dunia",

      materi: [
  {
    judul: "1. Keragaman Budaya Nasional dalam Kebhinekaan",
    gambar: "img/ipas6-bab4-ragam-budaya.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi keberagaman budaya Indonesia yang menampilkan pakaian adat, rumah adat, tarian tradisional, dan makanan khas dari berbagai daerah.",
    isi: `
      <p>Indonesia merupakan negara kepulauan yang memiliki ratusan suku bangsa. Kondisi geografis yang beragam membuat setiap daerah mengembangkan kebiasaan, bahasa, dan kesenian unik yang disebut <strong>budaya daerah</strong>. Seluruh kekayaan budaya daerah tersebut menyatu menjadi <strong>budaya nasional</strong>.</p>
      <p>Bentuk-bentuk keragaman budaya di Indonesia antara lain:</p>
      <ul>
        <li><strong>Bahasa Daerah:</strong> Seperti bahasa Jawa, Sunda, Minang, Bugis, dan bahasa-bahasa daerah di Papua, yang dipersatukan oleh Bahasa Indonesia.</li>
        <li><strong>Rumah Adat &amp; Pakaian Adat:</strong> Misalnya Rumah Gadang (Sumatra Barat), Honai (Papua), Tongkonan (Sulawesi Selatan), Kebaya, dan Ulos.</li>
        <li><strong>Kesenian &amp; Upacara Adat:</strong> Seperti Tari Saman (Aceh), Tari Pendet (Bali), alat musik Sasando (NTT), serta upacara Ngaben dan Sekaten.</li>
        <li><strong>Makanan Khas Daerah:</strong> Seperti Rendang, Pempek, Gudeg, Coto Makassar, dan Papeda.</li>
      </ul>
      <p>Keberagaman ini diikat oleh semboyan <strong>Bhinneka Tunggal Ika</strong> (berbeda-beda tetapi tetap satu jua). Sikap <strong>toleransi</strong>, saling menghargai, dan tidak menganggap budaya sendiri paling unggul menjadi kunci menjaga persatuan.</p>
      <div class="formula-box">Keragaman Budaya Daerah + Sikap Toleransi = Persatuan dalam Kebhinekaan</div>
    `,
    catatan: "Ingat! Keragaman budaya bukan alasan untuk terpecah belah, melainkan kekayaan dan identitas bangsa Indonesia yang harus dibanggakan."
  },
  {
    judul: "2. Nilai-Nilai Kearifan Lokal di Wilayah Sekitar",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Kearifan lokal</strong> adalah pandangan hidup, tradisi, aturan, atau pengetahuan bijak yang tumbuh di masyarakat suatu daerah dan diwariskan secara turun-temurun. Kearifan lokal menjadi pedoman hidup agar manusia hidup rukun bersama sesama dan selaras dengan alam.</p>
      <p>Contoh kearifan lokal di Indonesia beserta nilai luhurnya:</p>
      <table>
        <tr>
          <th>Kearifan Lokal</th>
          <th>Asal Daerah</th>
          <th>Nilai yang Terkandung</th>
        </tr>
        <tr>
          <td><strong>Subak</strong></td>
          <td>Bali</td>
          <td>Sistem pengairan sawah bersama yang menjunjung keadilan, musyawarah, dan keseimbangan alam.</td>
        </tr>
        <tr>
          <td><strong>Sasi</strong></td>
          <td>Maluku &amp; Papua</td>
          <td>Larangan sementara mengambil hasil laut atau hutan tertentu agar sumber daya alam sempat pulih dan lestari.</td>
        </tr>
        <tr>
          <td><strong>Gotong Royong / Sambatan / Mapalus</strong></td>
          <td>Jawa, Sulawesi Utara, &amp; seluruh Indonesia</td>
          <td>Kerja sama dan tolong-menolong tanpa pamrih saat membangun rumah, panen, atau membersihkan lingkungan.</td>
        </tr>
        <tr>
          <td><strong>Hutan Larangan / Hutan Adat</strong></td>
          <td>Riau, Jambi, &amp; masyarakat adat lainnya</td>
          <td>Menjaga hutan agar tidak ditebang sembarangan sehingga sumber air dan satwa tetap terlindungi.</td>
        </tr>
      </table>
    `,
    catatan: "Kata kunci kearifan lokal dalam soal cerita: tradisi daerah yang memiliki manfaat nyata untuk kerukunan warga atau pelestarian lingkungan."
  },
  {
    judul: "3. Warisan Budaya Indonesia yang Mendunia & Pelestariannya",
    gambar: "img/ipas6-bab4-warisan-unesco.png",
    gambarSvg: ``,
    gambarCaption: "Contoh warisan budaya Indonesia yang diakui UNESCO sebagai warisan dunia, seperti Candi Borobudur, Batik, Angklung, dan Noken Papua.",
    isi: `
      <p>Banyak warisan budaya Indonesia yang diakui dunia melalui <strong>UNESCO</strong> (organisasi PBB bidang pendidikan, ilmu pengetahuan, dan kebudayaan). Warisan budaya dikelompokkan menjadi dua jenis:</p>
      <ul>
        <li><strong>Warisan Budaya Benda (Wujud Fisik):</strong> Berupa bangunan, situs, atau benda bersejarah yang dapat dilihat dan disentuh, seperti <strong>Candi Borobudur</strong>, <strong>Candi Prambanan</strong>, dan Situs Manusia Purba Sangiran.</li>
        <li><strong>Warisan Budaya Tak Benda (Tradisi &amp; Pengetahuan):</strong> Berupa seni pertunjukan, kerajinan, adat, dan keahlian yang diwariskan, seperti <strong>Wayang</strong>, <strong>Keris</strong>, <strong>Batik</strong>, <strong>Angklung</strong>, <strong>Tari Saman</strong>, <strong>Noken</strong> (tas anyaman tradisional Papua), <strong>Pencak Silat</strong>, <strong>Gamelan</strong>, dan <strong>Jamu</strong>.</li>
      </ul>
      <p><strong>Cara pelajar melestarikan budaya bangsa:</strong></p>
      <ul>
        <li>Mempelajari tarian, alat musik, permainan tradisional, atau bahasa daerah.</li>
        <li>Bangga mengenakan batik atau produk kerajinan lokal dalam berbagai kesempatan.</li>
        <li>Mengikuti festival budaya dan mempromosikan budaya daerah melalui media digital secara positif.</li>
        <li>Menjaga kebersihan serta tidak mencoret-coret bangunan bersejarah saat berkunjung.</li>
      </ul>
      <div class="formula-box">Budaya Tidak Dilestarikan &rarr; Terancam Punah atau Diklaim Negara Lain</div>
    `,
    catatan: "Perhatikan! Batik, Angklung, dan Noken diakui UNESCO sebagai Warisan Budaya Tak Benda karena yang dijaga adalah tradisi, filosofi, dan keterampilan pembuatannya secara turun-temurun."
  },
  {
    judul: "4. Globalisasi dan Pengaruhnya bagi Masyarakat",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Globalisasi</strong> adalah proses mendunia yang membuat interaksi antarmanusia dan antarnegara menjadi sangat cepat dan mudah tanpa terhalang jarak. Perkembangan <strong>internet, teknologi digital, dan transportasi modern</strong> menjadi pendorong utama globalisasi.</p>
      <table>
        <tr>
          <th>Dampak Positif Globalisasi</th>
          <th>Dampak Negatif Globalisasi</th>
        </tr>
        <tr>
          <td>Informasi dan ilmu pengetahuan dari seluruh dunia mudah diakses dengan cepat.</td>
          <td>Masuknya budaya asing yang tidak sesuai norma dan nilai Pancasila.</td>
        </tr>
        <tr>
          <td>Komunikasi jarak jauh dan perjalanan antarnegara jauh lebih cepat dan efisien.</td>
          <td>Lunturnya minat generasi muda terhadap budaya lokal dan permainan tradisional.</td>
        </tr>
        <tr>
          <td>Budaya dan produk Indonesia lebih mudah dikenal dan dipasarkan ke mancanegara.</td>
          <td>Munculnya sikap <strong>konsumtif</strong> (boros belanja), individualistis, dan mudah percaya berita bohong (hoaks).</td>
        </tr>
      </table>
      <p><strong>Sikap bijak menghadapi globalisasi:</strong> Menerapkan prinsip <em>&ldquo;berpikir global, bertindak lokal&rdquo;</em>&mdash;yaitu terbuka pada kemajuan ilmu dan teknologi dunia, tetapi tetap menyaring budaya asing dengan nilai Pancasila serta mencintai jati diri bangsa.</p>
    `,
    catatan: "Dalam soal cerita tentang pengaruh budaya asing (seperti tren media sosial), pilih sikap selektif: ambil sisi positifnya (belajar/kreativitas) dan tolak yang bertentangan dengan norma."
  },
  {
    judul: "5. Bentuk Kerja Sama Indonesia dengan Negara Lain",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 205" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">TIGA BENTUK KERJA SAMA INTERNASIONAL</text>

  <rect x="16" y="38" width="180" height="152" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="106" y="57" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1d4ed8">BILATERAL</text>
  <line x1="80" y1="84" x2="132" y2="84" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="74" cy="84" r="13" fill="#2563eb"/>
  <text x="74" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">ID</text>
  <circle cx="138" cy="84" r="13" fill="#60a5fa"/>
  <text x="138" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">JP</text>
  <text x="106" y="119" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">2 Negara</text>
  <text x="106" y="136" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Kerja sama antara dua</text>
  <text x="106" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">negara secara langsung.</text>
  <text x="106" y="172" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">Contoh: RI&ndash;Jepang</text>

  <rect x="210" y="38" width="180" height="152" rx="9" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="300" y="57" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803d">REGIONAL</text>
  <circle cx="300" cy="84" r="19" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="3 2"/>
  <circle cx="300" cy="65" r="5" fill="#16a34a"/>
  <circle cx="318" cy="78" r="5" fill="#16a34a"/>
  <circle cx="311" cy="99" r="5" fill="#16a34a"/>
  <circle cx="289" cy="99" r="5" fill="#16a34a"/>
  <circle cx="282" cy="78" r="5" fill="#16a34a"/>
  <text x="300" y="119" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d">Satu Kawasan</text>
  <text x="300" y="136" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Negara-negara dalam</text>
  <text x="300" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">satu wilayah berdekatan.</text>
  <text x="300" y="172" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#15803d">Contoh: ASEAN</text>

  <rect x="404" y="38" width="180" height="152" rx="9" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="494" y="57" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#7e22ce">MULTILATERAL</text>
  <circle cx="494" cy="84" r="17" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <ellipse cx="494" cy="84" rx="8" ry="17" fill="none" stroke="#9333ea" stroke-width="1"/>
  <line x1="477" y1="84" x2="511" y2="84" stroke="#9333ea" stroke-width="1"/>
  <circle cx="474" cy="74" r="3.5" fill="#7e22ce"/>
  <circle cx="514" cy="74" r="3.5" fill="#7e22ce"/>
  <circle cx="474" cy="94" r="3.5" fill="#7e22ce"/>
  <circle cx="514" cy="94" r="3.5" fill="#7e22ce"/>
  <text x="494" y="119" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#581c87">Banyak Negara (Global)</text>
  <text x="494" y="136" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Melibatkan banyak negara</text>
  <text x="494" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">dari berbagai benua.</text>
  <text x="494" y="172" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#7e22ce">Contoh: PBB, UNESCO, G20</text>
</svg>`,
    gambarCaption: "Perbandingan tiga bentuk kerja sama internasional berdasarkan jumlah dan wilayah negara yang terlibat.",
    isi: `
      <p>Tidak ada satu pun negara di dunia yang mampu memenuhi seluruh kebutuhannya sendiri. Oleh karena itu, Indonesia menjalin kerja sama internasional di bidang ekonomi, pendidikan, budaya, kesehatan, dan keamanan.</p>
      <ul>
        <li><strong>Kerja Sama Bilateral (2 negara):</strong> Contohnya kerja sama pembangunan infrastruktur dan pertukaran pelajar antara Indonesia dan Jepang, atau kerja sama pendidikan dan peternakan antara Indonesia dan Australia.</li>
        <li><strong>Kerja Sama Regional (satu kawasan):</strong> Contohnya <strong>ASEAN</strong> (perhimpunan negara-negara di kawasan Asia Tenggara) dan APEC (kawasan Asia Pasifik).</li>
        <li><strong>Kerja Sama Multilateral (banyak negara lintas benua):</strong> Contohnya keanggotaan Indonesia di <strong>PBB</strong> (Perserikatan Bangsa-Bangsa), <strong>UNESCO</strong> (budaya &amp; pendidikan), <strong>WHO</strong> (kesehatan dunia), dan <strong>G20</strong> (ekonomi negara besar dunia).</li>
      </ul>
    `,
    catatan: "Trik cepat bedakan istilah: Bi = dua (Bilateral), Region = kawasan (Regional), Multi = banyak/lintas kawasan (Multilateral)."
  },
  {
    judul: "6. Peran Aktif Indonesia di ASEAN dan Dunia",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Indonesia menjalankan politik luar negeri <strong>bebas aktif</strong>: bebas menentukan sikap tanpa memihak blok tertentu, serta aktif ikut menjaga perdamaian dan kemajuan dunia.</p>
      <p><strong>Peran penting Indonesia di kawasan Asia Tenggara (ASEAN):</strong></p>
      <ul>
        <li><strong>Salah satu negara pendiri ASEAN:</strong> Didirikan pada <strong>8 Agustus 1967</strong> melalui Deklarasi Bangkok bersama Malaysia, Singapura, Thailand, dan Filipina (Indonesia diwakili <strong>Adam Malik</strong>).</li>
        <li><strong>Tuan rumah Sekretariat ASEAN</strong> yang berkantor di Jakarta serta beberapa kali menjadi tuan rumah KTT ASEAN.</li>
        <li><strong>Kerja sama sosial, budaya, dan pendidikan:</strong> Mengikuti pertukaran pelajar, festival seni ASEAN, serta ajang olahraga <strong>SEA Games</strong>.</li>
      </ul>
      <p><strong>Peran Indonesia di kancah dunia:</strong></p>
      <ul>
        <li>Mengirimkan <strong>Pasukan Garuda</strong> (Kontingen Garuda) dalam misi perdamaian PBB di berbagai negara konflik.</li>
        <li>Menjadi tuan rumah pertemuan internasional penting, seperti <strong>Konferensi Asia-Afrika (KAA)</strong> tahun 1955 dan <strong>KTT G20</strong> di Bali.</li>
        <li>Aktif menyuarakan pelestarian lingkungan, penanganan perubahan iklim, dan bantuan kemanusiaan bagi negara yang terkena bencana.</li>
      </ul>
      <div class="formula-box">Politik Luar Negeri Bebas Aktif &rarr; Mandiri, Damai, dan Berkontribusi bagi Dunia</div>
    `,
    catatan: "Ingat 5 negara pendiri ASEAN (1967): Indonesia (Adam Malik), Malaysia, Singapura, Thailand, dan Filipina."
  }
],
      latihan: [
  {
    id: "b4-l1",
    soal: "Dalam acara festival budaya sekolah, kelas 6 menampilkan aneka makanan khas seperti Rendang, Pempek, Gudeg, dan Papeda, serta menyanyikan lagu daerah dengan iringan alat musik Sasando. Kondisi tersebut menunjukkan bahwa budaya nasional Indonesia terbentuk dari...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Keseragaman adat istiadat dari satu suku bangsa yang paling besar",
      "Kebudayaan negara lain yang diadaptasi secara utuh oleh masyarakat",
      "Kekayaan dan keragaman budaya daerah dari berbagai suku bangsa di Nusantara",
      "Aturan seragam yang menghapus bahasa serta kesenian tradisional tiap daerah"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Indonesia merupakan negara kepulauan dengan ratusan suku bangsa yang memiliki keunikan masing-masing:</p>
      <ul>
        <li>Seluruh kekayaan <strong>budaya daerah</strong>—mulai dari bahasa, rumah adat, kesenian, hingga makanan khas—menyatu dan memperkaya <strong>budaya nasional</strong> Indonesia.</li>
        <li>Keragaman ini diikat oleh semboyan <em>Bhinneka Tunggal Ika</em> yang berarti berbeda-beda tetapi tetap satu jua.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Budaya nasional adalah puncak dan penyatuan dari berbagai keragaman budaya daerah di seluruh Indonesia."
  },
  {
    id: "b4-l2",
    soal: "Saat pentas seni di sekolah, kelompok tari dari daerah lain menampilkan tarian adat dengan kostum dan iringan musik yang terasa asing bagi sebagian siswa. Sikap yang paling tepat untuk menjaga persatuan dalam kebhinekaan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menyaksikan pertunjukan dengan tertib, menghargai keunikannya, dan memberikan tepuk tangan",
      "Membanding-bandingkan tarian tersebut dan menganggap tarian daerah sendiri jauh lebih baik",
      "Meninggalkan ruangan pentas karena tidak memahami makna gerakan tariannya",
      "Menertawakan kostum adat yang dikenakan penari karena bentuknya berbeda dari biasanya"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Kunci menjaga persatuan di tengah keragaman budaya adalah sikap <strong>toleransi dan saling menghargai</strong>:</p>
      <ul>
        <li>Menyaksikan dengan tertib dan mengapresiasi tarian daerah lain menunjukkan rasa hormat terhadap budaya bangsa.</li>
        <li>Menganggap budaya sendiri paling unggul atau mengejek budaya lain dapat memicu perpecahan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Keragaman budaya adalah kekayaan bangsa yang harus dijaga dengan sikap toleransi, bukan dianggap lebih rendah atau lebih tinggi."
  },
  {
    id: "b4-l3",
    soal: "Masyarakat di beberapa wilayah Maluku dan Papua mengenal tradisi Sasi, yaitu larangan sementara untuk mengambil hasil laut atau hasil hutan tertentu dalam jangka waktu yang disepakati bersama. Manfaat utama dari kearifan lokal tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Melarang warga memanfaatkan sumber daya alam selamanya agar tidak dijual di pasar",
      "Membatasi kunjungan wisatawan asing yang datang ke wilayah pesisir",
      "Meningkatkan persaingan antarwarga untuk menangkap ikan sebanyak mungkin",
      "Memberi kesempatan sumber daya alam untuk pulih sehingga tetap lestari bagi generasi mendatang"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p><strong>Sasi</strong> merupakan kearifan lokal masyarakat Maluku dan Papua yang sangat bijak dalam menjaga alam:</p>
      <ul>
        <li>Dengan adanya jeda waktu larangan memanen hasil laut atau hutan, hewan dan tumbuhan memiliki waktu untuk berkembang biak dan <strong>pulih kembali</strong>.</li>
        <li>Hasilnya, kelestarian lingkungan tetap terjaga dan masyarakat dapat terus memanfaatkannya secara berkelanjutan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Sasi (Maluku & Papua) = larangan sementara mengambil hasil alam agar sempat pulih dan lestari."
  },
  {
    id: "b4-l4",
    soal: "Di Bali, para petani tergabung dalam sistem pengairan sawah tradisional yang mengatur pembagian air secara adil melalui musyawarah serta menjaga keseimbangan dengan alam. Nama kearifan lokal yang dimaksud adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mapalus",
      "Subak",
      "Sambatan",
      "Sekaten"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Mari kita kenali masing-masing tradisi daerah pada pilihan jawaban:</p>
      <ul>
        <li><strong>Subak (Bali):</strong> Sistem pengairan sawah bersama yang menjunjung nilai keadilan, musyawarah, dan keseimbangan alam.</li>
        <li><strong>Mapalus</strong> (Sulawesi Utara) dan <strong>Sambatan</strong> (Jawa) adalah tradisi gotong royong tolong-menolong antarwarga, sedangkan <strong>Sekaten</strong> adalah upacara adat di Jawa.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Subak = sistem pengairan sawah tradisional dari Bali yang mengutamakan musyawarah dan keadilan."
  },
  {
    id: "b4-l5",
    soal: "Perhatikan tabel pasangan kearifan lokal, daerah asal, dan nilai luhurnya berikut!\n(1) Sambatan — Jawa — Kerja sama dan tolong-menolong tanpa pamrih\n(2) Hutan Larangan — Riau & Jambi — Menjaga kelestarian hutan, sumber air, dan satwa\n(3) Mapalus — Sulawesi Utara — Gotong royong dalam panen dan membangun lingkungan\n(4) Sasi — Bali — Sistem pengairan sawah secara bergiliran\nPasangan yang tepat ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (4)",
      "(1), (3), dan (4)",
      "(1), (2), dan (3)",
      "(2), (3), dan (4)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Mari kita cek kebenaran setiap pasangan pada pernyataan:</p>
      <ul>
        <li><strong>(1), (2), dan (3) benar:</strong> Sambatan (Jawa) dan Mapalus (Sulawesi Utara) adalah tradisi gotong royong, sedangkan Hutan Larangan/Hutan Adat (Riau, Jambi, dll.) berfungsi melindungi hutan agar tidak ditebang sembarangan.</li>
        <li><strong>(4) salah:</strong> Sasi berasal dari Maluku &amp; Papua (bukan Bali), sedangkan sistem pengairan sawah di Bali adalah Subak.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cukup temukan satu pernyataan yang keliru (Sasi bukan dari Bali), lalu coret semua opsi yang memuat nomor (4)."
  },
  {
    id: "b4-l6",
    soal: "Perhatikan gambar dua warisan budaya Indonesia yang telah diakui oleh UNESCO berikut! Pengelompokan yang tepat untuk Warisan Budaya A dan Warisan Budaya B secara berurutan adalah...",
    gambar: "img/ipas6-bab4-soal-warisan-unesco.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi dua warisan budaya Indonesia yang diakui UNESCO: (A) bangunan Candi Borobudur dan (B) pertunjukan Tari Saman.",
    opsi: [
      "A adalah Warisan Budaya Benda, sedangkan B adalah Warisan Budaya Tak Benda",
      "A adalah Warisan Budaya Tak Benda, sedangkan B adalah Warisan Budaya Benda",
      "A dan B sama-sama termasuk Warisan Budaya Benda karena berasal dari Indonesia",
      "A dan B sama-sama termasuk Warisan Budaya Tak Benda karena sudah berusia tua"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>UNESCO membagi warisan budaya menjadi dua kelompok utama:</p>
      <ul>
        <li><strong>Warisan Budaya Benda (Wujud Fisik):</strong> Berupa bangunan atau situs bersejarah yang dapat disentuh, contohnya <strong>Candi Borobudur</strong>, Candi Prambanan, dan Situs Sangiran.</li>
        <li><strong>Warisan Budaya Tak Benda:</strong> Berupa tradisi, seni pertunjukan, adat, dan keterampilan turun-temurun, contohnya <strong>Tari Saman</strong>, Wayang, Batik, Angklung, dan Pencak Silat.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bangunan/situs fisik (Candi Borobudur) = Warisan Budaya Benda; Seni/tradisi/keterampilan (Tari Saman, Batik, Angklung) = Warisan Budaya Tak Benda."
  },
  {
    id: "b4-l7",
    soal: "Meskipun Batik, Angklung, dan Noken Papua memiliki bentuk fisik yang dapat kita lihat, UNESCO tetap menggolongkan ketiganya sebagai Warisan Budaya Tak Benda. Alasan utama penggolongan tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Ketiga benda tersebut terbuat dari bahan yang sangat mudah rusak",
      "Harganya tidak terlalu mahal dibandingkan bangunan candi bersejarah",
      "Tidak banyak masyarakat Indonesia yang mengenal ketiga warisan tersebut",
      "Yang dijaga dan diakui adalah tradisi, filosofi, serta keterampilan pembuatannya yang diwariskan turun-temurun"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Pahami makna di balik pengakuan <strong>Warisan Budaya Tak Benda</strong> oleh UNESCO:</p>
      <ul>
        <li>Pada Batik, Angklung, dan Noken (tas anyaman tradisional Papua), hal yang paling bernilai dan dilindungi bukan sekadar bendanya, melainkan <strong>pengetahuan, filosofi, tradisi, dan keahlian pembuatannya</strong> yang hidup serta diwariskan dari generasi ke generasi.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Batik, Angklung, dan Noken masuk Warisan Budaya Tak Benda karena yang dilestarikan adalah filosofi dan keterampilan pembuatannya."
  },
  {
    id: "b4-l8",
    soal: "Banyak generasi muda saat ini lebih mengenal budaya populer luar negeri dibandingkan kesenian daerahnya sendiri. Jika hal ini dibiarkan, budaya lokal terancam punah atau bahkan diklaim negara lain. Langkah nyata yang dapat dilakukan pelajar SD untuk melestarikan budaya bangsa adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menolak seluruh teknologi internet agar budaya asing tidak bisa masuk ke Indonesia",
      "Mempelajari tarian atau alat musik tradisional, bangga memakai batik, dan mempromosikannya secara positif di media digital",
      "Mencoret-coret dinding bangunan bersejarah saat berkunjung agar meninggalkan kenangan",
      "Menyimpan pakaian adat dan alat musik tradisional di gudang tanpa pernah digunakan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Melestarikan budaya bangsa membutuhkan tindakan nyata yang aktif dan positif:</p>
      <ul>
        <li>Pelajar dapat ikut melestarikan budaya dengan <strong>mempelajari seni/permainan tradisional</strong>, <strong>bangga mengenakan batik</strong>, menjaga kebersihan situs bersejarah, serta memanfaatkan media digital untuk memperkenalkan budaya daerah.</li>
        <li>Menolak teknologi sepenuhnya (opsi A) tidak bijak, sedangkan mencoret situs (opsi C) justru merusak warisan budaya.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Pelestarian budaya = dipelajari, digunakan dengan bangga, dirawat, dan dipromosikan secara positif."
  },
  {
    id: "b4-l9",
    soal: "Saat ini, siswa di Indonesia dapat mengikuti kelas daring bersama pelajar dari Jepang secara langsung, serta pengrajin batik lokal dapat menjual karyanya ke pembeli di Eropa dengan mudah. Kemudahan tersebut merupakan dampak positif globalisasi yang didorong utama oleh perkembangan...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Internet, teknologi digital, dan transportasi modern",
      "Tradisi gotong royong dan sistem barter kuno",
      "Penutupan jalur perdagangan dan komunikasi antarnegara",
      "Pengurangan penggunaan alat komunikasi jarak jauh"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p><strong>Globalisasi</strong> membuat dunia seolah tanpa batas jarak dan waktu:</p>
      <ul>
        <li>Pendorong utama globalisasi adalah kemajuan pesat di bidang <strong>internet, teknologi digital, dan transportasi modern</strong>.</li>
        <li>Dampak positifnya antara lain ilmu pengetahuan mudah diakses, komunikasi jarak jauh cepat, serta produk dan budaya Indonesia mudah dipasarkan ke mancanegara.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pendorong utama globalisasi = internet, teknologi digital, dan transportasi modern."
  },
  {
    id: "b4-l10",
    soal: "Di media sosial, sering muncul tren belanja barang impor secara berlebihan (konsumtif) serta berita bohong (hoaks) yang mudah menyebar. Sikap bijak pelajar yang mencerminkan prinsip 'berpikir global, bertindak lokal' dalam menghadapi globalisasi adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mengikuti semua tren luar negeri agar tidak dianggap ketinggalan zaman",
      "Langsung membagikan setiap berita viral dari luar negeri tanpa memeriksa kebenarannya",
      "Memanfaatkan teknologi untuk belajar hal baru, menyaring budaya asing sesuai nilai Pancasila, dan tetap mencintai budaya sendiri",
      "Berhenti menggunakan internet dan menolak mempelajari ilmu pengetahuan dari negara lain"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Prinsip <strong>"berpikir global, bertindak lokal"</strong> mengajarkan kita untuk bersikap <strong>selektif</strong> terhadap arus globalisasi:</p>
      <ul>
        <li><strong>Berpikir global:</strong> Terbuka pada kemajuan ilmu pengetahuan, kreativitas, dan teknologi dunia.</li>
        <li><strong>Bertindak lokal:</strong> Tetap menyaring pengaruh asing dengan norma dan nilai Pancasila, tidak boros/konsumtif, serta menjaga jati diri bangsa.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hadapi globalisasi dengan sikap SELEKTIF: ambil manfaat positif (ilmu & teknologi), tolak dampak negatif (hoaks, konsumtif, budaya tak sesuai norma)."
  },
  {
    id: "b4-l11",
    soal: "Perhatikan skema tiga bentuk kerja sama internasional berikut! Organisasi yang tepat sebagai contoh untuk bentuk kerja sama bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 160" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <rect x="16" y="20" width="176" height="120" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="104" y="42" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">BILATERAL</text>
  <text x="104" y="64" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e3a8a">2 Negara</text>
  <line x1="78" y1="88" x2="130" y2="88" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="72" cy="88" r="10" fill="#2563eb"/>
  <circle cx="136" cy="88" r="10" fill="#60a5fa"/>
  <text x="104" y="124" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">Contoh: RI&ndash;Jepang</text>

  <rect x="212" y="20" width="176" height="120" rx="9" fill="#16a34a" stroke="#15803d" stroke-width="1.5"/>
  <text x="300" y="42" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">REGIONAL</text>
  <text x="300" y="62" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#dcfce7">Satu Kawasan Berdekatan</text>
  <rect x="255" y="76" width="90" height="44" rx="8" fill="#ffffff"/>
  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#15803d">X</text>

  <rect x="408" y="20" width="176" height="120" rx="9" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="496" y="42" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#7e22ce">MULTILATERAL</text>
  <text x="496" y="64" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#581c87">Lintas Benua (Global)</text>
  <circle cx="496" cy="90" r="14" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <line x1="482" y1="90" x2="510" y2="90" stroke="#9333ea" stroke-width="1"/>
  <text x="496" y="124" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#7e22ce">Contoh: PBB, WHO</text>
</svg>`,
    gambarCaption: "Perbandingan tiga bentuk kerja sama internasional: Bilateral, Regional (X), dan Multilateral.",
    opsi: [
      "Kerja sama peternakan antara Indonesia dan Australia saja",
      "ASEAN (Perhimpunan Bangsa-Bangsa Asia Tenggara)",
      "WHO (Organisasi Kesehatan Dunia di bawah PBB)",
      "G20 (Forum ekonomi negara-negara besar dari berbagai benua)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kotak bertanda huruf X adalah contoh <strong>kerja sama regional</strong>, yaitu kerja sama antarnegara yang berada dalam <strong>satu kawasan berdekatan</strong>:</p>
      <ul>
        <li><strong>ASEAN</strong> (kawasan Asia Tenggara) dan APEC (kawasan Asia Pasifik) adalah contoh kerja sama regional.</li>
        <li>RI–Australia (opsi A) adalah bilateral (2 negara), sedangkan WHO dan G20 (opsi C dan D) adalah multilateral (lintas benua).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Bi = 2 negara (Bilateral); Region = satu kawasan (Regional, misal ASEAN); Multi = banyak negara lintas benua (Multilateral, misal PBB/WHO/G20)."
  },
  {
    id: "b4-l12",
    soal: "Indonesia aktif menjadi anggota PBB, UNESCO di bidang pendidikan dan kebudayaan, serta WHO di bidang kesehatan bersama ratusan negara dari berbagai benua. Bentuk kerja sama internasional yang diikuti Indonesia tersebut termasuk kerja sama...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Bilateral",
      "Regional",
      "Kedaerahan",
      "Multilateral"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Perhatikan cakupan negara yang terlibat dalam organisasi pada soal:</p>
      <ul>
        <li>PBB, UNESCO, dan WHO melibatkan <strong>banyak negara dari berbagai benua di seluruh dunia</strong> (tidak terbatas pada satu kawasan saja).</li>
        <li>Oleh karena itu, ketiganya termasuk <strong>kerja sama multilateral</strong>.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Melibatkan banyak negara lintas benua (PBB, UNESCO, WHO, G20) = Kerja sama Multilateral."
  },
  {
    id: "b4-l13",
    soal: "Perhatikan bagan sejarah berdirinya ASEAN berikut! Tokoh diplomat Indonesia yang menandatangani Deklarasi Bangkok pada kotak bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="155" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#14532d">DEKLARASI BANGKOK &ndash; 8 AGUSTUS 1967</text>
  <text x="300" y="42" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#166534">Lima Negara Pendiri ASEAN</text>

  <rect x="20" y="56" width="116" height="78" rx="8" fill="#15803d"/>
  <text x="78" y="76" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">INDONESIA</text>
  <rect x="34" y="86" width="88" height="36" rx="6" fill="#ffffff"/>
  <text x="78" y="110" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#15803d">Tokoh X</text>

  <rect x="148" y="64" width="98" height="62" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="197" y="99" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Malaysia</text>

  <rect x="258" y="64" width="98" height="62" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="307" y="99" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Singapura</text>

  <rect x="368" y="64" width="98" height="62" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="417" y="99" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Thailand</text>

  <rect x="478" y="64" width="102" height="62" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="529" y="99" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Filipina</text>
</svg>`,
    gambarCaption: "Bagan lima negara pendiri ASEAN melalui Deklarasi Bangkok pada 8 Agustus 1967.",
    opsi: [
      "Adam Malik",
      "Ahmad Soebardjo",
      "Sayuti Melik",
      "Ki Hajar Dewantara"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>ASEAN didirikan pada tanggal <strong>8 Agustus 1967</strong> melalui Deklarasi Bangkok oleh lima negara pendiri (Indonesia, Malaysia, Singapura, Thailand, dan Filipina):</p>
      <ul>
        <li>Wakil Indonesia yang ikut menandatangani Deklarasi Bangkok adalah <strong>Adam Malik</strong>.</li>
        <li>Selain sebagai pendiri, Indonesia juga menjadi tuan rumah kantor <strong>Sekretariat ASEAN</strong> yang berkedudukan di Jakarta.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pendiri ASEAN (8 Agustus 1967, Deklarasi Bangkok): Indonesia diwakili oleh Adam Malik."
  },
  {
    id: "b4-l14",
    soal: "Dalam menjalin hubungan dengan negara-negara lain di dunia, Indonesia menganut politik luar negeri 'bebas aktif'. Makna yang paling tepat dari prinsip bebas aktif tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Bebas mencampuri urusan dalam negeri negara lain dan aktif membentuk blok militer",
      "Bebas menolak segala bentuk kerja sama internasional demi menjaga kemandirian",
      "Bebas menentukan sikap tanpa memihak blok tertentu serta aktif ikut menjaga perdamaian dan kemajuan dunia",
      "Aktif meminta bantuan ekonomi dari negara maju tanpa memberikan kontribusi balik"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Pahami dua kata kunci dalam politik luar negeri Indonesia:</p>
      <ul>
        <li><strong>Bebas:</strong> Indonesia bebas menentukan sikap dan menjalin persahabatan dengan negara mana pun tanpa memihak blok kekuatan tertentu.</li>
        <li><strong>Aktif:</strong> Indonesia berperan aktif dalam berbagai upaya menciptakan perdamaian dunia, kemanusiaan, dan kemajuan bersama.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bebas = tidak memihak blok mana pun; Aktif = ikut serta menjaga perdamaian dan kemajuan dunia."
  },
  {
    id: "b4-l15",
    soal: "Perhatikan beberapa peran penting Indonesia di kancah internasional berikut:\n(1) Mengirimkan Pasukan Garuda dalam misi perdamaian PBB di negara konflik.\n(2) Menjadi tuan rumah Konferensi Asia-Afrika (KAA) 1955 dan KTT G20 di Bali.\n(3) Mengikuti ajang olahraga SEA Games dan pertukaran pelajar ASEAN.\n(4) Menyuarakan penanganan perubahan iklim dan mengirimkan bantuan kemanusiaan bagi negara terdampak bencana.\nPeran Indonesia yang secara khusus menunjukkan kontribusi nyata dalam misi perdamaian dan kemanusiaan dunia di tingkat global (PBB/lintas benua) ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (3)",
      "(1) dan (4)",
      "(2) dan (3)",
      "(3) dan (4)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan fokus pertanyaan pada <strong>misi perdamaian dan kemanusiaan dunia</strong>:</p>
      <ul>
        <li><strong>Nomor (1) tepat:</strong> Pengiriman <strong>Pasukan Garuda</strong> (Kontingen Garuda) merupakan wujud nyata kontribusi Indonesia dalam misi perdamaian PBB.</li>
        <li><strong>Nomor (4) tepat:</strong> Bantuan kemanusiaan bagi negara terkena bencana dan kepedulian terhadap perubahan iklim menunjukkan peran kemanusiaan global.</li>
        <li>Nomor (3) adalah kerja sama olahraga dan pendidikan di tingkat kawasan Asia Tenggara (ASEAN), bukan misi perdamaian/kemanusiaan global.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Kata kunci peran Indonesia di dunia: Pasukan Garuda = misi perdamaian PBB; KAA 1955 & KTT G20 = pertemuan internasional; SEA Games = olahraga ASEAN."
  }
],
      sas: [
  {
    id: "b4-s1",
    soal: "Dalam kegiatan jambore pramuka nasional, regu kelas 6 bertemu dengan peserta dari Sumatra Barat yang terbiasa berbahasa Minang dan peserta dari Papua yang mengenal rumah adat Honai. Agar seluruh peserta dapat berkomunikasi dengan lancar dan tetap rukun di tengah perbedaan tersebut, peran penting yang menyatukan mereka adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mewajibkan seluruh peserta hanya menggunakan satu bahasa daerah yang paling banyak penuturnya",
      "Menggunakan Bahasa Indonesia sebagai bahasa persatuan serta menerapkan sikap saling menghargai budaya daerah lain",
      "Memisahkan tenda peserta berdasarkan asal pulau agar tidak terjadi salah paham",
      "Menghapus penggunaan bahasa daerah masing-masing selama kegiatan berlangsung"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Keragaman bahasa daerah dan adat istiadat di Indonesia merupakan kekayaan yang harus dijaga persatuannya:</p>
      <ul>
        <li><strong>Bahasa Indonesia</strong> berfungsi sebagai bahasa persatuan yang memudahkan komunikasi antarwarga dari berbagai suku bangsa.</li>
        <li>Sikap <strong>toleransi dan saling menghargai</strong> membuat perbedaan budaya (seperti rumah adat dan bahasa daerah) menjadi sumber kerukunan, bukan perpecahan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bahasa Indonesia mempersatukan ratusan bahasa daerah, sedangkan sikap toleransi menjaga kerukunan dalam kebhinekaan."
  },
  {
    id: "b4-s2",
    soal: "Masyarakat adat di sebagian wilayah Riau dan Jambi mempertahankan tradisi Hutan Larangan (Hutan Adat), di mana warga dilarang menebang pohon secara sembarangan di kawasan tersebut. Jika aturan kearifan lokal ini terus dijaga, dampak positif jangka panjang yang paling dirasakan warga adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Warga tidak lagi memiliki lahan untuk membangun rumah tinggal",
      "Hasil penjualan kayu hutan meningkat drastis setiap bulannya",
      "Seluruh satwa liar akan berpindah ke permukiman penduduk",
      "Sumber mata air tetap terjaga, udara bersih, dan habitat satwa terlindungi dari kerusakan"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p><strong>Hutan Larangan / Hutan Adat</strong> adalah contoh kearifan lokal yang bertujuan menyelaraskan kehidupan manusia dengan alam:</p>
      <ul>
        <li>Larangan menebang pohon sembarangan menjaga akar pepohonan tetap menahan air hujan sehingga <strong>sumber air tidak kering</strong> dan mencegah banjir/longsor.</li>
        <li>Kelestarian hutan juga memastikan <strong>satwa liar tetap memiliki habitat</strong> yang aman.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kearifan lokal Hutan Larangan (Riau & Jambi) = menjaga hutan dari penebangan liar agar sumber air dan satwa tetap lestari."
  },
  {
    id: "b4-s3",
    soal: "Perhatikan gambar dua warisan budaya Indonesia yang diakui UNESCO berikut! Jika kamu berkunjung ke Situs A dan menyaksikan pertunjukan Budaya B, pasangan jenis warisan budaya beserta cara pelestarian yang paling tepat adalah...",
    gambar: "img/ipas6-bab4-sas-prambanan-gamelan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi dua warisan budaya Indonesia yang diakui UNESCO: (A) bangunan Candi Prambanan dan (B) seperangkat alat musik tradisional Gamelan.",
    opsi: [
      "A adalah Warisan Budaya Benda (dijaga kebersihannya tanpa mencoret dinding); B adalah Warisan Budaya Tak Benda (dipelajari dan diapresiasi)",
      "A adalah Warisan Budaya Tak Benda (diubah bentuk bangunannya); B adalah Warisan Budaya Benda (disimpan agar tidak pernah dimainkan)",
      "Keduanya adalah Warisan Budaya Benda yang hanya boleh dilihat oleh wisatawan mancanegara",
      "Keduanya adalah Warisan Budaya Tak Benda yang tidak memerlukan perawatan khusus"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Identifikasi jenis warisan budaya UNESCO pada gambar dan cara merawatnya:</p>
      <ul>
        <li><strong>Candi Prambanan (A):</strong> Berupa bangunan fisik bersejarah sehingga termasuk <strong>Warisan Budaya Benda</strong>. Pelestariannya dilakukan dengan menjaga kebersihan dan tidak merusak/mencoret bangunan.</li>
        <li><strong>Gamelan (B):</strong> Diakui sebagai <strong>Warisan Budaya Tak Benda</strong> karena nilai tradisi dan seni memainkannya. Pelestariannya dilakukan dengan mempelajari, memainkan, dan mempromosikannya.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Candi/Situs (Prambanan, Borobudur, Sangiran) = Benda; Seni/Tradisi (Gamelan, Wayang, Pencak Silat, Jamu) = Tak Benda."
  },
  {
    id: "b4-s4",
    soal: "Sejak memiliki gawai yang terhubung internet, Bima lebih sering menghabiskan waktu berjam-jam bermain gim daring dari luar negeri dan jarang bermain bersama teman-temannya di lingkungan rumah. Ia juga sering membeli barang-barang yang sedang tren di media sosial meskipun tidak membutuhkannya. Kondisi yang dialami Bima menunjukkan dampak negatif globalisasi berupa...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Meningkatnya kreativitas dan kemudahan akses ilmu pengetahuan dunia",
      "Terbukanya peluang pemasaran produk kerajinan lokal ke mancanegara",
      "Munculnya sikap individualistis, perilaku konsumtif, dan lunturnya minat pada permainan tradisional",
      "Meningkatnya kecepatan transportasi dan komunikasi antarnegara"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Analisis perilaku Bima dalam studi kasus tersebut:</p>
      <ul>
        <li>Jarang berinteraksi dengan teman di sekitar menunjukkan sikap <strong>individualistis</strong> dan lunturnya minat pada permainan tradisional.</li>
        <li>Membeli barang tren yang tidak dibutuhkan merupakan ciri perilaku <strong>konsumtif</strong> (boros belanja).</li>
        <li>Opsi A, B, dan D merupakan dampak <em>positif</em> globalisasi, bukan dampak negatif.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Dampak negatif globalisasi: konsumtif (boros belanja), individualistis, hoaks, dan lunturnya budaya lokal."
  },
  {
    id: "b4-s5",
    soal: "Perhatikan bagan tiga contoh kerja sama internasional yang diikuti Indonesia berikut! Jenis kerja sama pada kotak (1), (2), dan (3) secara berurutan adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="135" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">CONTOH KERJA SAMA INTERNASIONAL INDONESIA</text>

  <rect x="16" y="40" width="176" height="78" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="104" y="60" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">(1)</text>
  <text x="104" y="79" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e3a8a">Kerja sama pendidikan</text>
  <text x="104" y="94" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e3a8a">&amp; peternakan RI&ndash;Australia</text>

  <rect x="212" y="40" width="176" height="78" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="300" y="60" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#15803d">(2)</text>
  <text x="300" y="79" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#14532d">Forum ekonomi kawasan</text>
  <text x="300" y="94" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#14532d">Asia Pasifik (APEC)</text>

  <rect x="408" y="40" width="176" height="78" rx="8" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="496" y="60" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#7e22ce">(3)</text>
  <text x="496" y="79" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#581c87">Forum ekonomi negara</text>
  <text x="496" y="94" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#581c87">besar dunia (G20)</text>
</svg>`,
    gambarCaption: "Bagan tiga contoh kerja sama internasional Indonesia berdasarkan jumlah dan wilayah negara yang terlibat.",
    opsi: [
      "Regional, Bilateral, dan Multilateral",
      "Bilateral, Regional, dan Multilateral",
      "Bilateral, Multilateral, dan Regional",
      "Multilateral, Regional, dan Bilateral"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kelompokkan masing-masing contoh berdasarkan cakupan negaranya:</p>
      <ul>
        <li><strong>(1) RI–Australia:</strong> Hanya melibatkan 2 negara &rarr; <strong>Bilateral</strong>.</li>
        <li><strong>(2) APEC (Asia Pasifik):</strong> Melibatkan negara-negara dalam satu kawasan tertentu &rarr; <strong>Regional</strong>.</li>
        <li><strong>(3) G20:</strong> Melibatkan banyak negara besar dari berbagai benua di dunia &rarr; <strong>Multilateral</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "2 negara = Bilateral; 1 kawasan (ASEAN/APEC) = Regional; Lintas benua/global (PBB/G20/UNESCO) = Multilateral."
  },
  {
    id: "b4-s6",
    soal: "Indonesia memiliki peran yang sangat strategis di kawasan Asia Tenggara sejak berdirinya ASEAN pada 8 Agustus 1967. Bukti peran aktif Indonesia dalam organisasi ASEAN yang tepat adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Menjadi satu-satunya negara di Asia Tenggara yang menolak mengikuti SEA Games",
      "Memindahkan kantor pusat Perserikatan Bangsa-Bangsa (PBB) ke Jakarta",
      "Membentuk blok militer tertutup bersama negara-negara di Benua Eropa",
      "Menjadi salah satu negara pendiri ASEAN, tuan rumah Sekretariat ASEAN di Jakarta, serta aktif dalam pertukaran pelajar dan festival seni"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Peran penting Indonesia di kawasan Asia Tenggara (ASEAN) meliputi:</p>
      <ul>
        <li>Salah satu dari <strong>5 negara pendiri ASEAN</strong> melalui Deklarasi Bangkok (diwakili Adam Malik).</li>
        <li>Menjadi <strong>tuan rumah Sekretariat ASEAN</strong> yang berkantor di Jakarta serta beberapa kali menjadi tuan rumah KTT ASEAN.</li>
        <li>Aktif dalam kerja sama sosial, budaya, pendidikan (pertukaran pelajar, festival seni), serta olahraga (SEA Games).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Peran Indonesia di ASEAN: pendiri ASEAN (1967), tuan rumah Sekretariat ASEAN di Jakarta, tuan rumah KTT ASEAN, dan peserta aktif SEA Games."
  },
  {
    id: "b4-s7",
    soal: "Sebagai wujud politik luar negeri bebas aktif, Indonesia pernah menjadi tuan rumah Konferensi Asia-Afrika (KAA) 1955 dan KTT G20 di Bali, serta rutin mengirimkan Kontingen Garuda ke negara konflik. Tujuan utama Indonesia melakukan berbagai peran tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Ikut menjaga perdamaian dunia, mempererat persahabatan antarbangsa, dan berkontribusi bagi kemajuan global",
      "Menunjukkan keunggulan kekuatan senjata Indonesia kepada negara-negara tetangga",
      "Memihak salah satu blok kekuatan besar dunia agar mendapat bantuan ekonomi",
      "Mengambil alih kekuasaan pemerintahan di negara-negara yang sedang berkonflik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Politik luar negeri <strong>bebas aktif</strong> mengarahkan Indonesia untuk bersikap mandiri tanpa memihak blok tertentu sekaligus berperan nyata di dunia:</p>
      <ul>
        <li>Menjadi tuan rumah KAA 1955 dan KTT G20 mempererat kerja sama dan persahabatan antarbangsa.</li>
        <li>Pengiriman <strong>Pasukan Garuda (Kontingen Garuda)</strong> di bawah naungan PBB bertujuan membantu menjaga perdamaian dunia.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tujuan politik luar negeri bebas aktif Indonesia adalah menjaga perdamaian dunia, kemanusiaan, dan kerja sama internasional yang setara."
  }
],
    },

    // =====================================================================
    // BAB 5 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-5",
      nomor: 5,
      judul: "Kegiatan Ekonomi Masyarakat dan Ekonomi Hijau",

      materi: [
  {
    judul: "1. Kegiatan Ekonomi: Produksi, Distribusi, dan Konsumsi",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b5-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect width="600" height="190" rx="12" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>
  <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#115e59">ALUR KEGIATAN EKONOMI MASYARAKAT</text>

  <rect x="18" y="42" width="164" height="94" rx="9" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
  <rect x="18" y="42" width="164" height="26" rx="8" fill="#0d9488"/>
  <text x="100" y="59" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">1. PRODUKSI</text>
  <text x="100" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#115e59">Pelaku: Produsen</text>
  <text x="100" y="101" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Menghasilkan atau menambah</text>
  <text x="100" y="116" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">nilai guna barang/jasa</text>

  <line x1="182" y1="89" x2="212" y2="89" stroke="#0f766e" stroke-width="2.2" marker-end="url(#arrow-b5-teal)"/>

  <rect x="218" y="42" width="164" height="94" rx="9" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="218" y="42" width="164" height="26" rx="8" fill="#0284c7"/>
  <text x="300" y="59" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">2. DISTRIBUSI</text>
  <text x="300" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#075985">Pelaku: Distributor</text>
  <text x="300" y="101" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Menyalurkan barang/jasa</text>
  <text x="300" y="116" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">dari produsen ke konsumen</text>

  <line x1="382" y1="89" x2="412" y2="89" stroke="#0f766e" stroke-width="2.2" marker-end="url(#arrow-b5-teal)"/>

  <rect x="418" y="42" width="164" height="94" rx="9" fill="#ffffff" stroke="#ea580c" stroke-width="1.5"/>
  <rect x="418" y="42" width="164" height="26" rx="8" fill="#ea580c"/>
  <text x="500" y="59" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">3. KONSUMSI</text>
  <text x="500" y="84" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#9a3412">Pelaku: Konsumen</text>
  <text x="500" y="101" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Menggunakan atau memakai</text>
  <text x="500" y="116" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">barang/jasa untuk kebutuhan</text>

  <rect x="65" y="150" width="470" height="26" rx="7" fill="#ccfbf1" stroke="#5eead4" stroke-width="1"/>
  <text x="300" y="167" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#134e4a">Contoh: Pengrajin Tahu (Produksi) &rarr; Pedagang Pasar (Distribusi) &rarr; Pembeli (Konsumsi)</text>
</svg>`,
    gambarCaption: "Skema hubungan tiga kegiatan ekonomi utama yang saling berkaitan untuk memenuhi kebutuhan sehari-hari masyarakat.",
    isi: `
      <p>Untuk memenuhi kebutuhan hidup sehari-hari, manusia melakukan <strong>kegiatan ekonomi</strong>. Kegiatan ekonomi terbagi menjadi tiga tahapan utama yang saling bergantung:</p>
      <ul>
        <li><strong>Produksi:</strong> Kegiatan menghasilkan barang atau jasa, maupun menambah nilai guna suatu barang. Pelakunya disebut <strong>produsen</strong>. Contohnya petani menanam padi, keluarga pembuat tahu dari kedelai, dan tukang cukur yang menawarkan jasa potong rambut.</li>
        <li><strong>Distribusi:</strong> Kegiatan menyalurkan barang atau jasa dari produsen agar sampai ke tangan pembeli. Pelakunya disebut <strong>distributor</strong>. Contohnya pedagang sayur, agen sembako, toko alat tulis, dan jasa kurir paket.</li>
        <li><strong>Konsumsi:</strong> Kegiatan menggunakan, memakai, atau menghabiskan nilai guna barang dan jasa untuk memenuhi kebutuhan. Pelakunya disebut <strong>konsumen</strong>. Contohnya ibu membeli sayur di pasar, ayah membeli sepatu kerja, atau siswa mengikuti kursus menggambar.</li>
      </ul>
      <div class="formula-box">Produksi (Membuat) &rarr; Distribusi (Menyalurkan) &rarr; Konsumsi (Menggunakan)</div>
    `,
    catatan: "Ingat! Kegiatan produksi tidak hanya membuat barang berwujud (seperti roti atau baju), tetapi juga menyediakan jasa (seperti dokter, guru, penjahit, dan tukang cukur)."
  },
  {
    judul: "2. Ragam Jenis Usaha Ekonomi Masyarakat",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Jenis pekerjaan dan usaha ekonomi yang berkembang di suatu wilayah sangat dipengaruhi oleh <strong>kondisi geografis</strong>, kebutuhan warga, dan keterampilan masyarakatnya.</p>
      <table>
        <tr>
          <th>Bidang Usaha</th>
          <th>Ciri Kegiatan</th>
          <th>Contoh di Lingkungan Sekitar</th>
        </tr>
        <tr>
          <td><strong>Agraris (Pertanian &amp; Perkebunan)</strong></td>
          <td>Mengolah lahan tanah untuk menghasilkan bahan pangan dan tanaman niaga.</td>
          <td>Petani padi di dataran rendah; petani teh, kopi, dan sayuran di dataran tinggi.</td>
        </tr>
        <tr>
          <td><strong>Peternakan &amp; Perikanan</strong></td>
          <td>Membudidayakan hewan ternak serta menangkap atau membudidayakan ikan.</td>
          <td>Peternak ayam dan sapi perah; nelayan laut di pesisir; budidaya ikan lele di kolam.</td>
        </tr>
        <tr>
          <td><strong>Perdagangan</strong></td>
          <td>Membeli barang lalu menjualnya kembali kepada konsumen untuk mendapat keuntungan.</td>
          <td>Warung kelontong, pedagang pasar tradisional, toko daring (<em>online shop</em>).</td>
        </tr>
        <tr>
          <td><strong>Industri &amp; Kerajinan</strong></td>
          <td>Mengolah bahan mentah menjadi barang setengah jadi atau barang jadi.</td>
          <td>Pabrik garmen, usaha rumahan keripik, pengrajin mebel kayu dan anyaman.</td>
        </tr>
        <tr>
          <td><strong>Jasa</strong></td>
          <td>Memberikan pelayanan keahlian atau tenaga untuk membantu orang lain.</td>
          <td>Bengkel motor, penjahit, sopir angkutan, guru, tenaga kesehatan, dan pemandu wisata.</td>
        </tr>
      </table>
    `,
    catatan: "Saat mengerjakan soal tentang jenis usaha, perhatikan produk akhirnya: jika menghasilkan layanan/bantuan (bukan benda fisik), berarti masuk bidang JASA."
  },
  {
    judul: "3. Kegiatan Ekonomi Antarnegara: Ekspor dan Impor",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b5-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="arrow-b5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect width="600" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">PERDAGANGAN INTERNASIONAL: EKSPOR &amp; IMPOR</text>

  <rect x="20" y="48" width="136" height="112" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
  <text x="88" y="96" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#991b1b">INDONESIA</text>
  <text x="88" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">(Dalam Negeri)</text>

  <rect x="444" y="48" width="136" height="112" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="512" y="96" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e40af">NEGARA LAIN</text>
  <text x="512" y="114" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e3a8a">(Luar Negeri)</text>

  <line x1="166" y1="74" x2="430" y2="74" stroke="#15803d" stroke-width="3" marker-end="url(#arrow-b5-green)"/>
  <rect x="220" y="42" width="160" height="24" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="300" y="58" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">EKSPOR (Jual ke Luar)</text>
  <text x="300" y="92" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">Kopi, batik, kelapa sawit, mebel, karet</text>

  <line x1="434" y1="132" x2="170" y2="132" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arrow-b5-blue)"/>
  <rect x="220" y="102" width="160" height="24" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="300" y="118" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e40af">IMPOR (Beli dari Luar)</text>
  <text x="300" y="152" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e40af">Mesin pabrik, gawai, gandum, alat medis</text>
</svg>`,
    gambarCaption: "Skema perbedaan arah arus barang pada kegiatan ekspor (keluar negeri) dan impor (masuk ke dalam negeri).",
    isi: `
      <p>Di era globalisasi, kegiatan jual beli tidak hanya terjadi di pasar sekitar rumah, tetapi juga lintas negara karena setiap negara memiliki keunggulan sumber daya yang berbeda.</p>
      <table>
        <tr>
          <th>Aspek</th>
          <th>Ekspor</th>
          <th>Impor</th>
        </tr>
        <tr>
          <td><strong>Pengertian</strong></td>
          <td>Menjual atau mengirim barang/jasa dari dalam negeri ke luar negeri.</td>
          <td>Membeli atau mendatangkan barang/jasa dari luar negeri ke dalam negeri.</td>
        </tr>
        <tr>
          <td><strong>Pelaku</strong></td>
          <td><strong>Eksportir</strong></td>
          <td><strong>Importir</strong></td>
        </tr>
        <tr>
          <td><strong>Manfaat Utama</strong></td>
          <td>Menambah pendapatan negara (<strong>devisa</strong>), memperluas pasar, dan membuka lapangan kerja.</td>
          <td>Memenuhi kebutuhan barang/teknologi yang belum mampu diproduksi sendiri di dalam negeri.</td>
        </tr>
      </table>
    `,
    catatan: "Trik hafal anti-tertukar: EKspor = barang KELUAR (seperti kata Exit); IMpor = barang MASUK (seperti kata In/Import)."
  },
  {
    judul: "4. Ekonomi Kreatif dan Inovasi Potensi Lokal",
    gambar: "img/ipas6-bab5-ekonomi-kreatif.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi ragam pelaku ekonomi kreatif di Indonesia, seperti pengrajin batik modern, pengelola desa wisata, pelaku UMKM kuliner, dan kreator konten digital.",
    isi: `
      <p>Untuk meningkatkan kesejahteraan masyarakat, pelaku usaha tidak cukup hanya mengandalkan bahan mentah, tetapi juga membutuhkan <strong>inovasi dan kreativitas</strong>. Kegiatan ekonomi yang mengutamakan ide, gagasan, dan keahlian manusia disebut <strong>ekonomi kreatif</strong>.</p>
      <p>Contoh perkembangan ekonomi kreatif dan pemanfaatan potensi lokal saat ini:</p>
      <ul>
        <li><strong>Desa Wisata:</strong> Mengembangkan keindahan alam, sawah, tradisi, dan kuliner lokal menjadi tujuan wisata yang mendatangkan penghasilan bagi warga desa.</li>
        <li><strong>Kerajinan dan Fesyen Lokal:</strong> Mengolah batik, tenun, atau anyaman khas daerah menjadi tas, pakaian modern, dan suvenir bernilai jual tinggi.</li>
        <li><strong>Kuliner Khas Berkualitas:</strong> Mengemas makanan tradisional daerah dengan kemasan rapi dan higienis agar tahan lama dan bisa dikirim ke luar kota.</li>
        <li><strong>Peluang Ekonomi Digital:</strong> Memanfaatkan internet dan media sosial untuk membuka toko daring atau berkarya sebagai pembuat konten edukasi, desainer grafis, dan pengembang aplikasi.</li>
      </ul>
      <div class="formula-box">Potensi Lokal + Kreativitas &amp; Teknologi Digital = Peluang Ekonomi Baru</div>
    `,
    catatan: "Ekonomi kreatif tidak selalu butuh modal besar; kunci utamanya adalah ide segar yang membuat suatu barang atau jasa jadi lebih unik dan bermanfaat."
  },
  {
    judul: "5. Dampak Kegiatan Ekonomi terhadap Energi dan Lingkungan",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Hampir seluruh kegiatan ekonomi&mdash;mulai dari pabrik yang memproduksi barang hingga truk, kapal, dan pesawat yang mendistribusikannya&mdash;membutuhkan <strong>energi</strong> dalam jumlah besar (terutama listrik dan bahan bakar minyak).</p>
      <ul>
        <li><strong>Jejak Energi Pengiriman Barang:</strong> Semakin jauh asal barang yang kita beli (misalnya barang impor dari luar negeri), semakin panjang perjalanan pengirimannya dan semakin banyak bahan bakar fosil (bensin/solar/avtur) yang terbakar.</li>
        <li><strong>Dampak Ekonomi Tanpa Kepedulian Lingkungan:</strong> Jika kegiatan industri dan konsumsi terus meningkat tanpa dibarengi penghematan energi, maka cadangan bahan bakar cepat menipis, polusi udara dan limbah pabrik meningkat, serta mempercepat <strong>pemanasan global</strong>.</li>
        <li><strong>Peran Bijak Konsumen:</strong> Membeli produk buatan lokal di sekitar tempat tinggal tidak hanya membantu kesejahteraan tetangga dan UMKM daerah, tetapi juga ikut menghemat bahan bakar pengiriman barang.</li>
      </ul>
      <div class="formula-box">Jarak Pengiriman Makin Jauh &rarr; Bahan Bakar Makin Boros &rarr; Polusi Makin Tinggi</div>
    `,
    catatan: "Coba perhatikan label tempat asal barang di rumahmu! Memilih produk lokal yang berkualitas adalah langkah sederhana mendukung ekonomi warga sekaligus menjaga bumi."
  },
  {
    judul: "6. Mengenal Ekonomi Hijau (Green Economy)",
    gambar: "img/ipas6-bab5-ekonomi-hijau.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi kegiatan ekonomi hijau di masyarakat: usaha daur ulang sampah menjadi kerajinan, pertanian organik, penggunaan panel surya, dan belanja memakai tas kain.",
    isi: `
      <p>Agar kesejahteraan manusia tetap meningkat tanpa merusak alam, dunia kini mengembangkan konsep <strong>ekonomi hijau (<em>green economy</em>)</strong>. Ekonomi hijau adalah kegiatan ekonomi yang ramah lingkungan, hemat energi, dan bertujuan menjaga kelestarian alam untuk generasi mendatang.</p>
      <p><strong>Ciri-ciri kegiatan ekonomi hijau:</strong></p>
      <ul>
        <li><strong>Rendah polusi dan emisi karbon:</strong> Mengurangi pembakaran bahan bakar fosil dan memilih energi bersih (seperti tenaga surya).</li>
        <li><strong>Hemat sumber daya dan minim limbah:</strong> Menerapkan prinsip <strong>3R</strong> (<em>Reduce</em>/mengurangi, <em>Reuse</em>/menggunakan kembali, <em>Recycle</em>/mendaur ulang) serta menghindari plastik sekali pakai.</li>
        <li><strong>Mensejahterakan masyarakat secara berkelanjutan:</strong> Alam tetap lestari sehingga usaha tetap bisa berjalan dalam jangka panjang.</li>
      </ul>
      <p><strong>Contoh nyata ekonomi hijau di sekitar kita:</strong></p>
      <ul>
        <li>Usaha kerajinan tas, pot, atau suvenir dari sampah plastik dan kain perca daur ulang.</li>
        <li>Bank sampah yang mengubah sampah terpilah menjadi tabungan atau pupuk kompos bernilai jual.</li>
        <li>Pertanian organik tanpa pestisida kimia berbahaya dan desa wisata yang menjaga kelestarian hutan/sungai.</li>
      </ul>
      <div class="formula-box">Ekonomi Hijau = Sejahtera Secara Ekonomi + Lestari Secara Lingkungan</div>
    `,
    catatan: "Kata kunci ekonomi hijau dalam soal ujian: menghasilkan keuntungan/manfaat ekonomi SEKALIGUS mengurangi sampah, polusi, atau pemborosan energi."
  }
],
      latihan: [
  {
    id: "b5-l1",
    soal: "Perhatikan skema alur kegiatan ekonomi berikut! Kegiatan ekonomi beserta sebutan pelakunya yang tepat untuk mengisi kotak bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b5-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect width="600" height="135" rx="12" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>

  <rect x="18" y="24" width="164" height="86" rx="9" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
  <rect x="18" y="24" width="164" height="24" rx="8" fill="#0d9488"/>
  <text x="100" y="40" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">PRODUKSI</text>
  <text x="100" y="67" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#115e59">Pengrajin membuat</text>
  <text x="100" y="83" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#115e59">tahu dari kedelai</text>

  <line x1="182" y1="67" x2="212" y2="67" stroke="#0f766e" stroke-width="2.2" marker-end="url(#arrow-soal-b5-1)"/>

  <rect x="218" y="24" width="164" height="86" rx="9" fill="#0284c7"/>
  <text x="300" y="54" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">X</text>
  <text x="300" y="76" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#e0f2fe">Pedagang pasar &amp; kurir</text>
  <text x="300" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#e0f2fe">menyalurkan tahu</text>

  <line x1="382" y1="67" x2="412" y2="67" stroke="#0f766e" stroke-width="2.2" marker-end="url(#arrow-soal-b5-1)"/>

  <rect x="418" y="24" width="164" height="86" rx="9" fill="#ffffff" stroke="#ea580c" stroke-width="1.5"/>
  <rect x="418" y="24" width="164" height="24" rx="8" fill="#ea580c"/>
  <text x="500" y="40" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">KONSUMSI</text>
  <text x="500" y="67" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#9a3412">Ibu membeli &amp; memasak</text>
  <text x="500" y="83" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#9a3412">tahu untuk keluarga</text>
</svg>`,
    gambarCaption: "Skema alur kegiatan ekonomi dari pengrajin tahu hingga sampai ke tangan keluarga pembeli.",
    opsi: [
      "Produksi oleh produsen",
      "Distribusi oleh distributor",
      "Konsumsi oleh konsumen",
      "Ekspor oleh eksportir"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Kegiatan ekonomi berlangsung dalam tiga tahapan yang saling terhubung:</p>
      <ul>
        <li><strong>Produksi (produsen):</strong> Menghasilkan barang/jasa (pengrajin tahu).</li>
        <li><strong>Distribusi (distributor):</strong> Menyalurkan barang dari produsen ke pembeli (pedagang pasar dan kurir).</li>
        <li><strong>Konsumsi (konsumen):</strong> Menggunakan atau memakai barang/jasa (ibu pembeli).</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Menyalurkan barang dari produsen ke konsumen = Distribusi (pelakunya disebut distributor)."
  },
  {
    id: "b5-l2",
    soal: "Pak Budi membuka usaha pangkas rambut di dekat rumahnya, sedangkan Bu Santi mengolah singkong menjadi keripik renyah untuk dijual. Persamaan kegiatan ekonomi yang dilakukan Pak Budi dan Bu Santi adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Sama-sama melakukan kegiatan konsumsi untuk memenuhi kebutuhan keluarga",
      "Sama-sama berperan sebagai distributor yang hanya menyalurkan barang pabrik",
      "Sama-sama melakukan kegiatan impor bahan mentah dari luar negeri",
      "Sama-sama melakukan kegiatan produksi karena menghasilkan jasa dan barang yang bernilai guna"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Pahami pengertian luas dari <strong>kegiatan produksi</strong>:</p>
      <ul>
        <li>Produksi tidak hanya membuat atau mengolah benda fisik (seperti Bu Santi membuat keripik singkong), tetapi juga menyediakan layanan atau keahlian (seperti Pak Budi menyediakan jasa potong rambut).</li>
        <li>Jadi, keduanya sama-sama berperan sebagai <strong>produsen</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Produksi mencakup pembuatan barang berwujud (roti, keripik) maupun penyediaan jasa (dokter, guru, tukang cukur)."
  },
  {
    id: "b5-l3",
    soal: "Desa Sukamaju terletak di dataran tinggi yang berudara sejuk dan bertanah subur, sedangkan Desa Bahari terletak di wilayah pesisir pantai. Jenis usaha ekonomi yang paling sesuai berkembang di Desa Sukamaju dan Desa Bahari secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Perkebunan teh atau sayuran dan perikanan laut (nelayan)",
      "Perikanan laut (nelayan) dan perkebunan teh atau sayuran",
      "Tambak garam dan pelabuhan kapal kargo internasional",
      "Industri baja berat dan pertambangan minyak lepas pantai"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Kondisi geografis suatu wilayah sangat memengaruhi jenis usaha masyarakatnya:</p>
      <ul>
        <li><strong>Dataran tinggi berudara sejuk (Desa Sukamaju):</strong> Sangat cocok untuk usaha agraris berupa <strong>perkebunan teh, kopi, dan sayuran</strong>.</li>
        <li><strong>Pesisir pantai (Desa Bahari):</strong> Sangat cocok untuk usaha <strong>perikanan laut (nelayan)</strong>.</li>
        <li>Opsi B terbalik urutannya, sehingga jawaban yang tepat adalah A.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Perhatikan urutan wilayah pada soal: Dataran tinggi = perkebunan teh/sayuran; Pesisir pantai = nelayan/perikanan laut."
  },
  {
    id: "b5-l4",
    soal: "Perhatikan beberapa jenis pekerjaan di lingkungan masyarakat berikut:\n(1) Montir bengkel motor\n(2) Pengrajin mebel kayu\n(3) Pemandu wisata\n(4) Tenaga kesehatan (dokter/perawat)\nJenis usaha ekonomi yang termasuk bidang jasa ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (3)",
      "(1), (2), dan (4)",
      "(1), (3), dan (4)",
      "(2), (3), dan (4)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Ciri utama <strong>bidang usaha jasa</strong> adalah memberikan pelayanan keahlian atau tenaga (bukan menghasilkan benda fisik baru):</p>
      <ul>
        <li><strong>(1) Montir bengkel, (3) Pemandu wisata, dan (4) Tenaga kesehatan</strong> memberikan layanan keahlian sehingga termasuk bidang <strong>jasa</strong>.</li>
        <li><strong>(2) Pengrajin mebel kayu</strong> mengolah bahan mentah kayu menjadi barang jadi (meja/kursi), sehingga termasuk bidang <strong>industri dan kerajinan</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika hasil akhirnya berupa pelayanan/bantuan (bukan barang fisik) = bidang JASA. Coret opsi yang memuat pengrajin mebel (nomor 2)."
  },
  {
    id: "b5-l5",
    soal: "Perhatikan skema perdagangan antarnegara berikut! Kegiatan perdagangan yang ditunjukkan oleh panah bertanda huruf X beserta sebutan pelakunya adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b5-5g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="arrow-soal-b5-5b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect width="600" height="165" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <rect x="20" y="30" width="136" height="106" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
  <text x="88" y="79" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#991b1b">INDONESIA</text>
  <text x="88" y="97" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">(Dalam Negeri)</text>

  <rect x="444" y="30" width="136" height="106" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="512" y="79" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e40af">NEGARA LAIN</text>
  <text x="512" y="97" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e3a8a">(Luar Negeri)</text>

  <line x1="166" y1="60" x2="430" y2="60" stroke="#15803d" stroke-width="3" marker-end="url(#arrow-soal-b5-5g)"/>
  <rect x="250" y="24" width="100" height="26" rx="6" fill="#15803d"/>
  <text x="300" y="42" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff">X</text>
  <text x="300" y="78" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">Kopi, batik, kelapa sawit, mebel</text>

  <line x1="434" y1="118" x2="170" y2="118" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arrow-soal-b5-5b)"/>
  <rect x="235" y="90" width="130" height="22" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">Barang Masuk</text>
  <text x="300" y="138" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e40af">Mesin pabrik, gawai, alat medis</text>
</svg>`,
    gambarCaption: "Skema arah arus barang pada kegiatan perdagangan internasional antara Indonesia dan negara lain.",
    opsi: [
      "Ekspor, dan pelakunya disebut eksportir",
      "Ekspor, dan pelakunya disebut importir",
      "Impor, dan pelakunya disebut importir",
      "Impor, dan pelakunya disebut eksportir"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Perhatikan arah panah bertanda huruf X pada skema:</p>
      <ul>
        <li>Panah X mengarah <strong>keluar dari Indonesia menuju negara lain</strong> (menjual kopi, batik, kelapa sawit, dan mebel ke luar negeri).</li>
        <li>Kegiatan menjual atau mengirim barang dari dalam negeri ke luar negeri disebut <strong>ekspor</strong>, dan pelakunya disebut <strong>eksportir</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "EKspor = barang KELUAR negeri (pelaku: eksportir); IMpor = barang MASUK ke dalam negeri (pelaku: importir)."
  },
  {
    id: "b5-l6",
    soal: "Indonesia rutin mengekspor kopi, karet, kelapa sawit, dan kerajinan mebel ke berbagai negara. Di sisi lain, Indonesia mengimpor gandum dan alat medis modern dari luar negeri. Manfaat utama kegiatan ekspor bagi bangsa Indonesia adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mengurangi jumlah lapangan kerja bagi pengrajin dan petani lokal",
      "Menghentikan seluruh kegiatan jual beli di pasar tradisional dalam negeri",
      "Menambah pendapatan negara (devisa), memperluas pasar produk lokal, dan membuka lapangan kerja",
      "Membuat harga seluruh barang impor di dalam negeri menjadi gratis"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Kegiatan <strong>ekspor</strong> memberikan keuntungan besar bagi perekonomian nasional:</p>
      <ul>
        <li>Penjualan barang ke luar negeri mendatangkan <strong>devisa</strong> (pendapatan negara dari perdagangan internasional).</li>
        <li>Pasar produk Indonesia semakin luas sehingga produksi meningkat dan <strong>membuka lebih banyak lapangan kerja</strong> bagi masyarakat.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Manfaat utama ekspor = menambah devisa negara, memperluas pasar, dan membuka lapangan kerja."
  },
  {
    id: "b5-l7",
    soal: "Warga Desa Mekar mengembangkan keindahan sawah, tradisi seni, dan kuliner daerahnya menjadi Desa Wisata. Selain itu, para pemuda desa mengemas keripik khas daerah dengan kemasan rapi dan higienis lalu menjualnya melalui toko daring (online shop). Langkah warga tersebut merupakan wujud pengembangan...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Kegiatan impor produk jadi dari luar negeri",
      "Ekonomi kreatif berbasis inovasi potensi lokal dan teknologi digital",
      "Perilaku konsumtif akibat pengaruh media sosial",
      "Kegiatan pertambangan bahan mentah secara besar-besaran"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p><strong>Ekonomi kreatif</strong> mengutamakan ide, gagasan, inovasi, dan keahlian manusia untuk menambah nilai suatu potensi lokal:</p>
      <ul>
        <li>Mengembangkan <strong>desa wisata</strong>, memperbaiki kemasan kuliner khas agar tahan lama, serta memanfaatkan <strong>toko daring</strong> adalah contoh nyata ekonomi kreatif dan peluang ekonomi digital.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Potensi lokal + kreativitas/inovasi + teknologi digital = Ekonomi kreatif yang menciptakan peluang usaha baru."
  },
  {
    id: "b5-l8",
    soal: "Saat berbelanja di pasar, Ibu lebih memilih membeli buah jeruk lokal hasil panen petani daerah sekitar daripada jeruk impor yang dikirim dari benua lain. Ditinjau dari dampak kegiatan ekonomi terhadap energi dan lingkungan, keputusan Ibu tersebut sangat tepat karena...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Buah lokal tidak pernah membutuhkan air maupun tanah saat ditanam",
      "Membeli buah lokal membuat seluruh kapal dan pesawat berhenti beroperasi",
      "Pengiriman buah impor dari benua lain tidak membutuhkan bahan bakar sama sekali",
      "Jarak pengiriman produk lokal jauh lebih dekat sehingga menghemat bahan bakar fosil dan mengurangi polusi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Setiap proses distribusi barang meninggalkan <strong>jejak energi</strong>:</p>
      <ul>
        <li>Semakin jauh asal barang (seperti barang impor antarbenua), semakin banyak bahan bakar fosil (solar/avtur) yang terbakar selama pengiriman dan semakin tinggi polusi udaranya.</li>
        <li>Memilih <strong>produk lokal</strong> tidak hanya membantu kesejahteraan petani dan UMKM sekitar, tetapi juga <strong>menghemat energi pengiriman serta menjaga lingkungan</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Jarak pengiriman makin jauh → bahan bakar makin boros → polusi makin tinggi. Membeli produk lokal membantu warga sekaligus menjaga Bumi."
  },
  {
    id: "b5-l9",
    soal: "Perhatikan gambar kegiatan warga berikut! Ibu-ibu di desa tersebut mengumpulkan sampah plastik terpilah melalui bank sampah, lalu mengolahnya menjadi kerajinan tas dan pot tanaman bernilai jual. Kegiatan tersebut merupakan contoh nyata penerapan...",
    gambar: "img/ipas6-bab5-soal-ekonomi-hijau.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi warga mengolah sampah plastik terpilah dari bank sampah menjadi kerajinan tas dan pot tanaman yang ramah lingkungan.",
    opsi: [
      "Ekonomi konsumtif yang mendorong pemborosan sumber daya alam",
      "Kegiatan impor barang kerajinan dari negara tetangga",
      "Ekonomi hijau (green economy) yang menghasilkan manfaat ekonomi sekaligus mengurangi limbah",
      "Kegiatan industri berat yang menghasilkan asap polusi tinggi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p><strong>Ekonomi hijau (<em>green economy</em>)</strong> menggabungkan dua tujuan sekaligus:</p>
      <ul>
        <li><strong>Sejahtera secara ekonomi:</strong> Kerajinan tas/pot dari bank sampah mendatangkan penghasilan bagi warga.</li>
        <li><strong>Lestari secara lingkungan:</strong> Menerapkan prinsip <strong>3R</strong> (terutama <em>Recycle</em>/daur ulang) untuk mengurangi penumpukan sampah plastik.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ekonomi hijau = menghasilkan nilai ekonomi/keuntungan SEKALIGUS mengurangi sampah, polusi, atau pemborosan energi."
  },
  {
    id: "b5-l10",
    soal: "Perhatikan beberapa kegiatan usaha berikut ini:\n(1) Pertanian organik yang tidak menggunakan pestisida kimia berbahaya.\n(2) Toko sembako yang mengajak pembeli memakai tas kain sendiri untuk mengurangi plastik sekali pakai.\n(3) Pabrik tekstil yang membuang limbah pewarna cair langsung ke sungai.\n(4) Bengkel yang membakar tumpukan ban bekas di ruang terbuka.\nKegiatan usaha yang menerapkan prinsip ekonomi hijau ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (2)",
      "(1) dan (3)",
      "(2) dan (4)",
      "(3) dan (4)"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Mari kita evaluasi setiap kegiatan usaha terhadap prinsip ekonomi hijau (ramah lingkungan, minim limbah, rendah polusi):</p>
      <ul>
        <li><strong>(1) dan (2) benar:</strong> Pertanian organik menjaga kelestarian tanah/air, dan memakai tas kain menerapkan prinsip <em>Reduce</em> (mengurangi sampah plastik sekali pakai).</li>
        <li><strong>(3) dan (4) salah:</strong> Membuang limbah cair ke sungai dan membakar ban bekas justru mencemari air serta udara.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ciri ekonomi hijau: rendah polusi, minim limbah (prinsip 3R), hemat energi, dan menjaga kelestarian alam jangka panjang."
  }
],
      sas: [
  {
    id: "b5-s1",
    soal: "Perhatikan rangkaian kegiatan ekonomi pada secangkir kopi berikut:\n(1) Petani di dataran tinggi menanam dan memanen biji kopi.\n(2) Pabrik mengolah biji kopi menjadi bubuk kopi dalam kemasan siap seduh.\n(3) Agen sembako dan warung kelontong menjual kopi kemasan kepada warga.\n(4) Ayah menyeduh dan meminum kopi pada pagi hari.\nPernyataan yang paling tepat mengenai bidang usaha dan peran pelaku dalam rangkaian tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (2) termasuk kegiatan konsumsi di bidang perdagangan",
      "(2) dan (3) sama-sama berperan sebagai konsumen akhir",
      "(1) termasuk bidang agraris dan (2) bidang industri yang sama-sama berperan sebagai produsen, sedangkan (3) adalah distributor",
      "(3) termasuk bidang jasa dan (4) berperan sebagai eksportir"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Analisis peran dan bidang usaha pada setiap tahapan kegiatan ekonomi tersebut:</p>
      <ul>
        <li><strong>(1) Petani kopi:</strong> Bidang <strong>agraris</strong> (pertanian/perkebunan) dan berperan sebagai <strong>produsen</strong> karena menghasilkan biji kopi.</li>
        <li><strong>(2) Pabrik pengolahan kopi:</strong> Bidang <strong>industri</strong> dan juga berperan sebagai <strong>produsen</strong> karena mengolah bahan mentah menjadi barang jadi bernilai guna lebih tinggi.</li>
        <li><strong>(3) Agen dan warung:</strong> Bidang perdagangan yang berperan sebagai <strong>distributor</strong> (menyalurkan barang ke pembeli).</li>
        <li><strong>(4) Ayah meminum kopi:</strong> Berperan sebagai <strong>konsumen</strong> (melakukan konsumsi).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Baik penghasil bahan mentah (agraris) maupun pengolah bahan mentah menjadi barang jadi (industri) sama-sama berperan sebagai produsen."
  },
  {
    id: "b5-s2",
    soal: "Indonesia memiliki iklim tropis dan lahan subur sehingga mampu menghasilkan karet, kopi, dan kelapa sawit melampaui kebutuhan dalam negeri. Namun, Indonesia belum memproduksi sendiri beberapa jenis mesin pabrik canggih dan bahan baku gandum. Strategi perdagangan antarnegara yang paling tepat agar devisa meningkat sekaligus kebutuhan dalam negeri terpenuhi adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mengekspor karet, kopi, dan kelapa sawit ke luar negeri untuk menambah devisa, serta mengimpor mesin pabrik dan gandum yang belum diproduksi sendiri",
      "Mengimpor karet dan kopi sebanyak-banyaknya serta menghentikan seluruh kegiatan ekspor",
      "Melarang masuknya mesin pabrik dari luar negeri agar industri dalam negeri berhenti beroperasi",
      "Mengekspor seluruh bahan makanan pokok rakyat tanpa menyisakan untuk kebutuhan dalam negeri"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Perdagangan internasional (ekspor dan impor) saling melengkapi keunggulan tiap negara:</p>
      <ul>
        <li>Komoditas unggulan yang melimpah (karet, kopi, kelapa sawit) tepat untuk <strong>diekspor</strong> guna mendatangkan pendapatan negara (<strong>devisa</strong>) dan memperluas pasar.</li>
        <li>Barang/teknologi yang belum mampu diproduksi sendiri (mesin pabrik canggih dan gandum) dapat dipenuhi melalui kegiatan <strong>impor</strong> secara bijak.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Ekspor barang unggulan = menambah devisa negara; Impor barang yang belum bisa diproduksi = memenuhi kebutuhan dalam negeri."
  },
  {
    id: "b5-s3",
    soal: "Perhatikan gambar perubahan produk kerajinan berikut! Awalnya, pengrajin desa hanya menjual anyaman bambu polos dengan harga murah di pasar lokal. Kemudian, pemuda desa berinovasi memadukannya dengan motif kain tenun daerah menjadi tas modern yang rapi dan memasarkannya melalui media sosial hingga laku ke luar kota. Keberhasilan tersebut menunjukkan bahwa kunci utama ekonomi kreatif adalah...",
    gambar: "img/ipas6-bab5-sas-inovasi-anyaman.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi inovasi produk lokal dari anyaman bambu polos menjadi tas modern bermotif tenun daerah yang dipasarkan secara digital.",
    opsi: [
      "Menggunakan modal uang yang sangat besar untuk membeli seluruh bahan baku impor",
      "Menghilangkan seluruh unsur budaya daerah agar produk mirip dengan barang luar negeri",
      "Menjual bahan mentah bambu secara langsung tanpa melalui proses pengolahan",
      "Mengolah potensi lokal dengan ide kreatif, keahlian, dan teknologi digital untuk meningkatkan nilai jual"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p><strong>Ekonomi kreatif</strong> berfokus pada pemanfaatan gagasan, inovasi, dan keterampilan manusia:</p>
      <ul>
        <li>Memadukan anyaman bambu dengan motif tenun daerah menambah keunikan dan nilai guna produk lokal.</li>
        <li>Pemasaran lewat media sosial (<strong>ekonomi digital</strong>) memperluas jangkauan pembeli tanpa harus menunggu modal besar.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kunci ekonomi kreatif bukan modal raksasa, melainkan inovasi dan kreativitas yang membuat potensi lokal lebih unik serta bernilai jual tinggi."
  },
  {
    id: "b5-s4",
    soal: "Perhatikan skema perbandingan jalur distribusi dua produk makanan dengan kualitas yang sama berikut! Jika kamu ingin menjadi konsumen yang bijak dan peduli lingkungan, kesimpulan yang paling tepat berdasarkan skema tersebut adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-sas-b5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="arrow-sas-b5-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect width="600" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="23" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">PERBANDINGAN JEJAK ENERGI DISTRIBUSI BARANG</text>

  <text x="20" y="47" font-family="sans-serif" font-size="11" font-weight="bold" fill="#15803d">JALUR A (Produk Lokal)</text>
  <rect x="20" y="55" width="130" height="40" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
  <text x="85" y="79" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">UMKM Sekitar</text>
  <line x1="150" y1="75" x2="432" y2="75" stroke="#15803d" stroke-width="2.5" marker-end="url(#arrow-sas-b5-g)"/>
  <rect x="210" y="61" width="165" height="26" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1"/>
  <text x="292" y="78" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">Angkutan darat (~15 km)</text>
  <rect x="440" y="55" width="140" height="40" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
  <text x="510" y="79" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">Pembeli</text>

  <line x1="20" y1="108" x2="580" y2="108" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3"/>

  <text x="20" y="128" font-family="sans-serif" font-size="11" font-weight="bold" fill="#b91c1c">JALUR B (Produk Impor)</text>
  <rect x="20" y="136" width="118" height="38" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="79" y="159" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Pabrik Luar Negeri</text>
  <line x1="138" y1="155" x2="178" y2="155" stroke="#dc2626" stroke-width="2" marker-end="url(#arrow-sas-b5-r)"/>
  <rect x="184" y="136" width="136" height="38" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.2"/>
  <text x="252" y="152" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#991b1b">Kapal / Pesawat</text>
  <text x="252" y="166" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#7f1d1d">(~5.000 km)</text>
  <line x1="320" y1="155" x2="352" y2="155" stroke="#dc2626" stroke-width="2" marker-end="url(#arrow-sas-b5-r)"/>
  <rect x="358" y="136" width="90" height="38" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.2"/>
  <text x="403" y="159" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#991b1b">Truk Kargo</text>
  <line x1="448" y1="155" x2="478" y2="155" stroke="#dc2626" stroke-width="2" marker-end="url(#arrow-sas-b5-r)"/>
  <rect x="484" y="136" width="96" height="38" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="532" y="159" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#991b1b">Pembeli</text>
</svg>`,
    gambarCaption: "Skema perbandingan jarak dan moda transportasi pengiriman antara produk lokal (Jalur A) dan produk impor (Jalur B).",
    opsi: [
      "Jalur B lebih hemat energi karena menggunakan kapal dan pesawat berukuran besar",
      "Memilih produk Jalur A lebih bijak karena jarak pengirimannya pendek sehingga menghemat bahan bakar fosil, mengurangi polusi, dan mendukung UMKM sekitar",
      "Jalur A dan Jalur B menghasilkan jumlah polusi udara yang sama persis",
      "Produk Jalur B tidak meninggalkan jejak energi karena diproduksi di luar negeri"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Perhatikan perbedaan jarak tempuh dan moda transportasi pada skema:</p>
      <ul>
        <li><strong>Jalur B (Produk Impor):</strong> Menempuh ribuan kilometer memakai kapal/pesawat dan truk kargo sehingga membakar jauh lebih banyak bahan bakar fosil (solar/avtur) dan menghasilkan emisi polusi lebih tinggi.</li>
        <li><strong>Jalur A (Produk Lokal):</strong> Jarak distribusinya jauh lebih singkat (~15 km) sehingga <strong>hemat energi, lebih rendah polusi, sekaligus meningkatkan kesejahteraan warga/UMKM lokal</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Makin pendek rantai dan jarak pengiriman barang, makin kecil jejak energi dan polusi yang ditimbulkan."
  },
  {
    id: "b5-s5",
    soal: "Sebuah kedai minuman ramah lingkungan menerapkan tiga kebiasaan berikut:\n(1) Memberi potongan harga bagi pembeli yang membawa botol minum (tumbler) sendiri.\n(2) Memasang panel surya di atap kedai untuk memenuhi sebagian kebutuhan listrik.\n(3) Mengolah sisa ampas kopi dan bahan organik menjadi pupuk kompos bernilai jual.\nBerdasarkan prinsip ekonomi hijau dan 3R, ketiga kebiasaan tersebut secara berurutan menerapkan...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Pemborosan plastik sekali pakai, penggunaan bahan bakar fosil, dan penimbunan sampah",
      "Perilaku konsumtif, kegiatan impor energi, dan pembuangan limbah ke sungai",
      "Reduce/Reuse (kurangi wadah sekali pakai), pemanfaatan energi bersih rendah emisi, dan Recycle (daur ulang limbah menjadi produk bernilai ekonomi)",
      "Eksploitasi alam tanpa batas, peningkatan emisi karbon, dan penghapusan kegiatan usaha"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Mari kita kaitkan masing-masing kebiasaan kedai tersebut dengan prinsip <strong>ekonomi hijau dan 3R</strong>:</p>
      <ul>
        <li><strong>(1) Membawa tumbler sendiri:</strong> Menerapkan <em>Reduce</em> (mengurangi gelas plastik sekali pakai) dan <em>Reuse</em> (menggunakan ulang wadah pribadi).</li>
        <li><strong>(2) Panel surya:</strong> Memanfaatkan <strong>energi bersih ramah lingkungan</strong> untuk menekan emisi karbon.</li>
        <li><strong>(3) Mengolah ampas menjadi kompos:</strong> Menerapkan <em>Recycle</em> (mendaur ulang limbah organik menjadi barang baru yang bermanfaat dan bernilai jual).</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "3R dalam ekonomi hijau: Reduce (kurangi sampah), Reuse (pakai ulang), Recycle (daur ulang jadi produk bernilai jual) + energi bersih."
  }
],
    },

    // =====================================================================
    // BAB 6 (Hapus dari garis atas BAB 6 sampai kurung '},' jika hanya 5 bab)
    // =====================================================================
    {
      id: "bab-6",
      nomor: 6,
      judul: "Penghematan Energi dan Sumber Energi Alternatif",

     materi: [
  {
    judul: "1. Sumber Energi Tak Terbarukan (Energi Fosil)",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Hampir semua aktivitas kita sehari-hari membutuhkan <strong>energi</strong>, mulai dari menyalakan lampu, mengisi daya gawai, memasak, hingga berkendara. Hingga saat ini, sebagian besar energi dunia masih berasal dari <strong>sumber energi tak terbarukan</strong> atau <strong>energi fosil</strong>.</p>
      <p>Energi fosil terbentuk dari sisa-sisa tumbuhan dan hewan purba yang terkubur di dalam bumi selama <strong>jutaan tahun</strong>. Karena proses pembentukannya sangat lama, persediaannya terbatas dan akan habis jika terus dipakai secara boros.</p>
      <table>
        <tr>
          <th>Jenis Energi Fosil</th>
          <th>Olahan &amp; Pemanfaatan</th>
          <th>Risiko Jika Digunakan Berlebihan</th>
        </tr>
        <tr>
          <td><strong>Minyak Bumi</strong></td>
          <td>Diolah menjadi bensin, solar, dan avtur untuk kendaraan bermotor, kapal, dan pesawat.</td>
          <td>Cadangan menipis, harga bahan bakar naik, dan menimbulkan asap polusi kendaraan.</td>
        </tr>
        <tr>
          <td><strong>Batu Bara</strong></td>
          <td>Bahan bakar utama Pembangkit Listrik Tenaga Uap (PLTU) dan industri pabrik.</td>
          <td>Menghasilkan asap pekat, debu, serta gas karbon dioksida dalam jumlah besar.</td>
        </tr>
        <tr>
          <td><strong>Gas Alam</strong></td>
          <td>Diolah menjadi gas LPG untuk memasak di rumah tangga serta bahan bakar pembangkit listrik.</td>
          <td>Persediaan terbatas dan berisiko mengalami kelangkaan gas di masyarakat.</td>
        </tr>
      </table>
      <div class="formula-box">Energi Fosil (Terbatas) + Pemakaian Boros &rarr; Krisis Energi</div>
    `,
    catatan: "Ingat ciri utama energi tak terbarukan: jumlahnya terbatas dan butuh jutaan tahun untuk terbentuk kembali. Contoh utamanya selalu tiga: minyak bumi, batu bara, dan gas alam."
  },
  {
    judul: "2. Dampak Energi Fosil bagi Lingkungan dan Iklim",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 195" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b6-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect width="600" height="195" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#7f1d1d">DAMPAK PEMBAKARAN ENERGI FOSIL TERHADAP IKLIM</text>

  <rect x="16" y="42" width="124" height="94" rx="9" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="16" y="42" width="124" height="24" rx="8" fill="#dc2626"/>
  <text x="78" y="58" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">1. Energi Fosil</text>
  <text x="78" y="83" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">PLTU batu bara,</text>
  <text x="78" y="98" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">pabrik, dan asap</text>
  <text x="78" y="113" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">kendaraan BBM</text>

  <line x1="140" y1="89" x2="160" y2="89" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-b6-red)"/>

  <rect x="164" y="42" width="124" height="94" rx="9" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="164" y="42" width="124" height="24" rx="8" fill="#dc2626"/>
  <text x="226" y="58" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">2. Gas Emisi</text>
  <text x="226" y="83" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Karbon dioksida</text>
  <text x="226" y="98" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">menumpuk di</text>
  <text x="226" y="113" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">atmosfer Bumi</text>

  <line x1="288" y1="89" x2="308" y2="89" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-b6-red)"/>

  <rect x="312" y="42" width="124" height="94" rx="9" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="312" y="42" width="124" height="24" rx="8" fill="#dc2626"/>
  <text x="374" y="58" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">3. Panas Terjebak</text>
  <text x="374" y="83" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Efek rumah kaca</text>
  <text x="374" y="98" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">meningkat &rarr; suhu</text>
  <text x="374" y="113" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Bumi makin panas</text>

  <line x1="436" y1="89" x2="456" y2="89" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-b6-red)"/>

  <rect x="460" y="42" width="124" height="94" rx="9" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
  <rect x="460" y="42" width="124" height="24" rx="8" fill="#991b1b"/>
  <text x="522" y="58" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">4. Iklim Berubah</text>
  <text x="522" y="83" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">Cuaca ekstrem,</text>
  <text x="522" y="98" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">kekeringan, banjir,</text>
  <text x="522" y="113" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">&amp; es kutub cair</text>

  <rect x="48" y="152" width="504" height="28" rx="7" fill="#fecaca" stroke="#f87171" stroke-width="1"/>
  <text x="300" y="170" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#7f1d1d">Boros Listrik &amp; BBM = Lebih Banyak Bahan Bakar Fosil Dibakar = Perubahan Iklim Makin Cepat</text>
</svg>`,
    gambarCaption: "Skema proses pembakaran energi fosil yang memicu penumpukan gas rumah kaca, pemanasan global, dan perubahan iklim.",
    isi: `
      <p>Penggunaan energi fosil secara berlebihan tidak hanya membuat cadangan energi cepat habis, tetapi juga membawa dampak serius bagi kesehatan dan kelestarian Bumi:</p>
      <ul>
        <li><strong>Pencemaran Udara:</strong> Asap knalpot kendaraan dan cerobong pabrik membuat udara kotor dan dapat memicu gangguan pernapasan seperti batuk dan ISPA.</li>
        <li><strong>Pemanasan Global:</strong> Pembakaran batu bara dan minyak bumi melepaskan gas rumah kaca (seperti <strong>karbon dioksida</strong>) yang memerangkap panas matahari di atmosfer sehingga suhu Bumi meningkat.</li>
        <li><strong>Perubahan Iklim:</strong> Suhu Bumi yang terus memanas menyebabkan pola cuaca tidak menentu, musim kemarau lebih kering, hujan badai pemicu banjir, serta mencairnya es di kutub yang menaikkan permukaan air laut.</li>
        <li><strong>Kerusakan Alam:</strong> Penambangan batu bara dan minyak bumi secara terus-menerus dapat merusak bentang alam hutan, tanah, dan perairan di sekitarnya.</li>
      </ul>
    `,
    catatan: "Ingat hubungan sebab-akibat ini: meski menyalakan lampu di rumah terlihat tidak berasap, listrik rumah sebagian besar masih berasal dari PLTU batu bara yang menghasilkan asap emisi!"
  },
  {
    judul: "3. Jejak Energi dan Langkah Penghematan Energi",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Setiap aktivitas kita dari bangun pagi hingga tidur malam meninggalkan <strong>jejak energi</strong>, yaitu total energi listrik dan bahan bakar yang kita pakai sehari-hari. Dengan mencatat dan memeriksa pemakaian energi, kita bisa menemukan bagian yang boros lalu menghematnya.</p>
      <p><strong>Langkah konkret menghemat energi di rumah:</strong></p>
      <ul>
        <li>Mematikan lampu, televisi, kipas angin, atau AC segera setelah tidak digunakan.</li>
        <li>Mencabut pengisi daya (<em>charger</em>) gawai dari stopkontak jika baterai sudah penuh.</li>
        <li>Membuka jendela pada siang hari agar cahaya matahari dan udara segar masuk secara alami.</li>
        <li>Mengganti lampu pijar dengan <strong>lampu LED</strong> yang lebih terang namun jauh lebih hemat listrik.</li>
      </ul>
      <p><strong>Langkah konkret menghemat energi di sekolah dan perjalanan:</strong></p>
      <ul>
        <li>Mematikan lampu dan kipas kelas saat jam istirahat atau sebelum pulang sekolah.</li>
        <li>Menutup keran air dengan rapat setelah cuci tangan agar pompa air listrik tidak bekerja terus-menerus.</li>
        <li>Berjalan kaki atau bersepeda ke sekolah jika jaraknya dekat, atau memanfaatkan angkutan umum untuk menghemat bahan bakar.</li>
      </ul>
      <div class="formula-box">Hemat Energi = Kurangi Biaya Listrik + Cegah Krisis Energi + Kurangi Polusi Udara</div>
    `,
    catatan: "Menghemat energi bukan berarti tidak boleh memakai listrik sama sekali, melainkan memakainya secara bijak dan sesuai kebutuhan."
  },
  {
    judul: "4. Mengenal Sumber Energi Alternatif (Terbarukan)",
    gambar: "img/ipas6-bab6-energi-alternatif.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi berbagai sumber energi alternatif ramah lingkungan: panel surya, kincir angin, pembangkit listrik tenaga air, biogas, dan panas bumi.",
    isi: `
      <p>Untuk mengurangi ketergantungan pada energi fosil, manusia memanfaatkan <strong>sumber energi alternatif</strong> (disebut juga <strong>energi terbarukan</strong>). Energi alternatif adalah sumber energi pengganti bahan bakar fosil yang berasal dari alam, dapat diperbarui secara alami, dan ramah lingkungan.</p>
      <p><strong>Keunggulan sumber energi alternatif:</strong></p>
      <ul>
        <li><strong>Tidak akan habis:</strong> Tersedia melimpah di alam (seperti sinar matahari, angin, dan aliran air) atau dapat terus dihasilkan kembali.</li>
        <li><strong>Ramah lingkungan:</strong> Tidak menghasilkan asap beracun dan sangat rendah emisi gas rumah kaca.</li>
        <li><strong>Mengurangi risiko krisis energi:</strong> Dapat dimanfaatkan langsung dari potensi alam di wilayah setempat, termasuk daerah pedesaan terpencil.</li>
      </ul>
      <p>Jenis-jenis sumber energi alternatif utama meliputi <strong>energi matahari (surya)</strong>, <strong>energi angin (bayu)</strong>, <strong>energi air</strong>, <strong>energi biomassa &amp; biogas</strong>, <strong>energi panas bumi (geotermal)</strong>, serta <strong>energi gelombang laut</strong>.</p>
      <div class="formula-box">Energi Alternatif = Berasal dari Alam + Dapat Diperbarui + Ramah Lingkungan</div>
    `,
    catatan: "Istilah 'energi alternatif', 'energi terbarukan', dan 'energi bersih' sering dipakai bergantian dalam soal ujian untuk merujuk pada energi pengganti fosil."
  },
  {
    judul: "5. Pemanfaatan Energi Alternatif dari Potensi Sekitar",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Indonesia memiliki kekayaan alam yang sangat cocok untuk mengembangkan beragam energi alternatif sesuai kondisi geografis tiap daerah.</p>
      <table>
        <tr>
          <th>Sumber Energi</th>
          <th>Alat / Cara Pemanfaatan</th>
          <th>Contoh Penggunaan di Sekitar Kita</th>
        </tr>
        <tr>
          <td><strong>Matahari (Surya)</strong></td>
          <td><strong>Panel surya (PLTS)</strong> menangkap cahaya matahari dan mengubahnya menjadi listrik.</td>
          <td>Lampu penerangan jalan tenaga surya, panel surya atap rumah, kalkulator surya, dan pengering hasil panen.</td>
        </tr>
        <tr>
          <td><strong>Angin (Bayu)</strong></td>
          <td><strong>Turbin/kincir angin (PLTB)</strong> berputar tertiup angin lalu menggerakkan generator listrik.</td>
          <td>Pembangkit listrik di daerah pesisir atau perbukitan berangin kencang (seperti PLTB Sidrap di Sulawesi Selatan).</td>
        </tr>
        <tr>
          <td><strong>Air</strong></td>
          <td>Aliran sungai atau air terjun memutar turbin pada <strong>PLTA</strong> dan <strong>Mikrohidro (PLTMH)</strong>.</td>
          <td>Menerangi kota dari bendungan besar serta menerangi desa-desa di pegunungan melalui pembangkit mikrohidro.</td>
        </tr>
        <tr>
          <td><strong>Biomassa &amp; Biogas</strong></td>
          <td>Memanfaatkan kotoran ternak, sampah organik, dan tanaman (kelapa sawit/jarak) menjadi gas atau bahan bakar nabati.</td>
          <td><strong>Biogas</strong> untuk bahan bakar kompor pengganti LPG dan <strong>biodiesel</strong> sebagai campuran bahan bakar kendaraan.</td>
        </tr>
        <tr>
          <td><strong>Panas Bumi (Geotermal)</strong></td>
          <td>Uap panas dari dalam perut bumi di sekitar gunung api digunakan memutar turbin <strong>PLTP</strong>.</td>
          <td>Pembangkit listrik tenaga panas bumi di kawasan pegunungan vulkanik Indonesia (seperti Kamojang dan Dieng).</td>
        </tr>
      </table>
    `,
    catatan: "Hafalkan singkatan pembangkit listriknya: PLTS (Surya/matahari), PLTB (Bayu/angin), PLTA (Air), PLTMH (Mikrohidro/aliran air kecil), dan PLTP (Panas bumi)."
  },
  {
    judul: "6. Transisi Energi dan Mitigasi Perubahan Iklim",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-b6-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect width="600" height="190" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#14532d">UPAYA ENERGI BERSIH UNTUK MITIGASI PERUBAHAN IKLIM</text>

  <rect x="18" y="42" width="170" height="58" rx="9" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="103" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#15803d">1. Hemat Energi</text>
  <text x="103" y="77" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">Matikan listrik tak terpakai,</text>
  <text x="103" y="91" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">jalan kaki atau bersepeda</text>

  <rect x="18" y="114" width="170" height="58" rx="9" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="103" y="133" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#15803d">2. Energi Alternatif</text>
  <text x="103" y="149" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">Panel surya, angin, air,</text>
  <text x="103" y="163" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">biogas, dan panas bumi</text>

  <path d="M 188 71 L 206 71 L 206 143 L 188 143" fill="none" stroke="#15803d" stroke-width="2"/>
  <line x1="206" y1="107" x2="228" y2="107" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrow-b6-green)"/>

  <rect x="232" y="68" width="146" height="78" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="305" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d">Transisi Energi</text>
  <text x="305" y="108" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">Polusi udara &amp; gas</text>
  <text x="305" y="123" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">rumah kaca menurun</text>

  <line x1="378" y1="107" x2="404" y2="107" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrow-b6-green)"/>

  <rect x="408" y="62" width="174" height="90" rx="10" fill="#15803d"/>
  <text x="495" y="86" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">MITIGASI IKLIM</text>
  <text x="495" y="105" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#dcfce7">Pemanasan global dapat</text>
  <text x="495" y="120" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#dcfce7">dicegah, Bumi tetap sejuk</text>
  <text x="495" y="135" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#dcfce7">&amp; lestari untuk masa depan</text>
</svg>`,
    gambarCaption: "Skema peran penghematan energi dan penggunaan energi alternatif dalam menurunkan emisi untuk mitigasi perubahan iklim.",
    isi: `
      <p><strong>Mitigasi perubahan iklim</strong> adalah berbagai tindakan nyata untuk mengurangi emisi gas rumah kaca dan mencegah dampak buruk perubahan iklim. Salah satu langkah besarnya adalah <strong>transisi energi</strong>, yaitu peralihan bertahap dari energi fosil menuju energi terbarukan yang lebih bersih.</p>
      <p><strong>Contoh nyata transisi energi dan peran kita:</strong></p>
      <ul>
        <li><strong>Kendaraan ramah lingkungan:</strong> Penggunaan sepeda listrik, bus listrik, dan mobil listrik untuk mengurangi asap polusi di jalan raya.</li>
        <li><strong>Energi bersih di bangunan:</strong> Pemasangan panel surya di atap rumah, sekolah, atau lampu jalan desa.</li>
        <li><strong>Aksi nyata pelajar SD:</strong> Membuat dan menjalankan komitmen hemat energi setiap hari, mengajak keluarga bijak memakai listrik, serta menyebarkan ajakan peduli energi melalui poster atau kampanye di sekolah.</li>
      </ul>
      <div class="formula-box">Aksi Kecil Hemat Energi Setiap Hari = Kontribusi Nyata Menyelamatkan Bumi</div>
    `,
    catatan: "Dalam soal cerita tentang mitigasi perubahan iklim, pilih tindakan yang secara langsung mengurangi pemakaian bahan bakar fosil/listrik berlebih atau memanfaatkan energi bersih."
  }
],
      latihan: [
  {
    id: "b6-l1",
    soal: "Minyak bumi, batu bara, dan gas alam masih menjadi sumber energi utama di dunia saat ini, tetapi digolongkan sebagai sumber energi tak terbarukan. Alasan utama penggolongan tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Ketiganya tidak dapat menghasilkan energi listrik maupun panas yang besar",
      "Proses pembentukannya dari sisa makhluk hidup purba membutuhkan waktu jutaan tahun sehingga persediaannya terbatas",
      "Ketiganya hanya bisa ditemukan di permukaan tanah dan sangat mudah dibuat kembali di pabrik",
      "Energi fosil tidak dapat digunakan untuk bahan bakar kendaraan bermotor"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Sumber energi tak terbarukan (energi fosil) memiliki karakteristik sebagai berikut:</p>
      <ul>
        <li>Terbentuk dari sisa-sisa tumbuhan dan hewan purba yang terkubur di dalam bumi selama <strong>jutaan tahun</strong>.</li>
        <li>Karena waktu pembentukannya sangat lama, cadangannya terbatas dan akan <strong>habis</strong> (memicu krisis energi) jika terus dipakai secara boros.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Energi fosil (minyak bumi, batu bara, gas alam) bersifat tak terbarukan karena jumlahnya terbatas dan butuh jutaan tahun untuk terbentuk kembali."
  },
  {
    id: "b6-l2",
    soal: "Perhatikan tabel pasangan jenis energi fosil dan contoh pemanfaatannya dalam kehidupan sehari-hari berikut!\n(1) Minyak bumi — Diolah menjadi bensin, solar, dan avtur untuk kendaraan\n(2) Batu bara — Bahan bakar utama Pembangkit Listrik Tenaga Uap (PLTU)\n(3) Gas alam — Diolah menjadi gas LPG untuk memasak di rumah tangga\n(4) Batu bara — Diolah langsung menjadi air minum kemasan\nPasangan yang tepat ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (4)",
      "(1), (3), dan (4)",
      "(2), (3), dan (4)",
      "(1), (2), dan (3)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Cocokkan masing-masing energi fosil dengan hasil olahannya:</p>
      <ul>
        <li><strong>(1) Benar:</strong> Minyak bumi diolah menjadi bensin, solar, dan avtur untuk transportasi.</li>
        <li><strong>(2) Benar:</strong> Batu bara menjadi bahan bakar utama PLTU dan industri pabrik.</li>
        <li><strong>(3) Benar:</strong> Gas alam diolah menjadi gas LPG untuk keperluan memasak dan pembangkit listrik.</li>
        <li><strong>(4) Salah:</strong> Batu bara adalah bahan bakar padat penghasil panas/uap, bukan bahan air minum.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat 3 besar energi fosil: Minyak bumi (BBM kendaraan), Batu bara (PLTU), Gas alam (LPG memasak)."
  },
  {
    id: "b6-l3",
    soal: "Perhatikan skema rantai dampak pembakaran energi fosil secara berlebihan berikut! Proses yang tepat untuk mengisi kotak bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b6-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect width="600" height="130" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>

  <rect x="16" y="24" width="124" height="82" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="78" y="47" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Pembakaran</text>
  <text x="78" y="63" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Energi Fosil</text>
  <text x="78" y="83" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">(PLTU &amp; BBM)</text>
  <line x1="140" y1="65" x2="160" y2="65" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b6-3)"/>

  <rect x="164" y="24" width="124" height="82" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="226" y="47" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Gas Emisi</text>
  <text x="226" y="64" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Karbon dioksida</text>
  <text x="226" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">menumpuk di</text>
  <text x="226" y="94" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">atmosfer Bumi</text>
  <line x1="288" y1="65" x2="308" y2="65" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b6-3)"/>

  <rect x="312" y="24" width="124" height="82" rx="8" fill="#dc2626"/>
  <text x="374" y="72" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff">X</text>
  <line x1="436" y1="65" x2="456" y2="65" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrow-soal-b6-3)"/>

  <rect x="460" y="24" width="124" height="82" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="522" y="47" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#7f1d1d">Perubahan Iklim</text>
  <text x="522" y="64" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">Cuaca ekstrem,</text>
  <text x="522" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">kekeringan, &amp; es</text>
  <text x="522" y="94" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7f1d1d">kutub mencair</text>
</svg>`,
    gambarCaption: "Skema hubungan antara pembakaran energi fosil, gas emisi, dan perubahan iklim global.",
    opsi: [
      "Panas matahari terjebak (efek rumah kaca meningkat) sehingga terjadi pemanasan global",
      "Suhu Bumi turun drastis sehingga seluruh samudra membeku menjadi es",
      "Udara di perkotaan menjadi semakin sejuk dan bebas dari polusi",
      "Cadangan minyak bumi dan batu bara di perut Bumi bertambah dengan cepat"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Perhatikan urutan sebab-akibat pada skema dampak energi fosil:</p>
      <ul>
        <li>Gas rumah kaca seperti <strong>karbon dioksida</strong> yang menumpuk di atmosfer memerangkap panas matahari (<strong>efek rumah kaca meningkat</strong>).</li>
        <li>Akibatnya, suhu rata-rata Bumi terus meningkat (<strong>pemanasan global</strong>) yang memicu perubahan iklim, cuaca ekstrem, dan mencairnya es di kutub.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pembakaran fosil → karbon dioksida menumpuk → panas terjebak (pemanasan global) → perubahan iklim."
  },
  {
    id: "b6-l4",
    soal: "Ayah selalu menegur Reno apabila membiarkan lampu kamar dan televisi menyala saat tidak ada orang di ruangan. Reno sempat bingung mengapa boros listrik di rumah bisa ikut menyumbang polusi udara, padahal lampu di kamarnya tidak mengeluarkan asap. Penjelasan yang paling tepat untuk menjawab kebingungan Reno adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Lampu dan televisi di rumah menggunakan bensin cair sebagai bahan bakar utamanya",
      "Listrik yang mengalir di kabel rumah dapat berubah langsung menjadi asap tebal di kamar",
      "Sebagian besar listrik rumah tangga masih dihasilkan oleh PLTU batu bara yang menghasilkan asap dan gas emisi saat dibakar",
      "Membiarkan lampu menyala akan menghalangi sinar matahari masuk ke atmosfer Bumi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Meskipun alat elektronik di rumah tidak berasap, kita perlu melihat sumber pembangkit listriknya:</p>
      <ul>
        <li>Sebagian besar listrik yang kita pakai sehari-hari masih berasal dari <strong>PLTU berbahan bakar batu bara</strong>.</li>
        <li>Semakin boros kita memakai listrik, semakin banyak batu bara yang harus dibakar di pembangkit sehingga asap polusi dan gas karbon dioksida semakin tinggi.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Boros listrik di rumah = makin banyak batu bara dibakar di PLTU = polusi udara & gas rumah kaca makin meningkat."
  },
  {
    id: "b6-l5",
    soal: "Perhatikan beberapa kebiasaan penggunaan energi di rumah berikut ini:\n(1) Mengganti lampu pijar dengan lampu LED yang lebih hemat listrik.\n(2) Membuka jendela pada siang hari agar cahaya matahari dan udara segar masuk.\n(3) Membiarkan pengisi daya (charger) ponsel tetap menancap di stopkontak meski baterai sudah penuh.\n(4) Menyalakan AC dan kipas angin bersamaan padahal cuaca sedang sejuk.\nLangkah konkret menghemat energi di rumah ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1) dan (2)",
      "(1) dan (3)",
      "(2) dan (4)",
      "(3) dan (4)"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Mari kita evaluasi setiap kebiasaan untuk mengurangi jejak energi di rumah:</p>
      <ul>
        <li><strong>(1) dan (2) benar:</strong> Lampu LED jauh lebih hemat daya dibandingkan lampu pijar, dan membuka jendela di siang hari mengurangi kebutuhan lampu serta pendingin ruangan.</li>
        <li><strong>(3) dan (4) salah:</strong> Membiarkan <em>charger</em> tetap menancap dan menyalakan AC/kipas tanpa perlu merupakan pemborosan listrik.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hemat energi di rumah: pakai lampu LED, cabut charger saat penuh, manfaatkan cahaya & angin alami di siang hari."
  },
  {
    id: "b6-l6",
    soal: "Di sekolah, guru mengingatkan siswa agar selalu menutup keran air dengan rapat setelah mencuci tangan. Selain menghemat air bersih, kebiasaan tersebut ternyata juga berkaitan langsung dengan penghematan energi listrik karena...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Air keran di sekolah mengandung aliran listrik tegangan tinggi",
      "Keran yang terbuka membuat lampu di dalam ruang kelas menyala lebih terang",
      "Air yang mengalir terus-menerus dapat mematikan panel surya di atap sekolah",
      "Menutup keran mencegah air terbuang percuma sehingga pompa air listrik tidak bekerja terus-menerus"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Air yang mengalir di keran sekolah biasanya disedot dan dinaikkan ke tangki menggunakan <strong>pompa air listrik</strong>:</p>
      <ul>
        <li>Jika keran dibiarkan menetes atau terbuka, air di tangki cepat habis sehingga pompa air listrik harus menyala lebih sering dan menghabiskan lebih banyak energi listrik.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menghemat air = meringankan kerja pompa air listrik = ikut menghemat energi listrik."
  },
  {
    id: "b6-l7",
    soal: "Pemerintah dan masyarakat dunia kini gencar mengembangkan sumber energi alternatif untuk menggantikan ketergantungan pada energi fosil. Keunggulan utama sumber energi alternatif dibandingkan energi fosil adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Hanya bisa digunakan di kota-kota besar yang memiliki gedung bertingkat",
      "Berasal dari alam, dapat diperbarui secara alami sehingga tidak akan habis, serta ramah lingkungan",
      "Menghasilkan asap karbon dioksida yang lebih pekat untuk menghangatkan Bumi",
      "Terbentuk dari sisa tumbuhan purba yang terkubur selama jutaan tahun"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p><strong>Energi alternatif (energi terbarukan)</strong> memiliki tiga keunggulan utama:</p>
      <ul>
        <li><strong>Tidak akan habis:</strong> Tersedia melimpah di alam (matahari, angin, air) atau dapat terus dihasilkan kembali.</li>
        <li><strong>Ramah lingkungan:</strong> Tidak menghasilkan asap beracun dan sangat rendah emisi gas rumah kaca.</li>
        <li><strong>Mengurangi krisis energi:</strong> Dapat memanfaatkan potensi alam setempat, termasuk di pedesaan terpencil.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Energi alternatif (energi terbarukan/bersih) = berasal dari alam + dapat diperbarui + ramah lingkungan."
  },
  {
    id: "b6-l8",
    soal: "Perhatikan daftar beberapa sumber energi berikut:\n(1) Sinar matahari\n(2) Batu bara\n(3) Aliran air sungai\n(4) Panas bumi (geotermal)\n(5) Minyak bumi\nKelompok sumber energi yang termasuk energi alternatif (terbarukan) ditunjukkan oleh nomor...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (3)",
      "(2), (4), dan (5)",
      "(1), (3), dan (4)",
      "(2), (3), dan (5)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Kelompokkan sumber energi tersebut menjadi energi terbarukan dan energi fosil:</p>
      <ul>
        <li><strong>Energi alternatif (terbarukan):</strong> Sinar matahari (1), aliran air sungai (3), dan panas bumi (4).</li>
        <li><strong>Energi tak terbarukan (fosil):</strong> Batu bara (2) dan minyak bumi (5).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Coret semua opsi yang memuat batu bara (2) atau minyak bumi (5) karena keduanya adalah energi fosil."
  },
  {
    id: "b6-l9",
    soal: "Perhatikan gambar pemanfaatan energi alternatif di desa peternakan berikut! Kotoran sapi dikumpulkan ke dalam bak penampung tertutup hingga menghasilkan gas yang dialirkan melalui pipa menuju kompor dapur warga. Sumber energi alternatif yang dimanfaatkan pada gambar tersebut adalah...",
    gambar: "img/ipas6-bab6-soal-biogas.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi kandang sapi yang kotorannya dialirkan ke tabung digester tertutup untuk menghasilkan gas bahan bakar kompor rumah tangga.",
    opsi: [
      "Biogas sebagai pengganti gas LPG",
      "Panas bumi (geotermal) untuk memutar turbin",
      "Energi surya menggunakan panel surya atap",
      "Energi bayu menggunakan kincir angin raksasa"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Pengolahan kotoran ternak atau sampah organik dalam wadah tertutup menghasilkan <strong>biogas</strong> (bagian dari energi biomassa):</p>
      <ul>
        <li><strong>Biogas</strong> dapat dimanfaatkan langsung sebagai bahan bakar kompor rumah tangga <strong>pengganti gas LPG</strong> sehingga hemat biaya dan ramah lingkungan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kotoran ternak / sampah organik → bahan bakar kompor pengganti LPG = Biogas."
  },
  {
    id: "b6-l10",
    soal: "Wilayah Dieng dan Kamojang di Indonesia berada di kawasan pegunungan vulkanik yang kaya uap panas dari dalam perut bumi, sedangkan wilayah pesisir dan perbukitan Sidrap di Sulawesi Selatan memiliki embusan angin yang kencang. Jenis pembangkit listrik energi alternatif yang paling tepat dikembangkan di kedua wilayah tersebut secara berurutan adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "PLTS (Surya) dan PLTA (Air)",
      "PLTB (Bayu) dan PLTP (Panas Bumi)",
      "PLTP (Panas Bumi) dan PLTB (Bayu)",
      "PLTU (Batu Bara) dan PLTMH (Mikrohidro)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Cocokkan potensi alam tiap daerah dengan jenis pembangkit listriknya secara berurutan:</p>
      <ul>
        <li><strong>Kawasan pegunungan vulkanik (uap panas bumi):</strong> Cocok untuk <strong>PLTP (Pembangkit Listrik Tenaga Panas Bumi)</strong> seperti di Kamojang dan Dieng.</li>
        <li><strong>Wilayah pesisir/perbukitan berangin kencang:</strong> Cocok untuk <strong>PLTB (Pembangkit Listrik Tenaga Bayu/Angin)</strong> seperti di Sidrap.</li>
        <li>Opsi B terbalik urutannya, sehingga jawaban yang tepat adalah C.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hafalkan singkatannya: PLTS (Surya/matahari), PLTB (Bayu/angin), PLTA (Air), PLTMH (Mikrohidro), PLTP (Panas bumi)."
  },
  {
    id: "b6-l11",
    soal: "Perhatikan skema upaya transisi energi berikut! Tujuan akhir yang tepat untuk mengisi kotak bertanda huruf X adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-soal-b6-11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect width="600" height="135" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>

  <rect x="18" y="26" width="156" height="82" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="96" y="49" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#15803d">Langkah Nyata</text>
  <text x="96" y="67" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Hemat energi &amp; beralih</text>
  <text x="96" y="82" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">ke energi alternatif</text>
  <text x="96" y="97" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">(transisi energi)</text>
  <line x1="174" y1="67" x2="204" y2="67" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrow-soal-b6-11)"/>

  <rect x="208" y="26" width="166" height="82" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="291" y="54" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d">Dampak Langsung</text>
  <text x="291" y="73" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">Polusi udara &amp; emisi</text>
  <text x="291" y="88" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#166534">gas rumah kaca menurun</text>
  <line x1="374" y1="67" x2="404" y2="67" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrow-soal-b6-11)"/>

  <rect x="408" y="26" width="174" height="82" rx="9" fill="#15803d"/>
  <text x="495" y="75" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff">X</text>
</svg>`,
    gambarCaption: "Skema peran penghematan energi dan transisi energi bersih terhadap kondisi iklim Bumi.",
    opsi: [
      "Meningkatkan ketergantungan dunia pada bahan bakar batu bara",
      "Mitigasi perubahan iklim agar pemanasan global tercegah dan Bumi tetap lestari",
      "Mempercepat pencairan es di Kutub Utara dan Kutub Selatan",
      "Menghapus seluruh penggunaan listrik dan transportasi di kota besar"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Peralihan dari energi fosil ke energi terbarukan (<strong>transisi energi</strong>) disertai penghematan energi akan menurunkan gas rumah kaca:</p>
      <ul>
        <li>Upaya mengurangi emisi gas rumah kaca dan mencegah dampak buruk pemanasan global disebut <strong>mitigasi perubahan iklim</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Transisi energi + hemat energi → emisi gas rumah kaca turun → Mitigasi perubahan iklim."
  },
  {
    id: "b6-l12",
    soal: "Jarak rumah Dafa ke sekolah hanya sekitar 400 meter dengan jalan yang aman. Sebagai pelajar SD yang ingin ikut berkontribusi dalam mitigasi perubahan iklim dan penghematan energi, tindakan nyata yang paling tepat dilakukan Dafa adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Meminta diantar menggunakan mobil pribadi setiap hari agar tidak lelah",
      "Menyalakan semua lampu dan kipas di kelas sepanjang jam istirahat",
      "Menunggu hingga dewasa baru mulai peduli terhadap penghematan energi",
      "Berjalan kaki atau bersepeda ke sekolah serta mengajak teman-teman hemat listrik lewat poster di kelas"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Aksi kecil yang dilakukan secara rutin oleh pelajar memberikan dampak nyata bagi Bumi:</p>
      <ul>
        <li><strong>Berjalan kaki atau bersepeda</strong> untuk jarak dekat langsung mengurangi pemakaian bahan bakar minyak (BBM) dan asap kendaraan.</li>
        <li>Membuat <strong>poster ajakan hemat energi</strong> menularkan kebiasaan baik kepada teman-teman di sekolah.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Aksi mitigasi iklim untuk pelajar SD: jalan kaki/bersepeda jarak dekat, matikan listrik tak terpakai, dan kampanye hemat energi."
  }
],
      sas: [
  {
    id: "b6-s1",
    soal: "Dalam beberapa tahun terakhir, jumlah kendaraan bermotor pribadi dan aktivitas industri meningkat tajam sehingga konsumsi bensin, solar, dan gas LPG terus melonjak. Jika masyarakat tetap boros menggunakan energi fosil tersebut tanpa mencari pengganti, risiko jangka panjang yang paling mungkin terjadi adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Cadangan minyak bumi dan gas alam akan bertambah cepat karena sering ditambang",
      "Harga bahan bakar akan turun drastis karena persediaannya tidak terbatas",
      "Cadangan energi fosil menipis, harga bahan bakar naik, dan memicu krisis serta kelangkaan energi",
      "Udara di perkotaan menjadi semakin bersih karena semua bahan bakar habis terbakar"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Minyak bumi (bensin/solar) dan gas alam (LPG) adalah <strong>energi fosil tak terbarukan</strong> yang jumlahnya terbatas:</p>
      <ul>
        <li>Pemakaian yang terus meningkat secara boros akan membuat <strong>cadangan menipis</strong>.</li>
        <li>Dampak langsungnya bagi masyarakat adalah <strong>kenaikan harga bahan bakar</strong> hingga risiko <strong>kelangkaan dan krisis energi</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Energi fosil terbatas + pemakaian boros = cadangan menipis, harga naik, dan krisis energi."
  },
  {
    id: "b6-s2",
    soal: "Perhatikan ilustrasi mekanisme efek rumah kaca akibat penumpukan gas karbon dioksida di atmosfer berikut! Dampak nyata bagi kehidupan di Bumi jika lapisan gas emisi tersebut terus menebal adalah...",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-sas-b6-sun" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arrow-sas-b6-trap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect width="600" height="185" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <circle cx="58" cy="48" r="24" fill="#facc15" stroke="#eab308" stroke-width="2"/>
  <text x="58" y="52" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#854d0e">Matahari</text>

  <path d="M 110 78 Q 300 42 560 78" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round" opacity="0.55"/>
  <text x="340" y="64" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#334155">Lapisan Gas Rumah Kaca (Karbon Dioksida) Menebal</text>

  <path d="M 100 165 Q 320 132 580 165 L 580 185 L 100 185 Z" fill="#86efac" stroke="#22c55e" stroke-width="1.5"/>
  <text x="340" y="173" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#14532d">PERMUKAAN BUMI (Suhu Terus Meningkat)</text>

  <line x1="86" y1="62" x2="215" y2="145" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrow-sas-b6-sun)"/>
  <text x="148" y="128" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#b45309">Panas masuk</text>

  <line x1="235" y1="145" x2="310" y2="75" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrow-sas-b6-trap)"/>
  <line x1="315" y1="75" x2="390" y2="143" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrow-sas-b6-trap)"/>
  <text x="415" y="116" font-family="sans-serif" font-size="10" font-weight="bold" fill="#b91c1c">Panas terperangkap</text>
  <text x="415" y="130" font-family="sans-serif" font-size="10" fill="#991b1b">kembali ke Bumi</text>
</svg>`,
    gambarCaption: "Skema panas matahari yang terperangkap di atmosfer akibat menebalnya lapisan gas karbon dioksida.",
    opsi: [
      "Pola cuaca menjadi tidak menentu, terjadi kekeringan atau banjir ekstrem, serta es di kutub mencair sehingga permukaan air laut naik",
      "Seluruh wilayah tropis berubah menjadi kawasan bersalju sepanjang tahun",
      "Tumbuhan dan hewan laut tumbuh lebih cepat karena suhu air laut membeku",
      "Musim hujan dan musim kemarau menjadi sangat teratur tanpa pernah terjadi badai"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Penumpukan gas karbon dioksida memerangkap panas matahari sehingga suhu Bumi naik (<strong>pemanasan global</strong>):</p>
      <ul>
        <li>Akibatnya terjadi <strong>perubahan iklim</strong>: cuaca ekstrem, kemarau lebih kering, hujan badai pemicu banjir, serta <strong>mencairnya es di kutub</strong> yang menaikkan permukaan air laut.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Efek rumah kaca meningkat → pemanasan global → cuaca ekstrem, kekeringan, banjir, dan permukaan air laut naik."
  },
  {
    id: "b6-s3",
    soal: "Keluarga Pak Hadi mencoba memeriksa jejak energi mereka selama sebulan. Hasilnya, tagihan listrik sangat tinggi karena pada siang hari gorden ruang tamu selalu ditutup rapat sehingga lampu dan AC harus menyala terus-menerus, serta pengisi daya gawai jarang dicabut. Langkah perbaikan yang paling tepat untuk menurunkan jejak energi keluarga tersebut adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Mengganti semua jendela kaca dengan dinding beton agar panas matahari tidak masuk",
      "Menyalakan kipas angin bersamaan dengan AC agar ruangan lebih cepat dingin",
      "Mematikan listrik di seluruh rumah pada malam hari sehingga keluarga hidup dalam gelap",
      "Membuka gorden dan jendela di siang hari untuk cahaya serta udara alami, mematikan alat elektronik tak terpakai, dan mencabut charger saat penuh"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <p>Memeriksa <strong>jejak energi</strong> bertujuan menemukan pemborosan lalu memperbaikinya secara bijak:</p>
      <ul>
        <li>Membuka gorden dan jendela di siang hari memanfaatkan cahaya matahari dan udara segar secara alami tanpa listrik.</li>
        <li>Mematikan lampu/AC saat tidak dipakai serta mencabut <em>charger</em> yang sudah penuh langsung menurunkan pemakaian listrik rumah tangga.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hemat energi bukan berarti berhenti memakai listrik sama sekali, melainkan memakainya secara bijak dan memanfaatkan cahaya/udara alami."
  },
  {
    id: "b6-s4",
    soal: "Perhatikan gambar kondisi geografis sebuah desa terpencil di pegunungan berikut! Desa tersebut belum terjangkau jaringan listrik PLN, tetapi memiliki sungai berarus deras dan mendapat sinar matahari cerah sepanjang hari. Dua jenis pembangkit listrik energi alternatif yang paling tepat dibangun untuk menerangi desa tersebut adalah...",
    gambar: "img/ipas6-bab6-sas-desa-energi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi desa di pegunungan yang dialiri sungai berarus deras dengan cahaya matahari bersinar terik di atas permukiman warga.",
    opsi: [
      "PLTU (Batu Bara) dan PLTB (Bayu)",
      "PLTMH (Mikrohidro) dan PLTS (Surya)",
      "PLTP (Panas Bumi) dan PLTU (Batu Bara)",
      "PLTB (Bayu) dan pembangkit diesel berbahan bakar solar"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Sesuaikan jenis pembangkit listrik energi alternatif dengan potensi alam yang tersedia di desa tersebut:</p>
      <ul>
        <li><strong>Aliran sungai berarus deras di desa pegunungan:</strong> Sangat cocok untuk <strong>PLTMH (Pembangkit Listrik Tenaga Mikrohidro)</strong>.</li>
        <li><strong>Sinar matahari cerah sepanjang hari:</strong> Sangat cocok untuk <strong>PLTS (Pembangkit Listrik Tenaga Surya)</strong> menggunakan panel surya.</li>
        <li>PLTU batu bara dan diesel solar bukan energi alternatif, melainkan energi fosil.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Sungai kecil/pegunungan = PLTMH (Mikrohidro); Cahaya matahari = PLTS (Panel Surya)."
  },
  {
    id: "b6-s5",
    soal: "Selain dimanfaatkan untuk kebutuhan pangan, hasil tanaman seperti kelapa sawit dan buah jarak dapat diolah menjadi bahan bakar nabati bernama biodiesel sebagai campuran bahan bakar kendaraan. Keunggulan utama penggunaan biodiesel dibandingkan solar murni dari minyak bumi adalah...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Berasal dari tanaman yang dapat ditanam kembali (terbarukan) sehingga mengurangi ketergantungan pada minyak bumi dan lebih ramah lingkungan",
      "Hanya dapat diproduksi dari sisa hewan purba yang terkubur jutaan tahun di dalam laut",
      "Menghasilkan asap hitam yang jauh lebih pekat dibandingkan solar murni",
      "Membuat kendaraan bermotor tidak lagi membutuhkan perawatan mesin sama sekali"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p><strong>Biodiesel</strong> termasuk dalam kelompok energi <strong>biomassa</strong> (energi alternatif dari bahan organik/tanaman):</p>
      <ul>
        <li>Karena berasal dari tanaman (seperti kelapa sawit dan jarak) yang dapat dibudidayakan kembali, biodiesel bersifat <strong>terbarukan</strong>, mengurangi ketergantungan pada minyak bumi, serta menghasilkan emisi yang lebih bersih.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Biomassa terbagi menjadi biogas (kotoran ternak/sampah organik untuk kompor) dan biodiesel (tanaman sawit/jarak untuk bahan bakar kendaraan)."
  },
  {
    id: "b6-s6",
    soal: "Pemerintah sebuah kota besar mulai mengganti bus umum berbahan bakar solar menjadi bus listrik, serta memasang lampu penerangan jalan tenaga surya (PLTS) di sepanjang jalan protokol. Kebijakan tersebut merupakan contoh nyata pelaksanaan...",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Eksploitasi energi fosil untuk mempercepat pertumbuhan industri batu bara",
      "Pemborosan anggaran karena kendaraan listrik menghasilkan lebih banyak asap knalpot",
      "Transisi energi menuju energi bersih sebagai langkah mitigasi perubahan iklim",
      "Penghapusan seluruh sarana transportasi umum di wilayah perkotaan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C.</strong></p>
      <p>Peralihan dari bus solar ke <strong>bus listrik</strong> dan penggunaan <strong>lampu jalan tenaga surya</strong> mencerminkan dua konsep penting:</p>
      <ul>
        <li><strong>Transisi energi:</strong> Peralihan bertahap dari energi fosil (solar/PLTU) menuju energi bersih dan ramah lingkungan.</li>
        <li><strong>Mitigasi perubahan iklim:</strong> Menurunkan asap polusi dan emisi gas rumah kaca di jalan raya untuk mencegah pemanasan global.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kendaraan listrik (bus/sepeda listrik) dan panel surya di bangunan/jalan = wujud nyata transisi energi untuk mitigasi perubahan iklim."
  }
],
    },
  ]
});