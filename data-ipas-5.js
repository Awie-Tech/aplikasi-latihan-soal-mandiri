window.EXTERNAL_PACKAGES = window.EXTERNAL_PACKAGES || [];

window.EXTERNAL_PACKAGES.push({
  // ================= IDENTITAS MAPEL (EDIT SESUAI MAPEL) =================
  id: "ipas-5-ganjil",              // Ganti ID unik (huruf kecil, tanpa spasi)
  jenjang: "sd",                    // Pilih: "sd" atau "smp"
  kelas: "Kelas 5",                 // Contoh: "Kelas 6" atau "Kelas 9"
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
      judul: "Cahaya, Bunyi, dan Indra Manusia",

      // GANTI baris 'materi: [],' di bawah dengan hasil kode materi Bab 1 (akhiri dengan koma)
      materi: [
  {
    judul: "Subbab 1: Sifat-Sifat Cahaya",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <!-- Panel Kiri: Pemantulan -->
        <rect x="6" y="6" width="188" height="163" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="100" y="25" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Pemantulan Cahaya</text>
        <line x1="100" y1="42" x2="100" y2="132" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="26" y1="132" x2="174" y2="132" stroke="#334155" stroke-width="4"/>
        <line x1="42" y1="54" x2="100" y2="132" stroke="#F59E0B" stroke-width="2.5"/>
        <polygon points="75,98 65,91 72,85" fill="#F59E0B"/>
        <line x1="100" y1="132" x2="158" y2="54" stroke="#EA580C" stroke-width="2.5"/>
        <polygon points="134,86 124,92 131,98" fill="#EA580C"/>
        <text x="52" y="48" font-size="9.5" fill="#B45309" text-anchor="middle">Sinar datang</text>
        <text x="148" y="48" font-size="9.5" fill="#C2410C" text-anchor="middle">Sinar pantul</text>
        <text x="100" y="152" font-size="10" fill="#475569" text-anchor="middle">Permukaan Cermin Datar</text>

        <!-- Panel Kanan: Pembiasan -->
        <rect x="206" y="6" width="188" height="163" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="25" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Pembiasan Cahaya</text>
        <rect x="218" y="92" width="164" height="58" rx="4" fill="#DBEAFE"/>
        <line x1="218" y1="92" x2="382" y2="92" stroke="#3B82F6" stroke-width="1.5"/>
        <line x1="300" y1="40" x2="300" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="242" y1="46" x2="300" y2="92" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="300" y1="92" x2="326" y2="144" stroke="#D97706" stroke-width="2.5"/>
        <text x="242" y="84" font-size="9.5" fill="#475569">Udara</text>
        <text x="242" y="110" font-size="9.5" fill="#1D4ED8">Air</text>
        <text x="348" y="128" font-size="9" fill="#92400E" text-anchor="middle">Dibelokkan</text>
        <text x="300" y="162" font-size="9.5" fill="#475569" text-anchor="middle">Melewati 2 medium berbeda</text>
      </svg>
    `,
    gambarCaption: "Skema pemantulan cahaya pada cermin datar (kiri) dan pembiasan cahaya saat melewati udara ke air (kanan).",
    isi: `
      <p>Cahaya adalah energi berbentuk gelombang yang membuat kita bisa melihat benda di sekitar. Cahaya memiliki <strong>lima sifat utama</strong>:</p>
      <ul>
        <li><strong>Merambat lurus:</strong> Cahaya selalu bergerak lurus jika melewati satu medium yang sama. Contohnya berkas sinar senter di ruang gelap atau cahaya matahari yang masuk melalui celah jendela.</li>
        <li><strong>Menembus benda bening:</strong> Cahaya dapat melewati kaca bening dan air jernih, tetapi terhalang oleh benda gelap (seperti tembok atau kayu) sehingga membentuk <strong>bayangan</strong>.</li>
        <li><strong>Dapat dipantulkan:</strong> Cahaya akan memantul saat mengenai permukaan benda. Permukaan licin (cermin) menghasilkan <strong>pemantulan teratur</strong>, sedangkan permukaan kasar (dinding, aspal) menghasilkan <strong>pemantulan baur</strong>.</li>
        <li><strong>Dapat dibiaskan (dibelokkan):</strong> Arah rambat cahaya berbelok saat melewati dua zat yang berbeda kerapatannya (misalnya udara dan air). Contohnya pensil di dalam gelas berisi air terlihat patah dan dasar kolam tampak lebih dangkal.</li>
        <li><strong>Dapat diuraikan (dispersi):</strong> Cahaya putih matahari sebenarnya terdiri dari gabungan warna pelangi (merah, jingga, kuning, hijau, biru, nila, ungu) yang bisa terurai oleh titik-titik air hujan atau prisma kaca.</li>
      </ul>
      <div class="formula-box">Warna Pelangi: <strong>Me - Ji - Ku - Hi - Bi - Ni - U</strong></div>
    `,
    catatan: "Ingat bedanya: benda terlihat patah di air = pembiasan, kita bisa melihat wajah di kaca = pemantulan, dan bayangan terbentuk karena cahaya merambat lurus lalu terhalang benda gelap."
  },
  {
    judul: "Subbab 2: Cermin, Lensa, dan Alat Optik Sederhana",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Sifat pemantulan cahaya dimanfaatkan pada <strong>cermin</strong>. Berdasarkan bentuk permukaannya, cermin dibedakan menjadi tiga jenis:</p>
      <table>
        <tr>
          <th>Jenis Cermin</th>
          <th>Sifat Bayangan</th>
          <th>Contoh Pemanfaatan</th>
        </tr>
        <tr>
          <td><strong>Cermin Datar</strong></td>
          <td>Tegak, sama besar, maya, posisi kiri-kanan tertukar</td>
          <td>Cermin rias, kaca di kamar mandi, periskop</td>
        </tr>
        <tr>
          <td><strong>Cermin Cekung</strong></td>
          <td>Mengumpulkan cahaya; benda dekat tampak tegak dan <strong>diperbesar</strong></td>
          <td>Cermin dokter gigi, reflektor senter, lampu mobil</td>
        </tr>
        <tr>
          <td><strong>Cermin Cembung</strong></td>
          <td>Menyebarkan cahaya; selalu tegak dan <strong>diperkecil</strong> (jangkauan luas)</td>
          <td>Kaca spion kendaraan, cermin pengawas di tikungan jalan</td>
        </tr>
      </table>
      <p>Selain cermin, sifat pembiasan cahaya juga dimanfaatkan pada <strong>lensa</strong> untuk membuat berbagai <strong>alat optik</strong>:</p>
      <ul>
        <li><strong>Lup (kaca pembesar):</strong> Menggunakan lensa cembung untuk melihat benda kecil agar tampak lebih besar.</li>
        <li><strong>Kacamata:</strong> Membantu penglihatan yang terganggu menggunakan lensa cekung atau cembung.</li>
        <li><strong>Periskop:</strong> Menggunakan dua cermin datar untuk melihat benda di balik penghalang (digunakan pada kapal selam).</li>
        <li><strong>Mikroskop &amp; Teleskop:</strong> Mikroskop untuk melihat makhluk sangat kecil (mikroskopis), sedangkan teleskop/teropong untuk melihat benda yang sangat jauh seperti bintang.</li>
      </ul>
    `,
    catatan: "Trik cepat: spion selalu pakai cermin CEMBUNG agar jalanan di belakang terlihat luas meski kendaraan tampak lebih kecil."
  },
  {
    judul: "Subbab 3: Bagian Mata, Proses Melihat, dan Kesehatannya",
    gambar: "img/ipas5-bab1-bagian-mata.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi penampang anatomi mata manusia lengkap dengan label bagian kornea, iris, pupil, lensa mata, retina, dan saraf optik.",
    isi: `
      <p>Mata adalah indra penglihatan yang bekerja sama dengan cahaya. Bagian-bagian utama mata dan fungsinya:</p>
      <ul>
        <li><strong>Kornea:</strong> Selaput bening paling depan yang menerima dan meneruskan cahaya masuk ke mata.</li>
        <li><strong>Iris:</strong> Bagian berwarna pada mata yang mengatur besar kecilnya pupil sesuai terang-gelapnya cahaya.</li>
        <li><strong>Pupil:</strong> Lubang kecil di tengah iris sebagai pintu masuk cahaya (mengecil saat terang, membesar saat gelap).</li>
        <li><strong>Lensa mata:</strong> Memfokuskan cahaya agar bayangan jatuh tepat di retina.</li>
        <li><strong>Retina:</strong> Layar penangkap bayangan di bagian belakang mata yang peka terhadap cahaya.</li>
        <li><strong>Saraf optik:</strong> Meneruskan sinyal bayangan dari retina ke otak agar kita mengenali benda.</li>
      </ul>
      <div class="formula-box">Alur Melihat: Cahaya dari benda &rarr; Kornea &rarr; Pupil &rarr; Lensa Mata &rarr; Retina &rarr; Saraf Optik &rarr; Otak</div>
      <p><strong>Gangguan mata &amp; cara menjaganya:</strong></p>
      <ul>
        <li><strong>Rabun jauh (miopi):</strong> Sulit melihat benda jauh, ditolong kacamata berlensa <strong>cekung (-)</strong>.</li>
        <li><strong>Rabun dekat (hipermetropi):</strong> Sulit melihat benda dekat, ditolong kacamata berlensa <strong>cembung (+)</strong>.</li>
        <li><strong>Cara merawat mata:</strong> Membaca di tempat terang dengan jarak sekitar 30 cm, tidak membaca sambil tiduran, membatasi waktu menatap layar gawai, serta makan makanan kaya vitamin A (wortel, bayam, pepaya).</li>
      </ul>
    `,
    catatan: "Jangan tertukar antara IRIS dan PUPIL: Iris itu bagian berwarna yang mengatur, sedangkan Pupil adalah lubang hitam di tengah tempat cahaya masuk."
  },
  {
    judul: "Subbab 4: Sifat-Sifat Gelombang Bunyi",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="163" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="27" font-size="12.5" font-weight="bold" fill="#1E293B" text-anchor="middle">Perbandingan Kecepatan Rambat Bunyi</text>

        <!-- Zat Padat -->
        <text x="20" y="56" font-size="11" font-weight="bold" fill="#0F172A">Zat Padat</text>
        <text x="20" y="68" font-size="9" fill="#64748B">(besi, kayu)</text>
        <rect x="105" y="44" width="210" height="22" rx="5" fill="#10B981"/>
        <text x="323" y="59" font-size="10" font-weight="bold" fill="#047857">Paling Cepat</text>

        <!-- Zat Cair -->
        <text x="20" y="91" font-size="11" font-weight="bold" fill="#0F172A">Zat Cair</text>
        <text x="20" y="103" font-size="9" fill="#64748B">(air)</text>
        <rect x="105" y="79" width="145" height="22" rx="5" fill="#3B82F6"/>
        <text x="258" y="94" font-size="10" font-weight="bold" fill="#1D4ED8">Sedang</text>

        <!-- Zat Gas -->
        <text x="20" y="126" font-size="11" font-weight="bold" fill="#0F172A">Zat Gas</text>
        <text x="20" y="138" font-size="9" fill="#64748B">(udara)</text>
        <rect x="105" y="114" width="85" height="22" rx="5" fill="#F59E0B"/>
        <text x="198" y="129" font-size="10" font-weight="bold" fill="#B45309">Paling Lambat</text>

        <!-- Ruang Hampa -->
        <text x="20" y="159" font-size="11" font-weight="bold" fill="#991B1B">Ruang Hampa</text>
        <rect x="105" y="145" width="180" height="18" rx="4" fill="#FEE2E2" stroke="#EF4444" stroke-dasharray="4,3"/>
        <text x="195" y="158" font-size="9.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">Bunyi Tidak Dapat Merambat</text>
      </svg>
    `,
    gambarCaption: "Bunyi merambat paling cepat melalui zat padat, sedang di zat cair, paling lambat di udara, dan tidak bisa merambat di ruang hampa.",
    isi: `
      <p>Bunyi dihasilkan oleh <strong>benda yang bergetar</strong> (disebut sumber bunyi), misalnya senar gitar yang dipetik, gendang yang dipukul, atau pita suara saat kita berbicara.</p>
      <ul>
        <li><strong>Membutuhkan medium (zat perantara):</strong> Bunyi merambat ke segala arah melalui zat padat, cair, dan gas. Urutan kecepatannya dari yang paling cepat adalah <strong>zat padat &rarr; zat cair &rarr; zat gas</strong>.</li>
        <li><strong>Tidak dapat merambat di ruang hampa:</strong> Karena tidak ada udara atau zat perantara, para astronot di luar angkasa tidak bisa mendengar suara secara langsung dan harus memakai alat komunikasi radio.</li>
        <li><strong>Dapat dipantulkan:</strong> Bunyi memantul jika mengenai permukaan yang keras, rapat, dan licin (seperti dinding beton, kaca, batu, atau tebing).</li>
        <li><strong>Dapat diserap:</strong> Bunyi diserap (diredam) jika mengenai permukaan benda yang lunak dan berongga (seperti busa, karpet, kain wol, gabus, dan kapas).</li>
      </ul>
      <div class="formula-box">Urutan Kecepatan Rambat Bunyi: <strong>Padat &gt; Cair &gt; Gas</strong> (Ruang Hampa = 0)</div>
    `,
    catatan: "Beda besar cahaya dan bunyi: cahaya BISA merambat di ruang hampa (sehingga sinar matahari sampai ke Bumi), sedangkan bunyi TIDAK BISA merambat di ruang hampa."
  },
  {
    judul: "Subbab 5: Gema, Gaung, dan Pemanfaatan Bunyi Pantul",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Pemantulan bunyi menghasilkan dua peristiwa yang sering keluar di ujian, yaitu <strong>gaung (kerdam)</strong> dan <strong>gema</strong>. Perhatikan perbedaannya:</p>
      <table>
        <tr>
          <th>Pembeda</th>
          <th>Gaung (Kerdam)</th>
          <th>Gema</th>
        </tr>
        <tr>
          <td><strong>Jarak dinding pantul</strong></td>
          <td>Dekat</td>
          <td>Jauh</td>
        </tr>
        <tr>
          <td><strong>Waktu terdengar</strong></td>
          <td>Hampir bersamaan dengan bunyi asli</td>
          <td>Setelah bunyi asli selesai diucapkan</td>
        </tr>
        <tr>
          <td><strong>Dampak pada suara</strong></td>
          <td>Mengganggu kejelasan bunyi asli (terdengar bergema samar)</td>
          <td>Terdengar jelas seperti mengulang ucapan</td>
        </tr>
        <tr>
          <td><strong>Contoh tempat</strong></td>
          <td>Ruangan kosong, gedung pertemuan tanpa peredam</td>
          <td>Tebing gunung, bukit, gua yang sangat luas</td>
        </tr>
      </table>
      <p><strong>Cara mencegah gaung &amp; manfaat bunyi pantul:</strong></p>
      <ul>
        <li><strong>Mencegah gaung:</strong> Dinding bioskop dan studio musik dilapisi bahan penyerap bunyi seperti <strong>busa, karpet, atau gabus</strong> agar suara tetap jernih.</li>
        <li><strong>Manfaat bunyi pantul:</strong> Mengukur kedalaman laut menggunakan teknologi <strong>sonar</strong>, memeriksa kondisi organ/janin dengan <strong>USG</strong>, serta membantu kelelawar dan lumba-lumba mencari mangsa (<strong>ekolokasi</strong>).</li>
      </ul>
    `,
    catatan: "Ingat kata kuncinya: GAUNG = dinding dekat & mengGANGGU suara asli; GEMA = dinding jauh & terdengar JELAS sesudah suara asli."
  },
  {
    judul: "Subbab 6: Bagian Telinga, Proses Mendengar, dan Kesehatannya",
    gambar: "img/ipas5-bab1-bagian-telinga.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi penampang anatomi telinga manusia yang terbagi menjadi telinga luar, telinga tengah, dan telinga dalam beserta bagian-bagiannya.",
    isi: `
      <p>Telinga adalah indra pendengaran sekaligus pengatur keseimbangan tubuh. Telinga terbagi menjadi tiga wilayah utama:</p>
      <ul>
        <li><strong>Telinga Luar:</strong> Terdiri dari <strong>daun telinga</strong> (menangkap gelombang bunyi) dan <strong>saluran telinga</strong> (meneruskan bunyi ke dalam).</li>
        <li><strong>Telinga Tengah:</strong> Terdiri dari <strong>gendang telinga</strong> (bergetar saat menerima bunyi), <strong>tiga tulang pendengaran</strong> yaitu martil, landasan, dan sanggurdi (memperkuat dan meneruskan getaran), serta <strong>saluran Eustachius</strong> (menjaga keseimbangan tekanan udara antara telinga dan tenggorokan).</li>
        <li><strong>Telinga Dalam:</strong> Terdiri dari <strong>rumah siput/koklea</strong> (mengubah getaran menjadi sinyal saraf), <strong>saluran setengah lingkaran</strong> (alat keseimbangan tubuh), dan <strong>saraf pendengaran</strong> (meneruskan sinyal ke otak).</li>
      </ul>
      <div class="formula-box">Alur Mendengar: Bunyi &rarr; Daun Telinga &rarr; Saluran Telinga &rarr; Gendang Telinga &rarr; Tulang Pendengaran &rarr; Koklea &rarr; Saraf Pendengaran &rarr; Otak</div>
      <p><strong>Cara menjaga kesehatan telinga:</strong></p>
      <ul>
        <li>Hindari mendengarkan suara terlalu keras atau memakai <em>earphone</em> dengan volume tinggi dalam waktu lama.</li>
        <li>Jangan mengorek telinga terlalu dalam menggunakan <em>cotton bud</em> atau benda tajam karena berisiko merobek gendang telinga.</li>
        <li>Segera periksa ke dokter jika telinga terasa sakit, berdenging, atau keluar cairan.</li>
      </ul>
    `,
    catatan: "Sering ditanyakan: yang menjaga keseimbangan TUBUH adalah Saluran Setengah Lingkaran, sedangkan yang menyeimbangkan tekanan UDARA adalah Saluran Eustachius."
  }
],

      // GANTI baris 'latihan: [],' di bawah dengan hasil kode latihan Bab 1 (akhiri dengan koma)
      latihan: [
  {
    id: "b1-l1",
    soal: "Saat berenang di kolam yang airnya sangat jernih, Bima melihat dasar kolam tampak lebih dangkal daripada kedalaman sebenarnya. Peristiwa ini membuktikan bahwa cahaya memiliki sifat ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "merambat lurus",
      "dapat dipantulkan",
      "dapat dibiaskan",
      "dapat diuraikan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. dapat dibiaskan.</strong></p>
      <p>Pembiasan (pembelokan) cahaya terjadi ketika cahaya melewati dua medium yang berbeda kerapatannya, yaitu dari udara ke air atau sebaliknya.</p>
      <ul>
        <li>Akibat pembelokan arah cahaya tersebut, dasar kolam yang jernih terlihat lebih dangkal dan pensil yang dicelupkan ke gelas berisi air tampak seperti patah.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Benda terlihat patah di dalam air atau dasar kolam tampak lebih dangkal selalu menunjukkan sifat pembiasan cahaya."
  },
  {
    id: "b1-l2",
    soal: "Perhatikan skema pemantulan berkas cahaya pada dua permukaan benda berikut! Perbedaan hasil pantulan pada gambar X dan gambar Y menunjukkan bahwa ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <!-- Panel X -->
        <rect x="10" y="10" width="280" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="150" y="34" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">Gambar X</text>
        <!-- Permukaan Rata -->
        <line x1="35" y1="165" x2="265" y2="165" stroke="#334155" stroke-width="4"/>
        <!-- Sinar Datang -->
        <line x1="50" y1="75" x2="105" y2="165" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="95" y1="75" x2="150" y2="165" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="140" y1="75" x2="195" y2="165" stroke="#F59E0B" stroke-width="2.5"/>
        <!-- Sinar Pantul Teratur -->
        <line x1="105" y1="165" x2="160" y2="75" stroke="#EA580C" stroke-width="2.5"/>
        <line x1="150" y1="165" x2="205" y2="75" stroke="#EA580C" stroke-width="2.5"/>
        <line x1="195" y1="165" x2="250" y2="75" stroke="#EA580C" stroke-width="2.5"/>
        <text x="150" y="192" font-size="11" fill="#475569" text-anchor="middle">Permukaan P</text>

        <!-- Panel Y -->
        <rect x="310" y="10" width="280" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="450" y="34" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">Gambar Y</text>
        <!-- Permukaan Kasar -->
        <polyline points="335,165 360,156 385,168 415,155 445,169 475,154 505,167 535,157 565,165" fill="none" stroke="#334155" stroke-width="3.5"/>
        <!-- Sinar Datang -->
        <line x1="350" y1="75" x2="395" y2="162" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="395" y1="75" x2="445" y2="168" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="440" y1="75" x2="490" y2="160" stroke="#F59E0B" stroke-width="2.5"/>
        <!-- Sinar Pantul Baur -->
        <line x1="395" y1="162" x2="365" y2="80" stroke="#EA580C" stroke-width="2.5"/>
        <line x1="445" y1="168" x2="465" y2="72" stroke="#EA580C" stroke-width="2.5"/>
        <line x1="490" y1="160" x2="560" y2="95" stroke="#EA580C" stroke-width="2.5"/>
        <text x="450" y="192" font-size="11" fill="#475569" text-anchor="middle">Permukaan Q</text>
      </svg>
    `,
    gambarCaption: "Skema perbandingan pemantulan teratur pada permukaan licin/rata (Gambar X) dan pemantulan baur pada permukaan kasar/tidak rata (Gambar Y).",
    opsi: [
      "Gambar X adalah pemantulan teratur pada permukaan licin seperti cermin, sedangkan Gambar Y adalah pemantulan baur pada permukaan kasar",
      "Gambar X adalah pemantulan baur pada dinding beton, sedangkan Gambar Y adalah pemantulan teratur pada cermin datar",
      "Gambar X menunjukkan cahaya menembus benda bening, sedangkan Gambar Y menunjukkan cahaya dibiaskan",
      "Gambar X dan Gambar Y sama-sama menghasilkan bayangan yang sangat jelas dan tajam"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <ul>
        <li><strong>Gambar X:</strong> Permukaan P berbentuk rata dan licin (seperti cermin), sehingga sinar pantulnya sejajar dan terarah. Ini disebut <strong>pemantulan teratur</strong>.</li>
        <li><strong>Gambar Y:</strong> Permukaan Q tidak rata/kasar (seperti dinding atau aspal), sehingga sinar pantulnya menyebar ke segala arah. Ini disebut <strong>pemantulan baur</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Permukaan licin/rata menghasilkan pemantulan teratur (sejajar), sedangkan permukaan kasar menghasilkan pemantulan baur (menyebar)."
  },
  {
    id: "b1-l3",
    soal: "Setelah hujan reda dan matahari kembali bersinar, Rani melihat pelangi melengkung indah di langit. Terbentuknya warna merah, jingga, kuning, hijau, biru, nila, dan ungu pada pelangi terjadi karena cahaya putih matahari mengalami ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pemantulan baur oleh awan gelap",
      "penyerapan warna oleh udara dingin",
      "perambatan lurus menembus benda gelap",
      "penguraian (dispersi) oleh titik-titik air hujan"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. penguraian (dispersi) oleh titik-titik air hujan.</strong></p>
      <p>Cahaya putih matahari sebenarnya tersusun atas gabungan warna spektrum pelangi (Me-Ji-Ku-Hi-Bi-Ni-U). Ketika melewati titik-titik air hujan atau prisma kaca, cahaya putih tersebut terurai menjadi tujuh warna pelangi.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Penguraian cahaya putih menjadi warna-warna pelangi disebut dispersi cahaya."
  },
  {
    id: "b1-l4",
    soal: "Kaca spion pada sepeda motor dan mobil selalu menggunakan cermin cembung. Alasan pemilihan cermin cembung untuk kaca spion adalah karena sifat bayangannya ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "terbalik dan diperbesar agar kendaraan di belakang terlihat jelas",
      "tegak dan diperkecil sehingga jangkauan pandangan ke belakang lebih luas",
      "tegak dan sama besar seperti ukuran kendaraan aslinya",
      "mengumpulkan cahaya agar jalanan di belakang tampak lebih terang"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. tegak dan diperkecil sehingga jangkauan pandangan ke belakang lebih luas.</strong></p>
      <p>Cermin cembung bersifat menyebarkan cahaya dan selalu menghasilkan bayangan yang <strong>maya, tegak, dan diperkecil</strong>. Sifat ini sangat menguntungkan pengendara karena area jalan di belakang dapat terpantau lebih luas.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangan cermin: Spion = Cembung (diperkecil, jangkauan luas); Cermin dokter gigi/senter = Cekung (diperbesar/mengumpulkan cahaya)."
  },
  {
    id: "b1-l5",
    soal: "Sebuah kapal selam ingin mengamati keadaan kapal-kapal di permukaan laut tanpa harus muncul ke atas air. Alat optik yang digunakan beserta komponen utamanya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mikroskop yang menggunakan dua lensa cekung",
      "teleskop yang menggunakan satu cermin cembung",
      "periskop yang menggunakan dua cermin datar",
      "lup yang menggunakan satu lensa cembung"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. periskop yang menggunakan dua cermin datar.</strong></p>
      <p>Periskop bekerja dengan memanfaatkan sifat pemantulan cahaya pada <strong>dua buah cermin datar</strong> yang dipasang sejajar dengan kemiringan tertentu, sehingga pengamat dapat melihat benda di balik penghalang atau di atas permukaan air.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Periskop memakai 2 cermin datar untuk melihat di balik penghalang; lup memakai lensa cembung untuk memperbesar benda kecil."
  },
  {
    id: "b1-l6",
    soal: "Perhatikan gambar penampang anatomi mata manusia berikut! Bagian mata yang ditunjuk oleh huruf R berfungsi untuk ....",
    gambar: "img/ipas5-bab1-soal-anatomi-mata.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi penampang anatomi mata manusia dengan 4 panah penunjuk tanpa teks nama: P menunjuk kornea, Q menunjuk lensa mata, R menunjuk retina (lapisan belakang bola mata), dan S menunjuk saraf optik.",
    opsi: [
      "menerima dan meneruskan cahaya masuk di bagian paling depan mata",
      "menangkap bayangan benda yang telah difokuskan oleh lensa mata",
      "mengatur besar kecilnya lubang masuk cahaya saat gelap atau terang",
      "meneruskan sinyal bayangan dari bola mata menuju ke otak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. menangkap bayangan benda yang telah difokuskan oleh lensa mata.</strong></p>
      <p>Berdasarkan gambar penampang mata:</p>
      <ul>
        <li><strong>P (Kornea):</strong> Menerima dan meneruskan cahaya masuk.</li>
        <li><strong>Q (Lensa mata):</strong> Memfokuskan cahaya.</li>
        <li><strong>R (Retina):</strong> Layar penangkap bayangan di bagian belakang mata yang peka terhadap cahaya.</li>
        <li><strong>S (Saraf optik):</strong> Meneruskan sinyal bayangan ke otak.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Retina berada di dinding belakang bola mata dan berperan seperti layar penangkap bayangan."
  },
  {
    id: "b1-l7",
    soal: "Ketika Dito masuk dari halaman rumah yang terik ke dalam kamar yang gelap, lubang hitam di tengah matanya perlahan membesar agar lebih banyak cahaya yang masuk. Bagian mata yang mengatur membesar dan mengecilnya lubang tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "iris",
      "kornea",
      "retina",
      "saraf optik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. iris.</strong></p>
      <p>Lubang hitam di tengah mata tempat cahaya masuk disebut <strong>pupil</strong>. Sementara itu, bagian berwarna pada mata yang bertugas <strong>mengatur besar kecilnya pupil</strong> sesuai intensitas cahaya adalah <strong>iris</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Jangan tertukar: Pupil = lubangnya; Iris = bagian berwarna yang mengatur besar-kecilnya pupil."
  },
  {
    id: "b1-l8",
    soal: "Sinta mengeluh tulisan di papan tulis depan kelas terlihat buram saat ia duduk di bangku belakang, tetapi ia dapat membaca buku di mejanya dengan sangat jelas. Gangguan mata yang dialami Sinta beserta kacamata penolongnya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "rabun dekat (hipermetropi), ditolong lensa cembung",
      "rabun dekat (hipermetropi), ditolong lensa cekung",
      "rabun jauh (miopi), ditolong lensa cembung",
      "rabun jauh (miopi), ditolong lensa cekung"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. rabun jauh (miopi), ditolong lensa cekung.</strong></p>
      <p>Kesulitan melihat benda yang jauh (seperti papan tulis dari bangku belakang) tetapi jelas melihat benda dekat merupakan ciri <strong>rabun jauh (miopi)</strong>. Penderita miopi dibantu dengan kacamata berlensa <strong>cekung (negatif/-)</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangan: Miopi (rabun jauh) → lensa cekung (-); Hipermetropi (rabun dekat) → lensa cembung (+)."
  },
  {
    id: "b1-l9",
    soal: "Perhatikan grafik perbandingan kecepatan rambat bunyi pada tiga medium berbeda (X, Y, dan Z) berikut! Berdasarkan grafik tersebut, pasangan jenis medium X, Y, dan Z secara berurutan yang paling tepat adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="190" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="34" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">Kecepatan Rambat Bunyi pada Tiga Medium</text>

        <!-- Sumbu -->
        <line x1="95" y1="50" x2="95" y2="165" stroke="#475569" stroke-width="2"/>
        <line x1="95" y1="165" x2="545" y2="165" stroke="#475569" stroke-width="2"/>

        <!-- Medium X (Paling Cepat) -->
        <text x="48" y="76" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">Medium X</text>
        <rect x="97" y="58" width="400" height="26" rx="5" fill="#10B981"/>

        <!-- Medium Y (Sedang) -->
        <text x="48" y="114" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">Medium Y</text>
        <rect x="97" y="96" width="250" height="26" rx="5" fill="#3B82F6"/>

        <!-- Medium Z (Paling Lambat) -->
        <text x="48" y="152" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">Medium Z</text>
        <rect x="97" y="134" width="120" height="26" rx="5" fill="#F59E0B"/>

        <text x="320" y="188" font-size="11.5" fill="#475569" text-anchor="middle">Kecepatan Rambat Bunyi (semakin ke kanan semakin cepat)</text>
      </svg>
    `,
    gambarCaption: "Grafik batang perbandingan kecepatan rambat bunyi: Medium X (zat padat) paling cepat, Medium Y (zat cair) sedang, dan Medium Z (zat gas/udara) paling lambat.",
    opsi: [
      "X = besi, Y = air, Z = udara",
      "X = udara, Y = air, Z = besi",
      "X = air, Y = kayu, Z = udara",
      "X = udara, Y = besi, Z = air"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. X = besi, Y = air, Z = udara.</strong></p>
      <p>Bunyi merambat paling cepat melalui <strong>zat padat</strong> (besi/kayu), sedang melalui <strong>zat cair</strong> (air), dan paling lambat melalui <strong>zat gas</strong> (udara).</p>
      <ul>
        <li>Medium X (tercepat) = zat padat (besi).</li>
        <li>Medium Y (sedang) = zat cair (air).</li>
        <li>Medium Z (terlambat) = zat gas (udara).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Urutan kecepatan rambat bunyi dari paling cepat ke paling lambat: Padat > Cair > Gas."
  },
  {
    id: "b1-l10",
    soal: "Para astronot yang sedang bertugas di luar angkasa tidak dapat berbicara dan mendengar suara satu sama lain secara langsung, sehingga mereka harus menggunakan alat komunikasi radio. Penyebab utamanya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "suhu di luar angkasa terlalu dingin untuk gelombang bunyi",
      "helm astronot menyerap seluruh gelombang bunyi",
      "luar angkasa merupakan ruang hampa tanpa zat perantara",
      "gravitasi di luar angkasa membuat bunyi memantul menjauh"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. luar angkasa merupakan ruang hampa tanpa zat perantara.</strong></p>
      <p>Berbeda dengan cahaya yang bisa merambat di ruang hampa, <strong>bunyi membutuhkan medium (zat perantara)</strong> berupa zat padat, cair, atau gas agar dapat merambat. Di ruang hampa tidak ada udara sehingga bunyi tidak bisa merambat.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Cahaya BISA merambat di ruang hampa, sedangkan bunyi TIDAK BISA merambat di ruang hampa."
  },
  {
    id: "b1-l11",
    soal: "Dinding bagian dalam studio musik dan gedung bioskop biasanya dilapisi dengan busa tebal, karpet, atau kain wol. Tujuan pemasangan bahan-bahan tersebut adalah untuk ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "memperkuat bunyi agar terdengar sampai ke luar gedung",
      "menyerap bunyi pantul sehingga tidak terjadi gaung yang mengganggu",
      "menciptakan gema agar suara musik terdengar lebih nyaring",
      "mempercepat perambatan bunyi melalui dinding beton"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. menyerap bunyi pantul sehingga tidak terjadi gaung yang mengganggu.</strong></p>
      <p>Ruangan tertutup berdinding keras mudah menimbulkan <strong>gaung (kerdam)</strong>, yaitu bunyi pantul yang terdengar hampir bersamaan dengan bunyi asli sehingga suara menjadi tidak jelas. Bahan lunak dan berongga seperti busa, karpet, dan gabus berfungsi sebagai <strong>peredam (penyerap) bunyi</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Busa, karpet, wol, dan gabus = penyerap bunyi untuk mencegah gaung di bioskop atau studio musik."
  },
  {
    id: "b1-l12",
    soal: "Nelayan modern dan kapal peneliti kelautan sering menggunakan teknologi sonar untuk mengukur kedalaman dasar laut. Prinsip kerja teknologi sonar tersebut memanfaatkan sifat bunyi, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "penyerapan bunyi oleh air laut",
      "pembiasan bunyi di dasar laut",
      "penguraian bunyi oleh gelombang laut",
      "pemantulan bunyi (bunyi pantul)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. pemantulan bunyi (bunyi pantul).</strong></p>
      <p>Kapal memancarkan gelombang bunyi ke dasar laut, lalu mencatat waktu yang dibutuhkan hingga bunyi pantulnya kembali diterima kapal. Selain sonar, pemanfaatan bunyi pantul lainnya adalah <strong>USG</strong> di bidang kesehatan dan <strong>ekolokasi</strong> pada kelelawar serta lumba-lumba.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tiga manfaat utama bunyi pantul: mengukur kedalaman laut (sonar), pemeriksaan medis (USG), dan ekolokasi hewan."
  },
  {
    id: "b1-l13",
    soal: "Saat naik pesawat terbang atau menuju dataran tinggi, telinga kita terkadang terasa pengang akibat perubahan tekanan udara. Bagian telinga yang berperan menyeimbangkan tekanan udara antara telinga tengah dan tenggorokan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "saluran setengah lingkaran",
      "rumah siput (koklea)",
      "saluran Eustachius",
      "daun telinga"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. saluran Eustachius.</strong></p>
      <ul>
        <li><strong>Saluran Eustachius</strong> (di telinga tengah) menghubungkan rongga telinga dengan tenggorokan untuk menyeimbangkan tekanan udara.</li>
        <li><strong>Saluran setengah lingkaran</strong> (di telinga dalam) berfungsi menjaga keseimbangan tubuh, bukan tekanan udara.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Bedakan! Keseimbangan TEKANAN UDARA = Saluran Eustachius; Keseimbangan TUBUH = Saluran Setengah Lingkaran."
  },
  {
    id: "b1-l14",
    soal: "Urutan perjalanan gelombang bunyi di dalam telinga hingga akhirnya diterjemahkan oleh otak yang paling tepat adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "daun telinga → saluran telinga → gendang telinga → tulang pendengaran → koklea → saraf pendengaran → otak",
      "daun telinga → gendang telinga → saluran telinga → koklea → tulang pendengaran → saraf pendengaran → otak",
      "saluran telinga → daun telinga → tulang pendengaran → gendang telinga → koklea → saraf pendengaran → otak",
      "daun telinga → saluran telinga → tulang pendengaran → gendang telinga → saraf pendengaran → koklea → otak"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <p>Proses mendengar dimulai dari telinga luar ke telinga dalam secara berurutan:</p>
      <ul>
        <li><strong>Telinga luar:</strong> Daun telinga menangkap bunyi → masuk melalui saluran telinga.</li>
        <li><strong>Telinga tengah:</strong> Menggetarkan gendang telinga → getaran diperkuat oleh tiga tulang pendengaran (martil, landasan, sanggurdi).</li>
        <li><strong>Telinga dalam:</strong> Koklea mengubah getaran menjadi sinyal saraf → diteruskan saraf pendengaran ke otak.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hafalkan alur singkatnya: Daun → Saluran → Gendang → Tulang → Koklea → Saraf → Otak."
  },
  {
    id: "b1-l15",
    soal: "Tindakan di bawah ini yang paling tepat dilakukan untuk menjaga kesehatan indra pendengaran kita sehari-hari adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membersihkan kotoran telinga hingga sangat dalam menggunakan cotton bud setiap hari",
      "menghindari mendengarkan musik melalui earphone dengan volume terlalu keras dalam waktu lama",
      "mengorek telinga yang gatal menggunakan ujung peniti atau penjepit rambut",
      "membiarkan telinga yang terus berdenging dan keluar cairan tanpa diperiksa dokter"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. menghindari mendengarkan musik melalui earphone dengan volume terlalu keras dalam waktu lama.</strong></p>
      <p>Suara terlalu keras dapat merusak sel saraf pendengaran di koklea. Sementara itu, mengorek telinga terlalu dalam dengan cotton bud atau benda tajam sangat berbahaya karena dapat melukai atau merobek <strong>gendang telinga</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Jaga kesehatan telinga dengan membatasi volume suara keras, tidak mengorek telinga terlalu dalam, dan segera ke dokter jika ada keluhan."
  }
],

      // GANTI baris 'sas: [],' di bawah dengan hasil kode sas Bab 1 (akhiri dengan koma)
      sas: [
  {
    id: "b1-s1",
    soal: "Perhatikan gambar percobaan cahaya menggunakan tiga buah karton berlubang berikut! Saat posisi Karton 2 digeser sedikit ke atas seperti pada gambar, pengamat tidak dapat melihat cahaya senter. Percobaan tersebut membuktikan bahwa sifat cahaya adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <!-- Senter -->
        <rect x="28" y="106" width="56" height="24" rx="4" fill="#334155"/>
        <polygon points="84,106 102,98 102,138 84,130" fill="#64748B"/>
        <text x="62" y="156" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Senter</text>

        <!-- Karton 1 (lubang sejajar di y=118) -->
        <rect x="165" y="55" width="10" height="53" fill="#B45309"/>
        <rect x="165" y="128" width="10" height="52" fill="#B45309"/>
        <text x="170" y="196" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Karton 1</text>

        <!-- Karton 2 (digeser ke atas, lubang di y=78) -->
        <rect x="290" y="30" width="10" height="38" fill="#B45309"/>
        <rect x="290" y="88" width="10" height="72" fill="#B45309"/>
        <text x="295" y="196" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Karton 2</text>

        <!-- Karton 3 (lubang sejajar di y=118) -->
        <rect x="415" y="55" width="10" height="53" fill="#B45309"/>
        <rect x="415" y="128" width="10" height="52" fill="#B45309"/>
        <text x="420" y="196" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Karton 3</text>

        <!-- Berkas Sinar terhenti di Karton 2 -->
        <line x1="104" y1="118" x2="288" y2="118" stroke="#F59E0B" stroke-width="4"/>
        <polygon points="289,118 278,112 278,124" fill="#F59E0B"/>

        <!-- Pengamat (Mata) -->
        <path d="M 495 118 Q 525 94 555 118 Q 525 142 495 118 Z" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>
        <circle cx="525" cy="118" r="9" fill="#0F172A"/>
        <circle cx="528" cy="115" r="2.5" fill="#FFFFFF"/>
        <text x="525" y="156" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Pengamat</text>
      </svg>
    `,
    gambarCaption: "Skema percobaan tiga karton berlubang dengan Karton 2 digeser ke atas sehingga berkas cahaya senter terhalang dan tidak sampai ke mata pengamat.",
    opsi: [
      "dapat menembus semua jenis benda padat",
      "merambat lurus dan tidak dapat menembus benda gelap",
      "dapat dibiaskan saat melewati celah sempit",
      "dapat diuraikan menjadi beberapa warna"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. merambat lurus dan tidak dapat menembus benda gelap.</strong></p>
      <p>Cahaya senter bergerak dalam garis lurus melewati lubang Karton 1. Saat Karton 2 digeser, bagian karton yang gelap menghalangi lintasan cahaya tersebut sehingga cahaya tidak dapat berbelok ataupun menembus karton menuju pengamat.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Cahaya selalu merambat lurus pada satu medium dan akan terhalang jika mengenai benda gelap (tidak bening)."
  },
  {
    id: "b1-s2",
    soal: "Saat membaca buku di ruang kelas yang terang, mata kita tidak terasa silau oleh kertas buku, tetapi kita tetap bisa melihat tulisan dengan jelas dari berbagai sudut. Sebaliknya, jika sinar matahari mengenai cermin datar, pantulannya terasa sangat menyilaukan pada arah tertentu. Perbedaan kedua peristiwa tersebut terjadi karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kertas menyerap seluruh cahaya, sedangkan cermin membiaskan cahaya",
      "kertas mengalami pemantulan teratur, sedangkan cermin mengalami pemantulan baur",
      "cermin bersifat tembus cahaya, sedangkan kertas bersifat kedap cahaya",
      "kertas menghasilkan pemantulan baur karena permukaannya kasar, sedangkan cermin menghasilkan pemantulan teratur"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. kertas menghasilkan pemantulan baur karena permukaannya kasar, sedangkan cermin menghasilkan pemantulan teratur.</strong></p>
      <ul>
        <li><strong>Pemantulan baur</strong> pada permukaan kertas yang kasar (secara mikroskopis) menyebarkan cahaya ke segala arah sehingga tidak menyilaukan mata dan dapat dilihat dari berbagai sudut.</li>
        <li><strong>Pemantulan teratur</strong> pada permukaan cermin yang rata dan licin memantulkan berkas cahaya sejajar ke satu arah sehingga terasa menyilaukan jika mengarah ke mata.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pemantulan baur terjadi pada permukaan kasar (tidak silau, terlihat dari banyak arah), sedangkan pemantulan teratur terjadi pada permukaan licin seperti cermin."
  },
  {
    id: "b1-s3",
    soal: "Dokter gigi menggunakan alat bantu berupa cermin kecil bertangkai saat memeriksa bagian dalam gigi pasien agar permukaan gigi yang berlubang tampak lebih besar dan jelas. Jenis cermin yang digunakan pada alat tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "cermin cekung, karena benda yang diletakkan dekat akan tampak tegak dan diperbesar",
      "cermin cembung, karena dapat memperluas jangkauan pandangan di dalam mulut",
      "cermin datar, karena bayangan yang dihasilkan selalu sama besar dengan benda aslinya",
      "cermin cembung, karena mampu mengumpulkan cahaya ke satu titik fokus"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. cermin cekung, karena benda yang diletakkan dekat akan tampak tegak dan diperbesar.</strong></p>
      <p><strong>Cermin cekung</strong> bersifat mengumpulkan cahaya dan menghasilkan bayangan yang <strong>tegak serta diperbesar</strong> apabila benda berada dekat dengan permukaan cermin. Sifat inilah yang dimanfaatkan dokter gigi untuk memeriksa detail gigi pasien.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika soal menyebut 'tampak lebih besar' pada cermin (cermin dokter gigi/cermin rias pembesar), jawabannya pasti cermin CEKUNG."
  },
  {
    id: "b1-s4",
    soal: "Ketika kita melihat sebuah bunga di taman, cahaya memantul dari bunga lalu masuk ke mata hingga akhirnya kita mengenali warna dan bentuk bunga tersebut. Urutan perjalanan cahaya di dalam mata yang benar adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kornea → lensa mata → pupil → retina → saraf optik → otak",
      "pupil → kornea → lensa mata → saraf optik → retina → otak",
      "kornea → pupil → lensa mata → retina → saraf optik → otak",
      "kornea → iris → retina → lensa mata → saraf optik → otak"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. kornea → pupil → lensa mata → retina → saraf optik → otak.</strong></p>
      <p>Alur proses melihat berlangsung secara berurutan dari bagian depan ke belakang mata:</p>
      <ul>
        <li>Cahaya masuk melalui <strong>kornea</strong> → melewati lubang <strong>pupil</strong> → difokuskan oleh <strong>lensa mata</strong> → bayangan ditangkap <strong>retina</strong> → sinyal diteruskan <strong>saraf optik</strong> menuju <strong>otak</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hafalkan urutan alur melihat: Kornea → Pupil → Lensa Mata → Retina → Saraf Optik → Otak."
  },
  {
    id: "b1-s5",
    soal: "Kakek merasa kesulitan membaca tulisan berukuran kecil pada koran jika dipegang dalam jarak dekat, sehingga beliau harus menjauhkan koran tersebut agar tulisannya terlihat jelas. Gangguan penglihatan yang dialami kakek dan jenis lensa kacamata yang tepat untuk membantunya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "miopi, dibantu kacamata berlensa cekung (-)",
      "hipermetropi, dibantu kacamata berlensa cembung (+)",
      "miopi, dibantu kacamata berlensa cembung (+)",
      "hipermetropi, dibantu kacamata berlensa cekung (-)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. hipermetropi, dibantu kacamata berlensa cembung (+).</strong></p>
      <p>Kesulitan melihat benda dalam jarak dekat (seperti membaca koran dari dekat) merupakan ciri <strong>rabun dekat (hipermetropi)</strong>. Gangguan ini dapat ditolong dengan menggunakan kacamata berlensa <strong>cembung (positif/+)</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Sulit melihat dekat (menjauhkan bacaan) = Hipermetropi (rabun dekat) → ditolong lensa cembung (+)."
  },
  {
    id: "b1-s6",
    soal: "Nadia menempelkan salah satu telinganya pada ujung meja kayu, lalu temannya mengetuk ujung meja yang lain secara pelan. Ternyata, bunyi ketukan terdengar lebih keras dan lebih cepat sampai dibandingkan saat Nadia mengangkat kepalanya dan hanya mendengar melalui udara. Kesimpulan yang paling tepat dari percobaan ini adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bunyi hanya dapat merambat melalui benda padat dan tidak bisa melalui udara",
      "udara menyerap seluruh gelombang bunyi sehingga ketukan tidak terdengar",
      "kayu menghasilkan gema yang memperbanyak jumlah ketukan meja",
      "bunyi merambat lebih cepat dan lebih kuat melalui zat padat daripada zat gas"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. bunyi merambat lebih cepat dan lebih kuat melalui zat padat daripada zat gas.</strong></p>
      <p>Partikel penyusun zat padat (kayu) tersusun jauh lebih rapat dibandingkan zat gas (udara), sehingga getaran bunyi dapat merambat lebih cepat dan terdengar lebih jelas melalui meja kayu daripada melalui udara.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bunyi dapat merambat melalui zat padat, cair, dan gas, dengan kecepatan rambat paling tinggi pada zat padat."
  },
  {
    id: "b1-s7",
    soal: "Saat berkemah di lembah yang dikelilingi tebing gunung tinggi, Raka berteriak 'Halo!' dan beberapa saat kemudian terdengar suara 'Halo!' yang jelas seolah mengulang ucapannya. Peristiwa bunyi pantul yang dialami Raka adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gema, karena jarak dinding pantul jauh sehingga bunyi pantul terdengar jelas setelah bunyi asli selesai",
      "gaung, karena jarak dinding pantul jauh sehingga bunyi pantul mengganggu bunyi asli",
      "gema, karena dinding tebing menyerap sebagian besar gelombang bunyi",
      "gaung, karena bunyi pantul datang hampir bersamaan dengan bunyi asli"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. gema, karena jarak dinding pantul jauh sehingga bunyi pantul terdengar jelas setelah bunyi asli selesai.</strong></p>
      <ul>
        <li><strong>Gema</strong> terjadi di tempat luas dengan dinding pantul yang jauh (tebing, bukit, gua luas) sehingga bunyi pantul datang sesudah bunyi asli selesai dan terdengar jelas.</li>
        <li><strong>Gaung</strong> terjadi di ruangan sempit/dekat sehingga mengganggu kejelasan suara asli.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Tebing/gunung + terdengar jelas mengulang ucapan = GEMA. Ruangan kosong + suara samar/mengganggu = GAUNG."
  },
  {
    id: "b1-s8",
    soal: "Perhatikan gambar penampang anatomi telinga manusia berikut! Bagian telinga yang ditunjuk oleh huruf R berfungsi untuk ....",
    gambar: "img/ipas5-bab1-sas-anatomi-telinga.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi penampang anatomi telinga manusia dengan 4 penanda huruf tanpa teks nama: P menunjuk gendang telinga, Q menunjuk tiga tulang pendengaran, R menunjuk rumah siput (koklea), dan S menunjuk saluran setengah lingkaran.",
    opsi: [
      "menangkap gelombang bunyi dari luar dan mengarahkannya ke saluran telinga",
      "menyeimbangkan tekanan udara antara rongga telinga tengah dan tenggorokan",
      "mengubah getaran bunyi menjadi sinyal saraf untuk diteruskan ke otak",
      "mengatur keseimbangan posisi tubuh saat kita berdiri atau berjalan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. mengubah getaran bunyi menjadi sinyal saraf untuk diteruskan ke otak.</strong></p>
      <p>Berdasarkan gambar penampang anatomi telinga:</p>
      <ul>
        <li><strong>P (Gendang telinga):</strong> Bergetar saat menerima gelombang bunyi.</li>
        <li><strong>Q (Tiga tulang pendengaran):</strong> Memperkuat dan meneruskan getaran.</li>
        <li><strong>R (Rumah siput/koklea):</strong> Mengubah getaran bunyi menjadi impuls/sinyal saraf pendengaran.</li>
        <li><strong>S (Saluran setengah lingkaran):</strong> Alat keseimbangan tubuh.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Rumah siput (koklea) berada di telinga dalam dan bertugas mengubah getaran bunyi menjadi sinyal saraf."
  },
  {
    id: "b1-s9",
    soal: "Bagas memiliki kebiasaan bermain petasan berdaya ledak tinggi di dekat telinganya tanpa penutup telinga. Kebiasaan tersebut sangat berbahaya bagi kesehatan indra pendengaran karena getaran suara yang terlalu keras dapat secara langsung ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengubah bentuk daun telinga sehingga tidak bisa menangkap bunyi",
      "merobek gendang telinga dan merusak sel saraf pendengaran di koklea",
      "menyumbat saluran Eustachius sehingga tulang pendengaran menghilang",
      "membuat kotoran telinga mengeras menjadi batu dalam sekejap"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. merobek gendang telinga dan merusak sel saraf pendengaran di koklea.</strong></p>
      <p>Ledakan petasan menghasilkan tekanan gelombang bunyi yang sangat kuat. Jika terdengar dari jarak dekat, getaran yang terlalu keras dapat melukai hingga merobek <strong>gendang telinga</strong> serta merusak sel saraf sensitif di dalam <strong>koklea</strong>, yang berisiko menyebabkan gangguan pendengaran.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hindari sumber suara terlalu keras (petasan, mesin bising, earphone volume tinggi) agar gendang telinga dan saraf pendengaran tetap sehat."
  }
],
    },

    // =====================================================================
    // BAB 2
    // =====================================================================
    {
      id: "bab-2",
      nomor: 2,
      judul: "Harmoni dalam Ekosistem",

      materi: [
  {
    judul: "Subbab 1: Komponen dan Jenis-Jenis Ekosistem",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Ekosistem</strong> adalah hubungan timbal balik antara makhluk hidup dengan lingkungan tempat tinggalnya. Ekosistem tersusun dari dua komponen utama:</p>
      <table>
        <tr>
          <th>Komponen</th>
          <th>Pengertian</th>
          <th>Contoh</th>
        </tr>
        <tr>
          <td><strong>Biotik</strong></td>
          <td>Semua benda hidup di dalam ekosistem</td>
          <td>Tumbuhan, hewan, manusia, jamur, dan bakteri</td>
        </tr>
        <tr>
          <td><strong>Abiotik</strong></td>
          <td>Semua benda tak hidup yang mendukung kehidupan</td>
          <td>Cahaya matahari, air, tanah, udara, suhu, dan batuan</td>
        </tr>
      </table>
      <p>Di dalam ekosistem, makhluk hidup membentuk beberapa tingkatan satuan:</p>
      <ul>
        <li><strong>Individu:</strong> Satu makhluk hidup tunggal (contoh: seekor katak).</li>
        <li><strong>Populasi:</strong> Kumpulan individu sejenis yang hidup di tempat dan waktu yang sama (contoh: sekumpulan katak di sawah).</li>
        <li><strong>Komunitas:</strong> Kumpulan beberapa populasi berbeda yang saling berinteraksi di satu wilayah (contoh: populasi padi, katak, tikus, dan ular di sawah).</li>
      </ul>
      <div class="formula-box">Urutan Satuan Ekosistem: <strong>Individu &rarr; Populasi &rarr; Komunitas &rarr; Ekosistem</strong></div>
      <p>Berdasarkan proses terbentuknya, ekosistem dibagi menjadi dua jenis:</p>
      <ul>
        <li><strong>Ekosistem Alami:</strong> Terbentuk secara alami tanpa campur tangan manusia. Terdiri dari ekosistem darat (hutan hujan, padang rumput, gurun) dan ekosistem perairan (sungai, danau, laut, terumbu karang).</li>
        <li><strong>Ekosistem Buatan:</strong> Sengaja dibuat oleh manusia untuk tujuan tertentu, seperti sawah, kolam ikan, kebun, waduk, dan akuarium.</li>
      </ul>
    `,
    catatan: "Ingat awalan hurufnya: Bio = hidup (Biotik = makhluk hidup), sedangkan A-biotik = tidak hidup (Air, Angin/udara, cahaya, tanah)."
  },
  {
    judul: "Subbab 2: Hubungan Antarkomponen dan Interaksi Makhluk Hidup",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Komponen biotik dan abiotik saling bergantung satu sama lain. Misalnya, tumbuhan (biotik) membutuhkan <strong>cahaya matahari, air, dan tanah</strong> (abiotik) untuk fotosintesis. Sebaliknya, cacing tanah (biotik) membantu menggemburkan dan menyuburkan tanah (abiotik).</p>
      <p>Selain itu, sesama makhluk hidup juga menjalin interaksi yang khas. Hubungan erat antara dua makhluk hidup berbeda jenis disebut <strong>simbiosis</strong>:</p>
      <table>
        <tr>
          <th>Jenis Simbiosis</th>
          <th>Hubungan yang Terjadi</th>
          <th>Contoh Nyata</th>
        </tr>
        <tr>
          <td><strong>Mutualisme</strong></td>
          <td>Saling menguntungkan (+ / +)</td>
          <td>Lebah dan bunga; burung jalak dan kerbau</td>
        </tr>
        <tr>
          <td><strong>Komensalisme</strong></td>
          <td>Satu untung, satu tidak untung dan tidak rugi (+ / 0)</td>
          <td>Ikan remora dan hiu; tanaman anggrek dan pohon inang</td>
        </tr>
        <tr>
          <td><strong>Parasitisme</strong></td>
          <td>Satu untung, satu dirugikan (+ / &minus;)</td>
          <td>Benalu di pohon mangga; kutu di rambut; nyamuk dan manusia</td>
        </tr>
      </table>
      <p>Selain simbiosis, terdapat dua bentuk interaksi penting lainnya:</p>
      <ul>
        <li><strong>Predasi:</strong> Hubungan antara pemangsa (predator) dan mangsa untuk mendapatkan makanan, contohnya harimau memangsa rusa atau ular memangsa tikus.</li>
        <li><strong>Kompetisi:</strong> Persaingan antarmakhluk hidup untuk memperebutkan sumber daya yang sama (makanan, air, atau wilayah), contohnya singa dan hyena memperebutkan mangsa di padang rumput.</li>
      </ul>
    `,
    catatan: "Sering jadi jebakan: Anggrek menempel di pohon hanya untuk menumpang mendapat cahaya (Komensalisme), sedangkan Benalu atau Tali Putri menyerap sari makanan pohon sehingga merugikan (Parasitisme)."
  },
  {
    judul: "Subbab 3: Rantai Makanan dan Peran Makhluk Hidup",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="163" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="25" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Contoh Rantai Makanan di Ekosistem Sawah</text>

        <!-- Kotak 1: Padi -->
        <rect x="14" y="40" width="72" height="46" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>
        <text x="50" y="59" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">Padi</text>
        <text x="50" y="75" font-size="9" fill="#15803D" text-anchor="middle">Produsen</text>

        <!-- Panah 1 -->
        <line x1="88" y1="63" x2="104" y2="63" stroke="#475569" stroke-width="2"/>
        <polygon points="110,63 102,58 102,68" fill="#475569"/>

        <!-- Kotak 2: Tikus -->
        <rect x="112" y="40" width="72" height="46" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.5"/>
        <text x="148" y="59" font-size="11" font-weight="bold" fill="#854D0E" text-anchor="middle">Tikus</text>
        <text x="148" y="75" font-size="9" fill="#A16207" text-anchor="middle">Konsumen I</text>

        <!-- Panah 2 -->
        <line x1="186" y1="63" x2="202" y2="63" stroke="#475569" stroke-width="2"/>
        <polygon points="208,63 200,58 200,68" fill="#475569"/>

        <!-- Kotak 3: Ular -->
        <rect x="210" y="40" width="72" height="46" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.5"/>
        <text x="246" y="59" font-size="11" font-weight="bold" fill="#9A3412" text-anchor="middle">Ular</text>
        <text x="246" y="75" font-size="9" fill="#C2410C" text-anchor="middle">Konsumen II</text>

        <!-- Panah 3 -->
        <line x1="284" y1="63" x2="300" y2="63" stroke="#475569" stroke-width="2"/>
        <polygon points="306,63 298,58 298,68" fill="#475569"/>

        <!-- Kotak 4: Elang -->
        <rect x="308" y="40" width="76" height="46" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
        <text x="346" y="59" font-size="11" font-weight="bold" fill="#991B1B" text-anchor="middle">Elang</text>
        <text x="346" y="75" font-size="9" fill="#B91C1C" text-anchor="middle">Konsumen III</text>

        <!-- Jalur ke Pengurai -->
        <polyline points="346,86 346,134 276,134" fill="none" stroke="#64748B" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polygon points="269,134 277,129 277,139" fill="#64748B"/>
        <text x="346" y="150" font-size="8.5" fill="#64748B" text-anchor="middle">Mati &amp; membusuk</text>

        <!-- Kotak Pengurai -->
        <rect x="132" y="113" width="136" height="42" rx="8" fill="#F3E8FF" stroke="#9333EA" stroke-width="1.5"/>
        <text x="200" y="131" font-size="10.5" font-weight="bold" fill="#6B21A8" text-anchor="middle">Pengurai (Dekomposer)</text>
        <text x="200" y="146" font-size="9" fill="#7E22CE" text-anchor="middle">Jamur &amp; Bakteri</text>

        <!-- Jalur Kembali ke Produsen -->
        <polyline points="132,134 50,134 50,94" fill="none" stroke="#16A34A" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polygon points="50,87 45,95 55,95" fill="#16A34A"/>
        <text x="86" y="150" font-size="8.5" fill="#15803D" text-anchor="middle">Zat hara tanah</text>
      </svg>
    `,
    gambarCaption: "Alur perpindahan energi pada rantai makanan di sawah dari produsen hingga kembali ke tanah melalui pengurai.",
    isi: `
      <p><strong>Rantai makanan</strong> adalah peristiwa makan dan dimakan antarmakhluk hidup dengan urutan tertentu. Dalam rantai makanan, setiap makhluk hidup memiliki peran masing-masing:</p>
      <ul>
        <li><strong>Produsen:</strong> Makhluk hidup yang dapat membuat makanannya sendiri melalui fotosintesis dengan bantuan cahaya matahari (contoh: padi, rumput, fitoplankton).</li>
        <li><strong>Konsumen Tingkat I:</strong> Hewan pemakan tumbuhan (herbivora) atau omnivora yang langsung memakan produsen (contoh: tikus, belalang, ulat, kelinci).</li>
        <li><strong>Konsumen Tingkat II:</strong> Hewan pemakan daging (karnivora) atau omnivora yang memakan konsumen tingkat I (contoh: ular, katak, ayam).</li>
        <li><strong>Konsumen Tingkat III (Puncak):</strong> Hewan karnivora yang memakan konsumen tingkat II dan biasanya tidak dimangsa hewan lain (contoh: elang, harimau, hiu).</li>
        <li><strong>Pengurai (Dekomposer):</strong> Makhluk hidup yang menguraikan sisa-sisa tubuh makhluk hidup yang mati menjadi zat hara (nutrisi) penyubur tanah bagi tumbuhan (contoh: jamur, bakteri, cacing tanah).</li>
      </ul>
      <div class="formula-box">Arah Tanda Panah (&rarr;) artinya <strong>"dimakan oleh"</strong> sekaligus menunjukkan arah berpindahnya energi.</div>
    `,
    catatan: "Hati-hati membaca panah! Padi → Tikus berarti Padi DIMAKAN OLEH Tikus (energi berpindah dari padi ke tubuh tikus), bukan sebaliknya."
  },
  {
    judul: "Subbab 4: Jaring-Jaring Makanan dan Piramida Makanan",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 188" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="176" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="25" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Piramida Makanan &amp; Transfer Energi</text>

        <!-- Tingkat 4: Puncak -->
        <polygon points="122,36 96,68 148,68" fill="#EF4444"/>
        <text x="122" y="62" font-size="9" font-weight="bold" fill="#FFFFFF" text-anchor="middle">K-III</text>
        <line x1="138" y1="54" x2="232" y2="54" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="238" y="57" font-size="9.5" font-weight="bold" fill="#991B1B">Konsumen III (Elang)</text>

        <!-- Tingkat 3: Konsumen II -->
        <polygon points="94,70 150,70 176,101 68,101" fill="#F97316"/>
        <text x="122" y="90" font-size="9.5" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Konsumen II</text>
        <line x1="166" y1="86" x2="232" y2="86" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="238" y="89" font-size="9.5" font-weight="bold" fill="#9A3412">Karnivora (Ular, Katak)</text>

        <!-- Tingkat 2: Konsumen I -->
        <polygon points="66,103 178,103 204,134 40,134" fill="#EAB308"/>
        <text x="122" y="123" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Konsumen I</text>
        <line x1="194" y1="119" x2="232" y2="119" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="238" y="122" font-size="9.5" font-weight="bold" fill="#854D0E">Herbivora (Tikus, Belalang)</text>

        <!-- Tingkat 1: Produsen -->
        <polygon points="38,136 206,136 230,166 14,166" fill="#16A34A"/>
        <text x="122" y="155" font-size="10.5" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Produsen (Tumbuhan)</text>
        <line x1="220" y1="152" x2="232" y2="152" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="238" y="155" font-size="9.5" font-weight="bold" fill="#166534">Energi &amp; Jumlah Terbesar</text>

        <!-- Keterangan bawah -->
        <text x="200" y="177" font-size="9" fill="#475569" text-anchor="middle">Semakin ke atas, jumlah populasi dan energi yang berpindah semakin sedikit</text>
      </svg>
    `,
    gambarCaption: "Piramida makanan menggambarkan bahwa produsen memiliki jumlah dan energi paling besar di dasar, lalu terus mengecil ke puncak.",
    isi: `
      <p>Di alam nyata, satu hewan tidak hanya memakan satu jenis makanan. Misalnya, elang bisa memakan ular, tikus, sekaligus ayam. Gabungan dari beberapa rantai makanan yang saling berhubungan dalam satu ekosistem disebut <strong>jaring-jaring makanan</strong>.</p>
      <ul>
        <li>Semakin kompleks jaring-jaring makanan di suatu ekosistem, semakin kuat ekosistem tersebut bertahan karena hewan punya alternatif makanan lain.</li>
      </ul>
      <p>Untuk menggambarkan perbandingan jumlah makhluk hidup dan perpindahan energi di tiap tingkatan, digunakan <strong>piramida makanan</strong>:</p>
      <ul>
        <li><strong>Bagian Dasar (Paling Lebar):</strong> Ditempati oleh <strong>produsen</strong> karena jumlahnya harus paling banyak dan menyimpan energi paling besar dari matahari.</li>
        <li><strong>Transfer Energi:</strong> Saat konsumen memakan produsen, tidak semua energi berpindah. Sebagian besar energi dipakai makhluk hidup untuk bergerak, tumbuh, dan dilepaskan sebagai panas tubuh.</li>
        <li><strong>Bagian Puncak (Paling Sempit):</strong> Ditempati <strong>konsumen puncak</strong> karena jumlah energinya paling sedikit sehingga jumlah individunya juga paling sedikit agar ekosistem tetap seimbang.</li>
      </ul>
      <div class="formula-box">Prinsip Piramida: <strong>Produsen terbanyak &rarr; Konsumen puncak tersedikit</strong></div>
    `,
    catatan: "Jika ditanya di soal: 'Siapa yang menerima energi paling besar?' jawabannya PRODUSEN. 'Siapa yang menerima energi paling sedikit?' jawabannya KONSUMEN PUNCAK."
  },
  {
    judul: "Subbab 5: Keseimbangan Ekosistem dan Upaya Pelestariannya",
    gambar: "img/ipas5-bab2-keseimbangan-ekosistem.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan ekosistem yang seimbang dan lestari (hutan hijau, sungai jernih) dengan ekosistem yang rusak akibat pencemaran dan penebangan liar.",
    isi: `
      <p>Ekosistem dikatakan <strong>seimbang</strong> jika jumlah setiap komponen biotik dan abiotik berada pada porsi yang sesuai. Jika salah satu populasi meningkat tajam atau punah, seluruh rantai makanan akan terganggu.</p>
      <p><strong>Contoh dampak gangguan (rantai makanan: Padi &rarr; Tikus &rarr; Ular &rarr; Elang):</strong></p>
      <ul>
        <li>Jika <strong>ular diburu habis</strong> oleh manusia, maka jumlah <strong>tikus meningkat drastis</strong> (tidak ada pemangsa), akibatnya <strong>panen padi rusak/menurun</strong>, dan populasi <strong>elang ikut menurun</strong> karena kekurangan makanan.</li>
        <li>Jika terjadi <strong>kekeringan panjang</strong> (gangguan abiotik), tumbuhan akan layu sehingga seluruh konsumen di atasnya kekurangan sumber makanan.</li>
      </ul>
      <p><strong>Penyebab terganggunya keseimbangan ekosistem:</strong></p>
      <ul>
        <li><strong>Faktor Alam:</strong> Gunung meletus, gempa bumi, tsunami, banjir bandang, dan kemarau panjang.</li>
        <li><strong>Aktivitas Manusia:</strong> Penebangan hutan secara liar (deforestasi), pembakaran hutan, perburuan hewan langka, pembuangan sampah/limbah pabrik ke sungai, dan penggunaan pestisida kimia berlebihan.</li>
      </ul>
      <p><strong>Upaya menjaga keseimbangan ekosistem:</strong></p>
      <ul>
        <li>Melakukan penanaman kembali hutan yang gundul (<strong>reboisasi</strong>) dan sistem tebang pilih.</li>
        <li>Tidak membuang sampah atau limbah ke sungai serta menerapkan prinsip <strong>3R</strong> (<em>Reduce, Reuse, Recycle</em>).</li>
        <li>Menghentikan perburuan liar dan melindungi satwa langka di cagar alam atau suaka margasatwa.</li>
        <li>Menggunakan pupuk kompos dan musuh alami (seperti burung hantu untuk membasmi tikus sawah) agar ramah lingkungan.</li>
      </ul>
    `,
    catatan: "Trik menjawab soal dampak populasi: selalu tuliskan dulu rantai makanannya, lalu cek siapa yang jadi pemangsa (kanan) dan siapa yang dimakan (kiri) dari hewan yang berubah jumlahnya."
  }
],
      latihan: [
  {
    id: "b2-l1",
    soal: "Saat mengamati kolam di belakang sekolah, siswa kelas V menemukan ikan mas, tanaman teratai, air, cahaya matahari, batu kerikil, dan katak. Kelompok yang seluruhnya merupakan komponen abiotik pada kolam tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "ikan mas, tanaman teratai, dan katak",
      "air, cahaya matahari, dan batu kerikil",
      "air, tanaman teratai, dan batu kerikil",
      "cahaya matahari, katak, dan ikan mas"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. air, cahaya matahari, dan batu kerikil.</strong></p>
      <p>Komponen ekosistem terbagi menjadi dua:</p>
      <ul>
        <li><strong>Abiotik (benda tak hidup):</strong> air, cahaya matahari, tanah, udara, suhu, dan batu kerikil.</li>
        <li><strong>Biotik (makhluk hidup):</strong> ikan mas, tanaman teratai, dan katak.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Bio = hidup (Biotik = makhluk hidup), sedangkan A-biotik = tak hidup (air, cahaya, tanah, batu, udara)."
  },
  {
    id: "b2-l2",
    soal: "Di sebuah ekosistem sawah terdapat seekor belalang, sekumpulan tanaman padi, serta gabungan populasi padi, katak, tikus, dan ular yang saling berinteraksi. Urutan satuan ekosistem dari yang paling kecil hingga paling luas adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "populasi → individu → komunitas → ekosistem",
      "komunitas → populasi → individu → ekosistem",
      "individu → komunitas → populasi → ekosistem",
      "individu → populasi → komunitas → ekosistem"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. individu → populasi → komunitas → ekosistem.</strong></p>
      <ul>
        <li><strong>Individu:</strong> Satu makhluk hidup tunggal (seekor belalang).</li>
        <li><strong>Populasi:</strong> Kumpulan individu sejenis (sekumpulan tanaman padi).</li>
        <li><strong>Komunitas:</strong> Kumpulan beberapa populasi berbeda yang hidup bersama di satu wilayah.</li>
        <li><strong>Ekosistem:</strong> Hubungan timbal balik antara komunitas (biotik) dengan lingkungan tak hidupnya (abiotik).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hafalkan urutannya dari terkecil: Individu (1 ekor) → Populasi (sejenis) → Komunitas (berbagai jenis) → Ekosistem."
  },
  {
    id: "b2-l3",
    soal: "Seekor burung jalak sering hinggap di punggung kerbau untuk memakan kutu yang menempel di kulit kerbau. Interaksi antara burung jalak dan kerbau tersebut termasuk jenis simbiosis ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mutualisme, karena burung jalak mendapat makanan dan kerbau terbebas dari kutu",
      "komensalisme, karena hanya burung jalak yang diuntungkan sedangkan kerbau tidak terpengaruh",
      "parasitisme, karena burung jalak merugikan kerbau dengan mematuk kulitnya",
      "kompetisi, karena keduanya memperebutkan sumber makanan yang sama"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. mutualisme, karena burung jalak mendapat makanan dan kerbau terbebas dari kutu.</strong></p>
      <p><strong>Simbiosis mutualisme</strong> adalah hubungan erat antara dua makhluk hidup berbeda jenis yang saling menguntungkan (+ / +). Burung jalak kenyang memakan kutu, sedangkan kerbau merasa nyaman karena tubuhnya bersih dari kutu.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Mutualisme (+ / +) saling menguntungkan; Komensalisme (+ / 0) satu untung satu tidak rugi; Parasitisme (+ / −) satu untung satu rugi."
  },
  {
    id: "b2-l4",
    soal: "Perhatikan ilustrasi interaksi antara tumbuhan X yang menempel pada batang pohon mangga berikut! Tumbuhan X menyerap sari-sari makanan dari pohon mangga sehingga lama-kelamaan ranting pohon mangga menjadi layu. Jenis interaksi yang ditunjukkan gambar tersebut adalah ....",
    gambar: "img/ipas5-bab2-soal-simbiosis.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi tanaman benalu (ditandai huruf X) yang tumbuh menempel pada cabang pohon mangga dengan akar pengisap menembus batang inangnya.",
    opsi: [
      "simbiosis mutualisme",
      "simbiosis komensalisme",
      "simbiosis parasitisme",
      "interaksi predasi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. simbiosis parasitisme.</strong></p>
      <p>Tumbuhan X (benalu) diuntungkan karena memperoleh makanan dari pohon mangga, sedangkan pohon mangga dirugikan karena sari makanannya diambil hingga layu. Hubungan satu untung dan satu dirugikan (+ / −) disebut <strong>simbiosis parasitisme</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Bedakan! Anggrek menempel di pohon = Komensalisme (hanya menumpang); Benalu/Tali Putri = Parasitisme (menyerap makanan pohon)."
  },
  {
    id: "b2-l5",
    soal: "Di padang rumput Afrika, sekelompok singa dan sekelompok hyena saling berebut bangkai rusa yang baru saja ditemukan. Bentuk interaksi yang terjadi antara singa dan hyena tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "predasi",
      "kompetisi",
      "mutualisme",
      "komensalisme"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. kompetisi.</strong></p>
      <ul>
        <li><strong>Kompetisi</strong> adalah persaingan antarmakhluk hidup untuk memperebutkan sumber daya yang sama (seperti makanan, air, atau wilayah).</li>
        <li><strong>Predasi</strong> adalah hubungan antara pemangsa (predator) dan mangsa, misalnya harimau memangsa rusa.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kata 'memperebutkan' makanan/wilayah yang sama menunjukkan interaksi KOMPETISI."
  },
  {
    id: "b2-l6",
    soal: "Perhatikan bagan rantai makanan di ekosistem kebun berikut! Peran makhluk hidup pada kotak bertanda huruf X adalah sebagai ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="160" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Kotak 1: Sawi -->
        <rect x="26" y="42" width="106" height="46" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
        <text x="79" y="70" font-size="13" font-weight="bold" fill="#166534" text-anchor="middle">Tanaman Sawi</text>

        <!-- Panah 1 -->
        <line x1="134" y1="65" x2="158" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="165,65 155,59 155,71" fill="#475569"/>

        <!-- Kotak 2: Ulat -->
        <rect x="168" y="42" width="106" height="46" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.8"/>
        <text x="221" y="70" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">Ulat Daun</text>

        <!-- Panah 2 -->
        <line x1="276" y1="65" x2="300" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="307,65 297,59 297,71" fill="#475569"/>

        <!-- Kotak 3: Burung Pipit -->
        <rect x="310" y="42" width="114" height="46" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.8"/>
        <text x="367" y="70" font-size="13" font-weight="bold" fill="#9A3412" text-anchor="middle">Burung Pipit</text>

        <!-- Panah 3 -->
        <line x1="426" y1="65" x2="450" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="457,65 447,59 447,71" fill="#475569"/>

        <!-- Kotak 4: Elang -->
        <rect x="460" y="42" width="112" height="46" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
        <text x="516" y="70" font-size="13" font-weight="bold" fill="#991B1B" text-anchor="middle">Elang</text>

        <!-- Panah dari Elang ke X -->
        <polyline points="516,88 516,136 376,136" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5,3"/>
        <polygon points="368,136 378,130 378,142" fill="#64748B"/>

        <!-- Kotak X -->
        <rect x="234" y="116" width="132" height="40" rx="8" fill="#F3E8FF" stroke="#9333EA" stroke-width="2"/>
        <text x="300" y="141" font-size="14" font-weight="bold" fill="#6B21A8" text-anchor="middle">X (Jamur &amp; Bakteri)</text>

        <!-- Panah dari X ke Sawi -->
        <polyline points="234,136 79,136 79,96" fill="none" stroke="#16A34A" stroke-width="2" stroke-dasharray="5,3"/>
        <polygon points="79,89 73,99 85,99" fill="#16A34A"/>
      </svg>
    `,
    gambarCaption: "Skema rantai makanan kebun: Tanaman Sawi → Ulat Daun → Burung Pipit → Elang → X (Jamur & Bakteri sebagai pengurai) yang mengembalikan zat hara ke tanah.",
    opsi: [
      "pengurai (dekomposer) yang menguraikan sisa makhluk hidup mati menjadi zat hara",
      "produsen yang membuat makanan sendiri melalui proses fotosintesis",
      "konsumen tingkat I yang memakan tumbuhan secara langsung",
      "konsumen puncak yang tidak dimangsa oleh hewan lain"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. pengurai (dekomposer) yang menguraikan sisa makhluk hidup mati menjadi zat hara.</strong></p>
      <p>Jamur dan bakteri berperan sebagai <strong>pengurai (dekomposer)</strong>. Saat elang atau makhluk hidup lain mati, pengurai memecah sisa tubuhnya menjadi zat hara (nutrisi) yang menyuburkan tanah bagi tanaman sawi (produsen).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pengurai (jamur, bakteri, cacing tanah) menguraikan sisa makhluk hidup mati menjadi zat hara penyubur tanah."
  },
  {
    id: "b2-l7",
    soal: "Dalam rantai makanan di ekosistem sawah tertulis urutan: Padi → Tikus → Ular → Elang. Arti tanda panah (→) antara Padi dan Tikus yang paling tepat adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "padi memangsa tikus untuk mendapatkan energi",
      "tikus menghasilkan makanan untuk pertumbuhan padi",
      "energi berpindah dari tubuh tikus ke tanaman padi",
      "padi dimakan oleh tikus sehingga energi berpindah dari padi ke tikus"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. padi dimakan oleh tikus sehingga energi berpindah dari padi ke tikus.</strong></p>
      <p>Pada rantai makanan, tanda panah (→) selalu dibaca <strong>"dimakan oleh"</strong> sekaligus menunjukkan arah perpindahan energi dari makhluk hidup yang dimakan menuju pemangsanya.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Tanda panah (→) pada rantai makanan berarti 'dimakan oleh' dan menunjukkan arah aliran energi."
  },
  {
    id: "b2-l8",
    soal: "Di dalam ekosistem hutan, kelinci dapat dimakan oleh rubah maupun elang, sedangkan elang selain memakan kelinci juga dapat memakan tikus dan ular. Kumpulan dari beberapa rantai makanan yang saling berhubungan tersebut disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "simbiosis mutualisme",
      "piramida makanan",
      "jaring-jaring makanan",
      "komunitas buatan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. jaring-jaring makanan.</strong></p>
      <p>Di alam nyata, satu jenis hewan bisa memakan lebih dari satu jenis makanan dan dimangsa oleh beberapa predator berbeda. Gabungan beberapa rantai makanan yang saling terkait dalam satu ekosistem membentuk <strong>jaring-jaring makanan</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Semakin kompleks jaring-jaring makanan, ekosistem semakin stabil karena makhluk hidup memiliki alternatif makanan lain."
  },
  {
    id: "b2-l9",
    soal: "Perhatikan skema piramida makanan berikut! Bagian yang ditandai dengan angka (1) ditempati oleh kelompok makhluk hidup yang memiliki ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="34" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">Skema Piramida Makanan</text>

        <!-- Tingkat 4 (Puncak) -->
        <polygon points="300,46 258,82 342,82" fill="#EF4444"/>
        <text x="300" y="73" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">(4)</text>

        <!-- Tingkat 3 -->
        <polygon points="255,85 345,85 385,121 215,121" fill="#F97316"/>
        <text x="300" y="109" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">(3)</text>

        <!-- Tingkat 2 -->
        <polygon points="212,124 388,124 428,160 172,160" fill="#EAB308"/>
        <text x="300" y="148" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">(2)</text>

        <!-- Tingkat 1 (Dasar) -->
        <polygon points="169,163 431,163 472,198 128,198" fill="#16A34A"/>
        <text x="300" y="186" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">(1)</text>
      </svg>
    `,
    gambarCaption: "Skema piramida makanan dengan 4 tingkat trofik: (1) Produsen di dasar paling lebar, (2) Konsumen I, (3) Konsumen II, dan (4) Konsumen III/Puncak di bagian paling atas.",
    opsi: [
      "jumlah populasi terbanyak dan energi paling besar, yaitu produsen",
      "jumlah populasi paling sedikit dan energi paling besar, yaitu konsumen puncak",
      "jumlah populasi terbanyak dan energi paling sedikit, yaitu konsumen tingkat I",
      "jumlah populasi sedang dan berperan sebagai pemakan daging"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. jumlah populasi terbanyak dan energi paling besar, yaitu produsen.</strong></p>
      <p>Bagian dasar piramida makanan (1) selalu digambarkan paling lebar karena ditempati oleh <strong>produsen (tumbuhan)</strong> yang jumlah populasinya harus paling banyak dan menyimpan energi paling besar dari sinar matahari. Semakin ke puncak (4), energi dan jumlah individunya semakin mengecil.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Dasar piramida (terlebar) = Produsen (jumlah & energi terbanyak); Puncak (tersempit) = Konsumen Puncak (jumlah & energi tersedikit)."
  },
  {
    id: "b2-l10",
    soal: "Perhatikan rantai makanan sawah berikut: Padi → Tikus → Ular → Elang. Apabila populasi ular menurun drastis akibat perburuan liar oleh manusia, dampak yang paling mungkin terjadi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "populasi tikus menurun dan panen padi meningkat pesat",
      "populasi elang meningkat drastis karena tidak ada pesaing",
      "populasi padi meningkat karena tidak ada ular yang merusak sawah",
      "populasi tikus meningkat pesat sehingga panen padi menurun dan elang kekurangan makanan"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. populasi tikus meningkat pesat sehingga panen padi menurun dan elang kekurangan makanan.</strong></p>
      <ul>
        <li>Jika <strong>ular berkurang</strong>, pemangsa tikus hilang sehingga <strong>populasi tikus melonjak</strong>.</li>
        <li>Banyaknya tikus membuat <strong>tanaman padi habis dimakan (panen menurun)</strong>.</li>
        <li>Sementara itu, <strong>elang</strong> kehilangan sumber makanannya sehingga populasinya ikut menurun.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika satu hewan hilang/berkurang: yang dimakannya (di sebelah kiri) akan MENINGKAT, sedangkan pemangsanya (di sebelah kanan) akan MENURUN."
  },
  {
    id: "b2-l11",
    soal: "Manakah di bawah ini yang termasuk penyebab terganggunya keseimbangan ekosistem akibat faktor alam?",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pembuangan limbah cair pabrik ke sungai dan penebangan hutan liar",
      "letusan gunung berapi, gempa bumi, dan kemarau panjang",
      "penggunaan pestisida kimia berlebihan di lahan pertanian",
      "perburuan satwa langka dan pembakaran hutan untuk membuka lahan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. letusan gunung berapi, gempa bumi, dan kemarau panjang.</strong></p>
      <p>Gangguan ekosistem disebabkan oleh dua faktor:</p>
      <ul>
        <li><strong>Faktor alam:</strong> gunung meletus, gempa bumi, tsunami, banjir bandang, dan kemarau panjang.</li>
        <li><strong>Aktivitas manusia:</strong> limbah pabrik, deforestasi (penebangan liar), pestisida berlebihan, dan perburuan liar.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Faktor alam terjadi secara alami tanpa campur tangan manusia (bencana alam dan cuaca ekstrem)."
  },
  {
    id: "b2-l12",
    soal: "Para petani di suatu desa ingin membasmi hama tikus di sawah tanpa merusak kesuburan tanah dan tanpa mencemari air sungai. Upaya ramah lingkungan yang paling tepat dilakukan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menyemprotkan pestisida kimia dosis tinggi setiap hari",
      "membakar seluruh jerami dan semak di sekitar sawah",
      "memanfaatkan musuh alami tikus seperti burung hantu di sekitar sawah",
      "menangkap semua ular sawah agar tidak mengganggu petani"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. memanfaatkan musuh alami tikus seperti burung hantu di sekitar sawah.</strong></p>
      <p>Penggunaan musuh alami (pengendalian hayati) seperti burung hantu efektif menekan populasi hama tikus sekaligus menjaga keseimbangan rantai makanan tanpa menimbulkan pencemaran bahan kimia di tanah dan air.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Upaya pelestarian ramah lingkungan: reboisasi, tebang pilih, prinsip 3R, pupuk kompos, dan pemanfaatan musuh alami hama."
  }
],
      sas: [
  {
    id: "b2-s1",
    soal: "Perhatikan daftar beberapa ekosistem berikut!\n(1) Hutan hujan tropis\n(2) Waduk\n(3) Terumbu karang\n(4) Akuarium\n(5) Kebun teh\nEkosistem yang terbentuk secara buatan karena sengaja dibuat oleh manusia ditunjukkan oleh nomor ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "(1), (2), dan (3)",
      "(1), (3), dan (5)",
      "(2), (4), dan (5)",
      "(3), (4), dan (5)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. (2), (4), dan (5).</strong></p>
      <ul>
        <li><strong>Ekosistem buatan</strong> sengaja dibuat manusia untuk tujuan tertentu, contohnya <strong>waduk (2)</strong>, <strong>akuarium (4)</strong>, <strong>kebun teh (5)</strong>, sawah, dan kolam ikan.</li>
        <li><strong>Ekosistem alami</strong> terbentuk tanpa campur tangan manusia, contohnya hutan hujan tropis (1) dan terumbu karang (3).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Ekosistem alami terbentuk secara alami (hutan, laut, sungai), sedangkan ekosistem buatan dibuat manusia (sawah, waduk, kebun, akuarium)."
  },
  {
    id: "b2-s2",
    soal: "Ikan remora sering berenang menempel di dekat tubuh ikan hiu agar terlindung dari pemangsa sekaligus mendapatkan sisa-sisa makanan hiu. Sementara itu, keberadaan ikan remora tidak menguntungkan maupun merugikan ikan hiu. Hubungan antara kedua hewan tersebut termasuk ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "simbiosis komensalisme",
      "simbiosis mutualisme",
      "simbiosis parasitisme",
      "interaksi kompetisi"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. simbiosis komensalisme.</strong></p>
      <p><strong>Simbiosis komensalisme</strong> adalah interaksi antara dua makhluk hidup berbeda jenis di mana satu pihak diuntungkan (ikan remora) dan pihak lainnya tidak diuntungkan maupun dirugikan (ikan hiu), atau dilambangkan (+ / 0).</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Satu pihak untung, pihak lain tidak untung dan tidak rugi (+ / 0) = Simbiosis Komensalisme (contoh: remora–hiu, anggrek–pohon)."
  },
  {
    id: "b2-s3",
    soal: "Di sebuah hutan lindung, seekor harimau mengendap-endap di balik semak lalu menerkam dan memangsa seekor rusa untuk memenuhi kebutuhan makanannya. Jenis interaksi yang terjadi antara harimau dan rusa tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "simbiosis parasitisme",
      "simbiosis komensalisme",
      "kompetisi",
      "predasi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. predasi.</strong></p>
      <p><strong>Predasi</strong> adalah hubungan antara pemangsa (predator) dan mangsa untuk mendapatkan makanan. Dalam peristiwa ini, harimau berperan sebagai predator dan rusa sebagai mangsanya.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Predasi = hubungan pemangsa (predator) dan mangsa. Kompetisi = persaingan memperebutkan makanan/wilayah yang sama."
  },
  {
    id: "b2-s4",
    soal: "Perhatikan skema rantai makanan di ekosistem laut berikut! Makhluk hidup beserta peran yang paling tepat untuk mengisi kotak bertanda huruf X adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="110" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Kotak 1: Fitoplankton -->
        <rect x="24" y="40" width="116" height="50" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
        <text x="82" y="70" font-size="13" font-weight="bold" fill="#166534" text-anchor="middle">Fitoplankton</text>

        <!-- Panah 1 -->
        <line x1="142" y1="65" x2="164" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="171,65 161,59 161,71" fill="#475569"/>

        <!-- Kotak 2: X -->
        <rect x="174" y="40" width="106" height="50" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="227" y="71" font-size="16" font-weight="bold" fill="#854D0E" text-anchor="middle">X</text>

        <!-- Panah 2 -->
        <line x1="282" y1="65" x2="304" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="311,65 301,59 301,71" fill="#475569"/>

        <!-- Kotak 3: Ikan Tuna -->
        <rect x="314" y="40" width="112" height="50" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.8"/>
        <text x="370" y="70" font-size="13" font-weight="bold" fill="#9A3412" text-anchor="middle">Ikan Tuna</text>

        <!-- Panah 3 -->
        <line x1="428" y1="65" x2="450" y2="65" stroke="#475569" stroke-width="2.2"/>
        <polygon points="457,65 447,59 447,71" fill="#475569"/>

        <!-- Kotak 4: Hiu -->
        <rect x="460" y="40" width="112" height="50" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
        <text x="516" y="70" font-size="13" font-weight="bold" fill="#991B1B" text-anchor="middle">Hiu</text>
      </svg>
    `,
    gambarCaption: "Skema rantai makanan laut: Fitoplankton (produsen) → X (konsumen tingkat I seperti ikan kecil/udang kecil) → Ikan Tuna (konsumen tingkat II) → Hiu (konsumen puncak).",
    opsi: [
      "rumput laut sebagai produsen",
      "ikan kecil atau udang kecil sebagai konsumen tingkat I",
      "bakteri laut sebagai pengurai",
      "paus pembunuh sebagai konsumen puncak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. ikan kecil atau udang kecil sebagai konsumen tingkat I.</strong></p>
      <p>Pada rantai makanan laut tersebut, <strong>fitoplankton</strong> berperan sebagai produsen. Oleh karena itu, kotak X yang langsung memakan produsen harus ditempati oleh <strong>konsumen tingkat I</strong> (seperti udang kecil, zooplankton, atau ikan kecil) sebelum dimakan oleh ikan tuna.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Selalu cek posisi kotak yang kosong: kotak tepat di sebelah kanan produsen pasti ditempati Konsumen Tingkat I."
  },
  {
    id: "b2-s5",
    soal: "Pada sebuah piramida makanan, jumlah energi yang sampai ke konsumen puncak selalu jauh lebih sedikit dibandingkan energi yang tersimpan pada produsen. Penyebab utama berkurangnya energi di setiap tingkatan piramida makanan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "sebagian besar energi digunakan makhluk hidup untuk bergerak, tumbuh, dan dilepaskan sebagai panas tubuh",
      "konsumen puncak tidak membutuhkan energi sebanyak tumbuhan untuk bertahan hidup",
      "produsen menyerap kembali energi dari konsumen saat malam hari",
      "pengurai menghabiskan seluruh energi sebelum sempat dimakan oleh konsumen"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. sebagian besar energi digunakan makhluk hidup untuk bergerak, tumbuh, dan dilepaskan sebagai panas tubuh.</strong></p>
      <p>Saat terjadi perpindahan (transfer) energi dari satu tingkatan ke tingkatan di atasnya, tidak semua energi ikut berpindah. Sebagian besar energi terpakai oleh makhluk hidup untuk beraktivitas, bertumbuh, dan keluar sebagai panas tubuh sehingga hanya sebagian kecil yang diteruskan ke pemangsanya.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Semakin tinggi tingkatan pada piramida makanan, semakin sedikit energi yang tersisa karena sebagian besar terpakai untuk aktivitas hidup dan panas tubuh."
  },
  {
    id: "b2-s6",
    soal: "Perhatikan skema jaring-jaring makanan di ekosistem padang rumput berikut! Apabila populasi katak menurun drastis akibat wabah penyakit, dampak yang paling tepat terjadi pada ekosistem tersebut adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="180" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Rumput -->
        <rect x="28" y="78" width="96" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
        <text x="76" y="105" font-size="13" font-weight="bold" fill="#166534" text-anchor="middle">Rumput</text>

        <!-- Belalang (Atas) -->
        <rect x="188" y="32" width="104" height="40" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.8"/>
        <text x="240" y="57" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">Belalang</text>

        <!-- Kelinci (Bawah) -->
        <rect x="188" y="128" width="104" height="40" rx="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.8"/>
        <text x="240" y="153" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">Kelinci</text>

        <!-- Katak (Atas Tengah) -->
        <rect x="352" y="32" width="96" height="40" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.8"/>
        <text x="400" y="57" font-size="13" font-weight="bold" fill="#9A3412" text-anchor="middle">Katak</text>

        <!-- Burung Pipit (Tengah) -->
        <rect x="352" y="82" width="96" height="40" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.8"/>
        <text x="400" y="107" font-size="12.5" font-weight="bold" fill="#9A3412" text-anchor="middle">Burung Pipit</text>

        <!-- Ular (Kanan) -->
        <rect x="492" y="78" width="84" height="44" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
        <text x="534" y="105" font-size="13" font-weight="bold" fill="#991B1B" text-anchor="middle">Ular</text>

        <!-- Panah Rumput -> Belalang -->
        <line x1="124" y1="88" x2="182" y2="56" stroke="#475569" stroke-width="2"/>
        <polygon points="187,53 177,53 182,62" fill="#475569"/>

        <!-- Panah Rumput -> Kelinci -->
        <line x1="124" y1="112" x2="182" y2="144" stroke="#475569" stroke-width="2"/>
        <polygon points="187,147 182,138 177,147" fill="#475569"/>

        <!-- Panah Belalang -> Katak -->
        <line x1="292" y1="52" x2="345" y2="52" stroke="#475569" stroke-width="2"/>
        <polygon points="351,52 342,47 342,57" fill="#475569"/>

        <!-- Panah Belalang -> Burung Pipit -->
        <line x1="292" y1="62" x2="346" y2="96" stroke="#475569" stroke-width="2"/>
        <polygon points="351,99 346,90 341,98" fill="#475569"/>

        <!-- Panah Katak -> Ular -->
        <line x1="448" y1="56" x2="488" y2="86" stroke="#475569" stroke-width="2"/>
        <polygon points="492,89 488,80 482,88" fill="#475569"/>

        <!-- Panah Burung Pipit -> Ular -->
        <line x1="448" y1="102" x2="485" y2="102" stroke="#475569" stroke-width="2"/>
        <polygon points="491,102 482,97 482,107" fill="#475569"/>

        <!-- Panah Kelinci -> Ular -->
        <line x1="292" y1="148" x2="486" y2="112" stroke="#475569" stroke-width="2"/>
        <polygon points="491,111 482,108 484,117" fill="#475569"/>
      </svg>
    `,
    gambarCaption: "Skema jaring-jaring makanan padang rumput: Rumput dimakan Belalang dan Kelinci; Belalang dimakan Katak dan Burung Pipit; sedangkan Ular dapat memangsa Katak, Burung Pipit, dan Kelinci.",
    opsi: [
      "populasi ular langsung punah karena katak adalah satu-satunya makanannya",
      "populasi belalang ikut menurun drastis karena tidak ada katak",
      "populasi belalang meningkat, sedangkan ular masih dapat bertahan hidup karena memiliki sumber makanan alternatif",
      "populasi rumput meningkat pesat karena jumlah belalang berkurang"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. populasi belalang meningkat, sedangkan ular masih dapat bertahan hidup karena memiliki sumber makanan alternatif.</strong></p>
      <ul>
        <li>Karena salah satu pemangsanya (katak) berkurang, <strong>populasi belalang meningkat</strong>.</li>
        <li>Sementara itu, <strong>ular tidak langsung punah</strong> karena dalam jaring-jaring makanan tersebut ular masih bisa memangsa <strong>burung pipit</strong> dan <strong>kelinci</strong> sebagai makanan alternatif.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Pada jaring-jaring makanan, cek semua panah yang masuk ke pemangsa! Jika masih ada panah lain, pemangsa tersebut tetap punya alternatif makanan."
  },
  {
    id: "b2-s7",
    soal: "Aktivitas penebangan hutan secara liar dan perburuan satwa langka menyebabkan rusaknya habitat alami serta meningkatnya risiko kepunahan hewan endemik. Upaya paling tepat yang dapat dilakukan untuk memulihkan keseimbangan ekosistem tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengubah seluruh lahan hutan yang gundul menjadi kawasan perumahan padat",
      "membakar sisa pepohonan agar cepat tumbuh rumput baru bagi hewan",
      "memindahkan semua hewan pemangsa ke sungai agar tidak mengganggu hutan",
      "melakukan reboisasi, menerapkan sistem tebang pilih, dan melindungi satwa di suaka margasatwa"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. melakukan reboisasi, menerapkan sistem tebang pilih, dan melindungi satwa di suaka margasatwa.</strong></p>
      <p>Hutan yang gundul harus dihijaukan kembali melalui <strong>reboisasi</strong> dan dikelola dengan <strong>sistem tebang pilih</strong> agar habitat pulih. Selain itu, satwa langka perlu dilindungi di kawasan konservasi seperti <strong>suaka margasatwa</strong> atau <strong>cagar alam</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pelestarian ekosistem hutan & satwa: reboisasi (penanaman kembali), tebang pilih, serta perlindungan di cagar alam dan suaka margasatwa."
  }
],
    },

    // =====================================================================
    // BAB 3
    // =====================================================================
    {
      id: "bab-3",
      nomor: 3,
      judul: "Sistem Organ Tubuh Manusia dan Kesehatannya",

      materi: [
  {
    judul: "Subbab 1: Sistem Pernapasan Manusia",
    gambar: "img/ipas5-bab3-sistem-pernapasan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi organ pernapasan manusia dari rongga hidung, faring, laring, trakea, bronkus, bronkiolus, paru-paru, hingga alveolus dan diafragma.",
    isi: `
      <p>Bernapas adalah proses menghirup <strong>oksigen (O<sub>2</sub>)</strong> dan mengembuskan <strong>karbon dioksida (CO<sub>2</sub>)</strong> beserta uap air. Organ utama pernapasan manusia dan fungsinya:</p>
      <ul>
        <li><strong>Hidung:</strong> Pintu masuk udara. Rambut hidung menyaring debu, sedangkan selaput lendir menghangatkan dan melembapkan udara.</li>
        <li><strong>Faring &amp; Laring:</strong> Faring merupakan persimpangan saluran napas dan makanan, sedangkan laring (pangkal tenggorokan) terdapat pita suara.</li>
        <li><strong>Trakea (Batang Tenggorokan):</strong> Pipa berotot dan bertulang rawan yang menyaring kotoran halus dengan rambut getar (silia).</li>
        <li><strong>Bronkus &amp; Bronkiolus:</strong> Bronkus adalah dua cabang trakea menuju paru-paru kanan dan kiri, lalu bercabang lagi menjadi saluran lebih kecil disebut bronkiolus.</li>
        <li><strong>Alveolus:</strong> Gelembung-gelembung udara sangat halus di ujung bronkiolus yang menjadi tempat <strong>pertukaran O<sub>2</sub> dan CO<sub>2</sub></strong> dengan darah.</li>
      </ul>
      <div class="formula-box">Alur Udara Masuk: Hidung &rarr; Faring &rarr; Laring &rarr; Trakea &rarr; Bronkus &rarr; Bronkiolus &rarr; Alveolus</div>
      <p><strong>Mekanisme &amp; Gangguan Pernapasan:</strong></p>
      <ul>
        <li><strong>Pernapasan dada</strong> dibantu otot antartulang rusuk, sedangkan <strong>pernapasan perut</strong> dibantu otot <strong>diafragma</strong> (sekat antara rongga dada dan perut).</li>
        <li>Saat <strong>menarik napas (inspirasi)</strong>, diafragma mendatar dan rongga dada membesar sehingga udara masuk. Saat <strong>mengembuskan napas (ekspirasi)</strong>, diafragma melengkung ke atas dan rongga dada mengecil sehingga udara keluar.</li>
        <li><strong>Gangguan umum:</strong> Asma (penyempitan saluran napas), influenza (virus flu), bronkitis (radang bronkus), ISPA, dan TBC. Jaga kesehatan paru-paru dengan menghindari asap rokok, memakai masker saat berdebu, dan rutin berolahraga.</li>
      </ul>
    `,
    catatan: "Sering keluar di ujian: tempat pertukaran oksigen dan karbon dioksida terjadi di ALVEOLUS, bukan di bronkus atau trakea."
  },
  {
    judul: "Subbab 2: Sistem Pencernaan Manusia",
    gambar: "img/ipas5-bab3-sistem-pencernaan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi organ pencernaan manusia mulai dari mulut, kerongkongan, lambung, usus halus, usus besar, hingga anus.",
    isi: `
      <p>Pencernaan adalah proses mengolah makanan menjadi sari-sari makanan agar dapat diserap tubuh. Proses ini terdiri dari <strong>pencernaan mekanik</strong> (menghancurkan makanan secara fisik) dan <strong>pencernaan kimiawi</strong> (mengubah zat makanan dengan bantuan enzim).</p>
      <ul>
        <li><strong>Mulut:</strong> Terjadi pencernaan mekanik oleh gigi dan lidah, serta kimiawi oleh <strong>enzim ptialin (amilase)</strong> pada air liur yang mengubah zat tepung menjadi gula.</li>
        <li><strong>Kerongkongan (Esofagus):</strong> Mendorong makanan menuju lambung melalui gerakan meremas-remas yang disebut <strong>gerak peristaltik</strong>.</li>
        <li><strong>Lambung:</strong> Mengaduk makanan secara mekanik dan mencerna secara kimiawi memakai getah lambung: <strong>asam klorida (HCl)</strong> untuk membunuh kuman, <strong>enzim pepsin</strong> (mengubah protein menjadi pepton), dan <strong>enzim renin</strong> (mengendapkan protein susu).</li>
        <li><strong>Usus Halus:</strong> Melanjutkan pencernaan kimiawi (dibantu enzim dari pankreas dan cairan empedu dari hati) serta menjadi tempat utama <strong>penyerapan sari-sari makanan</strong>.</li>
        <li><strong>Usus Besar:</strong> Menyerap kembali air dan garam mineral serta membusukkan sisa makanan dengan bantuan bakteri baik (<em>E. coli</em>).</li>
        <li><strong>Rektum &amp; Anus:</strong> Menyimpan sementara dan mengeluarkan sisa makanan padat (feses).</li>
      </ul>
      <div class="formula-box">Alur Makanan: Mulut &rarr; Kerongkongan &rarr; Lambung &rarr; Usus Halus &rarr; Usus Besar &rarr; Anus</div>
      <p><strong>Gangguan pencernaan umum:</strong> <strong>Maag</strong> (iritasi lambung akibat telat makan atau makanan terlalu pedas/asam), <strong>diare</strong> (buang air besar encer akibat kuman), dan <strong>sembelit/konstipasi</strong> (sulit buang air besar karena kurang serat dan air putih).</p>
    `,
    catatan: "Jangan tertukar namanya: KERONGKONGAN adalah saluran makanan menuju lambung, sedangkan TENGGOROKAN adalah saluran udara menuju paru-paru."
  },
  {
    judul: "Subbab 3: Zat Gizi Makanan dan Fungsinya",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Agar tubuh tumbuh optimal dan organ bekerja dengan baik, makanan yang kita konsumsi setiap hari harus mengandung enam kelompok <strong>zat gizi</strong> berikut:</p>
      <table>
        <tr>
          <th>Zat Gizi</th>
          <th>Fungsi Utama</th>
          <th>Contoh Sumber Makanan</th>
        </tr>
        <tr>
          <td><strong>Karbohidrat</strong></td>
          <td>Sumber energi (tenaga) utama tubuh</td>
          <td>Nasi, jagung, roti, kentang, singkong</td>
        </tr>
        <tr>
          <td><strong>Protein</strong></td>
          <td>Zat pembangun untuk pertumbuhan dan memperbaiki sel rusak</td>
          <td>Ikan, telur, daging, susu, tahu, tempe, kacang-kacangan</td>
        </tr>
        <tr>
          <td><strong>Lemak</strong></td>
          <td>Cadangan energi dan menjaga suhu tubuh tetap hangat</td>
          <td>Alpukat, kacang tanah, ikan laut, minyak, mentega</td>
        </tr>
        <tr>
          <td><strong>Vitamin</strong></td>
          <td>Zat pengatur tubuh dan menjaga daya tahan agar tidak mudah sakit</td>
          <td>Sayur dan buah (Vit A: mata, Vit C: daya tahan, Vit D: tulang)</td>
        </tr>
        <tr>
          <td><strong>Mineral</strong></td>
          <td>Membantu pembentukan tulang, gigi, dan sel darah merah</td>
          <td>Susu &amp; ikan teri (kalsium), bayam &amp; hati (zat besi)</td>
        </tr>
        <tr>
          <td><strong>Air</strong></td>
          <td>Melarutkan zat gizi, melancarkan pencernaan, dan mencegah dehidrasi</td>
          <td>Air putih matang, buah berair, sayur berkuah</td>
        </tr>
      </table>
      <div class="formula-box">Tiga Kelompok Gizi: <strong>Karbohidrat &amp; Lemak</strong> (Zat Tenaga) | <strong>Protein</strong> (Zat Pembangun) | <strong>Vitamin &amp; Mineral</strong> (Zat Pengatur)</div>
    `,
    catatan: "Trik cepat mengingat: anak-anak dalam masa pertumbuhan sangat membutuhkan PROTEIN sebagai zat pembangun, serta KALSIUM dan VITAMIN D untuk kekuatan tulang."
  },
  {
    judul: "Subbab 4: Sistem Peredaran Darah Manusia",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 218" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="206" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="23" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Skema Peredaran Darah Kecil &amp; Besar</text>

        <!-- Paru-paru -->
        <rect x="145" y="33" width="110" height="26" rx="7" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
        <text x="200" y="50" font-size="11" font-weight="bold" fill="#0369A1" text-anchor="middle">Paru-Paru</text>

        <!-- Jalur Luar Kiri: Seluruh Tubuh -> Serambi Kanan (Kaya CO2) -->
        <polyline points="140,175 44,175 44,96 109,96" fill="none" stroke="#2563EB" stroke-width="2.2"/>
        <polygon points="115,96 107,92 107,100" fill="#2563EB"/>

        <!-- Jembatan Putih untuk Perlintasan Jalur Kiri -->
        <line x1="78" y1="90" x2="78" y2="102" stroke="#F8FAFC" stroke-width="6"/>

        <!-- Jalur Dalam Kiri: Bilik Kanan -> Paru-Paru (Peredaran Kecil) -->
        <polyline points="115,126 78,126 78,46 139,46" fill="none" stroke="#0284C7" stroke-width="2.2"/>
        <polygon points="145,46 137,42 137,50" fill="#0284C7"/>

        <!-- Jalur Kanan Atas: Paru-Paru -> Serambi Kiri (Kaya O2) -->
        <polyline points="255,46 338,46 338,96 291,96" fill="none" stroke="#DC2626" stroke-width="2.2"/>
        <polygon points="285,96 293,92 293,100" fill="#DC2626"/>

        <!-- Jalur Kanan Bawah: Bilik Kiri -> Seluruh Tubuh (Peredaran Besar) -->
        <polyline points="285,126 338,126 338,175 266,175" fill="none" stroke="#DC2626" stroke-width="2.2"/>
        <polygon points="260,175 268,171 268,179" fill="#DC2626"/>

        <!-- Jantung (4 Ruang) -->
        <rect x="115" y="81" width="85" height="30" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>
        <text x="157" y="100" font-size="9.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Serambi Kanan</text>

        <rect x="115" y="111" width="85" height="30" fill="#BFDBFE" stroke="#2563EB" stroke-width="1.5"/>
        <text x="157" y="130" font-size="9.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Bilik Kanan</text>

        <rect x="200" y="81" width="85" height="30" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
        <text x="243" y="100" font-size="9.5" font-weight="bold" fill="#991B1B" text-anchor="middle">Serambi Kiri</text>

        <rect x="200" y="111" width="85" height="30" fill="#FECACA" stroke="#DC2626" stroke-width="1.5"/>
        <text x="243" y="130" font-size="9.5" font-weight="bold" fill="#991B1B" text-anchor="middle">Bilik Kiri</text>

        <!-- Panah Internal Jantung -->
        <polygon points="157,116 153,109 161,109" fill="#1D4ED8"/>
        <polygon points="243,116 239,109 247,109" fill="#B91C1C"/>

        <!-- Seluruh Tubuh -->
        <rect x="140" y="162" width="120" height="26" rx="7" fill="#F1F5F9" stroke="#475569" stroke-width="1.5"/>
        <text x="200" y="179" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">Seluruh Tubuh</text>

        <!-- Label Area -->
        <text x="44" y="45" font-size="8.5" font-weight="bold" fill="#0369A1" text-anchor="middle">Peredaran</text>
        <text x="44" y="56" font-size="8.5" font-weight="bold" fill="#0369A1" text-anchor="middle">Kecil</text>
        <text x="366" y="148" font-size="8.5" font-weight="bold" fill="#991B1B" text-anchor="middle">Peredaran</text>
        <text x="366" y="159" font-size="8.5" font-weight="bold" fill="#991B1B" text-anchor="middle">Besar</text>

        <!-- Legenda Bawah -->
        <line x1="68" y1="201" x2="90" y2="201" stroke="#DC2626" stroke-width="2.5"/>
        <text x="95" y="204" font-size="9" fill="#334155">Darah kaya O2</text>
        <line x1="215" y1="201" x2="237" y2="201" stroke="#2563EB" stroke-width="2.5"/>
        <text x="242" y="204" font-size="9" fill="#334155">Darah kaya CO2</text>
      </svg>
    `,
    gambarCaption: "Skema peredaran darah kecil (jantung–paru-paru–jantung) dan peredaran darah besar (jantung–seluruh tubuh–jantung).",
    isi: `
      <p>Sistem peredaran darah berfungsi mengedarkan oksigen, sari makanan, dan mengangkut sisa metabolisme ke seluruh tubuh. Organ utamanya meliputi <strong>jantung</strong> dan <strong>pembuluh darah</strong>.</p>
      <ul>
        <li><strong>Jantung:</strong> Berfungsi memompa darah. Jantung memiliki 4 ruang: <strong>serambi kanan &amp; kiri</strong> (menerima darah masuk) serta <strong>bilik kanan &amp; kiri</strong> (memompa darah keluar).</li>
      </ul>
      <table>
        <tr>
          <th>Pembuluh Darah</th>
          <th>Arah Aliran</th>
          <th>Ciri Utama</th>
        </tr>
        <tr>
          <td><strong>Arteri (Nadi)</strong></td>
          <td>Keluar dari jantung</td>
          <td>Dinding tebal &amp; elastis, denyut terasa, umumnya membawa darah kaya O<sub>2</sub></td>
        </tr>
        <tr>
          <td><strong>Vena (Balik)</strong></td>
          <td>Menuju ke jantung</td>
          <td>Dinding tipis, memiliki katup, dekat permukaan kulit, umumnya membawa darah kaya CO<sub>2</sub></td>
        </tr>
        <tr>
          <td><strong>Kapiler</strong></td>
          <td>Menghubungkan arteri &amp; vena</td>
          <td>Sangat halus; tempat pertukaran O<sub>2</sub>, CO<sub>2</sub>, dan sari makanan dengan sel tubuh</td>
        </tr>
      </table>
      <div class="formula-box">
        <strong>Peredaran Darah Kecil:</strong> Bilik Kanan &rarr; Paru-Paru &rarr; Serambi Kiri<br>
        <strong>Peredaran Darah Besar:</strong> Bilik Kiri &rarr; Seluruh Tubuh &rarr; Serambi Kanan
      </div>
      <p><strong>Gangguan peredaran darah:</strong> <strong>Anemia</strong> (kekurangan sel darah merah/zat besi sehingga mudah lemas), <strong>hipertensi</strong> (tekanan darah tinggi), <strong>jantung koroner</strong> (penyumbatan pembuluh darah jantung oleh lemak), dan <strong>stroke</strong>.</p>
    `,
    catatan: "Kata kunci wajib hafal: SERAMBI = menerima darah, BILIK = memompa keluar. Sisi KIRI jantung selalu berisi darah bersih kaya O2, sisi KANAN berisi darah kaya CO2."
  },
  {
    judul: "Subbab 5: Sistem Rangka dan Otot Manusia",
    gambar: "img/ipas5-bab3-rangka-otot.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi pembagian rangka manusia (tengkorak, badan, anggota gerak) beserta perbandingan otot lurik, otot polos, dan otot jantung.",
    isi: `
      <p>Manusia dapat bergerak berkat kerja sama antara <strong>rangka (tulang)</strong> sebagai <strong>alat gerak pasif</strong> dan <strong>otot</strong> sebagai <strong>alat gerak aktif</strong>.</p>
      <ul>
        <li><strong>Fungsi rangka:</strong> Menegakkan dan memberi bentuk tubuh, tempat melekatnya otot, serta melindungi organ dalam yang lunak (tengkorak melindungi otak; tulang rusuk dan dada melindungi jantung serta paru-paru).</li>
        <li><strong>Pembagian rangka:</strong> Rangka kepala (tengkorak), rangka badan (tulang belakang, rusuk, dada, bahu, panggul), dan rangka anggota gerak (tangan dan kaki).</li>
        <li><strong>Sendi:</strong> Penghubung antartulang agar bisa digerakkan, misalnya <strong>sendi engsel</strong> (satu arah, seperti siku dan lutut), <strong>sendi peluru</strong> (ke segala arah, seperti bahu dan panggul), serta <strong>sendi putar</strong> (memutar, seperti tulang leher).</li>
      </ul>
      <p>Berdasarkan bentuk dan cara kerjanya, otot dibagi menjadi tiga jenis:</p>
      <table>
        <tr>
          <th>Jenis Otot</th>
          <th>Letak</th>
          <th>Cara Kerja</th>
        </tr>
        <tr>
          <td><strong>Otot Lurik (Rangka)</strong></td>
          <td>Melekat pada tulang (tangan, kaki)</td>
          <td>Sadar (sesuai perintah otak), cepat lelah</td>
        </tr>
        <tr>
          <td><strong>Otot Polos</strong></td>
          <td>Organ dalam (lambung, usus, pembuluh darah)</td>
          <td>Tidak sadar, lambat tetapi tidak mudah lelah</td>
        </tr>
        <tr>
          <td><strong>Otot Jantung</strong></td>
          <td>Hanya pada dinding jantung</td>
          <td>Tidak sadar, bekerja terus-menerus tanpa berhenti</td>
        </tr>
      </table>
      <p><strong>Kelainan tulang belakang akibat kebiasaan duduk salah:</strong> <strong>Kifosis</strong> (membungkuk ke depan), <strong>lordosis</strong> (melengkung ke belakang), dan <strong>skoliosis</strong> (membengkok ke kiri atau kanan seperti huruf S).</p>
    `,
    catatan: "Bedakan! Tulang = alat gerak PASIF (hanya ikut digerakkan), sedangkan Otot = alat gerak AKTIF (bisa memendek/berkontraksi untuk menarik tulang)."
  },
  {
    judul: "Subbab 6: Penerapan Pola Hidup Sehat",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Semua sistem organ di dalam tubuh bekerja saling terhubung. Jika satu organ terganggu, kesehatan tubuh secara keseluruhan ikut menurun. Kita dapat merawat seluruh sistem organ sejak dini dengan <strong>pola hidup sehat</strong>:</p>
      <ul>
        <li><strong>Menerapkan gizi seimbang:</strong> Makan teratur 3 kali sehari dengan porsi seimbang antara makanan pokok, lauk berprotein, sayur, dan buah. Batasi jajanan terlalu manis, asin, atau berminyak, serta minum air putih cukup setiap hari.</li>
        <li><strong>Rutin berolahraga:</strong> Lakukan aktivitas fisik seperti lari pagi, bersepeda, berenang, atau senam minimal 30 menit per hari agar jantung kuat, paru-paru sehat, serta otot dan tulang tidak kaku.</li>
        <li><strong>Menjaga kebersihan diri dan lingkungan:</strong> Biasakan <strong>cuci tangan pakai sabun (CTPS)</strong> sebelum makan dan setelah dari toilet, mandi teratur, menyikat gigi, serta menjaga rumah bebas debu dan asap rokok.</li>
        <li><strong>Istirahat cukup dan menjaga postur tubuh:</strong> Anak usia SD membutuhkan tidur malam 8–10 jam agar tubuh pulih dan tumbuh optimal. Saat membaca atau belajar, duduklah dengan punggung tegak.</li>
        <li><strong>Vaksinasi dan cek kesehatan:</strong> Mengikuti program imunisasi/vaksinasi untuk mencegah penyakit menular serta segera memeriksakan diri ke dokter jika tubuh terasa tidak sehat.</li>
      </ul>
      <div class="formula-box">4 Pilar Hidup Sehat: <strong>Gizi Seimbang + Olahraga Rutin + Kebersihan Diri + Istirahat Cukup</strong></div>
    `,
    catatan: "Saat menjawab soal studi kasus, hubungkan kebiasaan dengan organ terdampaknya: malas makan sayur → sembelit (pencernaan), sering terpapar asap rokok → ISPA/asma (pernapasan), duduk membungkuk → kifosis (rangka)."
  }
],
      latihan: [
  {
    id: "b3-l1",
    soal: "Saat kita menghirup udara melalui hidung, debu halus yang terbawa udara akan disaring serta suhu udara disesuaikan sebelum masuk ke tenggorokan. Bagian di dalam rongga hidung yang berperan menjalankan fungsi tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pita suara dan katup tenggorokan",
      "rambut hidung dan selaput lendir",
      "tulang rawan dan otot diafragma",
      "gelembung alveolus dan bronkiolus"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. rambut hidung dan selaput lendir.</strong></p>
      <p>Di dalam rongga hidung terdapat dua bagian penting:</p>
      <ul>
        <li><strong>Rambut hidung:</strong> Menyaring debu dan kotoran yang masuk bersama udara.</li>
        <li><strong>Selaput lendir:</strong> Menghangatkan dan melembapkan udara agar sesuai dengan suhu tubuh sebelum menuju paru-paru.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hidung adalah pintu masuk udara yang dilengkapi rambut hidung (penyaring debu) dan selaput lendir (penghangat & pelembap udara)."
  },
  {
    id: "b3-l2",
    soal: "Perhatikan gambar anatomi organ pernapasan manusia berikut! Proses pertukaran gas oksigen (O2) dan karbon dioksida (CO2) dengan pembuluh darah terjadi pada bagian yang ditunjuk oleh huruf ....",
    gambar: "img/ipas5-bab3-soal-organ-pernapasan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi sistem pernapasan manusia dengan 4 penanda huruf tanpa teks nama: P menunjuk trakea, Q menunjuk bronkus, R menunjuk alveolus (gelembung halus di ujung bronkiolus), dan S menunjuk diafragma.",
    opsi: [
      "P",
      "Q",
      "R",
      "S"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. R.</strong></p>
      <ul>
        <li><strong>P (Trakea):</strong> Menyaring kotoran halus dengan rambut getar (silia).</li>
        <li><strong>Q (Bronkus):</strong> Cabang trakea menuju paru-paru kanan dan kiri.</li>
        <li><strong>R (Alveolus):</strong> Gelembung-gelembung udara halus di ujung bronkiolus yang menjadi tempat <strong>pertukaran O<sub>2</sub> dan CO<sub>2</sub></strong> dengan darah.</li>
        <li><strong>S (Diafragma):</strong> Otot sekat antara rongga dada dan rongga perut.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pertukaran oksigen dan karbon dioksida di paru-paru selalu terjadi di ALVEOLUS."
  },
  {
    id: "b3-l3",
    soal: "Saat Rina menarik napas dalam-dalam (inspirasi) menggunakan pernapasan perut, perubahan yang terjadi pada otot diafragma dan rongga dadanya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "diafragma mendatar dan rongga dada membesar sehingga udara masuk ke paru-paru",
      "diafragma melengkung ke atas dan rongga dada mengecil sehingga udara masuk",
      "diafragma mendatar dan rongga dada mengecil sehingga udara keluar",
      "diafragma melengkung ke atas dan rongga dada membesar sehingga udara keluar"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. diafragma mendatar dan rongga dada membesar sehingga udara masuk ke paru-paru.</strong></p>
      <ul>
        <li><strong>Inspirasi (menarik napas):</strong> Otot diafragma berkontraksi menjadi <strong>mendatar</strong>, rongga dada <strong>membesar</strong>, tekanan udara di paru-paru mengecil sehingga udara luar masuk.</li>
        <li><strong>Ekspirasi (mengembuskan napas):</strong> Diafragma melengkung ke atas dan rongga dada mengecil sehingga udara keluar.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat: INspirasi = udara IN (masuk) → rongga dada membesar & diafragma mendatar."
  },
  {
    id: "b3-l4",
    soal: "Ketika kita mengunyah nasi putih cukup lama di dalam mulut, lama-kelamaan nasi akan terasa sedikit manis. Hal ini menunjukkan terjadinya pencernaan kimiawi di mulut yang dibantu oleh enzim ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pepsin",
      "renin",
      "asam klorida (HCl)",
      "ptialin (amilase)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. ptialin (amilase).</strong></p>
      <p>Di dalam mulut, selain pencernaan mekanik oleh gigi dan lidah, terjadi pencernaan kimiawi oleh <strong>enzim ptialin (amilase)</strong> pada air liur yang berfungsi mengubah zat tepung (karbohidrat) menjadi zat gula sehingga nasi terasa manis.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Enzim ptialin (amilase) terdapat di mulut (air liur) dan mengubah zat tepung menjadi gula."
  },
  {
    id: "b3-l5",
    soal: "Makanan yang sudah dikunyah di mulut akan didorong menuju lambung melalui kerongkongan dengan gerakan meremas-remas. Nama gerakan tersebut dan organ tempat terjadinya penyerapan utama sari-sari makanan secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gerak inspirasi dan lambung",
      "gerak peristaltik dan usus halus",
      "gerak peristaltik dan usus besar",
      "gerak kontraksi dan kerongkongan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. gerak peristaltik dan usus halus.</strong></p>
      <ul>
        <li><strong>Kerongkongan (esofagus):</strong> Mendorong makanan ke lambung dengan <strong>gerak peristaltik</strong>.</li>
        <li><strong>Usus halus:</strong> Tempat utama <strong>penyerapan sari-sari makanan</strong> ke dalam darah.</li>
        <li><strong>Usus besar:</strong> Menyerap kembali air dan garam mineral serta membusukkan sisa makanan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kerongkongan = gerak peristaltik; Usus halus = serap sari makanan; Usus besar = serap air & pembusukan sisa makanan."
  },
  {
    id: "b3-l6",
    soal: "Budi sering menunda waktu makan siang hingga sore hari dan sangat gemar mengonsumsi jajanan yang terlalu pedas serta asam. Akibatnya, perut bagian atasnya sering terasa perih dan mual. Gangguan pencernaan yang dialami Budi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "maag",
      "diare",
      "sembelit (konstipasi)",
      "bronkitis"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. maag.</strong></p>
      <ul>
        <li><strong>Maag:</strong> Iritasi atau peradangan dinding lambung akibat pola makan tidak teratur (telat makan) atau konsumsi makanan terlalu pedas dan asam.</li>
        <li><strong>Diare:</strong> Buang air besar encer akibat infeksi kuman.</li>
        <li><strong>Sembelit:</strong> Sulit buang air besar karena kurang serat dan air putih.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hubungkan penyebabnya: telat makan/pedas → Maag; kurang serat/air → Sembelit; makanan tercemar kuman → Diare."
  },
  {
    id: "b3-l7",
    soal: "Anak-anak usia sekolah dasar sedang berada pada masa pertumbuhan yang cepat, sehingga membutuhkan zat gizi yang berperan sebagai zat pembangun untuk pertumbuhan dan memperbaiki sel tubuh yang rusak. Contoh kelompok makanan yang kaya akan zat gizi tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "nasi, kentang, roti, dan singkong",
      "wortel, pepaya, jeruk, dan bayam",
      "ikan, telur, tempe, dan kacang-kacangan",
      "minyak goreng, mentega, dan margarin"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. ikan, telur, tempe, dan kacang-kacangan.</strong></p>
      <p>Zat gizi yang berfungsi sebagai <strong>zat pembangun</strong> adalah <strong>protein</strong>. Sumber protein yang baik meliputi ikan, telur, daging, susu, tahu, tempe, dan kacang-kacangan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Karbohidrat & Lemak = Zat Tenaga; Protein = Zat Pembangun; Vitamin & Mineral = Zat Pengatur."
  },
  {
    id: "b3-l8",
    soal: "Untuk menjaga kesehatan mata agar tidak mudah mengalami gangguan penglihatan serta memperkuat pertumbuhan tulang dan gigi, tubuh kita memerlukan asupan vitamin dan mineral yang tepat, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "vitamin C untuk mata, serta zat besi untuk tulang",
      "vitamin A untuk mata, serta vitamin D dan kalsium untuk tulang",
      "vitamin D untuk mata, serta karbohidrat untuk gigi",
      "vitamin A untuk tulang, serta lemak untuk kesehatan mata"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. vitamin A untuk mata, serta vitamin D dan kalsium untuk tulang.</strong></p>
      <ul>
        <li><strong>Vitamin A</strong> (wortel, pepaya, bayam) menjaga kesehatan mata.</li>
        <li><strong>Vitamin D dan mineral kalsium</strong> (susu, ikan teri) membantu pembentukan dan kekuatan tulang serta gigi.</li>
        <li><strong>Zat besi</strong> membantu pembentukan sel darah merah, sedangkan <strong>vitamin C</strong> menjaga daya tahan tubuh.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Vit A = Mata; Vit C = Daya tahan; Vit D & Kalsium = Tulang & Gigi; Zat Besi = Sel darah merah."
  },
  {
    id: "b3-l9",
    soal: "Perhatikan skema sistem peredaran darah manusia berikut! Urutan aliran darah pada peredaran darah kecil yang benar ditunjukkan oleh nomor ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="220" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Paru-paru (5) -->
        <rect x="225" y="24" width="150" height="32" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
        <text x="300" y="45" font-size="13" font-weight="bold" fill="#0369A1" text-anchor="middle">(5) Paru-Paru</text>

        <!-- Jalur Luar Kiri: Tubuh -> (1) -->
        <polyline points="220,196 90,196 90,104 185,104" fill="none" stroke="#2563EB" stroke-width="2.5"/>
        <polygon points="193,104 183,99 183,109" fill="#2563EB"/>

        <!-- Jembatan Putih -->
        <line x1="140" y1="96" x2="140" y2="112" stroke="#F8FAFC" stroke-width="8"/>

        <!-- Jalur Dalam Kiri: (2) -> (5) -->
        <polyline points="195,140 140,140 140,40 217,40" fill="none" stroke="#0284C7" stroke-width="2.5"/>
        <polygon points="225,40 215,35 215,45" fill="#0284C7"/>

        <!-- Jalur Kanan Atas: (5) -> (3) -->
        <polyline points="375,40 460,40 460,104 413,104" fill="none" stroke="#DC2626" stroke-width="2.5"/>
        <polygon points="405,104 415,99 415,109" fill="#DC2626"/>

        <!-- Jalur Kanan Bawah: (4) -> (6) -->
        <polyline points="405,140 460,140 460,196 388,196" fill="none" stroke="#DC2626" stroke-width="2.5"/>
        <polygon points="380,196 390,191 390,201" fill="#DC2626"/>

        <!-- Jantung 4 Ruang -->
        <rect x="195" y="86" width="105" height="36" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
        <text x="247" y="109" font-size="13" font-weight="bold" fill="#1E3A8A" text-anchor="middle">(1)</text>

        <rect x="195" y="122" width="105" height="36" fill="#BFDBFE" stroke="#2563EB" stroke-width="1.8"/>
        <text x="247" y="145" font-size="13" font-weight="bold" fill="#1E3A8A" text-anchor="middle">(2)</text>

        <rect x="300" y="86" width="105" height="36" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
        <text x="352" y="109" font-size="13" font-weight="bold" fill="#991B1B" text-anchor="middle">(3)</text>

        <rect x="300" y="122" width="105" height="36" fill="#FECACA" stroke="#DC2626" stroke-width="1.8"/>
        <text x="352" y="145" font-size="13" font-weight="bold" fill="#991B1B" text-anchor="middle">(4)</text>

        <!-- Panah Internal Jantung -->
        <polygon points="247,127 242,118 252,118" fill="#1D4ED8"/>
        <polygon points="352,127 347,118 357,118" fill="#B91C1C"/>

        <!-- Seluruh Tubuh (6) -->
        <rect x="220" y="180" width="160" height="32" rx="8" fill="#F1F5F9" stroke="#475569" stroke-width="1.8"/>
        <text x="300" y="201" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">(6) Seluruh Tubuh</text>
      </svg>
    `,
    gambarCaption: "Skema peredaran darah manusia: (1) Serambi kanan, (2) Bilik kanan, (3) Serambi kiri, (4) Bilik kiri, (5) Paru-paru, dan (6) Seluruh tubuh.",
    opsi: [
      "(4) → (6) → (1)",
      "(1) → (5) → (4)",
      "(3) → (6) → (2)",
      "(2) → (5) → (3)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. (2) → (5) → (3).</strong></p>
      <ul>
        <li><strong>Peredaran darah kecil</strong> mengalir dari jantung ke paru-paru lalu kembali ke jantung: <strong>Bilik Kanan (2) → Paru-Paru (5) → Serambi Kiri (3)</strong>.</li>
        <li><strong>Peredaran darah besar</strong> mengalir dari <strong>Bilik Kiri (4) → Seluruh Tubuh (6) → Serambi Kanan (1)</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Peredaran kecil: Bilik Kanan → Paru-Paru → Serambi Kiri. Peredaran besar: Bilik Kiri → Seluruh Tubuh → Serambi Kanan."
  },
  {
    id: "b3-l10",
    soal: "Perbedaan utama antara pembuluh darah arteri (nadi) dan pembuluh darah vena (balik) yang paling tepat adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "arteri mengalirkan darah keluar dari jantung dengan dinding tebal, sedangkan vena mengalirkan darah menuju jantung dengan dinding tipis",
      "arteri mengalirkan darah menuju jantung, sedangkan vena mengalirkan darah keluar dari jantung",
      "arteri memiliki banyak katup dan terletak dekat kulit, sedangkan vena berdinding tipis dan tidak terasa denyutnya",
      "arteri selalu membawa darah kaya karbon dioksida, sedangkan vena selalu membawa darah kaya oksigen"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A.</strong></p>
      <ul>
        <li><strong>Arteri (Nadi):</strong> Mengalirkan darah <strong>keluar dari jantung</strong>, berdinding tebal &amp; elastis, denyut terasa, umumnya membawa darah kaya O<sub>2</sub>.</li>
        <li><strong>Vena (Balik):</strong> Mengalirkan darah <strong>menuju ke jantung</strong>, berdinding tipis, memiliki katup, dekat permukaan kulit, umumnya membawa darah kaya CO<sub>2</sub>.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ingat: Vena = pembuluh BALIK (kembali ke jantung); Arteri = pembuluh NADI (keluar dari jantung, denyut terasa)."
  },
  {
    id: "b3-l11",
    soal: "Sari akhir-akhir ini sering merasa cepat lelah, pusing, dan wajahnya tampak pucat. Setelah diperiksa dokter, ternyata ia mengalami kekurangan sel darah merah akibat kurang asupan zat besi. Gangguan peredaran darah yang dialami Sari adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "hipertensi",
      "jantung koroner",
      "anemia",
      "stroke"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. anemia.</strong></p>
      <p><strong>Anemia</strong> adalah gangguan peredaran darah akibat kekurangan sel darah merah (hemoglobin) atau kekurangan zat besi sehingga tubuh terasa lemas, pusing, dan pucat. Penanganannya antara lain dengan mengonsumsi makanan kaya zat besi seperti bayam dan hati.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Anemia = kurang sel darah merah/zat besi (lemas, pucat); Hipertensi = tekanan darah tinggi; Jantung koroner = penyumbatan pembuluh darah jantung."
  },
  {
    id: "b3-l12",
    soal: "Saat lengan kita ditekuk di bagian siku, tulang lengan hanya dapat digerakkan ke satu arah seperti pintu. Sementara itu, tulang lengan atas pada bahu dapat diputar ke segala arah. Jenis sendi pada siku dan bahu secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "sendi peluru dan sendi engsel",
      "sendi engsel dan sendi peluru",
      "sendi putar dan sendi engsel",
      "sendi engsel dan sendi putar"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. sendi engsel dan sendi peluru.</strong></p>
      <ul>
        <li><strong>Sendi engsel:</strong> Memungkinkan gerakan <strong>satu arah</strong>, terdapat pada <strong>siku dan lutut</strong>.</li>
        <li><strong>Sendi peluru:</strong> Memungkinkan gerakan <strong>ke segala arah</strong>, terdapat pada <strong>bahu dan panggul</strong>.</li>
        <li><strong>Sendi putar:</strong> Memungkinkan gerakan memutar, terdapat pada tulang leher.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Engsel pintu = 1 arah (siku, lutut); Peluru = segala arah (bahu, panggul); Putar = memutar (leher)."
  },
  {
    id: "b3-l13",
    soal: "Perhatikan ilustrasi tiga kelainan bentuk tulang belakang akibat kebiasaan duduk yang salah berikut! Kelainan tulang belakang yang membengkok ke samping menyerupai huruf S seperti ditunjukkan oleh gambar Z disebut ....",
    gambar: "img/ipas5-bab3-soal-kelainan-tulang.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan 3 kelainan tulang belakang tanpa teks nama: X menunjukkan tulang punggung membungkuk ke depan (kifosis), Y menunjukkan tulang punggung melengkung ke belakang (lordosis), dan Z menunjukkan tulang punggung membengkok ke samping kiri/kanan seperti huruf S (skoliosis).",
    opsi: [
      "kifosis",
      "lordosis",
      "skoliosis",
      "anemia"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. skoliosis.</strong></p>
      <ul>
        <li><strong>X (Kifosis):</strong> Tulang belakang membungkuk ke depan.</li>
        <li><strong>Y (Lordosis):</strong> Tulang belakang melengkung ke belakang (perut menonjol ke depan).</li>
        <li><strong>Z (Skoliosis):</strong> Tulang belakang membengkok ke kiri atau ke kanan membentuk huruf S.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ingat huruf awal S: Skoliosis = membengkok ke Samping seperti huruf S."
  },
  {
    id: "b3-l14",
    soal: "Organ-organ dalam tubuh seperti lambung dan usus tetap bekerja mencerna makanan meskipun kita sedang tertidur pulas. Jenis otot yang menyusun dinding lambung dan usus tersebut beserta cara kerjanya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "otot polos, bekerja secara tidak sadar dan tidak mudah lelah",
      "otot lurik, bekerja secara sadar sesuai perintah otak",
      "otot jantung, bekerja secara sadar dan cepat lelah",
      "otot rangka, bekerja secara tidak sadar dan terus-menerus"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. otot polos, bekerja secara tidak sadar dan tidak mudah lelah.</strong></p>
      <ul>
        <li><strong>Otot polos:</strong> Terdapat pada organ dalam (lambung, usus, pembuluh darah), bekerja <strong>tidak sadar</strong>, lambat, dan tidak mudah lelah.</li>
        <li><strong>Otot lurik (rangka):</strong> Melekat pada tulang, bekerja sadar, cepat lelah.</li>
        <li><strong>Otot jantung:</strong> Hanya terdapat pada dinding jantung, bekerja tidak sadar terus-menerus.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Otot polos = organ dalam (tidak sadar); Otot lurik = melekat di tulang (sadar); Otot jantung = dinding jantung (tidak sadar)."
  },
  {
    id: "b3-l15",
    soal: "Manakah di bawah ini yang merupakan penerapan pola hidup sehat yang tepat bagi siswa kelas V untuk menjaga seluruh sistem organ tubuh tetap kuat?",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "tidur larut malam hingga pukul 23.00 dan mengganti makan siang dengan minuman manis",
      "membiasakan cuci tangan pakai sabun, makan gizi seimbang, olahraga minimal 30 menit sehari, dan tidur 8–10 jam",
      "menghindari olahraga agar otot tidak lelah serta duduk membungkuk saat bermain gawai",
      "hanya makan nasi dan lauk gorengan setiap hari tanpa mengonsumsi sayur dan buah"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B.</strong></p>
      <p>Empat pilar pola hidup sehat meliputi <strong>gizi seimbang</strong> (makanan pokok, lauk berprotein, sayur, buah, dan air putih), <strong>olahraga rutin</strong> minimal 30 menit/hari, <strong>kebersihan diri</strong> (seperti CTPS), serta <strong>istirahat cukup</strong> (tidur malam 8–10 jam untuk anak usia SD).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "4 Pilar Hidup Sehat: Gizi Seimbang + Olahraga Rutin + Kebersihan Diri + Istirahat Cukup (8–10 jam)."
  }
],
      sas: [
  {
    id: "b3-s1",
    soal: "Perhatikan skema mekanisme pernapasan perut pada Kondisi X berikut! Berdasarkan arah panah udara dan posisi otot sekat di bawah paru-paru, proses yang sedang berlangsung adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="34" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">Kondisi X</text>

        <!-- Panah Udara Keluar -->
        <line x1="300" y1="78" x2="300" y2="46" stroke="#DC2626" stroke-width="3"/>
        <polygon points="300,39 294,49 306,49" fill="#DC2626"/>
        <text x="345" y="56" font-size="11" font-weight="bold" fill="#B91C1C">Arah Udara</text>

        <!-- Trakea -->
        <rect x="290" y="68" width="20" height="36" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="1.5"/>

        <!-- Paru-paru Mengecil -->
        <path d="M 290 98 C 250 98 232 125 236 162 C 248 166 276 160 290 150 Z" fill="#FECACA" stroke="#DC2626" stroke-width="2"/>
        <path d="M 310 98 C 350 98 368 125 364 162 C 352 166 324 160 310 150 Z" fill="#FECACA" stroke="#DC2626" stroke-width="2"/>

        <!-- Panah Rongga Dada Mengecil -->
        <line x1="195" y1="130" x2="225" y2="130" stroke="#2563EB" stroke-width="2.5"/>
        <polygon points="231,130 222,125 222,135" fill="#2563EB"/>
        <line x1="405" y1="130" x2="375" y2="130" stroke="#2563EB" stroke-width="2.5"/>
        <polygon points="369,130 378,125 378,135" fill="#2563EB"/>

        <!-- Diafragma Melengkung ke Atas -->
        <path d="M 225 182 Q 300 146 375 182" fill="none" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>
        <line x1="300" y1="186" x2="300" y2="168" stroke="#0F172A" stroke-width="2"/>
        <polygon points="300,162 296,170 304,170" fill="#0F172A"/>
        <text x="300" y="200" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">Otot P</text>
      </svg>
    `,
    gambarCaption: "Skema mekanisme ekspirasi (mengembuskan napas) pada pernapasan perut: otot diafragma (Otot P) melengkung ke atas, rongga dada mengecil, sehingga udara terdorong keluar dari paru-paru.",
    opsi: [
      "inspirasi, karena otot diafragma mendatar dan udara masuk ke paru-paru",
      "inspirasi, karena rongga dada membesar dan udara keluar dari paru-paru",
      "ekspirasi, karena otot diafragma melengkung ke atas dan rongga dada mengecil sehingga udara keluar",
      "ekspirasi, karena otot diafragma mendatar sehingga tekanan udara di paru-paru menurun"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. ekspirasi, karena otot diafragma melengkung ke atas dan rongga dada mengecil sehingga udara keluar.</strong></p>
      <p>Pada gambar Kondisi X terlihat panah udara mengarah <strong>keluar</strong> dari paru-paru, rongga dada <strong>mengecil</strong>, dan otot diafragma (Otot P) <strong>melengkung ke atas</strong>. Keadaan ini menunjukkan proses <strong>mengembuskan napas (ekspirasi)</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat: EKspirasi = udara EXIT (keluar) → rongga dada mengecil dan diafragma melengkung ke atas."
  },
  {
    id: "b3-s2",
    soal: "Damar sering mengalami sesak napas disertai bunyi mengi setiap kali menghirup udara dingin atau debu di ruangan yang jarang dibersihkan. Gangguan pernapasan yang dialami Damar beserta upaya pencegahan yang tepat adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "asma, dicegah dengan menjaga kebersihan rumah dari debu dan menghindari asap rokok",
      "TBC, dicegah dengan minum air es setiap pagi agar tenggorokan segar",
      "influenza, dicegah dengan tidur larut malam tanpa menggunakan selimut",
      "bronkitis, dicegah dengan berolahraga di dekat jalan raya yang penuh asap kendaraan"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. asma, dicegah dengan menjaga kebersihan rumah dari debu dan menghindari asap rokok.</strong></p>
      <p><strong>Asma</strong> adalah gangguan pernapasan berupa penyempitan saluran napas yang sering dipicu oleh alergi debu, udara dingin, atau asap rokok. Pencegahannya dilakukan dengan menghindari pemicu (debu, asap rokok), memakai masker di tempat berdebu, dan menjaga kebersihan lingkungan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Asma = penyempitan saluran napas (dipicu debu/dingin/asap); Bronkitis = radang bronkus; Influenza = infeksi virus flu."
  },
  {
    id: "b3-s3",
    soal: "Perhatikan gambar anatomi sistem pencernaan manusia berikut! Organ yang ditunjuk oleh huruf Q menghasilkan getah pencernaan yang berfungsi untuk ....",
    gambar: "img/ipas5-bab3-sas-organ-pencernaan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi sistem pencernaan manusia dengan 4 penanda huruf tanpa teks nama: P menunjuk kerongkongan, Q menunjuk lambung, R menunjuk usus halus, dan S menunjuk usus besar.",
    opsi: [
      "mengubah zat tepung menjadi zat gula dengan enzim ptialin",
      "membunuh kuman dengan asam klorida (HCl) dan mencerna protein dengan enzim pepsin",
      "menyerap sari-sari makanan secara utama ke dalam pembuluh darah",
      "membusukkan sisa makanan dengan bantuan bakteri E. coli"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. membunuh kuman dengan asam klorida (HCl) dan mencerna protein dengan enzim pepsin.</strong></p>
      <ul>
        <li><strong>P (Kerongkongan):</strong> Mendorong makanan ke lambung dengan gerak peristaltik.</li>
        <li><strong>Q (Lambung):</strong> Menghasilkan getah lambung berisi <strong>HCl</strong> (membunuh kuman), <strong>enzim pepsin</strong> (mengubah protein menjadi pepton), dan <strong>enzim renin</strong> (mengendapkan protein susu).</li>
        <li><strong>R (Usus halus):</strong> Menyerap sari-sari makanan.</li>
        <li><strong>S (Usus besar):</strong> Menyerap air dan membusukkan sisa makanan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tiga zat penting di lambung: HCl (bunuh kuman), Pepsin (protein → pepton), dan Renin (endapkan protein susu)."
  },
  {
    id: "b3-s4",
    soal: "Lala jarang mengonsumsi sayur, buah, serta kurang minum air putih setiap hari. Akibatnya, fesesnya menjadi keras sehingga ia kesulitan buang air besar. Gangguan pencernaan yang dialami Lala dan organ yang paling berkaitan dengan penyerapan air pada sisa makanan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "diare, berkaitan dengan kerongkongan",
      "maag, berkaitan dengan lambung",
      "diare, berkaitan dengan usus halus",
      "sembelit (konstipasi), berkaitan dengan usus besar"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. sembelit (konstipasi), berkaitan dengan usus besar.</strong></p>
      <p><strong>Sembelit (konstipasi)</strong> adalah kondisi sulit buang air besar karena kurang asupan serat (sayur dan buah) serta air putih. Organ yang berperan mengatur penyerapan kembali air pada sisa makanan adalah <strong>usus besar</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kurang serat & air putih → feses keras (Sembelit/Konstipasi); organ penyerap air sisa makanan = Usus Besar."
  },
  {
    id: "b3-s5",
    soal: "Sebelum mengikuti lomba lari maraton, seorang atlet mengonsumsi makanan pokok seperti nasi dan roti sebagai sumber tenaga utama, serta sedikit alpukat sebagai cadangan energi. Kedua jenis zat gizi yang dimaksud secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "karbohidrat dan lemak",
      "protein dan vitamin",
      "mineral dan air",
      "vitamin dan karbohidrat"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. karbohidrat dan lemak.</strong></p>
      <ul>
        <li><strong>Karbohidrat</strong> (nasi, roti, jagung, kentang) merupakan sumber energi (tenaga) utama tubuh.</li>
        <li><strong>Lemak</strong> (alpukat, kacang tanah, ikan laut) berfungsi sebagai cadangan energi dan menjaga suhu tubuh tetap hangat.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kelompok Zat Tenaga terdiri dari Karbohidrat (tenaga utama) dan Lemak (cadangan energi)."
  },
  {
    id: "b3-s6",
    soal: "Darah yang kaya oksigen (O2) dari jantung harus dipompa menuju seluruh tubuh agar sel-sel tubuh mendapatkan oksigen, lalu darah yang kaya karbon dioksida (CO2) kembali masuk ke jantung. Jalur peredaran darah besar tersebut secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bilik kanan → paru-paru → serambi kiri",
      "serambi kiri → seluruh tubuh → bilik kanan",
      "bilik kiri → seluruh tubuh → serambi kanan",
      "bilik kiri → paru-paru → serambi kanan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. bilik kiri → seluruh tubuh → serambi kanan.</strong></p>
      <p>Ingat prinsip ruang jantung:</p>
      <ul>
        <li><strong>Bilik</strong> selalu bertugas <strong>memompa darah keluar</strong>, sedangkan <strong>Serambi</strong> bertugas <strong>menerima darah masuk</strong>.</li>
        <li>Sisi <strong>kiri</strong> jantung berisi darah kaya O<sub>2</sub>, sehingga <strong>bilik kiri</strong> memompa darah kaya O<sub>2</sub> ke <strong>seluruh tubuh</strong>, lalu darah kaya CO<sub>2</sub> kembali ke <strong>serambi kanan</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Peredaran Besar = Bilik Kiri → Seluruh Tubuh → Serambi Kanan (selalu diawali BILIK dan diakhiri SERAMBI)."
  },
  {
    id: "b3-s7",
    soal: "Pak Hendra gemar mengonsumsi makanan berlemak tinggi dan jarang berolahraga. Dokter memperingatkan bahwa kebiasaan tersebut dapat memicu penumpukan lemak yang menyumbat pembuluh darah di jantung. Gangguan peredaran darah yang dimaksud dokter adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "anemia",
      "jantung koroner",
      "skoliosis",
      "asma"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. jantung koroner.</strong></p>
      <p><strong>Jantung koroner</strong> terjadi akibat penyumbatan pembuluh darah yang menyuplai darah ke otot jantung oleh tumpukan lemak (kolesterol). Pencegahan utamanya adalah mengurangi makanan berlemak berlebihan dan rutin berolahraga.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Penyumbatan pembuluh darah jantung oleh lemak = Jantung Koroner; tekanan darah tinggi = Hipertensi."
  },
  {
    id: "b3-s8",
    soal: "Rangka kepala (tengkorak) serta tulang rusuk dan tulang dada memiliki peran yang sangat vital bagi kelangsungan hidup manusia. Fungsi utama kedua bagian rangka tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menghasilkan gerakan aktif tanpa bantuan otot",
      "memompa darah dan mencerna makanan di dalam tubuh",
      "menghubungkan tangan dan kaki agar bisa berputar bebas",
      "melindungi organ dalam yang lunak, yaitu otak, jantung, dan paru-paru"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. melindungi organ dalam yang lunak, yaitu otak, jantung, dan paru-paru.</strong></p>
      <p>Salah satu fungsi utama rangka (alat gerak pasif) adalah <strong>melindungi organ dalam yang lunak</strong>: tengkorak melindungi otak, sedangkan tulang rusuk dan tulang dada melindungi jantung serta paru-paru.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tulang adalah alat gerak PASIF yang berfungsi menegakkan tubuh, tempat melekatnya otot, dan melindungi organ vital."
  },
  {
    id: "b3-s9",
    soal: "Saat kita mengangkat tas sekolah dengan tangan, otot lengan berkontraksi sesuai keinginan kita, tetapi lama-kelamaan terasa pegal. Berbeda dengan otot penyusun dinding jantung yang terus berdenyut tanpa henti seumur hidup tanpa kita sadari. Pasangan jenis otot yang dimaksud secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "otot lurik (rangka) dan otot jantung",
      "otot polos dan otot lurik (rangka)",
      "otot jantung dan otot polos",
      "otot polos dan otot jantung"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. otot lurik (rangka) dan otot jantung.</strong></p>
      <ul>
        <li><strong>Otot lurik (rangka):</strong> Melekat pada tulang (seperti lengan dan kaki), bekerja secara <strong>sadar</strong> sesuai perintah otak, dan cepat lelah.</li>
        <li><strong>Otot jantung:</strong> Hanya terdapat pada dinding jantung, bekerja secara <strong>tidak sadar</strong> terus-menerus tanpa berhenti.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Sadar & cepat lelah = Otot Lurik; Tidak sadar di dinding jantung = Otot Jantung; Tidak sadar di lambung/usus = Otot Polos."
  },
  {
    id: "b3-s10",
    soal: "Dika memiliki kebiasaan belajar sambil duduk membungkuk di depan meja yang terlalu rendah dan jarang mengonsumsi air putih. Jika kebiasaan tersebut dibiarkan terus-menerus, dua gangguan kesehatan yang paling berisiko dialami Dika adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "skoliosis (rangka) dan asma (pernapasan)",
      "lordosis (rangka) dan anemia (peredaran darah)",
      "kifosis (rangka) dan sembelit atau dehidrasi (pencernaan)",
      "hipertensi (peredaran darah) dan bronkitis (pernapasan)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. kifosis (rangka) dan sembelit atau dehidrasi (pencernaan).</strong></p>
      <ul>
        <li>Kebiasaan duduk <strong>membungkuk ke depan</strong> berisiko menyebabkan kelainan tulang belakang <strong>kifosis</strong>.</li>
        <li>Kebiasaan <strong>jarang minum air putih</strong> mengganggu kelancaran pencernaan sehingga memicu <strong>sembelit</strong> serta <strong>dehidrasi</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Pada soal studi kasus pola hidup, pasangkan setiap kebiasaan dengan organ terdampaknya: membungkuk → kifosis; kurang minum → sembelit/dehidrasi."
  }
],
    },

    // =====================================================================
    // BAB 4
    // =====================================================================
    {
      id: "bab-4",
      nomor: 4,
      judul: "Magnet, Listrik, dan Teknologi untuk Kehidupan",

      materi: [
  {
    judul: "Subbab 1: Sifat-Sifat Magnet dan Benda Magnetis",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <!-- Panel Kiri: Tolak-Menolak -->
        <rect x="6" y="6" width="188" height="153" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="100" y="25" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Kutub Senama: Tolak-Menolak</text>

        <!-- Panah menjauh -->
        <line x1="82" y1="50" x2="44" y2="50" stroke="#EF4444" stroke-width="2"/>
        <polygon points="37,50 45,45 45,55" fill="#EF4444"/>
        <line x1="118" y1="50" x2="156" y2="50" stroke="#EF4444" stroke-width="2"/>
        <polygon points="163,50 155,45 155,55" fill="#EF4444"/>

        <!-- Magnet Kiri -->
        <rect x="22" y="68" width="32" height="28" fill="#2563EB"/>
        <rect x="54" y="68" width="32" height="28" fill="#DC2626"/>
        <text x="38" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">S</text>
        <text x="70" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">U</text>

        <!-- Magnet Kanan -->
        <rect x="114" y="68" width="32" height="28" fill="#DC2626"/>
        <rect x="146" y="68" width="32" height="28" fill="#2563EB"/>
        <text x="130" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">U</text>
        <text x="162" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">S</text>

        <text x="100" y="122" font-size="10" font-weight="bold" fill="#B91C1C" text-anchor="middle">U &harr; U saling menolak</text>
        <text x="100" y="139" font-size="9.5" fill="#475569" text-anchor="middle">(Begitu juga S &harr; S)</text>

        <!-- Panel Kanan: Tarik-Menarik -->
        <rect x="206" y="6" width="188" height="153" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="25" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Kutub Tak Senama: Tarik-Menarik</text>

        <!-- Panah mendekat -->
        <line x1="238" y1="50" x2="280" y2="50" stroke="#16A34A" stroke-width="2"/>
        <polygon points="287,50 279,45 279,55" fill="#16A34A"/>
        <line x1="362" y1="50" x2="320" y2="50" stroke="#16A34A" stroke-width="2"/>
        <polygon points="313,50 321,45 321,55" fill="#16A34A"/>

        <!-- Magnet Kiri -->
        <rect x="222" y="68" width="32" height="28" fill="#2563EB"/>
        <rect x="254" y="68" width="32" height="28" fill="#DC2626"/>
        <text x="238" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">S</text>
        <text x="270" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">U</text>

        <!-- Magnet Kanan -->
        <rect x="314" y="68" width="32" height="28" fill="#2563EB"/>
        <rect x="346" y="68" width="32" height="28" fill="#DC2626"/>
        <text x="330" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">S</text>
        <text x="362" y="86" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">U</text>

        <text x="300" y="122" font-size="10" font-weight="bold" fill="#15803D" text-anchor="middle">U &rarr; &larr; S saling menarik</text>
        <text x="300" y="139" font-size="9.5" fill="#475569" text-anchor="middle">(Gaya terkuat ada di kedua kutub)</text>
      </svg>
    `,
    gambarCaption: "Interaksi dua kutub magnet: kutub senama (U–U atau S–S) saling menolak, sedangkan kutub tidak senama (U–S) saling menarik.",
    isi: `
      <p><strong>Magnet</strong> adalah benda yang memiliki kemampuan menarik benda-benda tertentu yang terbuat dari logam khusus. Setiap magnet selalu memiliki dua ujung yang disebut <strong>kutub magnet</strong>, yaitu <strong>Kutub Utara (U/N)</strong> dan <strong>Kutub Selatan (S)</strong>.</p>
      <p><strong>Sifat-sifat utama magnet:</strong></p>
      <ul>
        <li><strong>Menarik benda magnetis:</strong> Hanya benda tertentu seperti besi, baja, nikel, dan kobalt yang dapat ditarik kuat oleh magnet.</li>
        <li><strong>Gaya tarik terkuat di kutubnya:</strong> Jika magnet dicelupkan ke serbuk besi, serbuk paling banyak menempel di kedua ujung (kutub), sedangkan bagian tengah gaya tariknya paling lemah.</li>
        <li><strong>Interaksi antarkutub:</strong> Kutub yang <strong>senama</strong> (U dengan U, atau S dengan S) akan <strong>tolak-menolak</strong>, sedangkan kutub yang <strong>tidak senama</strong> (U dengan S) akan <strong>tarik-menarik</strong>.</li>
        <li><strong>Gaya magnet dapat menembus benda tipis:</strong> Magnet tetap bisa menarik klip besi meski terhalang kertas, plastik tipis, atau kaca tipis.</li>
        <li><strong>Memiliki medan magnet:</strong> Daerah di sekitar magnet yang masih dipengaruhi gaya tarik magnet.</li>
      </ul>
      <table>
        <tr>
          <th>Jenis Benda</th>
          <th>Pengertian</th>
          <th>Contoh</th>
        </tr>
        <tr>
          <td><strong>Benda Magnetis</strong></td>
          <td>Dapat ditarik oleh magnet</td>
          <td>Paku besi, jarum, peniti, gunting baja, klip kertas</td>
        </tr>
        <tr>
          <td><strong>Benda Nonmagnetis</strong></td>
          <td>Tidak dapat ditarik oleh magnet</td>
          <td>Kayu, plastik, karet, kertas, kaca, kain, aluminium</td>
        </tr>
      </table>
    `,
    catatan: "Hati-hati jebakan soal: tidak semua logam bisa ditarik magnet! Aluminium (panci), tembaga, emas, dan perak termasuk benda nonmagnetis."
  },
  {
    judul: "Subbab 2: Cara Membuat Magnet dan Pemanfaatannya",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Selain magnet alam, manusia dapat membuat <strong>magnet buatan</strong> dari besi atau baja dengan tiga cara berikut:</p>
      <table>
        <tr>
          <th>Cara Membuat</th>
          <th>Langkah Pembuatan</th>
          <th>Sifat Kemagnetannya</th>
        </tr>
        <tr>
          <td><strong>Menggosok</strong></td>
          <td>Menggosokkan batang magnet pada besi secara <strong>searah</strong> dan berulang-ulang</td>
          <td>Semakin lama digosok, semakin kuat sifat magnetnya</td>
        </tr>
        <tr>
          <td><strong>Induksi (Menempelkan)</strong></td>
          <td>Mendekatkan atau menempelkan besi pada magnet tetap</td>
          <td>Sementara (jika magnet dijauhkan, sifat magnet hilang)</td>
        </tr>
        <tr>
          <td><strong>Elektromagnet (Aliran Listrik)</strong></td>
          <td>Melilitkan kabel berarus listrik (dari baterai) pada paku besi</td>
          <td>Sementara; kekuatan bertambah jika lilitan kabel atau jumlah baterai ditambah</td>
        </tr>
      </table>
      <p><strong>Cara sifat magnet dapat hilang:</strong> Sifat kemagnetan sebuah benda bisa berkurang atau hilang jika <strong>dipanaskan/dibakar</strong>, <strong>dipukul-pukul dengan keras</strong>, atau <strong>dijatuhkan berulang kali</strong>.</p>
      <p><strong>Pemanfaatan magnet dalam kehidupan sehari-hari:</strong></p>
      <ul>
        <li><strong>Kompas:</strong> Jarum magnet yang bebas berputar selalu menunjuk arah utara dan selatan Bumi sebagai penunjuk arah.</li>
        <li><strong>Pintu kulkas dan tutup kotak pensil:</strong> Menggunakan karet bermagnet agar dapat menutup rapat.</li>
        <li><strong>Ujung obeng dan gunting jahit:</strong> Memudahkan mengambil sekrup atau jarum kecil yang jatuh.</li>
        <li><strong>Alat pengangkat besi tua (elektromagnet raksasa):</strong> Memisahkan dan memindahkan rongsokan besi di pelabuhan atau pabrik.</li>
      </ul>
      <div class="formula-box">3 Cara Membuat Magnet: <strong>Gosokan (searah)</strong> &bull; <strong>Induksi</strong> &bull; <strong>Elektromagnet</strong></div>
    `,
    catatan: "Ingat syarat membuat magnet dengan menggosok: arah gosokan HARUS SEARAH (tidak boleh bolak-balik), karena gosokan bolak-balik membuat magnet elementer tidak teratur."
  },
  {
    judul: "Subbab 3: Sumber Listrik, Konduktor, dan Isolator",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p><strong>Listrik</strong> adalah bentuk energi yang mengalir melalui penghantar dalam bentuk <strong>arus listrik</strong>. Arus listrik mengalir dari <strong>kutub positif (+) ke kutub negatif (&minus;)</strong> pada rangkaian yang tertutup.</p>
      <p><strong>Berbagai sumber energi listrik:</strong></p>
      <ul>
        <li><strong>Baterai &amp; Aki (Akumulator):</strong> Mengubah energi kimia menjadi energi listrik (dipakai pada senter, jam dinding, remot, sepeda motor, dan mobil).</li>
        <li><strong>Dinamo &amp; Generator:</strong> Mengubah energi gerak menjadi energi listrik dengan bantuan magnet dan kumparan kawat. Generator raksasa dipakai di pembangkit listrik seperti <strong>PLTA</strong> (air), <strong>PLTB</strong> (angin), dan <strong>PLTU</strong> (uap).</li>
        <li><strong>Panel Surya (Sel Surya):</strong> Mengubah energi cahaya matahari langsung menjadi energi listrik yang ramah lingkungan.</li>
      </ul>
      <p>Berdasarkan kemampuannya menghantarkan arus listrik, bahan dibedakan menjadi dua:</p>
      <table>
        <tr>
          <th>Jenis Bahan</th>
          <th>Kemampuan Menghantar Listrik</th>
          <th>Contoh Bahan</th>
        </tr>
        <tr>
          <td><strong>Konduktor Listrik</strong></td>
          <td>Dapat menghantarkan listrik dengan baik</td>
          <td>Tembaga, aluminium, besi, baja, perak, air keran</td>
        </tr>
        <tr>
          <td><strong>Isolator Listrik</strong></td>
          <td>Tidak dapat menghantarkan listrik</td>
          <td>Plastik, karet, kayu kering, kaca, kain kering, keramik</td>
        </tr>
      </table>
      <div class="formula-box">Contoh Penerapan pada Kabel: Bagian <strong>dalam</strong> memakai <strong>tembaga (konduktor)</strong>, sedangkan pembungkus <strong>luar</strong> memakai <strong>plastik/karet (isolator)</strong> agar aman disentuh.</div>
    `,
    catatan: "Bedakan konduktor listrik dengan benda magnetis! Tembaga dan aluminium TIDAK ditarik magnet, tetapi keduanya adalah KONDUKTOR listrik yang sangat baik."
  },
  {
    judul: "Subbab 4: Rangkaian Listrik Sederhana (Seri dan Paralel)",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 186" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <!-- Panel Kiri: Rangkaian Seri -->
        <rect x="6" y="6" width="188" height="174" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="100" y="24" font-size="11.5" font-weight="bold" fill="#1E293B" text-anchor="middle">Rangkaian Seri (1 Jalur)</text>

        <!-- Kabel Seri -->
        <rect x="34" y="48" width="132" height="82" rx="4" fill="none" stroke="#334155" stroke-width="2.2"/>

        <!-- Lampu 1 Seri -->
        <circle cx="76" cy="48" r="11" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        <line x1="69" y1="41" x2="83" y2="55" stroke="#CA8A04" stroke-width="1.6"/>
        <line x1="83" y1="41" x2="69" y2="55" stroke="#CA8A04" stroke-width="1.6"/>
        <text x="76" y="72" font-size="9.5" font-weight="bold" fill="#854D0E" text-anchor="middle">L1</text>

        <!-- Lampu 2 Seri -->
        <circle cx="124" cy="48" r="11" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        <line x1="117" y1="41" x2="131" y2="55" stroke="#CA8A04" stroke-width="1.6"/>
        <line x1="131" y1="41" x2="117" y2="55" stroke="#CA8A04" stroke-width="1.6"/>
        <text x="124" y="72" font-size="9.5" font-weight="bold" fill="#854D0E" text-anchor="middle">L2</text>

        <!-- Baterai Seri -->
        <rect x="88" y="121" width="24" height="18" fill="#F8FAFC"/>
        <line x1="94" y1="119" x2="94" y2="141" stroke="#DC2626" stroke-width="2.2"/>
        <line x1="106" y1="124" x2="106" y2="136" stroke="#1E293B" stroke-width="3.5"/>
        <text x="84" y="125" font-size="10" font-weight="bold" fill="#DC2626">+</text>
        <text x="111" y="125" font-size="10" font-weight="bold" fill="#1E293B">&minus;</text>
        <text x="100" y="153" font-size="9.5" fill="#475569" text-anchor="middle">Baterai</text>
        <text x="100" y="170" font-size="9" font-weight="bold" fill="#B91C1C" text-anchor="middle">L1 padam &rarr; L2 ikut padam</text>

        <!-- Panel Kanan: Rangkaian Paralel -->
        <rect x="206" y="6" width="188" height="174" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="300" y="24" font-size="11.5" font-weight="bold" fill="#1E293B" text-anchor="middle">Rangkaian Paralel (Bercabang)</text>

        <!-- Kabel Paralel -->
        <rect x="234" y="44" width="132" height="86" rx="4" fill="none" stroke="#334155" stroke-width="2.2"/>
        <line x1="234" y1="86" x2="366" y2="86" stroke="#334155" stroke-width="2.2"/>
        <circle cx="234" cy="86" r="3" fill="#334155"/>
        <circle cx="366" cy="86" r="3" fill="#334155"/>

        <!-- Lampu 1 Paralel -->
        <circle cx="300" cy="44" r="10.5" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        <line x1="293" y1="37" x2="307" y2="51" stroke="#CA8A04" stroke-width="1.6"/>
        <line x1="307" y1="37" x2="293" y2="51" stroke="#CA8A04" stroke-width="1.6"/>
        <text x="300" y="66" font-size="9.5" font-weight="bold" fill="#854D0E" text-anchor="middle">L1</text>

        <!-- Lampu 2 Paralel -->
        <circle cx="300" cy="86" r="10.5" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        <line x1="293" y1="79" x2="307" y2="93" stroke="#CA8A04" stroke-width="1.6"/>
        <line x1="307" y1="79" x2="293" y2="93" stroke="#CA8A04" stroke-width="1.6"/>
        <text x="300" y="108" font-size="9.5" font-weight="bold" fill="#854D0E" text-anchor="middle">L2</text>

        <!-- Baterai Paralel -->
        <rect x="288" y="121" width="24" height="18" fill="#F8FAFC"/>
        <line x1="294" y1="119" x2="294" y2="141" stroke="#DC2626" stroke-width="2.2"/>
        <line x1="306" y1="124" x2="306" y2="136" stroke="#1E293B" stroke-width="3.5"/>
        <text x="284" y="125" font-size="10" font-weight="bold" fill="#DC2626">+</text>
        <text x="311" y="125" font-size="10" font-weight="bold" fill="#1E293B">&minus;</text>
        <text x="300" y="153" font-size="9.5" fill="#475569" text-anchor="middle">Baterai</text>
        <text x="300" y="170" font-size="9" font-weight="bold" fill="#15803D" text-anchor="middle">L1 padam &rarr; L2 tetap nyala</text>
      </svg>
    `,
    gambarCaption: "Perbandingan susunan kabel pada rangkaian seri yang sejajar satu jalur (kiri) dan rangkaian paralel yang bercabang (kanan).",
    isi: `
      <p><strong>Rangkaian listrik</strong> terdiri dari sumber listrik (baterai), penghantar (kabel), beban listrik (lampu), dan <strong>sakelar</strong> (alat penyambung dan pemutus arus). Lampu hanya menyala pada <strong>rangkaian tertutup</strong> (sakelar tersambung), sedangkan pada <strong>rangkaian terbuka</strong> (sakelar terputus) arus tidak mengalir sehingga lampu padam.</p>
      <p>Berdasarkan susunannya, rangkaian listrik dibedakan menjadi <strong>rangkaian seri</strong> dan <strong>rangkaian paralel</strong>:</p>
      <table>
        <tr>
          <th>Pembeda</th>
          <th>Rangkaian Seri</th>
          <th>Rangkaian Paralel</th>
        </tr>
        <tr>
          <td><strong>Susunan kabel</strong></td>
          <td>Sejajar dalam satu jalur (tidak bercabang)</td>
          <td>Bercabang menjadi beberapa jalur</td>
        </tr>
        <tr>
          <td><strong>Nyala lampu</strong></td>
          <td>Lebih redup (tegangan terbagi)</td>
          <td>Lebih terang dan sama terangnya</td>
        </tr>
        <tr>
          <td><strong>Jika 1 lampu padam/putus</strong></td>
          <td>Semua lampu lain ikut padam</td>
          <td>Lampu di cabang lain tetap menyala</td>
        </tr>
        <tr>
          <td><strong>Penggunaan kabel</strong></td>
          <td>Lebih hemat kabel dan biaya</td>
          <td>Membutuhkan kabel lebih banyak</td>
        </tr>
        <tr>
          <td><strong>Contoh penerapan</strong></td>
          <td>Senter, lampu hias pohon Natal</td>
          <td>Instalasi listrik rumah, lampu lalu lintas</td>
        </tr>
      </table>
    `,
    catatan: "Sering ditanyakan: mengapa listrik di rumah dipasang secara PARALEL? Agar saat lampu kamar dimatikan, lampu ruang tamu dan televisi tetap bisa menyala."
  },
  {
    judul: "Subbab 5: Hemat Listrik, Keamanan, dan Teknologi Sehari-hari",
    gambar: "img/ipas5-bab4-teknologi-magnet-listrik.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi berbagai teknologi sehari-hari yang memadukan magnet dan listrik, seperti kereta maglev, bel listrik, pengeras suara, kipas angin, dan mobil listrik.",
    isi: `
      <p>Sebagian besar pembangkit listrik masih menggunakan bahan bakar fosil (seperti batu bara) yang menghasilkan gas penyebab pemanasan global. Oleh karena itu, menghemat listrik juga berarti ikut menjaga Bumi.</p>
      <p><strong>Upaya menghemat energi listrik:</strong></p>
      <ul>
        <li>Mematikan lampu, televisi, dan kipas angin segera setelah tidak digunakan serta mencabut pengisi daya (<em>charger</em>) yang sudah penuh.</li>
        <li>Memanfaatkan cahaya matahari dan sirkulasi udara alami pada siang hari, serta beralih ke <strong>lampu LED</strong> yang lebih hemat daya.</li>
        <li>Mulai memanfaatkan sumber energi alternatif ramah lingkungan seperti <strong>panel surya</strong>.</li>
      </ul>
      <p><strong>Perilaku aman menggunakan listrik:</strong></p>
      <ul>
        <li>Pastikan tangan dalam keadaan <strong>kering</strong> saat menyentuh sakelar atau mencolokkan steker karena air dapat menghantarkan listrik.</li>
        <li>Jangan menumpuk terlalu banyak colokan pada satu stopkontak agar tidak terjadi panas berlebih dan <strong>korsleting (hubungan arus pendek)</strong> yang memicu kebakaran.</li>
        <li>Jauhi kabel listrik yang terkelupas dan jangan bermain layang-layang di dekat tiang listrik.</li>
      </ul>
      <p><strong>Pemanfaatan magnet dan listrik dalam perkembangan teknologi:</strong></p>
      <ul>
        <li><strong>Motor listrik:</strong> Mengubah listrik dan gaya magnet menjadi gerak berputar pada kipas angin, blender, mesin cuci, hingga <strong>mobil dan motor listrik</strong>.</li>
        <li><strong>Bel listrik &amp; pengeras suara (<em>speaker</em>):</strong> Memanfaatkan elektromagnet untuk menghasilkan getaran bunyi.</li>
        <li><strong>Kereta Maglev (<em>Magnetic Levitation</em>):</strong> Menggunakan gaya tolak magnet superkuat agar kereta melayang sedikit di atas rel, sehingga bebas gesekan dan melaju sangat cepat.</li>
      </ul>
      <div class="formula-box">Ingat 3K Listrik: <strong>Kering</strong> tangannya &bull; <strong>Kurangi</strong> pemborosan &bull; <strong>Kontrol</strong> colokan agar tak menumpuk</div>
    `,
    catatan: "Kaitkan di soal cerita: korsleting sering terjadi akibat kabel terkelupas atau colokan menumpuk di satu stopkontak, sedangkan menghemat listrik membantu mengurangi polusi dan perubahan iklim."
  }
],
      latihan: [
  {
    id: "b4-l1",
    soal: "Fajar mendekatkan sebuah magnet batang pada beberapa benda di atas meja, yaitu paku besi, sendok plastik, klip kertas, panci aluminium, dan gunting baja. Kelompok benda yang dapat ditarik kuat oleh magnet (benda magnetis) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "paku besi, sendok plastik, dan panci aluminium",
      "klip kertas, panci aluminium, dan gunting baja",
      "paku besi, klip kertas, dan gunting baja",
      "sendok plastik, panci aluminium, dan klip kertas"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. paku besi, klip kertas, dan gunting baja.</strong></p>
      <ul>
        <li><strong>Benda magnetis</strong> terbuat dari logam khusus seperti besi, baja, nikel, dan kobalt (contoh: paku besi, klip kertas, gunting baja).</li>
        <li><strong>Benda nonmagnetis</strong> tidak dapat ditarik magnet, termasuk plastik serta logam tertentu seperti <strong>aluminium</strong>, tembaga, emas, dan perak.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Hati-hati jebakan soal: tidak semua logam bisa ditarik magnet! Aluminium, tembaga, emas, dan perak termasuk benda nonmagnetis."
  },
  {
    id: "b4-l2",
    soal: "Perhatikan gambar dua buah magnet batang berikut! Jika ujung Q dan ujung R saling didekatkan lalu keduanya saling tolak-menolak, maka jenis kutub pada ujung P dan R secara berurutan adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="160" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Panah Tolak-Menolak -->
        <line x1="260" y1="48" x2="185" y2="48" stroke="#EF4444" stroke-width="2.5"/>
        <polygon points="177,48 187,42 187,54" fill="#EF4444"/>
        <line x1="340" y1="48" x2="415" y2="48" stroke="#EF4444" stroke-width="2.5"/>
        <polygon points="423,48 413,42 413,54" fill="#EF4444"/>
        <text x="300" y="52" font-size="11.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">Tolak-menolak</text>

        <!-- Magnet 1 -->
        <rect x="90" y="76" width="85" height="44" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/>
        <rect x="175" y="76" width="85" height="44" fill="#DC2626" stroke="#334155" stroke-width="1.8"/>
        <text x="132" y="104" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">P</text>
        <text x="217" y="104" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Q (Utara)</text>
        <text x="175" y="144" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Magnet 1</text>

        <!-- Magnet 2 -->
        <rect x="340" y="76" width="85" height="44" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/>
        <rect x="425" y="76" width="85" height="44" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/>
        <text x="382" y="104" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">R</text>
        <text x="467" y="104" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">S</text>
        <text x="425" y="144" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Magnet 2</text>
      </svg>
    `,
    gambarCaption: "Skema interaksi dua magnet batang yang saling tolak-menolak: ujung Q adalah Kutub Utara, sehingga P adalah Kutub Selatan dan R adalah Kutub Utara.",
    opsi: [
      "P = Kutub Selatan dan R = Kutub Utara",
      "P = Kutub Utara dan R = Kutub Selatan",
      "P = Kutub Selatan dan R = Kutub Selatan",
      "P = Kutub Utara dan R = Kutub Utara"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. P = Kutub Selatan dan R = Kutub Utara.</strong></p>
      <ul>
        <li>Setiap magnet memiliki dua kutub berbeda. Karena Q adalah <strong>Kutub Utara</strong>, maka ujung satunya yaitu <strong>P adalah Kutub Selatan</strong>.</li>
        <li>Kutub yang <strong>senama</strong> akan saling <strong>tolak-menolak</strong>. Karena Q (Utara) menolak R, maka <strong>R adalah Kutub Utara</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kutub senama (U–U atau S–S) tolak-menolak; kutub tidak senama (U–S) tarik-menarik."
  },
  {
    id: "b4-l3",
    soal: "Siti ingin membuat magnet buatan dari sebatang paku besi dengan cara menggosokkan magnet tetap pada paku tersebut. Agar paku besi berhasil menjadi magnet, aturan yang wajib dilakukan Siti adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menggosokkan magnet secara bolak-balik dengan cepat",
      "memanaskan paku besi terlebih dahulu sebelum digosok",
      "memukul-mukul paku besi setelah selesai digosok",
      "menggosokkan magnet pada paku besi secara searah dan berulang-ulang"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. menggosokkan magnet pada paku besi secara searah dan berulang-ulang.</strong></p>
      <p>Membuat magnet dengan cara menggosok <strong>harus dilakukan searah</strong> (tidak bolak-balik) agar susunan magnet elementer di dalam besi menjadi teratur. Sementara itu, memanaskan atau memukul-mukul justru akan <strong>menghilangkan</strong> sifat kemagnetan.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Membuat magnet dengan menggosok wajib SEARAH; sedangkan sifat magnet bisa hilang jika dipanaskan, dipukul keras, atau dijatuhkan."
  },
  {
    id: "b4-l4",
    soal: "Perhatikan gambar percobaan pembuatan magnet buatan berikut! Cara pembuatan magnet yang ditunjukkan pada gambar tersebut serta upaya agar daya tariknya semakin kuat adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="180" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Baterai -->
        <rect x="75" y="72" width="110" height="46" rx="6" fill="#334155" stroke="#0F172A" stroke-width="2"/>
        <rect x="185" y="84" width="10" height="22" rx="2" fill="#94A3B8"/>
        <text x="130" y="100" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Baterai</text>
        <text x="172" y="92" font-size="12" font-weight="bold" fill="#FACC15">+</text>
        <text x="86" y="92" font-size="14" font-weight="bold" fill="#CBD5E1">&minus;</text>

        <!-- Paku Besi -->
        <rect x="330" y="86" width="150" height="18" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="1.8"/>
        <rect x="322" y="78" width="10" height="34" rx="2" fill="#64748B" stroke="#475569" stroke-width="1.5"/>
        <polygon points="480,86 502,95 480,104" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
        <text x="410" y="64" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">Paku Besi</text>

        <!-- Kabel + Lilitan -->
        <path d="M 195 95 L 260 95 L 260 140 L 350 140 L 350 82" fill="none" stroke="#EA580C" stroke-width="3"/>
        <path d="M 350 82 C 358 76, 366 112, 374 106 C 382 100, 390 76, 398 82 C 406 88, 414 112, 422 106 C 430 100, 438 76, 446 82 L 446 155 L 50 155 L 50 95 L 75 95" fill="none" stroke="#EA580C" stroke-width="3"/>

        <!-- Klip Kertas menempel di ujung paku -->
        <ellipse cx="516" cy="95" rx="12" ry="5" fill="none" stroke="#2563EB" stroke-width="2.5"/>
        <ellipse cx="534" cy="105" rx="10" ry="4" fill="none" stroke="#2563EB" stroke-width="2.5"/>
        <text x="520" y="132" font-size="11" font-weight="bold" fill="#1D4ED8" text-anchor="middle">Klip Besi</text>
      </svg>
    `,
    gambarCaption: "Skema pembuatan magnet dengan cara elektromagnet: paku besi dililiti kabel berarus listrik dari baterai sehingga mampu menarik klip besi.",
    opsi: [
      "induksi, diperkuat dengan menjauhkan baterai dari paku",
      "elektromagnet, diperkuat dengan menambah jumlah lilitan kabel atau jumlah baterai",
      "gosokan, diperkuat dengan memotong kabel menjadi lebih pendek",
      "elektromagnet, diperkuat dengan mengganti paku besi menggunakan sedotan plastik"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. elektromagnet, diperkuat dengan menambah jumlah lilitan kabel atau jumlah baterai.</strong></p>
      <p>Melilitkan kabel berarus listrik dari baterai pada paku besi disebut cara <strong>elektromagnet</strong>. Sifat kemagnetannya bersifat sementara dan kekuatannya dapat ditingkatkan dengan <strong>menambah jumlah lilitan kawat</strong> atau <strong>menambah jumlah baterai</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Elektromagnet = magnet dari aliran listrik; makin banyak lilitan kabel dan baterai, makin kuat gaya tariknya."
  },
  {
    id: "b4-l5",
    soal: "Seorang pendaki gunung menggunakan kompas untuk menentukan arah mata angin saat kabut tebal turun. Prinsip kerja jarum kompas memanfaatkan sifat magnet, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya tarik magnet dapat menembus awan dan kabut tebal",
      "magnet dapat menarik semua jenis batuan di pegunungan",
      "magnet yang bebas berputar selalu menunjuk arah utara dan selatan Bumi",
      "magnet menghasilkan cahaya untuk menerangi jalan pendaki"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. magnet yang bebas berputar selalu menunjuk arah utara dan selatan Bumi.</strong></p>
      <p>Jarum kompas terbuat dari magnet yang dapat berputar bebas. Karena pengaruh medan magnet Bumi, ujung-ujung jarum kompas akan selalu mengarah ke kutub <strong>utara dan selatan</strong> sehingga sangat berguna sebagai penunjuk arah.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pemanfaatan magnet sehari-hari: kompas (penunjuk arah), karet pintu kulkas, ujung obeng, dan pengangkat besi tua."
  },
  {
    id: "b4-l6",
    soal: "Atap beberapa gedung sekolah modern kini mulai dipasangi panel surya untuk membantu menyuplai kebutuhan listrik di ruang kelas. Perubahan energi yang terjadi pada panel surya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi cahaya matahari menjadi energi listrik",
      "energi kimia menjadi energi listrik",
      "energi gerak menjadi energi listrik",
      "energi panas bumi menjadi energi gerak"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. energi cahaya matahari menjadi energi listrik.</strong></p>
      <ul>
        <li><strong>Panel surya (sel surya):</strong> Mengubah energi cahaya matahari langsung menjadi energi listrik.</li>
        <li><strong>Baterai &amp; aki:</strong> Mengubah energi kimia menjadi energi listrik.</li>
        <li><strong>Dinamo &amp; generator:</strong> Mengubah energi gerak menjadi energi listrik.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Panel surya = cahaya → listrik; Baterai/Aki = kimia → listrik; Dinamo/Generator = gerak → listrik."
  },
  {
    id: "b4-l7",
    soal: "Kabel listrik yang terpasang di rumah bagian dalamnya terbuat dari kawat tembaga, sedangkan bagian luarnya dibungkus dengan plastik atau karet. Pemilihan kedua bahan tersebut bertujuan agar ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "tembaga mencegah arus listrik mengalir, sedangkan plastik mempercepat aliran listrik",
      "tembaga dan plastik sama-sama menjadi isolator agar kabel tidak mudah putus",
      "plastik menghantarkan listrik ke lampu, sedangkan tembaga melindungi dari air",
      "tembaga menghantarkan arus listrik dengan baik (konduktor), sedangkan plastik melindungi tangan agar tidak tersengat listrik (isolator)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <ul>
        <li><strong>Tembaga</strong> adalah <strong>konduktor listrik</strong> yang sangat baik sehingga dipakai di bagian dalam kabel untuk mengalirkan arus listrik.</li>
        <li><strong>Plastik/karet</strong> adalah <strong>isolator listrik</strong> (tidak menghantarkan listrik) sehingga dipakai sebagai pembungkus luar agar aman disentuh.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Konduktor = penghantar listrik (tembaga, aluminium, besi); Isolator = penghambat listrik (plastik, karet, kayu kering, kaca)."
  },
  {
    id: "b4-l8",
    soal: "Pada sebuah rangkaian listrik sederhana terdapat baterai, kabel, lampu, dan sakelar. Ketika sakelar diputus (posisi terbuka), lampu menjadi padam karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi kimia pada baterai langsung habis seketika",
      "rangkaian menjadi terbuka sehingga arus listrik tidak dapat mengalir",
      "kabel berubah sifat dari konduktor menjadi isolator",
      "arus listrik berbalik arah dari kutub negatif ke kutub positif"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. rangkaian menjadi terbuka sehingga arus listrik tidak dapat mengalir.</strong></p>
      <p>Arus listrik hanya dapat mengalir dari kutub positif (+) ke kutub negatif (−) apabila rangkaiannya <strong>tertutup</strong> (sakelar tersambung). Jika sakelar dibuka, rangkaian menjadi <strong>terbuka</strong> sehingga aliran listrik terputus dan lampu padam.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Rangkaian TERTUTUP = arus mengalir (lampu menyala); Rangkaian TERBUKA = arus terputus (lampu padam)."
  },
  {
    id: "b4-l9",
    soal: "Perhatikan skema rangkaian listrik berikut! Jika lampu L1 tiba-tiba putus atau dilepas dari dudukannya, kondisi yang terjadi pada lampu L2 adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="180" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Kabel Paralel -->
        <rect x="140" y="38" width="320" height="122" rx="6" fill="none" stroke="#334155" stroke-width="2.8"/>
        <line x1="140" y1="98" x2="460" y2="98" stroke="#334155" stroke-width="2.8"/>
        <circle cx="140" cy="98" r="4.5" fill="#334155"/>
        <circle cx="460" cy="98" r="4.5" fill="#334155"/>

        <!-- Lampu L1 (Cabang Atas) -->
        <circle cx="300" cy="38" r="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="290" y1="28" x2="310" y2="48" stroke="#CA8A04" stroke-width="2"/>
        <line x1="310" y1="28" x2="290" y2="48" stroke="#CA8A04" stroke-width="2"/>
        <text x="300" y="70" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">L1</text>

        <!-- Lampu L2 (Cabang Tengah) -->
        <circle cx="300" cy="98" r="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="290" y1="88" x2="310" y2="108" stroke="#CA8A04" stroke-width="2"/>
        <line x1="310" y1="88" x2="290" y2="108" stroke="#CA8A04" stroke-width="2"/>
        <text x="300" y="130" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">L2</text>

        <!-- Baterai (Bawah) -->
        <rect x="282" y="148" width="36" height="24" fill="#F8FAFC"/>
        <line x1="292" y1="144" x2="292" y2="176" stroke="#DC2626" stroke-width="3"/>
        <line x1="308" y1="151" x2="308" y2="169" stroke="#1E293B" stroke-width="4.5"/>
        <text x="275" y="156" font-size="13" font-weight="bold" fill="#DC2626">+</text>
        <text x="316" y="156" font-size="14" font-weight="bold" fill="#1E293B">&minus;</text>
      </svg>
    `,
    gambarCaption: "Skema rangkaian listrik paralel dengan dua cabang lampu (L1 dan L2) yang terhubung ke baterai.",
    opsi: [
      "tetap menyala karena disusun secara paralel sehingga memiliki jalur arus sendiri",
      "ikut padam karena arus listrik terhenti total di seluruh rangkaian",
      "menyala jauh lebih redup lalu segera padam",
      "meledak karena kelebihan arus listrik dari baterai"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. tetap menyala karena disusun secara paralel sehingga memiliki jalur arus sendiri.</strong></p>
      <p>Pada gambar terlihat kabel tersusun bercabang (<strong>rangkaian paralel</strong>). Keunggulan rangkaian paralel adalah jika salah satu lampu (L1) padam atau putus, arus listrik tetap mengalir melalui cabang lain sehingga <strong>L2 tetap menyala</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cek kabelnya: 1 jalur lurus = Seri (1 mati, semua mati); Bercabang = Paralel (1 mati, lainnya tetap menyala)."
  },
  {
    id: "b4-l10",
    soal: "Instalasi lampu di dalam rumah dan lampu lalu lintas di persimpangan jalan umumnya dipasang menggunakan rangkaian paralel. Alasan utama pemilihan rangkaian paralel dibandingkan rangkaian seri adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "lebih hemat kabel dan biaya pemasangan jauh lebih murah",
      "nyala setiap lampu lebih redup sehingga menghemat baterai",
      "setiap lampu dapat dinyalakan atau dimatikan secara terpisah dan nyalanya sama terang",
      "jika satu lampu di kamar padam, semua lampu di rumah ikut padam secara otomatis"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. setiap lampu dapat dinyalakan atau dimatikan secara terpisah dan nyalanya sama terang.</strong></p>
      <p>Rangkaian paralel memungkinkan lampu di setiap ruangan (atau lampu merah, kuning, hijau pada lampu lalu lintas) dikendalikan secara terpisah dan tetap menyala sama terang, meskipun membutuhkan kabel lebih banyak daripada rangkaian seri.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Contoh penerapan: Rangkaian Seri = senter, lampu hias; Rangkaian Paralel = listrik rumah, lampu lalu lintas."
  },
  {
    id: "b4-l11",
    soal: "Saat sedang menyetrika pakaian, ibu selalu memastikan tangannya kering sebelum mencolokkan steker dan tidak menumpuk banyak colokan pada satu stopkontak. Tujuan utama tindakan keselamatan listrik tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "agar setrika lebih cepat dingin setelah dipakai",
      "agar tagihan listrik rumah menjadi nol rupiah",
      "agar arus listrik mengalir lebih lambat melalui kabel",
      "mencegah tersengat listrik karena air adalah konduktor serta mencegah korsleting dan kebakaran"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. mencegah tersengat listrik karena air adalah konduktor serta mencegah korsleting dan kebakaran.</strong></p>
      <ul>
        <li>Air keran dapat menghantarkan listrik, sehingga tangan harus <strong>kering</strong> saat menyentuh sakelar atau steker.</li>
        <li>Menumpuk terlalu banyak colokan di satu stopkontak dapat menimbulkan panas berlebih dan <strong>korsleting (hubungan arus pendek)</strong> yang memicu kebakaran.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Ingat 3K Listrik: Kering tangannya, Kurangi pemborosan, dan Kontrol colokan agar tidak menumpuk."
  },
  {
    id: "b4-l12",
    soal: "Kereta Maglev (Magnetic Levitation) merupakan salah satu teknologi transportasi modern yang mampu melaju sangat cepat dengan suara yang sangat halus. Prinsip kerja utama yang dimanfaatkan pada kereta Maglev adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membakar batu bara dalam jumlah besar untuk mendorong roda besi",
      "memanfaatkan gaya tolak magnet superkuat agar kereta melayang sedikit di atas rel sehingga bebas gesekan",
      "menggunakan layar raksasa yang didorong oleh energi angin",
      "menggunakan rangkaian seri agar kereta berhenti saat satu lampu padam"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. memanfaatkan gaya tolak magnet superkuat agar kereta melayang sedikit di atas rel sehingga bebas gesekan.</strong></p>
      <p><strong>Kereta Maglev</strong> memadukan teknologi listrik dan magnet (elektromagnet superkuat) untuk mengangkat badan kereta sedikit di atas rel. Karena tidak bergesekan langsung dengan rel, kereta dapat melaju sangat cepat.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Maglev = Magnetic Levitation (melayang dengan gaya magnet sehingga bebas gesekan dan sangat cepat)."
  }
],
      sas: [
  {
    id: "b4-s1",
    soal: "Dalam sebuah percobaan IPA, Rani mencelupkan sebatang magnet lurus ke dalam wadah berisi serbuk besi, lalu mengangkatnya kembali. Bagian magnet yang paling banyak ditempeli serbuk besi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bagian tengah magnet karena gaya tariknya paling kuat di tengah",
      "kedua ujung (kutub) magnet karena gaya tarik magnet paling kuat berada di kutubnya",
      "seluruh permukaan magnet dengan jumlah serbuk yang sama rata",
      "hanya bagian kutub utara saja, sedangkan kutub selatan tidak menarik serbuk besi"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. kedua ujung (kutub) magnet karena gaya tarik magnet paling kuat berada di kutubnya.</strong></p>
      <p>Salah satu sifat utama magnet adalah <strong>gaya tarik terkuatnya berada di kedua ujung (kutub utara dan kutub selatan)</strong>, sedangkan bagian tengah magnet memiliki gaya tarik yang paling lemah. Oleh karena itu, serbuk besi akan menumpuk paling tebal di kedua ujung magnet.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Gaya tarik magnet paling kuat selalu berada di kedua kutubnya (ujung-ujungnya), dan paling lemah di bagian tengah."
  },
  {
    id: "b4-s2",
    soal: "Dodi memiliki sebuah magnet batang yang awalnya sangat kuat menarik paku. Namun, setelah magnet tersebut sering terjatuh ke lantai keramik dan sempat didekatkan ke api kompor yang panas, daya tariknya melemah drastis. Hal ini membuktikan bahwa sifat kemagnetan suatu benda dapat hilang apabila ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "digosokkan secara searah dengan batang besi",
      "didekatkan dengan benda-benda nonmagnetis seperti kayu",
      "disimpan di dalam kotak pensil plastik",
      "dipanaskan/dibakar, dipukul keras, atau dijatuhkan berulang kali"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. dipanaskan/dibakar, dipukul keras, atau dijatuhkan berulang kali.</strong></p>
      <p>Sifat kemagnetan sebuah benda dapat berkurang hingga hilang jika susunan magnet elementernya menjadi acak, yang disebabkan oleh <strong>pemanasan/pembakaran</strong>, <strong>pukulan keras</strong>, atau <strong>sering terjatuh</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "3 penyebab hilangnya sifat magnet: Dipanaskan/dibakar, Dipukul-pukul keras, dan Dijatuhkan berulang kali."
  },
  {
    id: "b4-s3",
    soal: "Di pelabuhan dan pabrik daur ulang logam, pekerja menggunakan alat derek raksasa untuk mengangkat tumpukan besi tua lalu menjatuhkannya kembali ke bak truk hanya dengan menekan tombol sakelar. Teknologi yang digunakan pada alat derek tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "elektromagnet, karena sifat magnetnya dapat dinyalakan saat arus listrik mengalir dan hilang saat arus diputus",
      "magnet alam permanen, karena daya tariknya tidak pernah bisa hilang",
      "magnet gosokan, karena tidak memerlukan aliran listrik sama sekali",
      "isolator listrik, karena dapat memisahkan besi dari plastik secara otomatis"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. elektromagnet, karena sifat magnetnya dapat dinyalakan saat arus listrik mengalir dan hilang saat arus diputus.</strong></p>
      <p>Alat pengangkat besi tua memanfaatkan <strong>elektromagnet raksasa</strong>. Saat arus listrik dialirkan, alat menjadi magnet kuat dan mengangkat besi tua. Saat tombol dimatikan (arus diputus), sifat magnetnya langsung hilang sehingga besi tua terlepas dan jatuh ke bak truk.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Keunggulan elektromagnet adalah sifat kemagnetannya sementara (bisa dihidup-matikan dengan sakelar listrik)."
  },
  {
    id: "b4-s4",
    soal: "Kelompok belajar kelas V merangkai baterai, kabel, dan lampu kecil untuk menguji kemampuan berbagai benda dalam menghantarkan listrik. Ketika ujung kabel ditempelkan pada benda X, lampu menyala terang. Namun, saat benda X didekatkan ke magnet, benda tersebut tidak ditarik magnet. Benda X yang paling mungkin adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "penggaris plastik atau penghapus karet",
      "paku besi atau jarum baja",
      "kawat tembaga atau sendok aluminium",
      "batang kayu kering atau kaca bening"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. kawat tembaga atau sendok aluminium.</strong></p>
      <ul>
        <li>Karena lampu menyala terang, benda X adalah <strong>konduktor listrik</strong> (penghantar listrik yang baik).</li>
        <li>Karena tidak ditarik magnet, benda X termasuk <strong>benda nonmagnetis</strong>.</li>
        <li><strong>Tembaga dan aluminium</strong> adalah logam yang bersifat konduktor listrik sangat baik, tetapi tidak ditarik oleh magnet.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Bedakan! Tembaga & aluminium = KONDUKTOR listrik, tetapi NONMAGNETIS (tidak ditarik magnet)."
  },
  {
    id: "b4-s5",
    soal: "Perhatikan skema rangkaian listrik berikut! Apabila sakelar S dalam keadaan tertutup (tersambung) lalu lampu L2 tiba-tiba putus, kondisi yang terjadi pada lampu L1 dan L3 adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="165" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Kabel Seri (1 Jalur) -->
        <rect x="95" y="45" width="410" height="95" rx="6" fill="none" stroke="#334155" stroke-width="2.8"/>

        <!-- Lampu L1 -->
        <circle cx="195" cy="45" r="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="185" y1="35" x2="205" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <line x1="205" y1="35" x2="185" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <text x="195" y="78" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">L1</text>

        <!-- Lampu L2 -->
        <circle cx="300" cy="45" r="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="290" y1="35" x2="310" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <line x1="310" y1="35" x2="290" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <text x="300" y="78" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">L2</text>

        <!-- Lampu L3 -->
        <circle cx="405" cy="45" r="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="395" y1="35" x2="415" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <line x1="415" y1="35" x2="395" y2="55" stroke="#CA8A04" stroke-width="2"/>
        <text x="405" y="78" font-size="13" font-weight="bold" fill="#854D0E" text-anchor="middle">L3</text>

        <!-- Sakelar S (Tertutup) -->
        <rect x="175" y="130" width="46" height="20" fill="#F8FAFC"/>
        <circle cx="180" cy="140" r="4" fill="#0F172A"/>
        <circle cx="216" cy="140" r="4" fill="#0F172A"/>
        <line x1="180" y1="140" x2="216" y2="140" stroke="#0F172A" stroke-width="3"/>
        <text x="198" y="162" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Sakelar S</text>

        <!-- Baterai -->
        <rect x="362" y="128" width="36" height="24" fill="#F8FAFC"/>
        <line x1="372" y1="124" x2="372" y2="156" stroke="#DC2626" stroke-width="3"/>
        <line x1="388" y1="131" x2="388" y2="149" stroke="#1E293B" stroke-width="4.5"/>
        <text x="355" y="136" font-size="13" font-weight="bold" fill="#DC2626">+</text>
        <text x="396" y="136" font-size="14" font-weight="bold" fill="#1E293B">&minus;</text>
        <text x="380" y="166" font-size="11.5" fill="#475569" text-anchor="middle">Baterai</text>
      </svg>
    `,
    gambarCaption: "Skema rangkaian listrik seri dengan tiga lampu (L1, L2, L3) yang tersusun sejajar dalam satu jalur bersama sakelar S dan baterai.",
    opsi: [
      "L1 tetap menyala terang, sedangkan L3 menjadi padam",
      "L1 dan L3 ikut padam karena ketiga lampu disusun dalam satu jalur seri",
      "L1 dan L3 tetap menyala lebih terang daripada sebelumnya",
      "L1 padam, sedangkan L3 tetap menyala karena lebih dekat dengan baterai"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. L1 dan L3 ikut padam karena ketiga lampu disusun dalam satu jalur seri.</strong></p>
      <p>Pada gambar terlihat L1, L2, dan L3 disusun sejajar tanpa cabang (<strong>rangkaian seri</strong>). Jika L2 putus, jalur aliran listrik terputus total sehingga arus tidak bisa mengalir ke seluruh rangkaian dan <strong>L1 serta L3 ikut padam</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pada rangkaian seri (1 jalur tanpa cabang), jika satu lampu putus, semua lampu lain otomatis ikut padam."
  },
  {
    id: "b4-s6",
    soal: "Perbandingan kelebihan dan kekurangan antara rangkaian seri dan rangkaian paralel yang paling tepat ditunjukkan oleh pernyataan ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "rangkaian seri membutuhkan lebih banyak kabel, tetapi nyala lampunya paling terang",
      "rangkaian paralel lebih hemat kabel, tetapi jika satu lampu padam semua ikut padam",
      "rangkaian seri dan paralel memiliki tingkat kecerahan lampu dan kebutuhan kabel yang sama",
      "rangkaian seri lebih hemat kabel dan biaya, sedangkan rangkaian paralel menghasilkan nyala lampu lebih terang dan berdiri sendiri"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D.</strong></p>
      <ul>
        <li><strong>Rangkaian seri:</strong> Kelebihannya lebih <strong>hemat kabel dan biaya</strong>; kekurangannya nyala lampu lebih redup dan jika satu padam, semua ikut padam.</li>
        <li><strong>Rangkaian paralel:</strong> Kelebihannya nyala lampu <strong>lebih terang</strong> dan setiap cabang berdiri sendiri; kekurangannya membutuhkan kabel lebih banyak.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Seri = hemat kabel, nyala lebih redup. Paralel = butuh banyak kabel, nyala sama terang & independen."
  },
  {
    id: "b4-s7",
    soal: "Menghemat penggunaan energi listrik di rumah—seperti mengganti lampu pijar dengan lampu LED dan mematikan televisi saat tidak ditonton—ternyata juga ikut menjaga kelestarian Bumi. Alasan yang paling tepat adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "sebagian besar pembangkit listrik masih memakai bahan bakar fosil (batu bara) yang menghasilkan gas penyebab pemanasan global",
      "listrik yang tidak terpakai akan berubah menjadi air hujan yang menyebabkan banjir",
      "lampu LED dapat menghasilkan oksigen yang menyejukkan udara di dalam rumah",
      "mematikan televisi membuat kabel listrik di rumah tidak lagi bersifat konduktor"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. sebagian besar pembangkit listrik masih memakai bahan bakar fosil (batu bara) yang menghasilkan gas penyebab pemanasan global.</strong></p>
      <p>Dengan menghemat energi listrik (memakai lampu LED, mematikan alat elektronik yang tidak dipakai, mencabut charger yang penuh), kita turut mengurangi pembakaran bahan bakar fosil di pembangkit listrik sehingga membantu menekan polusi udara dan pemanasan global.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hemat listrik = mengurangi penggunaan bahan bakar fosil (batu bara) = ikut mengurangi polusi dan pemanasan global."
  }
],
    },

    // =====================================================================
    // BAB 5 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-5",
      nomor: 5,
      judul: "Mengenal Bumi dan Perubahannya",

      materi: [
  {
    judul: "Subbab 1: Lapisan dan Kenampakan Permukaan Bumi",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Permukaan Bumi tempat kita tinggal tersusun atas tiga lapisan utama yang saling mendukung kehidupan, yaitu <strong>litosfer</strong>, <strong>hidrosfer</strong>, dan <strong>atmosfer</strong>:</p>
      <table>
        <tr>
          <th>Lapisan</th>
          <th>Pengertian</th>
          <th>Contoh Kenampakan / Peran</th>
        </tr>
        <tr>
          <td><strong>Litosfer</strong></td>
          <td>Bagian daratan atau lapisan batuan padat di permukaan Bumi</td>
          <td>Gunung, pegunungan, bukit, lembah, dataran tinggi, dan dataran rendah</td>
        </tr>
        <tr>
          <td><strong>Hidrosfer</strong></td>
          <td>Seluruh bagian perairan yang menyelimuti permukaan Bumi</td>
          <td>Samudra, laut, sungai, danau, rawa, selat, teluk, serta air tanah</td>
        </tr>
        <tr>
          <td><strong>Atmosfer</strong></td>
          <td>Lapisan udara/gas yang menyelimuti Bumi</td>
          <td>Menyediakan oksigen untuk bernapas, tempat terjadinya cuaca, dan melindungi Bumi dari sinar UV serta meteor</td>
        </tr>
      </table>
      <p><strong>Fakta penting lapisan udara (atmosfer):</strong></p>
      <ul>
        <li><strong>Troposfer (lapisan terbawah):</strong> Tempat terbentuknya awan, angin, hujan, dan cuaca sehari-hari.</li>
        <li><strong>Stratosfer:</strong> Terdapat <strong>lapisan ozon</strong> yang menyaring sinar ultraviolet (UV) berbahaya dari Matahari.</li>
        <li><strong>Mesosfer, Termosfer, dan Eksosfer:</strong> Berperan membakar benda langit (meteor) sebelum jatuh ke Bumi serta membantu pemantulan gelombang radio dan satelit.</li>
      </ul>
      <div class="formula-box">3 Bagian Utama Permukaan Bumi: <strong>Litosfer</strong> (Daratan) &bull; <strong>Hidrosfer</strong> (Perairan) &bull; <strong>Atmosfer</strong> (Udara)</div>
    `,
    catatan: "Ingat asal katanya agar tidak tertukar: Lito = batu/daratan, Hidro = air, Atmos = udara. Karena sekitar 70% permukaan Bumi berupa air (hidrosfer), Bumi dijuluki 'Planet Biru'."
  },
  {
    judul: "Subbab 2: Siklus Air dan Ketersediaan Air Bersih",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="178" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="23" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Tahapan Siklus Air (Daur Air)</text>

        <!-- Matahari -->
        <circle cx="38" cy="52" r="12" fill="#FACC15" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="38" y1="34" x2="38" y2="38" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="38" y1="66" x2="38" y2="70" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="20" y1="52" x2="24" y2="52" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="52" y1="52" x2="56" y2="52" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="26" y1="40" x2="29" y2="43" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="47" y1="61" x2="50" y2="64" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="47" y1="43" x2="50" y2="40" stroke="#EAB308" stroke-width="1.5"/>
        <line x1="26" y1="64" x2="29" y2="61" stroke="#EAB308" stroke-width="1.5"/>

        <!-- Awan 1: Kondensasi -->
        <circle cx="146" cy="61" r="10" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
        <circle cx="160" cy="55" r="13" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
        <circle cx="176" cy="60" r="10" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
        <rect x="144" y="59" width="34" height="11" fill="#E2E8F0"/>
        <text x="162" y="39" font-size="9.5" font-weight="bold" fill="#334155" text-anchor="middle">3. Kondensasi</text>

        <!-- Panah Angin Awan 1 ke Awan 2 -->
        <line x1="194" y1="57" x2="262" y2="57" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4,3"/>
        <polygon points="268,57 260,53 260,61" fill="#64748B"/>

        <!-- Awan 2: Presipitasi -->
        <circle cx="288" cy="61" r="11" fill="#94A3B8"/>
        <circle cx="305" cy="54" r="14" fill="#94A3B8"/>
        <circle cx="323" cy="57" r="12" fill="#94A3B8"/>
        <circle cx="336" cy="63" r="9" fill="#94A3B8"/>
        <text x="312" y="38" font-size="9.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">4. Presipitasi (Hujan)</text>

        <!-- Titik Hujan -->
        <line x1="292" y1="76" x2="288" y2="96" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="306" y1="76" x2="302" y2="96" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="320" y1="76" x2="316" y2="96" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="334" y1="76" x2="330" y2="96" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,3"/>

        <!-- Daratan / Bukit -->
        <polygon points="142,136 225,130 288,108 336,102 386,116 386,148 142,148" fill="#86EFAC"/>
        <!-- Lapisan Tanah Bawah -->
        <rect x="142" y="146" width="244" height="30" fill="#FDE68A"/>
        <!-- Laut / Sungai -->
        <rect x="14" y="136" width="128" height="40" rx="3" fill="#38BDF8"/>
        <text x="78" y="160" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Laut / Sungai</text>

        <!-- Pohon (Transpirasi) -->
        <rect x="184" y="121" width="6" height="13" fill="#78350F"/>
        <circle cx="187" cy="115" r="10" fill="#16A34A"/>

        <!-- Panah 1: Evaporasi -->
        <polyline points="82,132 82,68 128,62" fill="none" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polygon points="134,61 126,58 127,66" fill="#0284C7"/>
        <rect x="44" y="96" width="76" height="16" rx="4" fill="#FFFFFF" stroke="#BAE6FD"/>
        <text x="82" y="107" font-size="9" font-weight="bold" fill="#0369A1" text-anchor="middle">1. Evaporasi</text>

        <!-- Panah 2: Transpirasi -->
        <line x1="187" y1="102" x2="176" y2="77" stroke="#15803D" stroke-width="1.8" stroke-dasharray="3,2"/>
        <polygon points="173,71 172,79 180,76" fill="#15803D"/>
        <rect x="195" y="83" width="76" height="16" rx="4" fill="#FFFFFF" stroke="#BBF7D0"/>
        <text x="233" y="94" font-size="9" font-weight="bold" fill="#166534" text-anchor="middle">2. Transpirasi</text>

        <!-- Panah 5: Infiltrasi -->
        <line x1="305" y1="120" x2="305" y2="150" stroke="#1D4ED8" stroke-width="1.8"/>
        <polygon points="305,156 301,148 309,148" fill="#1D4ED8"/>
        <line x1="340" y1="120" x2="340" y2="150" stroke="#1D4ED8" stroke-width="1.8"/>
        <polygon points="340,156 336,148 344,148" fill="#1D4ED8"/>
        <rect x="288" y="124" width="70" height="15" rx="4" fill="#FFFFFF" stroke="#BFDBFE"/>
        <text x="323" y="135" font-size="9" font-weight="bold" fill="#1E40AF" text-anchor="middle">5. Infiltrasi</text>

        <!-- Aliran Air Tanah Kembali ke Laut -->
        <line x1="336" y1="161" x2="153" y2="161" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polygon points="146,161 154,157 154,165" fill="#0284C7"/>
        <text x="255" y="172" font-size="8.5" font-weight="bold" fill="#92400E" text-anchor="middle">Air tanah mengalir kembali ke laut</text>
      </svg>
    `,
    gambarCaption: "Skema tahapan siklus air: evaporasi dan transpirasi naik membentuk awan (kondensasi), turun sebagai hujan (presipitasi), lalu meresap ke tanah (infiltrasi).",
    isi: `
      <p><strong>Siklus air (daur air)</strong> adalah perputaran air secara terus-menerus dari permukaan Bumi ke atmosfer lalu kembali lagi ke Bumi. Tahapan utama siklus air:</p>
      <ul>
        <li><strong>Evaporasi (Penguapan):</strong> Air di laut, sungai, dan danau menguap menjadi uap air karena panas sinar Matahari.</li>
        <li><strong>Transpirasi:</strong> Penguapan air yang berasal dari jaringan makhluk hidup, terutama melalui daun tumbuhan.</li>
        <li><strong>Kondensasi (Pengembunan):</strong> Uap air yang naik ke udara dingin berubah menjadi titik-titik air kecil dan berkumpul membentuk <strong>awan</strong>.</li>
        <li><strong>Presipitasi (Hujan):</strong> Ketika titik-titik air di awan semakin berat dan tidak mampu ditahan lagi, air jatuh ke permukaan Bumi sebagai hujan (atau salju di daerah dingin).</li>
        <li><strong>Infiltrasi (Peresapan):</strong> Sebagian air hujan meresap ke pori-pori tanah menjadi cadangan <strong>air tanah</strong>, sedangkan sisanya mengalir di permukaan kembali menuju sungai dan laut.</li>
      </ul>
      <div class="formula-box">Urutan Siklus Air: <strong>Evaporasi &amp; Transpirasi &rarr; Kondensasi &rarr; Presipitasi &rarr; Infiltrasi</strong></div>
      <p><strong>Dampak terhadap ketersediaan air bersih:</strong> Jika hutan ditebang dan permukaan tanah tertutup beton/aspal tanpa daerah resapan, proses <strong>infiltrasi terganggu</strong>. Akibatnya, air hujan langsung melimpah memicu <strong>banjir</strong> saat musim hujan dan <strong>kekeringan</strong> saat musim kemarau.</p>
    `,
    catatan: "Ingat bedanya: Evaporasi = penguapan dari PERAIRAN (laut/sungai), sedangkan Transpirasi = penguapan dari TUMBUHAN. Jumlah air di Bumi selalu tetap, tetapi air BERSIH bisa berkurang jika tercemar atau resapan hilang."
  },
  {
    judul: "Subbab 3: Struktur Lapisan Dalam Bumi dan Lempeng Bumi",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 400 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="6" y="6" width="388" height="173" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="200" y="24" font-size="12" font-weight="bold" fill="#1E293B" text-anchor="middle">Struktur Lapisan Dalam Bumi</text>

        <!-- Lingkaran Lapisan Bumi -->
        <circle cx="102" cy="106" r="63" fill="#92400E" stroke="#0284C7" stroke-width="3"/>
        <circle cx="102" cy="106" r="56" fill="#EA580C"/>
        <circle cx="102" cy="106" r="32" fill="#F59E0B"/>
        <circle cx="102" cy="106" r="15" fill="#FEF08A" stroke="#FACC15" stroke-width="1.5"/>

        <!-- Garis Penunjuk 1: Kerak -->
        <circle cx="143" cy="58" r="3" fill="#1E293B"/>
        <line x1="143" y1="58" x2="184" y2="58" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="190" y="56" font-size="10.5" font-weight="bold" fill="#78350F">1. Kerak Bumi</text>
        <text x="190" y="67" font-size="8.8" fill="#475569">Lapisan terluar, padat &amp; paling tipis</text>

        <!-- Garis Penunjuk 2: Mantel -->
        <circle cx="146" cy="87" r="3" fill="#1E293B"/>
        <line x1="146" y1="87" x2="184" y2="87" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="190" y="85" font-size="10.5" font-weight="bold" fill="#C2410C">2. Mantel Bumi</text>
        <text x="190" y="96" font-size="8.8" fill="#475569">Paling tebal, berisi batuan panas (magma)</text>

        <!-- Garis Penunjuk 3: Inti Luar -->
        <circle cx="124" cy="118" r="3" fill="#1E293B"/>
        <line x1="124" y1="118" x2="184" y2="118" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="190" y="116" font-size="10.5" font-weight="bold" fill="#B45309">3. Inti Luar</text>
        <text x="190" y="127" font-size="8.8" fill="#475569">Logam besi &amp; nikel cair sangat panas</text>

        <!-- Garis Penunjuk 4: Inti Dalam -->
        <circle cx="106" cy="109" r="3" fill="#1E293B"/>
        <polyline points="106,109 130,149 184,149" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="190" y="147" font-size="10.5" font-weight="bold" fill="#854D0E">4. Inti Dalam</text>
        <text x="190" y="158" font-size="8.8" fill="#475569">Pusat Bumi, logam padat paling panas</text>
      </svg>
    `,
    gambarCaption: "Penampang lapisan dalam Bumi dari bagian terluar yang kita pijak (kerak Bumi) hingga pusat terdalam (inti dalam).",
    isi: `
      <p>Jika dibelah, bagian dalam Bumi tersusun berlapis-lapis seperti telur rebus atau bawang. Semakin mendekati pusat Bumi, <strong>suhu dan tekanannya semakin tinggi</strong>.</p>
      <table>
        <tr>
          <th>Lapisan Bumi</th>
          <th>Wujud / Sifat</th>
          <th>Ciri Utama</th>
        </tr>
        <tr>
          <td><strong>Kerak Bumi</strong></td>
          <td>Batuan padat dan keras</td>
          <td>Lapisan terluar dan <strong>paling tipis</strong>; tempat tinggal seluruh makhluk hidup</td>
        </tr>
        <tr>
          <td><strong>Mantel Bumi</strong></td>
          <td>Batuan panas kental (magma)</td>
          <td>Lapisan <strong>paling tebal</strong>; arus panasnya menggerakkan lempeng di atasnya</td>
        </tr>
        <tr>
          <td><strong>Inti Luar</strong></td>
          <td>Logam cair (besi &amp; nikel)</td>
          <td>Sangat panas dan berperan menghasilkan medan magnet Bumi</td>
        </tr>
        <tr>
          <td><strong>Inti Dalam</strong></td>
          <td>Logam padat (besi &amp; nikel)</td>
          <td>Pusat Bumi dengan suhu paling tinggi; tetap padat karena tekanan sangat besar</td>
        </tr>
      </table>
      <p><strong>Pergerakan Lempeng Bumi (Tektonik):</strong></p>
      <ul>
        <li>Kerak Bumi bukanlah satu bola utuh, melainkan terpecah menjadi beberapa lempengan raksasa seperti potongan <em>puzzle</em> yang disebut <strong>lempeng Bumi</strong>.</li>
        <li>Lempeng-lempeng ini bergerak sangat lambat di atas mantel Bumi. Pertemuan, tumbukan, dan gesekan antarlempeng membentuk <strong>pegunungan, gunung berapi, palung laut</strong>, serta menyebabkan <strong>gempa bumi</strong>.</li>
      </ul>
      <div class="formula-box">Urutan dari Luar ke Dalam: <strong>Kerak Bumi &rarr; Mantel Bumi &rarr; Inti Luar &rarr; Inti Dalam</strong></div>
    `,
    catatan: "Sering ditanyakan: lapisan Bumi paling TIPIS adalah Kerak Bumi, lapisan paling TEBAL adalah Mantel Bumi, dan inti dalam tetap PADAT meski paling panas karena tekanan dari lapisan atasnya sangat besar."
  },
  {
    judul: "Subbab 4: Perubahan Permukaan Bumi akibat Faktor Alam",
    gambar: "img/ipas5-bab5-perubahan-alam.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perubahan bentuk permukaan Bumi akibat faktor alam seperti letusan gunung berapi, gempa bumi, tanah longsor, dan abrasi pantai.",
    isi: `
      <p>Bentuk permukaan Bumi tidak selalu tetap. Berbagai peristiwa alam dapat mengubah permukaan Bumi secara <strong>cepat</strong> maupun secara <strong>lambat</strong> dalam waktu bertahun-tahun.</p>
      <p><strong>Perubahan cepat akibat peristiwa alam:</strong></p>
      <ul>
        <li><strong>Gempa Bumi:</strong> Getaran permukaan Bumi akibat pergeseran lempeng (gempa tektonik) atau aktivitas gunung berapi (gempa vulkanik). Dampaknya dapat meretakkan tanah, menggeser kontur daratan, dan merobohkan bangunan.</li>
        <li><strong>Gunung Meletus (Erupsi):</strong> Keluarnya magma, lava pijar, dan abu vulkanik dari dalam Bumi. Meski merusak wilayah sekitar saat terjadi, abu vulkanik mengandung mineral yang menyuburkan tanah dalam jangka panjang.</li>
        <li><strong>Tsunami &amp; Tanah Longsor:</strong> Tsunami adalah gelombang laut raksasa akibat gempa di dasar laut yang mengubah garis pantai, sedangkan tanah longsor adalah runtuhnya tanah di lereng curam saat hujan deras.</li>
      </ul>
      <p><strong>Perubahan lambat akibat tenaga alam di permukaan:</strong></p>
      <ul>
        <li><strong>Pelapukan:</strong> Proses hancurnya batuan besar menjadi pecahan kecil hingga menjadi tanah karena perubahan suhu, air hujan, atau akar tumbuhan dan lumut.</li>
        <li><strong>Erosi:</strong> Pengikisan lapisan tanah atau batuan oleh aliran air sungai, air hujan, atau tiupan angin kencang.</li>
        <li><strong>Abrasi:</strong> Pengikisan daratan di tepi pantai akibat hantaman ombak air laut secara terus-menerus.</li>
        <li><strong>Sedimentasi:</strong> Pengendapan tanah atau pasir hasil pengikisan di tempat baru, misalnya terbentuknya daratan (delta) di muara sungai.</li>
      </ul>
    `,
    catatan: "Bedakan tiga istilah ini agar tidak tertukar di pilihan ganda: hancurnya batu jadi tanah = PELAPUKAN; kikisan tanah oleh sungai/hujan = EROSI; kikisan pantai oleh ombak laut = ABRASI."
  },
  {
    judul: "Subbab 5: Perubahan Bumi akibat Aktivitas Manusia dan Pelestariannya",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Selain faktor alam, aktivitas manusia juga sangat cepat mengubah bentuk permukaan Bumi. Jika dilakukan tanpa memperhatikan kelestarian lingkungan, perubahan tersebut dapat memicu bencana.</p>
      <table>
        <tr>
          <th>Aktivitas Manusia</th>
          <th>Dampak pada Permukaan Bumi</th>
          <th>Upaya Pelestarian</th>
        </tr>
        <tr>
          <td><strong>Penebangan hutan liar</strong></td>
          <td>Lahan gundul, erosi, banjir bandang, dan tanah longsor</td>
          <td><strong>Reboisasi</strong> (penanaman kembali) dan sistem tebang pilih</td>
        </tr>
        <tr>
          <td><strong>Pembukaan lahan di lereng bukit</strong></td>
          <td>Tanah subur mudah terkikis aliran air hujan</td>
          <td>Membuat <strong>terasering (sengkedan)</strong> bertingkat di lereng</td>
        </tr>
        <tr>
          <td><strong>Pembangunan beton &amp; sampah di sungai</strong></td>
          <td>Air sulit meresap, sungai dangkal/tersumbat, dan banjir</td>
          <td>Membuat <strong>lubang biopori</strong>, sumur resapan, serta tidak buang sampah ke sungai</td>
        </tr>
        <tr>
          <td><strong>Perusakan hutan bakau di pesisir</strong></td>
          <td>Garis pantai cepat terkikis oleh <strong>abrasi</strong> ombak</td>
          <td>Menanam kembali <strong>hutan bakau (mangrove)</strong> dan pemecah ombak</td>
        </tr>
        <tr>
          <td><strong>Penambangan terbuka berlebihan</strong></td>
          <td>Meninggalkan kubangan raksasa dan merusak tanah</td>
          <td>Melakukan <strong>reklamasi</strong> (menutup dan menghijaukan kembali lahan bekas tambang)</td>
        </tr>
      </table>
      <div class="formula-box">Pasangan Lokasi &amp; Solusi: <strong>Hutan</strong> &rarr; Reboisasi | <strong>Lereng Bukit</strong> &rarr; Terasering | <strong>Pantai</strong> &rarr; Mangrove | <strong>Perkotaan</strong> &rarr; Biopori</div>
    `,
    catatan: "Trik menjawab soal pelestarian: selalu lihat LOKASI masalah di cerita soal. Jika di pantai → tanam mangrove; di lereng gunung/sawah berbukit → terasering; di permukiman padat → biopori/sumur resapan."
  }
],
      latihan: [
  {
    id: "b5-l1",
    soal: "Permukaan Bumi terdiri atas daratan, perairan, dan lapisan udara yang saling mendukung kehidupan. Kelompok kenampakan alam berikut yang seluruhnya termasuk bagian hidrosfer adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gunung, dataran tinggi, dan lembah",
      "samudra, pegunungan, dan sungai",
      "laut, danau, rawa, dan sungai",
      "awan, angin, selat, dan teluk"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. laut, danau, rawa, dan sungai.</strong></p>
      <p>Permukaan Bumi terbagi menjadi tiga lapisan utama:</p>
      <ul>
        <li><strong>Hidrosfer (perairan):</strong> samudra, laut, sungai, danau, rawa, selat, teluk, dan air tanah.</li>
        <li><strong>Litosfer (daratan):</strong> gunung, pegunungan, bukit, lembah, dataran tinggi, dan dataran rendah.</li>
        <li><strong>Atmosfer (udara):</strong> tempat terbentuknya awan, angin, dan cuaca.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ingat asal katanya: Lito = batu/daratan (Litosfer); Hidro = air (Hidrosfer); Atmos = udara (Atmosfer)."
  },
  {
    id: "b5-l2",
    soal: "Lapisan atmosfer Bumi memiliki peran penting sebagai pelindung makhluk hidup dari radiasi sinar ultraviolet (UV) berbahaya dari Matahari. Bagian atmosfer yang memiliki lapisan ozon untuk menjalankan fungsi tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "stratosfer",
      "troposfer",
      "mesosfer",
      "eksosfer"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. stratosfer.</strong></p>
      <ul>
        <li><strong>Stratosfer:</strong> Terdapat <strong>lapisan ozon</strong> yang menyaring sinar ultraviolet (UV) berbahaya dari Matahari.</li>
        <li><strong>Troposfer:</strong> Lapisan terbawah tempat terjadinya awan, angin, hujan, dan cuaca sehari-hari.</li>
        <li><strong>Mesosfer, Termosfer, dan Eksosfer:</strong> Berperan membakar meteor sebelum jatuh ke Bumi serta membantu pemantulan gelombang radio dan satelit.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Troposfer = tempat cuaca & hujan; Stratosfer = tempat lapisan ozon pelindung sinar UV."
  },
  {
    id: "b5-l3",
    soal: "Perhatikan bagan tahapan siklus air berikut! Proses yang terjadi pada tahapan yang ditunjukkan oleh angka (3) adalah ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="220" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Matahari -->
        <circle cx="56" cy="56" r="18" fill="#FACC15" stroke="#EAB308" stroke-width="2"/>
        <line x1="56" y1="28" x2="56" y2="34" stroke="#EAB308" stroke-width="2"/>
        <line x1="56" y1="78" x2="56" y2="84" stroke="#EAB308" stroke-width="2"/>
        <line x1="28" y1="56" x2="34" y2="56" stroke="#EAB308" stroke-width="2"/>
        <line x1="78" y1="56" x2="84" y2="56" stroke="#EAB308" stroke-width="2"/>

        <!-- Awan Kiri (3) -->
        <circle cx="222" cy="70" r="15" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="244" cy="62" r="20" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="268" cy="70" r="15" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="220" y="68" width="50" height="17" fill="#E2E8F0"/>
        <text x="245" y="36" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">(3)</text>

        <!-- Panah Angin -->
        <line x1="292" y1="68" x2="395" y2="68" stroke="#64748B" stroke-width="2.2" stroke-dasharray="5,3"/>
        <polygon points="403,68 393,62 393,74" fill="#64748B"/>

        <!-- Awan Kanan (4) -->
        <circle cx="430" cy="70" r="16" fill="#94A3B8"/>
        <circle cx="455" cy="60" r="21" fill="#94A3B8"/>
        <circle cx="482" cy="65" r="18" fill="#94A3B8"/>
        <circle cx="502" cy="74" r="13" fill="#94A3B8"/>
        <text x="466" y="34" font-size="14" font-weight="bold" fill="#1E3A8A" text-anchor="middle">(4)</text>

        <!-- Hujan -->
        <line x1="436" y1="92" x2="430" y2="124" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5,3"/>
        <line x1="456" y1="92" x2="450" y2="124" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5,3"/>
        <line x1="476" y1="92" x2="470" y2="124" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5,3"/>
        <line x1="496" y1="92" x2="490" y2="124" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5,3"/>

        <!-- Daratan & Bukit -->
        <polygon points="215,172 340,164 432,136 508,128 576,146 576,186 215,186" fill="#86EFAC"/>
        <!-- Tanah Bawah -->
        <rect x="215" y="184" width="361" height="36" fill="#FDE68A"/>
        <!-- Laut -->
        <rect x="24" y="172" width="191" height="48" rx="4" fill="#38BDF8"/>

        <!-- Pohon -->
        <rect x="282" y="150" width="9" height="19" fill="#78350F"/>
        <circle cx="286" cy="140" r="15" fill="#16A34A"/>

        <!-- Panah (1) Evaporasi -->
        <polyline points="122,166 122,86 196,74" fill="none" stroke="#0284C7" stroke-width="2.4" stroke-dasharray="5,3"/>
        <polygon points="204,73 194,69 195,79" fill="#0284C7"/>
        <circle cx="122" cy="126" r="14" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8"/>
        <text x="122" y="131" font-size="12" font-weight="bold" fill="#0369A1" text-anchor="middle">(1)</text>

        <!-- Panah (2) Transpirasi -->
        <line x1="286" y1="122" x2="268" y2="92" stroke="#15803D" stroke-width="2.4" stroke-dasharray="4,3"/>
        <polygon points="264,85 264,96 273,91" fill="#15803D"/>
        <circle cx="316" cy="108" r="14" fill="#FFFFFF" stroke="#15803D" stroke-width="1.8"/>
        <text x="316" y="113" font-size="12" font-weight="bold" fill="#166534" text-anchor="middle">(2)</text>

        <!-- Panah (5) Infiltrasi -->
        <line x1="466" y1="146" x2="466" y2="190" stroke="#1D4ED8" stroke-width="2.4"/>
        <polygon points="466,198 461,188 471,188" fill="#1D4ED8"/>
        <circle cx="510" cy="172" r="14" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>
        <text x="510" y="177" font-size="12" font-weight="bold" fill="#1E40AF" text-anchor="middle">(5)</text>

        <!-- Aliran air tanah -->
        <line x1="454" y1="204" x2="228" y2="204" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="5,3"/>
        <polygon points="220,204 230,199 230,209" fill="#0284C7"/>
      </svg>
    `,
    gambarCaption: "Skema tahapan siklus air: (1) Evaporasi, (2) Transpirasi, (3) Kondensasi (pembentukan awan), (4) Presipitasi (hujan), dan (5) Infiltrasi (peresapan ke tanah).",
    opsi: [
      "penguapan air laut dan sungai akibat panas sinar Matahari",
      "kondensasi, yaitu uap air berubah menjadi titik-titik air dan berkumpul membentuk awan",
      "presipitasi, yaitu jatuhnya titik-titik air dari awan ke permukaan Bumi sebagai hujan",
      "infiltrasi, yaitu meresapnya air hujan ke dalam pori-pori tanah menjadi air tanah"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. kondensasi, yaitu uap air berubah menjadi titik-titik air dan berkumpul membentuk awan.</strong></p>
      <p>Berdasarkan urutan pada skema siklus air:</p>
      <ul>
        <li><strong>(1) Evaporasi:</strong> penguapan dari laut/sungai.</li>
        <li><strong>(2) Transpirasi:</strong> penguapan dari tumbuhan.</li>
        <li><strong>(3) Kondensasi:</strong> pengembunan uap air di udara dingin membentuk <strong>awan</strong>.</li>
        <li><strong>(4) Presipitasi:</strong> turunnya hujan.</li>
        <li><strong>(5) Infiltrasi:</strong> peresapan air hujan ke dalam tanah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Urutan siklus air: Evaporasi & Transpirasi → Kondensasi (awan) → Presipitasi (hujan) → Infiltrasi (resapan tanah)."
  },
  {
    id: "b5-l4",
    soal: "Dalam siklus air, proses penguapan air tidak hanya berasal dari laut, sungai, atau danau, tetapi juga berasal dari jaringan makhluk hidup terutama melalui daun tumbuhan. Kedua proses penguapan tersebut secara berurutan disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kondensasi dan presipitasi",
      "infiltrasi dan evaporasi",
      "transpirasi dan kondensasi",
      "evaporasi dan transpirasi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. evaporasi dan transpirasi.</strong></p>
      <ul>
        <li><strong>Evaporasi:</strong> Penguapan air yang berasal dari permukaan perairan (laut, sungai, danau) karena panas Matahari.</li>
        <li><strong>Transpirasi:</strong> Penguapan air yang berasal dari jaringan makhluk hidup, terutama melalui daun tumbuhan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Evaporasi = penguapan dari PERAIRAN; Transpirasi = penguapan dari TUMBUHAN."
  },
  {
    id: "b5-l5",
    soal: "Di sebuah kota yang sangat padat, hampir seluruh halaman rumah dan jalanan ditutup beton serta aspal tanpa menyisakan lahan terbuka hijau atau sumur resapan. Dampak langsung dari kondisi tersebut terhadap siklus air adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "proses infiltrasi terganggu sehingga memicu banjir saat hujan dan kekeringan saat kemarau",
      "proses evaporasi berhenti total sehingga tidak pernah turun hujan lagi",
      "cadangan air tanah meningkat drastis karena terlindungi lapisan beton",
      "proses kondensasi berlangsung lebih cepat di permukaan jalan aspal"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. proses infiltrasi terganggu sehingga memicu banjir saat hujan dan kekeringan saat kemarau.</strong></p>
      <p>Lapisan beton dan aspal menghalangi air hujan meresap ke pori-pori tanah (<strong>infiltrasi terganggu</strong>). Akibatnya, saat musim hujan air melimpah di permukaan memicu <strong>banjir</strong>, sedangkan saat musim kemarau cadangan air tanah menipis sehingga terjadi <strong>kekeringan</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Betonisasi tanpa daerah resapan menghambat INFILTRASI → rawan banjir (musim hujan) dan kekeringan (musim kemarau)."
  },
  {
    id: "b5-l6",
    soal: "Perhatikan gambar penampang struktur lapisan dalam Bumi berikut! Lapisan yang ditunjuk oleh huruf Q memiliki ciri utama berupa ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="210" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Lingkaran Lapisan Bumi -->
        <circle cx="215" cy="115" r="84" fill="#92400E" stroke="#0284C7" stroke-width="4"/>
        <circle cx="215" cy="115" r="74" fill="#EA580C"/>
        <circle cx="215" cy="115" r="42" fill="#F59E0B"/>
        <circle cx="215" cy="115" r="20" fill="#FEF08A" stroke="#FACC15" stroke-width="2"/>

        <!-- Penunjuk P (Kerak) -->
        <circle cx="268" cy="50" r="4" fill="#1E293B"/>
        <line x1="268" y1="50" x2="360" y2="50" stroke="#475569" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="372" y="55" font-size="16" font-weight="bold" fill="#78350F">Lapisan P</text>

        <!-- Penunjuk Q (Mantel) -->
        <circle cx="272" cy="94" r="4" fill="#1E293B"/>
        <line x1="272" y1="94" x2="360" y2="94" stroke="#475569" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="372" y="99" font-size="16" font-weight="bold" fill="#C2410C">Lapisan Q</text>

        <!-- Penunjuk R (Inti Luar) -->
        <circle cx="244" cy="136" r="4" fill="#1E293B"/>
        <line x1="244" y1="136" x2="360" y2="136" stroke="#475569" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="372" y="141" font-size="16" font-weight="bold" fill="#B45309">Lapisan R</text>

        <!-- Penunjuk S (Inti Dalam) -->
        <circle cx="220" cy="122" r="4" fill="#1E293B"/>
        <polyline points="220,122 260,178 360,178" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="372" y="183" font-size="16" font-weight="bold" fill="#854D0E">Lapisan S</text>
      </svg>
    `,
    gambarCaption: "Penampang struktur lapisan dalam Bumi: P = Kerak Bumi (paling tipis), Q = Mantel Bumi (paling tebal, magma), R = Inti Luar (logam cair), dan S = Inti Dalam (logam padat paling panas).",
    opsi: [
      "lapisan terluar yang paling tipis dan menjadi tempat tinggal makhluk hidup",
      "pusat Bumi berupa logam padat yang suhunya paling tinggi",
      "lapisan paling tebal yang berisi batuan panas kental (magma) dan menggerakkan lempeng",
      "lapisan logam cair yang menghasilkan medan magnet Bumi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. lapisan paling tebal yang berisi batuan panas kental (magma) dan menggerakkan lempeng.</strong></p>
      <ul>
        <li><strong>P (Kerak Bumi):</strong> Lapisan terluar dan paling tipis.</li>
        <li><strong>Q (Mantel Bumi):</strong> Lapisan <strong>paling tebal</strong> yang berisi batuan panas kental (magma) dan arus panasnya menggerakkan lempeng Bumi.</li>
        <li><strong>R (Inti Luar):</strong> Logam besi dan nikel cair, menghasilkan medan magnet Bumi.</li>
        <li><strong>S (Inti Dalam):</strong> Logam padat dengan suhu paling tinggi.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Urutan dari luar ke dalam: Kerak (paling tipis) → Mantel (paling tebal, magma) → Inti Luar (cair) → Inti Dalam (padat)."
  },
  {
    id: "b5-l7",
    soal: "Kerak Bumi terpecah menjadi beberapa lempengan raksasa yang bergerak sangat lambat di atas mantel Bumi. Tumbukan dan pergeseran antarlempeng Bumi tersebut dalam jangka panjang maupun tiba-tiba dapat menyebabkan terbentuknya ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "awan hujan, angin topan, dan lapisan ozon",
      "pegunungan, gunung berapi, palung laut, serta peristiwa gempa bumi",
      "siklus air, hujan salju, dan perubahan musim",
      "hutan bakau, delta sungai, dan pelapukan batuan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. pegunungan, gunung berapi, palung laut, serta peristiwa gempa bumi.</strong></p>
      <p>Pergerakan lempeng Bumi (tektonik) yang saling bertumbukan atau bergesekan mendorong permukaan kerak Bumi sehingga membentuk <strong>pegunungan, gunung berapi, dan palung laut</strong>, serta memicu getaran dahsyat berupa <strong>gempa bumi tektonik</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pergeseran dan tumbukan lempeng tektonik membentuk pegunungan, gunung berapi, palung laut, dan memicu gempa bumi."
  },
  {
    id: "b5-l8",
    soal: "Letusan gunung berapi (erupsi) dapat merusak permukiman dan lahan pertanian di sekitarnya saat kejadian berlangsung. Namun, dalam jangka panjang, abu vulkanik yang dikeluarkan gunung berapi ternyata memberikan manfaat bagi wilayah sekitar, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menghentikan pergerakan lempeng Bumi secara permanen",
      "mencegah terjadinya hujan di wilayah pegunungan",
      "mengubah seluruh sungai menjadi danau air asin",
      "mengandung mineral yang membuat tanah menjadi sangat subur"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. mengandung mineral yang membuat tanah menjadi sangat subur.</strong></p>
      <p>Meskipun merusak saat erupsi terjadi, material <strong>abu vulkanik</strong> dari gunung berapi kaya akan unsur hara dan mineral alami yang dalam jangka panjang sangat menyuburkan tanah pertanian di sekitar lereng gunung.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Dampak jangka panjang abu vulkanik gunung berapi adalah menyuburkan tanah karena kaya kandungan mineral."
  },
  {
    id: "b5-l9",
    soal: "Batu besar di halaman kebun lama-kelamaan retak dan hancur menjadi tanah karena perubahan suhu serta ditumbuhi lumut. Sementara itu, tanah di tepi aliran sungai perlahan terkikis oleh derasnya arus air. Kedua peristiwa perubahan permukaan Bumi secara lambat tersebut berturut-turut disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pelapukan dan erosi",
      "abrasi dan sedimentasi",
      "erosi dan abrasi",
      "sedimentasi dan pelapukan"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. pelapukan dan erosi.</strong></p>
      <ul>
        <li><strong>Pelapukan:</strong> Hancurnya batuan besar menjadi pecahan kecil hingga tanah akibat perubahan suhu, air hujan, atau akar tumbuhan/lumut.</li>
        <li><strong>Erosi:</strong> Pengikisan tanah atau batuan oleh aliran air sungai, air hujan, atau angin.</li>
        <li><strong>Abrasi:</strong> Pengikisan daratan tepi pantai oleh hantaman ombak laut.</li>
        <li><strong>Sedimentasi:</strong> Pengendapan material hasil kikisan di tempat baru (seperti delta di muara sungai).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Bedakan! Batu hancur jadi tanah = Pelapukan; Tanah terkikis sungai/hujan = Erosi; Pantai terkikis ombak = Abrasi."
  },
  {
    id: "b5-l10",
    soal: "Garis pantai di sebuah desa pesisir semakin mundur ke arah daratan karena terus-menerus dihantam ombak besar setelah pohon-pohon di tepi pantai ditebang. Upaya pelestarian yang paling tepat untuk mengatasi masalah tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membuat terasering bertingkat di tengah laut",
      "melakukan reklamasi bekas galian tambang",
      "menanam kembali hutan bakau (mangrove) dan memasang pemecah ombak",
      "membuat lubang biopori di sepanjang jalan raya kota"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. menanam kembali hutan bakau (mangrove) dan memasang pemecah ombak.</strong></p>
      <p>Pengikisan garis pantai oleh ombak laut disebut <strong>abrasi</strong>. Akar-akar kuat dari <strong>hutan bakau (mangrove)</strong> mampu menahan hantaman ombak sehingga efektif melindungi daratan pesisir dari abrasi.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Lihat lokasinya! Pantai/pesisir → tanam Mangrove; Lereng bukit → Terasering; Hutan gundul → Reboisasi; Kota → Biopori."
  },
  {
    id: "b5-l11",
    soal: "Perhatikan ilustrasi lahan pertanian yang dibuat bertingkat-tingkat di daerah lereng perbukitan berikut! Tujuan utama penerapan teknik pengolahan lahan seperti pada gambar adalah ....",
    gambar: "img/ipas5-bab5-soal-terasering.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi sawah bertingkat-tingkat (terasering/sengkedan) di lereng perbukitan hijau yang berfungsi menahan aliran air hujan dan mencegah erosi tanah.",
    opsi: [
      "mencegah abrasi oleh gelombang pasang air laut",
      "menahan aliran air hujan agar tanah subur di lereng tidak mudah tererosi",
      "menutup lubang bekas galian tambang batu bara",
      "mempercepat aliran air sungai agar langsung menuju perkotaan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. menahan aliran air hujan agar tanah subur di lereng tidak mudah tererosi.</strong></p>
      <p>Teknik membuat lahan bertingkat di lereng bukit disebut <strong>terasering (sengkedan)</strong>. Bentuk bertingkat ini memperlambat laju aliran air hujan sehingga air dapat meresap ke tanah dan lapisan tanah subur tidak terkikis (tererosi) ke bawah.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Terasering (sengkedan) = lahan bertingkat di lereng bukit untuk menahan erosi dan tanah longsor."
  },
  {
    id: "b5-l12",
    soal: "Aktivitas penambangan terbuka yang dilakukan secara besar-besaran sering meninggalkan kubangan raksasa dan tanah yang tandus. Upaya pelestarian yang wajib dilakukan untuk menutup serta menghijaukan kembali lahan bekas tambang tersebut disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "biopori",
      "sedimentasi",
      "terasering",
      "reklamasi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. reklamasi.</strong></p>
      <p><strong>Reklamasi</strong> adalah upaya memperbaiki, menata kembali, menutup kubangan, dan menghijaukan lahan bekas penambangan agar fungsi tanah serta ekosistemnya dapat pulih kembali.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Lahan bekas tambang ditutup dan dihijaukan kembali = REKLAMASI."
  }
],
      sas: [
  {
    id: "b5-s1",
    soal: "Saat melihat Bumi dari luar angkasa, planet kita tampak didominasi warna biru sehingga dijuluki 'Planet Biru'. Selain itu, fenomena cuaca seperti awan, angin, dan hujan selalu terjadi di lapisan udara paling bawah. Istilah yang tepat untuk bagian perairan Bumi dan lapisan atmosfer tempat terjadinya cuaca tersebut secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "litosfer dan stratosfer",
      "hidrosfer dan troposfer",
      "hidrosfer dan mesosfer",
      "atmosfer dan termosfer"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. hidrosfer dan troposfer.</strong></p>
      <ul>
        <li>Sekitar 70% permukaan Bumi berupa perairan (<strong>hidrosfer</strong>) sehingga Bumi dijuluki "Planet Biru".</li>
        <li><strong>Troposfer</strong> adalah lapisan atmosfer paling bawah yang menjadi tempat terbentuknya awan, angin, hujan, dan cuaca sehari-hari.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hidrosfer = seluruh perairan Bumi (~70% permukaan Bumi); Troposfer = lapisan atmosfer terbawah tempat terjadinya cuaca."
  },
  {
    id: "b5-s2",
    soal: "Ketika awan mendung di langit sudah menampung titik-titik air yang terlalu berat, air akan jatuh ke permukaan Bumi sebagai hujan, lalu sebagian air tersebut meresap melalui pori-pori tanah menjadi cadangan air tanah. Kedua tahapan siklus air yang dimaksud secara berurutan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "evaporasi dan kondensasi",
      "transpirasi dan presipitasi",
      "kondensasi dan infiltrasi",
      "presipitasi dan infiltrasi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D. presipitasi dan infiltrasi.</strong></p>
      <ul>
        <li><strong>Presipitasi:</strong> Jatuhnya titik-titik air dari awan ke permukaan Bumi dalam bentuk hujan atau salju.</li>
        <li><strong>Infiltrasi:</strong> Meresapnya air hujan ke dalam pori-pori tanah untuk membentuk cadangan air tanah.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Hujan turun = Presipitasi; Air meresap ke dalam tanah = Infiltrasi."
  },
  {
    id: "b5-s3",
    soal: "Secara keseluruhan, jumlah air di Bumi sebenarnya selalu tetap karena adanya siklus air yang berputar terus-menerus. Namun, banyak daerah tetap mengalami krisis air bersih saat musim kemarau. Penyebab utama terjadinya krisis air bersih tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "banyak sumber air yang tercemar serta berkurangnya daerah resapan air akibat penebangan hutan dan betonisasi",
      "air laut yang menguap menghilang ke luar angkasa dan tidak pernah turun kembali sebagai hujan",
      "tumbuhan menyerap seluruh air di sungai sehingga tidak tersisa bagi manusia",
      "siklus air berhenti total setiap kali memasuki musim kemarau"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. banyak sumber air yang tercemar serta berkurangnya daerah resapan air akibat penebangan hutan dan betonisasi.</strong></p>
      <p>Meskipun jumlah total air di Bumi selalu tetap, ketersediaan <strong>air bersih</strong> bisa berkurang drastis apabila sungai/danau tercemar limbah dan daerah resapan (hutan/tanah terbuka) hilang sehingga air hujan tidak dapat tersimpan sebagai air tanah.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Jumlah total air di Bumi tetap, tetapi air BERSIH dapat menipis jika tercemar atau daerah resapan (infiltrasi) rusak."
  },
  {
    id: "b5-s4",
    soal: "Inti dalam merupakan pusat Bumi yang memiliki suhu paling tinggi dibandingkan lapisan Bumi lainnya. Meskipun suhunya sangat ekstrem, logam besi dan nikel pada inti dalam tetap berwujud padat karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "terlindungi oleh air laut yang sangat dingin di atasnya",
      "tidak terkena panas dari lapisan mantel Bumi",
      "mendapat tekanan yang sangat besar dari seluruh lapisan Bumi di atasnya",
      "terbuat dari batuan kerak Bumi yang tidak bisa meleleh"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. mendapat tekanan yang sangat besar dari seluruh lapisan Bumi di atasnya.</strong></p>
      <p>Semakin mendekati pusat Bumi, suhu dan tekanannya semakin tinggi. Pada <strong>inti dalam</strong>, tekanan dari lapisan kerak, mantel, dan inti luar di atasnya begitu besar sehingga memaksa logam besi dan nikel tetap berada dalam wujud <strong>padat</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Inti luar = logam cair (menghasilkan medan magnet Bumi); Inti dalam = logam padat (karena tekanan sangat besar)."
  },
  {
    id: "b5-s5",
    soal: "Perhatikan skema perubahan bentuk permukaan Bumi di wilayah muara sungai berikut! Aliran sungai yang membawa pasir dan lumpur dari hulu lama-kelamaan membentuk daratan baru bertanda huruf X di dekat laut. Proses alam yang membentuk daratan X tersebut disebut ....",
    gambar: "",
    gambarSvg: `
      <svg viewBox="0 0 600 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
        <rect x="10" y="10" width="580" height="180" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Daratan Kiri -->
        <rect x="20" y="20" width="350" height="160" rx="6" fill="#BBF7D0"/>
        <!-- Laut Kanan -->
        <rect x="370" y="20" width="210" height="160" rx="6" fill="#38BDF8"/>
        <text x="515" y="106" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Laut</text>

        <!-- Sungai Utama -->
        <path d="M 20 82 L 265 82 L 370 50 L 370 150 L 265 118 L 20 118 Z" fill="#0284C7"/>
        <!-- Panah Aliran Sungai -->
        <line x1="65" y1="100" x2="175" y2="100" stroke="#FFFFFF" stroke-width="2.5"/>
        <polygon points="183,100 173,94 173,106" fill="#FFFFFF"/>
        <text x="120" y="72" font-size="12" font-weight="bold" fill="#166534" text-anchor="middle">Aliran Sungai</text>

        <!-- Daratan Endapan X (Delta) di Muara -->
        <polygon points="295,100 398,74 410,100 398,126" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
        <text x="366" y="106" font-size="16" font-weight="bold" fill="#854D0E" text-anchor="middle">X</text>
      </svg>
    `,
    gambarCaption: "Skema terbentuknya daratan baru (delta, ditandai huruf X) di muara sungai akibat pengendapan pasir dan lumpur (sedimentasi) yang terbawa aliran sungai.",
    opsi: [
      "pelapukan",
      "sedimentasi",
      "abrasi",
      "erupsi"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B. sedimentasi.</strong></p>
      <p><strong>Sedimentasi</strong> adalah proses pengendapan material tanah, pasir, atau lumpur hasil pengikisan di tempat baru. Salah satu contoh hasilnya adalah terbentuknya daratan baru (<strong>delta</strong>) di muara sungai yang bertemu dengan laut.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Pengendapan tanah/pasir membentuk daratan (delta) di muara sungai = SEDIMENTASI."
  },
  {
    id: "b5-s6",
    soal: "Perhatikan ilustrasi pembuatan lubang resapan di halaman rumah warga pada kawasan perkotaan yang padat berikut! Upaya pelestarian yang ditunjukkan pada gambar tersebut bertujuan untuk ....",
    gambar: "img/ipas5-bab5-sas-lubang-resapan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi warga membuat lubang resapan silinder di tanah halaman rumah (lubang biopori) yang diisi sampah organik daun kering untuk membantu air hujan meresap ke tanah.",
    opsi: [
      "meningkatkan daya serap air hujan ke dalam tanah sehingga mengurangi risiko banjir dan menjaga cadangan air tanah",
      "menahan hantaman ombak laut agar garis pantai tidak mengalami abrasi",
      "menutup lubang kubangan besar bekas penambangan batu bara",
      "mencegah pergeseran lempeng Bumi agar tidak terjadi gempa tektonik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A. meningkatkan daya serap air hujan ke dalam tanah sehingga mengurangi risiko banjir dan menjaga cadangan air tanah.</strong></p>
      <p>Di kawasan perkotaan yang padat bangunan dan beton, pembuatan <strong>lubang biopori</strong> dan sumur resapan sangat efektif mempercepat proses <strong>infiltrasi</strong> (peresapan air hujan) sehingga mengurangi genangan banjir serta menambah cadangan air tanah.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Solusi genangan/banjir di permukiman padat perkotaan = lubang biopori, sumur resapan, dan tidak membuang sampah ke sungai."
  },
  {
    id: "b5-s7",
    soal: "Pasangan yang paling tepat antara kerusakan permukaan Bumi akibat aktivitas manusia dengan upaya pelestariannya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pengikisan pantai akibat rusaknya hutan bakau — membuat terasering di lereng bukit",
      "kubangan bekas penambangan terbuka — menanam hutan mangrove di tengah kota",
      "hutan gundul akibat penebangan liar — melakukan reboisasi dan menerapkan sistem tebang pilih",
      "tanah longsor di lereng perbukitan — membuang sampah organik ke aliran sungai"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C. hutan gundul akibat penebangan liar — melakukan reboisasi dan menerapkan sistem tebang pilih.</strong></p>
      <p>Pasangan lokasi dan solusi pelestarian yang tepat:</p>
      <ul>
        <li><strong>Hutan gundul:</strong> Reboisasi dan tebang pilih.</li>
        <li><strong>Lereng bukit:</strong> Terasering (sengkedan).</li>
        <li><strong>Pantai/pesisir:</strong> Penanaman hutan bakau (mangrove).</li>
        <li><strong>Bekas tambang:</strong> Reklamasi.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hafalkan pasangan lokasi & solusi: Hutan → Reboisasi | Lereng → Terasering | Pantai → Mangrove | Tambang → Reklamasi."
  }
],
    },

    
  ]
});