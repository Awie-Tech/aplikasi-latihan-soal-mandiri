window.EXTERNAL_PACKAGES = window.EXTERNAL_PACKAGES || [];

window.EXTERNAL_PACKAGES.push({
  // ================= IDENTITAS MAPEL (EDIT SESUAI MAPEL) =================
  id: "ipas-4-ganjil",              // Ganti ID unik (huruf kecil, tanpa spasi)
  jenjang: "sd",                    // Pilih: "sd" atau "smp"
  kelas: "Kelas 4",                 // Contoh: "Kelas 6" atau "Kelas 9"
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
      judul: "Tumbuhan sebagai Sumber Kehidupan",

      // GANTI baris 'materi: [],' di bawah dengan hasil kode materi Bab 1 (akhiri dengan koma)
      materi: [
  {
    judul: "Bagian Tubuh Tumbuhan dan Fungsinya",
    gambar: "img/ipas4-bab1-bagian-tumbuhan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi bagian tubuh tumbuhan lengkap beserta akar, batang, daun, bunga, buah, dan biji.",
    isi: `
      <p>Sama seperti manusia, tumbuhan memiliki bagian tubuh yang saling bekerja sama agar bisa tumbuh dan bertahan hidup.</p>
      <ul>
        <li><strong>Akar:</strong> Menyerap air dan zat hara (nutrisi) dari dalam tanah serta menopang tumbuhan agar berdiri kokoh.</li>
        <li><strong>Batang:</strong> Menghantarkan air dan zat makanan ke seluruh tubuh tumbuhan, sekaligus menopang daun, bunga, dan buah.</li>
        <li><strong>Daun:</strong> Tempat berlangsungnya fotosintesis (pembuatan makanan) dan tempat keluar masuknya udara.</li>
        <li><strong>Bunga:</strong> Alat perkembangbiakan tumbuhan yang nantinya dapat berkembang menjadi buah dan biji.</li>
        <li><strong>Buah dan Biji:</strong> Buah melindungi biji serta menyimpan cadangan makanan, sedangkan biji merupakan calon tumbuhan baru.</li>
      </ul>
    `,
    catatan: "Tips cepat ingat: Akar = penyedot air, Batang = jalan pengantar, Daun = dapur makanan, Bunga = pembuat biji."
  },
  {
    judul: "Jenis Akar dan Bentuk Tulang Daun",
    gambar: "img/ipas4-bab1-akar-tulang-daun.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan akar tunggang dan akar serabut, serta empat bentuk tulang daun (menyirip, menjari, melengkung, dan sejajar).",
    isi: `
      <p>Setiap tumbuhan memiliki bentuk akar dan tulang daun yang berbeda-beda sesuai jenisnya.</p>
      <table>
        <tr>
          <th>Pembeda</th>
          <th>Akar Tunggang</th>
          <th>Akar Serabut</th>
        </tr>
        <tr>
          <td><strong>Bentuk</strong></td>
          <td>Memiliki satu akar utama yang besar, lalu bercabang kecil-kecil.</td>
          <td>Berukuran kecil, tipis, dan banyak seperti serabut dari pangkal batang.</td>
        </tr>
        <tr>
          <td><strong>Contoh</strong></td>
          <td>Mangga, jambu, jeruk, wortel, kacang tanah.</td>
          <td>Padi, jagung, kelapa, pisang, rumput.</td>
        </tr>
      </table>
      <p>Selain akar, <strong>bentuk tulang daun</strong> juga terbagi menjadi empat jenis:</p>
      <ul>
        <li><strong>Menyirip:</strong> Seperti susunan sirip ikan (contoh: mangga, jambu, nangka).</li>
        <li><strong>Menjari:</strong> Seperti jari-jari tangan manusia (contoh: pepaya, singkong, jarak).</li>
        <li><strong>Melengkung:</strong> Berupa garis melengkung bertemu di ujung daun (contoh: sirih, eceng gondok).</li>
        <li><strong>Sejajar:</strong> Berupa garis lurus sejajar dari pangkal ke ujung (contoh: padi, jagung, tebu).</li>
      </ul>
    `,
    catatan: "Kata kunci soal: Tumbuhan berakar serabut (seperti padi dan jagung) umumnya memiliki tulang daun sejajar."
  },
  {
    judul: "Proses Fotosintesis dan Perannya",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-foto" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="210" rx="12" fill="#f8fafc"/>
      <!-- Bahan Input -->
      <rect x="14" y="18" width="118" height="42" rx="8" fill="#fef08a" stroke="#eab308" stroke-width="1.5"/>
      <text x="73" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#854d0e">Cahaya Matahari</text>
      <text x="73" y="51" text-anchor="middle" font-size="10" fill="#a16207">Sumber energi</text>

      <rect x="14" y="84" width="118" height="42" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
      <text x="73" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">Karbon Dioksida</text>
      <text x="73" y="117" text-anchor="middle" font-size="10" fill="#475569">Diserap dari udara</text>

      <rect x="14" y="150" width="118" height="42" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
      <text x="73" y="168" text-anchor="middle" font-size="11" font-weight="bold" fill="#075985">Air</text>
      <text x="73" y="183" text-anchor="middle" font-size="10" fill="#0369a1">Diserap oleh akar</text>

      <!-- Panah Masuk -->
      <line x1="132" y1="39" x2="158" y2="82" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-foto)"/>
      <line x1="132" y1="105" x2="158" y2="105" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-foto)"/>
      <line x1="132" y1="171" x2="158" y2="128" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-foto)"/>

      <!-- Pusat: Daun -->
      <rect x="164" y="58" width="92" height="94" rx="14" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <text x="210" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">DAUN</text>
      <text x="210" y="114" text-anchor="middle" font-size="11" fill="#f0fdf4">(Klorofil)</text>
      <text x="210" y="133" text-anchor="middle" font-size="9.5" fill="#dcfce7">Proses Memasak</text>

      <!-- Panah Keluar -->
      <line x1="256" y1="88" x2="282" y2="66" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-foto)"/>
      <line x1="256" y1="122" x2="282" y2="144" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-foto)"/>

      <!-- Hasil Output -->
      <rect x="288" y="38" width="118" height="48" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
      <text x="347" y="59" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#115e59">Oksigen (O₂)</text>
      <text x="347" y="75" text-anchor="middle" font-size="10" fill="#0f766e">Dilepas ke udara</text>

      <rect x="288" y="124" width="118" height="48" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="347" y="145" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#9a3412">Karbohidrat</text>
      <text x="347" y="161" text-anchor="middle" font-size="10" fill="#c2410c">Makanan tumbuhan</text>
    </svg>`,
    gambarCaption: "Skema proses fotosintesis yang terjadi pada daun tumbuhan berklorofil.",
    isi: `
      <p><strong>Fotosintesis</strong> adalah proses tumbuhan hijau membuat makanannya sendiri dengan bantuan cahaya matahari. Proses ini terjadi di daun yang memiliki zat hijau daun bernama <strong>klorofil</strong>.</p>
      <div class="formula-box">Air + Karbon Dioksida + Cahaya Matahari → Karbohidrat (Makanan) + Oksigen</div>
      <p>Mengapa fotosintesis sangat penting bagi makhluk hidup?</p>
      <ul>
        <li><strong>Penghasil Oksigen:</strong> Oksigen yang dilepaskan ke udara digunakan manusia dan hewan untuk bernapas.</li>
        <li><strong>Sumber Makanan:</strong> Karbohidrat disimpan sebagai cadangan makanan pada buah, umbi, dan biji yang dapat dimakan oleh manusia dan hewan.</li>
      </ul>
    `,
    catatan: "Jebakan umum: Saat fotosintesis, tumbuhan MENYERAP karbon dioksida dan MENGHASILKAN oksigen. Jangan terbalik!"
  },
  {
    judul: "Bagian Bunga dan Penyerbukan",
    gambar: "img/ipas4-bab1-bagian-bunga.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi bunga sempurna yang menunjukkan kelopak, mahkota, benang sari, putik, dan bakal biji.",
    isi: `
      <p>Perkembangbiakan tumbuhan melalui biji disebut <strong>perkembangbiakan generatif</strong>. Proses ini diawali pada bunga.</p>
      <ul>
        <li><strong>Kelopak:</strong> Melindungi bunga saat masih kuncup.</li>
        <li><strong>Mahkota:</strong> Berwarna cerah untuk menarik perhatian serangga.</li>
        <li><strong>Benang Sari:</strong> Alat kelamin jantan pada bunga yang menghasilkan serbuk sari.</li>
        <li><strong>Putik:</strong> Alat kelamin betina pada bunga yang memiliki bakal biji di bagian bawahnya.</li>
      </ul>
      <p><strong>Penyerbukan</strong> adalah peristiwa jatuhnya serbuk sari ke kepala putik. Penyerbukan dapat dibantu oleh <strong>serangga</strong> (lebah, kupu-kupu), <strong>angin</strong>, <strong>air</strong>, maupun <strong>manusia</strong>. Setelah penyerbukan berhasil, bakal biji akan tumbuh menjadi biji dan buah.</p>
    `,
    catatan: "Trik hafal: Putik mirip kata 'Putri' (alat kelamin betina), sedangkan Benang Sari adalah alat kelamin jantan."
  },
  {
    judul: "Cara Penyebaran Biji Tumbuhan",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Tumbuhan tidak bisa berpindah tempat sendiri, sehingga bijinya perlu disebarkan agar bisa tumbuh di lahan baru dan tidak berebut cahaya matahari atau air dengan induknya.</p>
      <table>
        <tr>
          <th>Perantara</th>
          <th>Ciri Biji / Buah</th>
          <th>Contoh Tumbuhan</th>
        </tr>
        <tr>
          <td><strong>Hewan</strong></td>
          <td>Buah manis dan berdaging, atau biji berkait sehingga menempel di bulu hewan.</td>
          <td>Mangga, jambu, kopi, rumput jarum.</td>
        </tr>
        <tr>
          <td><strong>Angin</strong></td>
          <td>Biji sangat kecil, ringan, dan memiliki sayap atau rambut halus.</td>
          <td>Dandelion, kapuk randu, mahoni.</td>
        </tr>
        <tr>
          <td><strong>Air</strong></td>
          <td>Buah bersabut atau berongga sehingga mudah mengapung di air.</td>
          <td>Kelapa, bakau, teratai.</td>
        </tr>
        <tr>
          <td><strong>Manusia</strong></td>
          <td>Sengaja ditanam kembali untuk pertanian atau kebun.</td>
          <td>Padi, jagung, cabai, tomat.</td>
        </tr>
      </table>
    `,
    catatan: "Cek ciri bijinya di soal! Jika ringan/bersayap pasti dibantu angin; jika bersabut/mengapung pasti dibantu air."
  },
  {
    judul: "Perkembangbiakan Vegetatif (Alami dan Buatan)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="205" rx="12" fill="#f8fafc"/>
      <!-- Judul Bagan -->
      <rect x="75" y="14" width="270" height="34" rx="8" fill="#16a34a"/>
      <text x="210" y="35" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">Perkembangbiakan Vegetatif (Tanpa Biji)</text>

      <!-- Garis Penghubung -->
      <line x1="210" y1="48" x2="210" y2="62" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="62" x2="312" y2="62" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="62" x2="108" y2="76" stroke="#64748b" stroke-width="1.8"/>
      <line x1="312" y1="62" x2="312" y2="76" stroke="#64748b" stroke-width="1.8"/>

      <!-- Cabang Kiri: Alami -->
      <rect x="16" y="76" width="184" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="108" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Alami (Tanpa Bantuan)</text>

      <rect x="16" y="108" width="184" height="82" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="26" y="126" font-size="10.5" fill="#334155">• Tunas (pisang, bambu)</text>
      <text x="26" y="144" font-size="10.5" fill="#334155">• Umbi (kentang, bawang)</text>
      <text x="26" y="162" font-size="10.5" fill="#334155">• Geragih (stroberi)</text>
      <text x="26" y="180" font-size="10.5" fill="#334155">• Akar tinggal (jahe, kunyit)</text>

      <!-- Cabang Kanan: Buatan -->
      <rect x="220" y="76" width="184" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <text x="312" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#075985">Buatan (Dibantu Manusia)</text>

      <rect x="220" y="108" width="184" height="82" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="230" y="128" font-size="10.5" fill="#334155">• Mencangkok (mangga, jambu)</text>
      <text x="230" y="150" font-size="10.5" fill="#334155">• Setek batang (singkong, mawar)</text>
      <text x="230" y="172" font-size="10.5" fill="#334155">• Okulasi / Menempel (jeruk)</text>
    </svg>`,
    gambarCaption: "Bagan pembagian perkembangbiakan vegetatif alami dan vegetatif buatan beserta contohnya.",
    isi: `
      <p><strong>Perkembangbiakan vegetatif</strong> adalah cara tumbuhan menghasilkan individu baru tanpa melalui penyerbukan atau biji, melainkan menggunakan bagian tubuhnya seperti batang, daun, atau akar.</p>
      <ul>
        <li><strong>Vegetatif Alami:</strong> Terjadi secara alami tanpa campur tangan manusia. Contohnya melalui <strong>tunas</strong> (pisang, cocor bebek), <strong>umbi</strong> (kentang, bawang merah, wortel), <strong>geragih</strong> (stroberi), dan <strong>akar tinggal/rizoma</strong> (jahe, lengkuas, kunyit).</li>
        <li><strong>Vegetatif Buatan:</strong> Sengaja dilakukan manusia untuk memperbanyak tanaman dengan cepat. Contohnya <strong>mencangkok</strong> (mengupas kulit batang berkambium lalu dibungkus tanah), <strong>setek</strong> (memotong batang lalu langsung menancapkannya ke tanah), dan <strong>okulasi</strong> (menempelkan mata tunas).</li>
      </ul>
    `,
    catatan: "Keuntungan mencangkok: cepat berbuah dan sifat buahnya sama persis dengan induknya. Kekurangannya: akar kurang kuat sehingga mudah roboh."
  }
],

      // GANTI baris 'latihan: [],' di bawah dengan hasil kode latihan Bab 1 (akhiri dengan koma)
      latihan: [
  {
    id: "b1-l1",
    soal: "Siti menanam bibit cabai di dalam pot. Setiap pagi, ia menyiram tanah di sekitar pangkal tanaman. Bagian tumbuhan yang bertugas menyerap air dan zat hara dari dalam tanah sekaligus menopang tanaman agar berdiri kokoh adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "batang",
      "akar",
      "daun",
      "buah"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (akar).</strong></p>
      <p>Setiap bagian tubuh tumbuhan memiliki peran masing-masing:</p>
      <ul>
        <li><strong>Akar</strong> berfungsi menyerap air dan zat hara (nutrisi) dari tanah serta menopang tumbuhan agar berdiri kokoh.</li>
        <li><strong>Batang</strong> menghantarkan air dan makanan ke seluruh tubuh tumbuhan.</li>
        <li><strong>Daun</strong> menjadi tempat fotosintesis (pembuatan makanan), sedangkan <strong>buah</strong> melindungi biji dan menyimpan cadangan makanan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Akar berperan sebagai 'penyedot' air dan nutrisi dari tanah sekaligus pondasi penopang tumbuhan."
  },
  {
    id: "b1-l2",
    soal: "Raka melakukan percobaan dengan memasukkan tangkai seledri ke dalam gelas berisi air berwarna merah. Keesokan harinya, warna merah terlihat naik hingga ke bagian daun. Percobaan tersebut membuktikan fungsi batang sebagai ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "penghantar air dan zat makanan ke seluruh tubuh tumbuhan",
      "tempat berlangsungnya proses pembuatan makanan pada tumbuhan",
      "alat perkembangbiakan utama untuk menghasilkan biji baru",
      "pelindung biji sekaligus tempat menyimpan cadangan makanan"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (penghantar air dan zat makanan ke seluruh tubuh tumbuhan).</strong></p>
      <p>Naiknya air berwarna merah melalui tangkai seledri hingga mencapai daun menunjukkan bahwa di dalam batang terdapat saluran pengangkut yang bertugas mengalirkan air dari bagian bawah menuju daun dan bagian tumbuhan lainnya.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Batang berfungsi seperti 'jalan pengantar' yang menyalurkan air dan zat makanan ke seluruh tubuh tumbuhan."
  },
  {
    id: "b1-l3",
    soal: "Saat membantu kakek di kebun, Dimas mengamati beberapa jenis tanaman. Ia menemukan tanaman yang memiliki akar berukuran kecil, tipis, dan banyak menyerupai serabut yang tumbuh dari pangkal batang. Kelompok tumbuhan yang memiliki jenis akar tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mangga, jambu, dan jeruk",
      "wortel, kacang tanah, dan mangga",
      "padi, jagung, dan kelapa",
      "jeruk, pisang, dan kacang tanah"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (padi, jagung, dan kelapa).</strong></p>
      <p>Ciri akar berukuran kecil, tipis, dan banyak dari pangkal batang merupakan ciri <strong>akar serabut</strong>.</p>
      <ul>
        <li>Contoh tumbuhan <strong>akar serabut</strong>: padi, jagung, kelapa, pisang, dan rumput.</li>
        <li>Contoh tumbuhan <strong>akar tunggang</strong> (satu akar utama besar dan bercabang): mangga, jambu, jeruk, wortel, dan kacang tanah.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Akar serabut = kecil, tipis, dan banyak (padi, jagung, kelapa, pisang); Akar tunggang = satu akar utama besar (mangga, jeruk, wortel)."
  },
  {
    id: "b1-l4",
    soal: "Perhatikan gambar empat bentuk tulang daun berikut! Tumbuhan padi, jagung, dan tebu memiliki bentuk tulang daun yang ditunjukkan oleh nomor ....",
    gambar: "img/ipas4-bab1-soal-tulang-daun.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi empat bentuk tulang daun tanpa teks nama, hanya diberi label angka: (1) tulang daun menyirip (seperti daun mangga), (2) tulang daun menjari (seperti daun pepaya/singkong), (3) tulang daun melengkung (seperti daun sirih), dan (4) tulang daun sejajar (seperti daun padi/jagung).",
    opsi: [
      "(1)",
      "(2)",
      "(3)",
      "(4)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D ((4)).</strong></p>
      <p>Padi, jagung, dan tebu memiliki tulang daun berbentuk <strong>sejajar</strong>, yaitu berupa garis lurus yang sejajar dari pangkal hingga ujung daun seperti pada gambar nomor (4).</p>
      <ul>
        <li>Nomor (1): tulang daun menyirip (contoh: mangga, jambu).</li>
        <li>Nomor (2): tulang daun menjari (contoh: pepaya, singkong).</li>
        <li>Nomor (3): tulang daun melengkung (contoh: sirih, eceng gondok).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Tumbuhan berakar serabut seperti padi, jagung, dan tebu umumnya memiliki bentuk tulang daun sejajar (garis lurus memanjang)."
  },
  {
    id: "b1-l5",
    soal: "Di halaman sekolah terdapat sebuah tanaman yang memiliki tulang daun berbentuk seperti jari-jari tangan manusia. Tanaman berikut yang memiliki bentuk tulang daun yang sama dengan ciri tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pohon mangga dan nangka",
      "tanaman singkong dan pepaya",
      "tanaman sirih dan eceng gondok",
      "tanaman padi dan jagung"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (tanaman singkong dan pepaya).</strong></p>
      <p>Bentuk tulang daun seperti jari-jari tangan manusia disebut <strong>tulang daun menjari</strong>. Contoh tumbuhannya adalah singkong, pepaya, dan jarak.</p>
      <ul>
        <li>Mangga dan nangka bertulang daun menyirip.</li>
        <li>Sirih dan eceng gondok bertulang daun melengkung.</li>
        <li>Padi dan jagung bertulang daun sejajar.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Tulang daun seperti jari tangan = menjari (pepaya, singkong, jarak)."
  },
  {
    id: "b1-l6",
    soal: "Perhatikan skema proses fotosintesis pada tumbuhan berklorofil berikut! Bahan yang diserap dari udara pada kotak (2) dan hasil yang dilepaskan ke udara pada kotak X secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-s6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="240" rx="14" fill="#f8fafc"/>

      <!-- Input (1) -->
      <rect x="24" y="20" width="150" height="52" rx="10" fill="#fef08a" stroke="#eab308" stroke-width="1.8"/>
      <text x="99" y="44" text-anchor="middle" font-size="14" font-weight="bold" fill="#854d0e">(1)</text>
      <text x="99" y="61" text-anchor="middle" font-size="11" fill="#a16207">Sumber energi</text>

      <!-- Input (2) -->
      <rect x="24" y="94" width="150" height="52" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
      <text x="99" y="118" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">(2)</text>
      <text x="99" y="135" text-anchor="middle" font-size="11" fill="#475569">Diserap dari udara</text>

      <!-- Input (3) -->
      <rect x="24" y="168" width="150" height="52" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <text x="99" y="192" text-anchor="middle" font-size="14" font-weight="bold" fill="#075985">(3)</text>
      <text x="99" y="209" text-anchor="middle" font-size="11" fill="#0369a1">Diserap oleh akar</text>

      <!-- Panah Masuk -->
      <line x1="174" y1="46" x2="226" y2="92" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-s6)"/>
      <line x1="174" y1="120" x2="226" y2="120" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-s6)"/>
      <line x1="174" y1="194" x2="226" y2="148" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-s6)"/>

      <!-- Pusat: Daun -->
      <rect x="234" y="66" width="132" height="108" rx="16" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>
      <text x="300" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="#ffffff">DAUN</text>
      <text x="300" y="134" text-anchor="middle" font-size="12" fill="#f0fdf4">(Klorofil)</text>

      <!-- Panah Keluar -->
      <line x1="366" y1="100" x2="418" y2="74" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-s6)"/>
      <line x1="366" y1="140" x2="418" y2="166" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-s6)"/>

      <!-- Output X -->
      <rect x="426" y="42" width="150" height="58" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
      <text x="501" y="68" text-anchor="middle" font-size="15" font-weight="bold" fill="#115e59">X</text>
      <text x="501" y="87" text-anchor="middle" font-size="11" fill="#0f766e">Dilepas ke udara</text>

      <!-- Output Y -->
      <rect x="426" y="140" width="150" height="58" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="501" y="166" text-anchor="middle" font-size="15" font-weight="bold" fill="#9a3412">Y</text>
      <text x="501" y="185" text-anchor="middle" font-size="11" fill="#c2410c">Makanan tumbuhan</text>
    </svg>`,
    gambarCaption: "Skema proses fotosintesis pada daun: (1) cahaya matahari, (2) karbon dioksida, dan (3) air sebagai bahan masuk; X (oksigen) dan Y (karbohidrat) sebagai hasil fotosintesis.",
    opsi: [
      "karbon dioksida dan oksigen",
      "oksigen dan karbon dioksida",
      "air dan karbohidrat",
      "karbohidrat dan oksigen"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (karbon dioksida dan oksigen).</strong></p>
      <p>Pada proses fotosintesis di daun berklorofil:</p>
      <ul>
        <li>Bahan yang masuk meliputi <strong>(1) cahaya matahari</strong>, <strong>(2) karbon dioksida</strong> dari udara, dan <strong>(3) air</strong> dari akar.</li>
        <li>Hasil yang keluar meliputi <strong>X (oksigen)</strong> yang dilepaskan ke udara dan <strong>Y (karbohidrat)</strong> sebagai makanan tumbuhan.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jangan terbalik: saat fotosintesis, tumbuhan MENYERAP karbon dioksida dan MENGHASILKAN oksigen."
  },
  {
    id: "b1-l7",
    soal: "Ibu guru meletakkan dua pot tanaman sejenis di tempat berbeda. Pot A diletakkan di halaman yang terkena sinar matahari, sedangkan Pot B disimpan di dalam lemari gelap selama satu minggu. Tanaman di Pot B menjadi pucat dan layu karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "akarnya tidak dapat menyerap oksigen di dalam lemari",
      "batangnya tidak mampu menopang daun di tempat gelap",
      "tidak mendapat cahaya matahari sehingga fotosintesis terhambat",
      "daunnya terlalu banyak menghasilkan karbohidrat"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (tidak mendapat cahaya matahari sehingga fotosintesis terhambat).</strong></p>
      <p>Cahaya matahari merupakan sumber energi utama yang wajib ada agar tumbuhan berklorofil dapat melakukan fotosintesis. Tanpa cahaya matahari di dalam lemari gelap, tumbuhan tidak dapat membuat makanannya sendiri sehingga lama-kelamaan menjadi pucat dan layu.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Fotosintesis memerlukan tiga bahan utama: air, karbon dioksida, dan cahaya matahari."
  },
  {
    id: "b1-l8",
    soal: "Saat berjalan di taman kota yang banyak ditumbuhi pepohonan rindang pada siang hari yang cerah, udara terasa lebih segar. Hal ini membuktikan salah satu peran penting fotosintesis bagi manusia dan hewan, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menyerap oksigen agar suhu udara menjadi dingin",
      "menghasilkan karbon dioksida untuk pernapasan makhluk hidup",
      "mengubah seluruh air tanah menjadi batang kayu",
      "menghasilkan oksigen yang dibutuhkan makhluk hidup untuk bernapas"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (menghasilkan oksigen yang dibutuhkan makhluk hidup untuk bernapas).</strong></p>
      <p>Pada siang hari saat terkena cahaya matahari, daun tumbuhan aktif melakukan fotosintesis dan melepaskan gas <strong>oksigen (O<sub>2</sub>)</strong> ke udara. Oksigen inilah yang dihirup manusia dan hewan untuk bernapas sehingga udara di sekitar pepohonan terasa segar.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Dua manfaat utama fotosintesis bagi makhluk hidup lain: penghasil oksigen untuk bernapas dan sumber makanan (karbohidrat)."
  },
  {
    id: "b1-l9",
    soal: "Perhatikan gambar anatomi bunga sempurna berikut! Bagian yang berfungsi sebagai alat kelamin jantan penghasil serbuk sari dan bagian yang berwarna cerah untuk menarik perhatian serangga secara berturut-turut ditunjukkan oleh huruf ....",
    gambar: "img/ipas4-bab1-soal-bagian-bunga.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi anatomi bunga sempurna tanpa teks nama, hanya diberi penanda huruf: P menunjuk kelopak bunga, Q menunjuk mahkota bunga berwarna cerah, R menunjuk benang sari, dan S menunjuk putik di bagian tengah bunga.",
    opsi: [
      "P dan Q",
      "R dan Q",
      "S dan R",
      "Q dan P"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (R dan Q).</strong></p>
      <p>Keterangan bagian bunga pada gambar adalah:</p>
      <ul>
        <li><strong>P (Kelopak):</strong> melindungi bunga saat masih kuncup.</li>
        <li><strong>Q (Mahkota):</strong> berwarna cerah untuk menarik perhatian serangga.</li>
        <li><strong>R (Benang sari):</strong> alat kelamin jantan yang menghasilkan serbuk sari.</li>
        <li><strong>S (Putik):</strong> alat kelamin betina yang memiliki bakal biji di bagian bawahnya.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangan mudahnya: Putik mirip 'Putri' (betina), Benang Sari = jantan, Mahkota = warna cerah penarik serangga."
  },
  {
    id: "b1-l10",
    soal: "Seekor kupu-kupu hinggap di bunga jambu untuk mengisap nektar. Tanpa sengaja, serbuk sari yang menempel di kakinya jatuh tepat di kepala putik. Peristiwa jatuhnya serbuk sari ke kepala putik disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "penyerbukan",
      "fotosintesis",
      "penyebaran biji",
      "perkembangbiakan vegetatif"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (penyerbukan).</strong></p>
      <p><strong>Penyerbukan</strong> adalah peristiwa jatuhnya serbuk sari ke kepala putik sebagai awal dari perkembangbiakan generatif pada tumbuhan. Pada cerita soal, penyerbukan dibantu oleh serangga (kupu-kupu).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Penyerbukan (serbuk sari jatuh ke kepala putik) dapat dibantu oleh serangga, angin, air, maupun manusia."
  },
  {
    id: "b1-l11",
    soal: "Rani mengamati biji bunga dandelion dan kapuk randu yang sangat kecil, ringan, serta memiliki rambut halus seperti sayap sehingga mudah melayang jauh dari induknya. Berdasarkan ciri fisiknya, penyebaran biji tumbuhan tersebut dibantu oleh ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "hewan",
      "air",
      "angin",
      "manusia"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (angin).</strong></p>
      <p>Biji yang berukuran sangat kecil, ringan, dan memiliki sayap atau rambut halus dirancang agar mudah terbang terbawa hembusan <strong>angin</strong>. Contoh tumbuhannya adalah dandelion, kapuk randu, dan mahoni.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ciri biji ringan, kecil, dan bersayap/berambut halus = penyebaran biji dibantu oleh ANGIN."
  },
  {
    id: "b1-l12",
    soal: "Pohon kelapa dan bakau banyak ditemukan tumbuh tersebar di sepanjang garis pantai yang saling berjauhan. Buah kelapa memiliki sabut dan rongga udara sehingga mudah mengapung. Perantara penyebaran biji tumbuhan tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "angin",
      "hewan pemakan buah",
      "serangga",
      "air"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (air).</strong></p>
      <p>Tumbuhan yang bijinya disebarkan oleh <strong>air</strong> memiliki ciri buah bersabut atau berongga sehingga tidak tenggelam dan mudah mengapung mengikuti arus air, seperti kelapa, bakau, dan teratai.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Ciri buah bersabut/berongga dan dapat mengapung = penyebaran biji dibantu oleh AIR."
  },
  {
    id: "b1-l13",
    soal: "Di kebun belakang rumah terdapat tanaman jahe, kunyit, dan lengkuas. Ketiga tanaman tersebut dapat berkembang biak secara vegetatif alami tanpa biji melalui ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "geragih",
      "akar tinggal (rizoma)",
      "setek batang",
      "okulasi"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (akar tinggal (rizoma)).</strong></p>
      <p>Jahe, kunyit, dan lengkuas berkembang biak secara vegetatif alami menggunakan <strong>akar tinggal (rizoma)</strong>.</p>
      <ul>
        <li><strong>Geragih</strong> adalah cara berkembang biak stroberi.</li>
        <li><strong>Setek batang</strong> dan <strong>okulasi</strong> termasuk perkembangbiakan vegetatif buatan (dibantu manusia).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Contoh vegetatif alami: tunas (pisang, bambu), umbi (kentang, bawang), geragih (stroberi), dan akar tinggal/rizoma (jahe, kunyit, lengkuas)."
  },
  {
    id: "b1-l14",
    soal: "Pak Budi ingin memperbanyak pohon mangga manis miliknya. Ia mengupas kulit batang pohon yang berkambium, membungkusnya dengan tanah lembap, lalu menyiramnya secara rutin hingga tumbuh akar. Teknik perkembangbiakan vegetatif buatan yang dilakukan Pak Budi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mencangkok",
      "setek batang",
      "okulasi",
      "penyerbukan buatan"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (mencangkok).</strong></p>
      <p><strong>Mencangkok</strong> dilakukan dengan mengupas kulit batang berkambium lalu membungkusnya dengan tanah lembap agar tumbuh akar sebelum dipotong dan ditanam.</p>
      <ul>
        <li><strong>Setek</strong> dilakukan dengan memotong batang lalu langsung menancapkannya ke tanah (misal singkong, mawar).</li>
        <li><strong>Okulasi</strong> dilakukan dengan menempelkan mata tunas pada batang tanaman lain.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kata kunci 'mengupas kulit batang berkambium lalu dibungkus tanah' merujuk langsung pada teknik MENCANGKOK."
  },
  {
    id: "b1-l15",
    soal: "Tanaman jambu hasil cangkokan memiliki keunggulan karena cepat berbuah dan sifat buahnya sama persis dengan induknya. Namun, petani harus berhati-hati menanamnya di lahan berangin kencang karena tanaman hasil cangkokan memiliki kekurangan, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "daunnya tidak memiliki klorofil untuk berfotosintesis",
      "ukuran buahnya selalu lebih kecil dari induknya",
      "akarnya kurang kuat sehingga mudah roboh",
      "tidak dapat disiram menggunakan air hujan"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (akarnya kurang kuat sehingga mudah roboh).</strong></p>
      <p>Tanaman hasil cangkokan tidak memiliki akar tunggang yang menghunjam dalam seperti tanaman yang tumbuh dari biji. Akibatnya, perakaran tanaman hasil cangkokan <strong>kurang kuat</strong> sehingga lebih mudah roboh saat diterpa angin kencang.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Mencangkok → Kelebihan: cepat berbuah & sifat sama dengan induk; Kekurangan: akar kurang kuat sehingga mudah roboh."
  }
],

      // GANTI baris 'sas: [],' di bawah dengan hasil kode sas Bab 1 (akhiri dengan koma)
      sas: [
  {
    id: "b1-s1",
    soal: "Perhatikan gambar bagian tubuh tumbuhan berikut! Bagian yang berfungsi sebagai alat perkembangbiakan untuk menghasilkan buah dan biji ditunjukkan oleh nomor ....",
    gambar: "img/ipas4-bab1-sas-bagian-tumbuhan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi tumbuhan lengkap tanpa teks nama bagian, hanya diberi label angka: (1) akar di dalam tanah, (2) batang, (3) daun, (4) bunga, dan (5) buah.",
    opsi: [
      "(1)",
      "(2)",
      "(4)",
      "(5)"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C ((4)).</strong></p>
      <p>Fungsi masing-masing bagian tumbuhan pada gambar adalah:</p>
      <ul>
        <li><strong>(1) Akar:</strong> menyerap air dan zat hara dari tanah serta menopang tumbuhan.</li>
        <li><strong>(2) Batang:</strong> menghantarkan air dan zat makanan ke seluruh tubuh tumbuhan.</li>
        <li><strong>(4) Bunga:</strong> alat perkembangbiakan tumbuhan yang nantinya berkembang menjadi buah dan biji.</li>
        <li><strong>(5) Buah:</strong> melindungi biji dan menyimpan cadangan makanan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bunga adalah alat perkembangbiakan tumbuhan yang akan berkembang menjadi buah dan biji."
  },
  {
    id: "b1-s2",
    soal: "Lina sedang mengelompokkan tumbuhan di kebun sekolah berdasarkan jenis akar dan bentuk tulang daunnya. Pasangan tumbuhan berikut yang memiliki akar tunggang sekaligus tulang daun menyirip adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mangga dan jambu",
      "padi dan kelapa",
      "jagung dan rumput",
      "pisang dan tebu"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (mangga dan jambu).</strong></p>
      <p>Pohon mangga dan jambu memiliki <strong>akar tunggang</strong> (satu akar utama besar yang bercabang) serta <strong>tulang daun menyirip</strong> (seperti susunan sirip ikan).</p>
      <ul>
        <li>Padi, kelapa, jagung, rumput, pisang, dan tebu termasuk tumbuhan berakar serabut dengan bentuk tulang daun sejajar.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangan ciri umumnya: pohon berkayu besar (mangga, jambu, jeruk) = akar tunggang + tulang daun menyirip."
  },
  {
    id: "b1-s3",
    soal: "Tumbuhan hijau mampu membuat makanannya sendiri melalui fotosintesis di daun yang mengandung klorofil. Sebagian hasil fotosintesis berupa karbohidrat tidak langsung habis dipakai tumbuhan, melainkan disimpan sebagai cadangan makanan pada buah, umbi, dan biji. Manfaat langsung dari hal tersebut bagi manusia adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menyerap kelebihan oksigen di dalam rumah",
      "mencegah terjadinya penyerbukan oleh serangga",
      "mengubah air hujan menjadi zat hijau daun",
      "menyediakan sumber bahan makanan yang dapat dikonsumsi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (menyediakan sumber bahan makanan yang dapat dikonsumsi).</strong></p>
      <p>Karbohidrat hasil fotosintesis yang disimpan tumbuhan pada bagian buah (seperti mangga), umbi (seperti kentang dan singkong), serta biji (seperti padi dan jagung) menjadi <strong>sumber makanan utama</strong> bagi manusia dan hewan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Selain menghasilkan oksigen untuk bernapas, fotosintesis menghasilkan karbohidrat yang menjadi sumber makanan makhluk hidup."
  },
  {
    id: "b1-s4",
    soal: "Saat mengamati kuncup bunga sepatu di taman, Edo melihat bagian berwarna hijau yang membungkus rapat seluruh mahkota bunga yang belum mekar. Jika bagian tersebut rusak sebelum bunga mekar, dampak yang paling mungkin terjadi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bunga tidak dapat menghasilkan serbuk sari sama sekali",
      "bagian dalam bunga saat masih kuncup tidak terlindungi dengan baik",
      "akar tumbuhan berhenti menyerap air dari dalam tanah",
      "serangga semakin tertarik datang karena warna bunga memudar"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (bagian dalam bunga saat masih kuncup tidak terlindungi dengan baik).</strong></p>
      <p>Bagian berwarna hijau yang membungkus bunga saat masih kuncup adalah <strong>kelopak bunga</strong>. Fungsi utama kelopak adalah melindungi bagian dalam bunga (mahkota, benang sari, dan putik) selama masih kuncup agar tidak rusak oleh cuaca atau gangguan luar.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Membungkus bunga saat masih kuncup = KELOPAK bunga (fungsi pelindung)."
  },
  {
    id: "b1-s5",
    soal: "Di sebuah hutan, biji tanaman kopi dan buah jambu sering ditemukan tumbuh jauh dari pohon induknya. Selain itu, rumput jarum memiliki biji berkait yang mudah menempel pada bulu tupai atau kucing yang melintas. Berdasarkan ciri tersebut, perantara penyebaran biji tumbuhan-tumbuhan itu adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "hewan",
      "angin",
      "air",
      "manusia"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (hewan).</strong></p>
      <p>Tumbuhan yang bijinya disebarkan oleh <strong>hewan</strong> memiliki dua ciri khas:</p>
      <ul>
        <li>Buahnya manis dan berdaging (seperti mangga, jambu, dan kopi) sehingga dimakan hewan lalu bijinya dibuang di tempat lain.</li>
        <li>Bijinya memiliki kait atau duri halus (seperti rumput jarum) sehingga menempel pada bulu hewan yang lewat.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Buah manis berdaging atau biji berkait menempel di bulu = penyebaran biji dibantu HEWAN."
  },
  {
    id: "b1-s6",
    soal: "Perhatikan bagan perkembangbiakan vegetatif alami berikut! Jenis perkembangbiakan yang tepat untuk mengisi kotak X dan Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="220" rx="14" fill="#f8fafc"/>

      <!-- Judul Bagan -->
      <rect x="150" y="16" width="300" height="38" rx="10" fill="#16a34a"/>
      <text x="300" y="40" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#ffffff">Perkembangbiakan Vegetatif Alami</text>

      <!-- Garis Penghubung -->
      <line x1="300" y1="54" x2="300" y2="74" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="74" x2="450" y2="74" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="74" x2="150" y2="94" stroke="#64748b" stroke-width="2"/>
      <line x1="450" y1="74" x2="450" y2="94" stroke="#64748b" stroke-width="2"/>

      <!-- Cabang Kiri: X -->
      <rect x="40" y="94" width="220" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="150" y="117" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">X</text>

      <rect x="40" y="138" width="220" height="60" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="150" y="163" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Contoh Tumbuhan:</text>
      <text x="150" y="183" text-anchor="middle" font-size="12" fill="#475569">Pisang, bambu, cocor bebek</text>

      <!-- Cabang Kanan: Y -->
      <rect x="340" y="94" width="220" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="450" y="117" text-anchor="middle" font-size="14" font-weight="bold" fill="#075985">Y</text>

      <rect x="340" y="138" width="220" height="60" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="450" y="163" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Contoh Tumbuhan:</text>
      <text x="450" y="183" text-anchor="middle" font-size="12" fill="#475569">Stroberi</text>
    </svg>`,
    gambarCaption: "Bagan perkembangbiakan vegetatif alami: X adalah tunas (contoh: pisang, bambu, cocor bebek) dan Y adalah geragih (contoh: stroberi).",
    opsi: [
      "umbi dan akar tinggal",
      "geragih dan tunas",
      "akar tinggal dan umbi",
      "tunas dan geragih"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (tunas dan geragih).</strong></p>
      <p>Pada perkembangbiakan vegetatif alami (tanpa bantuan manusia):</p>
      <ul>
        <li><strong>X (Tunas):</strong> contohnya pisang, bambu, dan cocor bebek.</li>
        <li><strong>Y (Geragih):</strong> contohnya stroberi.</li>
      </ul>
      <p>Sementara itu, kentang dan bawang merah berkembang biak dengan umbi, sedangkan jahe dan kunyit dengan akar tinggal (rizoma).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pasangan wajib hafal: Tunas (pisang, bambu), Umbi (kentang, bawang), Geragih (stroberi), Akar tinggal (jahe, kunyit)."
  },
  {
    id: "b1-s7",
    soal: "Ibu ingin memperbanyak tanaman mawar dan singkong di halaman rumah dengan cara yang paling cepat dan praktis. Ia memotong bagian batang tanaman tersebut, lalu langsung menancapkannya ke tanah yang subur agar tumbuh akar baru. Teknik perkembangbiakan vegetatif buatan yang dilakukan ibu adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "okulasi",
      "setek batang",
      "mencangkok",
      "geragih"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (setek batang).</strong></p>
      <p><strong>Setek batang</strong> adalah cara perkembangbiakan vegetatif buatan dengan memotong batang tanaman lalu langsung menancapkannya ke tanah, seperti yang umum dilakukan pada singkong dan mawar.</p>
      <ul>
        <li><strong>Mencangkok</strong> dilakukan dengan mengupas kulit batang berkambium lalu membungkusnya dengan tanah.</li>
        <li><strong>Okulasi</strong> dilakukan dengan menempelkan mata tunas pada batang tanaman lain.</li>
        <li><strong>Geragih</strong> termasuk vegetatif alami, bukan buatan.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Kata kunci 'memotong batang lalu langsung menancapkan ke tanah' = SETEK BATANG (singkong, mawar)."
  }
],
    },

    // =====================================================================
    // BAB 2
    // =====================================================================
    {
      id: "bab-2",
      nomor: 2,
      judul: "Wujud Zat dan Perubahannya",

      materi: [
  {
    judul: "Mengenal Materi, Massa, dan Volume",
    gambar: "img/ipas4-bab2-massa-volume.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi cara mengukur massa benda menggunakan timbangan/neraca dan mengukur volume air menggunakan gelas ukur.",
    isi: `
      <p>Segala sesuatu yang ada di sekitar kita—seperti buku, air minum, hingga udara yang kita hirup—disebut <strong>materi</strong>. Setiap materi pasti memiliki <strong>massa</strong> dan menempati ruang (<strong>volume</strong>).</p>
      <ul>
        <li><strong>Massa:</strong> Besaran yang menunjukkan banyaknya bahan penyusun suatu benda. Massa diukur menggunakan <strong>timbangan atau neraca</strong> dengan satuan gram (g) atau kilogram (kg).</li>
        <li><strong>Volume:</strong> Ukuran seberapa banyak ruang yang ditempati oleh suatu benda. Volume benda cair dapat diukur menggunakan <strong>gelas ukur</strong> dengan satuan mililiter (mL) atau liter (L).</li>
      </ul>
      <p>Semakin besar ukuran suatu benda, umumnya volumenya semakin besar. Namun, benda berukuran sama belum tentu memiliki massa yang sama. Contohnya, bola besi dan bola plastik berukuran sama, tetapi massa bola besi jauh lebih besar.</p>
    `,
    catatan: "Tips cepat ingat: Massa = seberapa berat/banyak isinya (timbangan), Volume = seberapa besar ruang yang ditempati (gelas ukur)."
  },
  {
    judul: "Karakteristik Tiga Wujud Zat (Padat, Cair, dan Gas)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 176" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="176" rx="12" fill="#f8fafc"/>
      
      <!-- Kotak 1: Padat -->
      <rect x="14" y="14" width="124" height="148" rx="10" fill="#ffffff" stroke="#fdba74" stroke-width="1.5"/>
      <rect x="14" y="14" width="124" height="28" rx="10" fill="#ffedd5"/>
      <text x="76" y="33" text-anchor="middle" font-size="12" font-weight="bold" fill="#9a3412">PADAT</text>
      <!-- Partikel Padat -->
      <rect x="46" y="54" width="60" height="60" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <circle cx="58" cy="66" r="6" fill="#f97316"/><circle cx="76" cy="66" r="6" fill="#f97316"/><circle cx="94" cy="66" r="6" fill="#f97316"/>
      <circle cx="58" cy="84" r="6" fill="#f97316"/><circle cx="76" cy="84" r="6" fill="#f97316"/><circle cx="94" cy="84" r="6" fill="#f97316"/>
      <circle cx="58" cy="102" r="6" fill="#f97316"/><circle cx="76" cy="102" r="6" fill="#f97316"/><circle cx="94" cy="102" r="6" fill="#f97316"/>
      <text x="76" y="134" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">Bentuk &amp; volume tetap</text>
      <text x="76" y="149" text-anchor="middle" font-size="9.5" fill="#64748b">Partikel rapat &amp; teratur</text>

      <!-- Kotak 2: Cair -->
      <rect x="148" y="14" width="124" height="148" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
      <rect x="148" y="14" width="124" height="28" rx="10" fill="#dcfce7"/>
      <text x="210" y="33" text-anchor="middle" font-size="12" font-weight="bold" fill="#166534">CAIR</text>
      <!-- Partikel Cair -->
      <path d="M 180 54 L 180 108 Q 180 114 186 114 L 234 114 Q 240 114 240 108 L 240 54" fill="none" stroke="#16a34a" stroke-width="1.8"/>
      <rect x="181" y="74" width="58" height="39" rx="4" fill="#bbf7d0" opacity="0.6"/>
      <circle cx="192" cy="84" r="5.5" fill="#16a34a"/><circle cx="211" cy="82" r="5.5" fill="#16a34a"/><circle cx="228" cy="86" r="5.5" fill="#16a34a"/>
      <circle cx="201" cy="99" r="5.5" fill="#16a34a"/><circle cx="220" cy="101" r="5.5" fill="#16a34a"/><circle cx="189" cy="103" r="5.5" fill="#16a34a"/>
      <text x="210" y="134" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">Ikuti bentuk wadah</text>
      <text x="210" y="149" text-anchor="middle" font-size="9.5" fill="#64748b">Volume tetap, mengalir</text>

      <!-- Kotak 3: Gas -->
      <rect x="282" y="14" width="124" height="148" rx="10" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.5"/>
      <rect x="282" y="14" width="124" height="28" rx="10" fill="#e0f2fe"/>
      <text x="344" y="33" text-anchor="middle" font-size="12" font-weight="bold" fill="#075985">GAS</text>
      <!-- Partikel Gas -->
      <rect x="314" y="54" width="60" height="60" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="326" cy="66" r="5" fill="#0284c7"/><circle cx="358" cy="64" r="5" fill="#0284c7"/>
      <circle cx="342" cy="84" r="5" fill="#0284c7"/>
      <circle cx="324" cy="102" r="5" fill="#0284c7"/><circle cx="362" cy="100" r="5" fill="#0284c7"/>
      <text x="344" y="134" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">Memenuhi ruangan</text>
      <text x="344" y="149" text-anchor="middle" font-size="9.5" fill="#64748b">Bentuk &amp; volume berubah</text>
    </svg>`,
    gambarCaption: "Perbandingan susunan partikel dan sifat dasar zat padat, zat cair, dan gas.",
    isi: `
      <p>Berdasarkan wujudnya, materi dibedakan menjadi tiga jenis, yaitu <strong>padat</strong>, <strong>cair</strong>, dan <strong>gas</strong>. Masing-masing memiliki sifat khas:</p>
      <table>
        <tr>
          <th>Sifat</th>
          <th>Zat Padat</th>
          <th>Zat Cair</th>
          <th>Zat Gas</th>
        </tr>
        <tr>
          <td><strong>Bentuk</strong></td>
          <td>Tetap (tidak mengikuti wadah)</td>
          <td>Berubah mengikuti wadah</td>
          <td>Berubah memenuhi ruangan</td>
        </tr>
        <tr>
          <td><strong>Volume</strong></td>
          <td>Tetap</td>
          <td>Tetap</td>
          <td>Berubah sesuai wadah</td>
        </tr>
        <tr>
          <td><strong>Contoh</strong></td>
          <td>Batu, kayu, pensil, es batu</td>
          <td>Air, minyak goreng, susu, kecap</td>
          <td>Udara, uap air, oksigen, asap</td>
        </tr>
      </table>
      <ul>
        <li><strong>Sifat khusus zat cair:</strong> Selalu mengalir dari tempat tinggi ke tempat rendah, permukaan yang tenang selalu datar, dan dapat meresap melalui celah kecil.</li>
        <li><strong>Sifat khusus gas:</strong> Tidak selalu terlihat mata, tetapi dapat dirasakan (seperti angin) dan menekan ke segala arah (contohnya balon yang mengembang saat ditiup).</li>
      </ul>
    `,
    catatan: "Kata kunci pembeda: Hanya zat PADAT yang bentuknya tetap, sedangkan hanya GAS yang volumenya bisa berubah."
  },
  {
    judul: "Perubahan Wujud: Mencair, Membeku, Menguap, dan Mengembun",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Wujud suatu zat tidak selamanya tetap. Benda dapat berubah dari satu wujud ke wujud lainnya jika dipanaskan atau didinginkan.</p>
      <ul>
        <li><strong>Mencair (Padat → Cair):</strong> Perubahan benda padat menjadi cair karena terkena panas. Contoh: es batu dibiarkan di ruang terbuka, mentega dipanaskan di wajan, dan lilin yang meleleh saat dibakar.</li>
        <li><strong>Membeku (Cair → Padat):</strong> Perubahan benda cair menjadi padat karena didinginkan. Contoh: air yang dimasukkan ke dalam <em>freezer</em> berubah menjadi es batu, dan cairan agar-agar yang mengeras saat dingin.</li>
        <li><strong>Menguap (Cair → Gas):</strong> Perubahan benda cair menjadi gas karena terkena panas. Contoh: air yang mendidih saat dimasak mengeluarkan uap, jemuran baju basah yang kering di bawah matahari, dan minyak wangi yang dibiarkan terbuka lama-lama habis.</li>
        <li><strong>Mengembun (Gas → Cair):</strong> Perubahan gas menjadi cair karena didinginkan. Contoh: munculnya titik-titik air di bagian luar gelas berisi es, embun pada daun di pagi hari, dan titik air di bagian dalam tutup panci saat memasak.</li>
      </ul>
    `,
    catatan: "Jebakan umum: Titik air di luar gelas es BUKAN air yang merembes menembus gelas, melainkan uap air di udara sekitar yang mengembun karena suhu dingin!"
  },
  {
    judul: "Menyublim, Mengkristal, dan Bagan Perubahan Wujud Zat",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 252" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-merah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="panah-biru" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="252" rx="12" fill="#f8fafc"/>

      <!-- Node GAS -->
      <rect x="165" y="16" width="90" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="210" y="39" text-anchor="middle" font-size="13" font-weight="bold" fill="#075985">GAS</text>

      <!-- Node PADAT -->
      <rect x="26" y="168" width="90" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="71" y="191" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">PADAT</text>

      <!-- Node CAIR -->
      <rect x="304" y="168" width="90" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="349" y="191" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">CAIR</text>

      <!-- Panah Padat -> Cair (Mencair) -->
      <line x1="120" y1="179" x2="296" y2="179" stroke="#dc2626" stroke-width="2" marker-end="url(#panah-merah)"/>
      <text x="210" y="172" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">Mencair</text>

      <!-- Panah Cair -> Padat (Membeku) -->
      <line x1="300" y1="194" x2="124" y2="194" stroke="#2563eb" stroke-width="2" marker-end="url(#panah-biru)"/>
      <text x="210" y="209" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563eb">Membeku</text>

      <!-- Panah Padat -> Gas (Menyublim) -->
      <line x1="58" y1="164" x2="158" y2="42" stroke="#dc2626" stroke-width="2" marker-end="url(#panah-merah)"/>
      <text x="92" y="96" text-anchor="end" font-size="10.5" font-weight="bold" fill="#dc2626">Menyublim</text>

      <!-- Panah Gas -> Padat (Mengkristal) -->
      <line x1="174" y1="56" x2="84" y2="164" stroke="#2563eb" stroke-width="2" marker-end="url(#panah-biru)"/>
      <text x="128" y="132" text-anchor="start" font-size="10.5" font-weight="bold" fill="#2563eb">Mengkristal</text>

      <!-- Panah Cair -> Gas (Menguap) -->
      <line x1="362" y1="164" x2="262" y2="42" stroke="#dc2626" stroke-width="2" marker-end="url(#panah-merah)"/>
      <text x="328" y="96" text-anchor="start" font-size="10.5" font-weight="bold" fill="#dc2626">Menguap</text>

      <!-- Panah Gas -> Cair (Mengembun) -->
      <line x1="246" y1="56" x2="336" y2="164" stroke="#2563eb" stroke-width="2" marker-end="url(#panah-biru)"/>
      <text x="292" y="132" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563eb">Mengembun</text>

      <!-- Legenda Bawah -->
      <line x1="34" y1="234" x2="58" y2="234" stroke="#dc2626" stroke-width="2.2" marker-end="url(#panah-merah)"/>
      <text x="66" y="238" font-size="10" font-weight="bold" fill="#475569">Menyerap panas (dipanaskan)</text>

      <line x1="232" y1="234" x2="256" y2="234" stroke="#2563eb" stroke-width="2.2" marker-end="url(#panah-biru)"/>
      <text x="264" y="238" font-size="10" font-weight="bold" fill="#475569">Melepas panas (didinginkan)</text>
    </svg>`,
    gambarCaption: "Diagram segitiga enam proses perubahan wujud zat beserta arah penyerapan dan pelepasan panas.",
    isi: `
      <p>Selain empat perubahan wujud sebelumnya, ada dua perubahan wujud yang terjadi langsung antara benda padat dan gas tanpa melalui wujud cair:</p>
      <ul>
        <li><strong>Menyublim (Padat → Gas):</strong> Perubahan benda padat langsung menjadi gas karena menyerap panas. Contoh: kapur barus (kamper) di lemari yang lama-kelamaan mengecil dan habis sambil mengeluarkan bau harum, serta es kering (<em>dry ice</em>) yang mengeluarkan asap putih.</li>
        <li><strong>Mengkristal / Deposisi (Gas → Padat):</strong> Perubahan gas langsung menjadi padat karena melepas panas (pendinginan). Contoh: terbentuknya butiran salju dari uap air di awan yang sangat dingin, serta terbentuknya bunga es pada dinding dalam <em>freezer</em>.</li>
      </ul>
    `,
    catatan: "Trik hafal: Jika benda padat tiba-tiba hilang jadi bau/gas (kapur barus) = MENYUBLIM. Kebalikannya (uap jadi salju/bunga es) = MENGKRISTAL."
  },
  {
    judul: "Pengaruh Suhu terhadap Perubahan Wujud Zat",
    gambar: "img/ipas4-bab2-perubahan-wujud-harian.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi pengaruh suhu pada kehidupan sehari-hari: air mendidih saat dipanaskan, es mencair di cuaca terik, dan embun terbentuk saat udara dingin.",
    isi: `
      <p>Faktor utama yang menyebabkan perubahan wujud zat adalah <strong>perubahan suhu (panas/kalor)</strong>. Semakin panas atau semakin dingin lingkungan di sekitar benda, semakin cepat wujudnya berubah.</p>
      <div class="formula-box">
        <strong>Menyerap Panas (Suhu Naik):</strong> Mencair, Menguap, Menyublim<br>
        <strong>Melepas Panas (Suhu Turun):</strong> Membeku, Mengembun, Mengkristal
      </div>
      <p>Pengaruh suhu terhadap perubahan wujud zat sangat dekat dengan fenomena di sekitar kita maupun di alam:</p>
      <ul>
        <li><strong>Di rumah:</strong> Ibu memanaskan air hingga menguap saat memasak, sedangkan saat membuat es lilin, suhu dingin di dalam kulkas membuat cairan melepaskan panas lalu membeku.</li>
        <li><strong>Di alam:</strong> Panas matahari membuat air laut menguap membentuk awan, lalu suhu dingin di langit membuatnya mengembun menjadi titik hujan. Sementara itu, meningkatnya suhu bumi akibat pemanasan global menyebabkan es di kutub dan salju abadi di Puncak Jaya Papua terus mencair.</li>
      </ul>
    `,
    catatan: "Trik super cepat: Perubahan wujud yang butuh panas (Mencair, Menguap, Menyublim) semuanya terjadi saat benda DIPANASKAN atau terkena suhu hangat."
  }
],
      latihan: [
  {
    id: "b2-l1",
    soal: "Dina ingin mengetahui seberapa banyak ruang yang ditempati oleh air sirup di dalam botol minumnya. Alat ukur yang paling tepat digunakan Dina adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "timbangan duduk",
      "gelas ukur",
      "neraca digital",
      "penggaris kayu"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (gelas ukur).</strong></p>
      <p>Ukuran seberapa banyak ruang yang ditempati suatu benda disebut <strong>volume</strong>.</p>
      <ul>
        <li>Volume benda cair diukur menggunakan <strong>gelas ukur</strong> dengan satuan mililiter (mL) atau liter (L).</li>
        <li><strong>Timbangan</strong> dan <strong>neraca</strong> digunakan untuk mengukur massa benda (gram/kilogram).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Massa diukur dengan timbangan/neraca, sedangkan volume zat cair diukur dengan gelas ukur."
  },
  {
    id: "b2-l2",
    soal: "Beni memegang dua buah bola yang ukurannya sama persis, yaitu bola besi dan bola plastik. Saat ditimbang, bola besi menunjukkan angka yang jauh lebih besar daripada bola plastik. Kesimpulan yang tepat dari pengamatan Beni adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "benda yang berukuran sama belum tentu memiliki massa yang sama",
      "bola plastik tidak termasuk materi karena terasa ringan",
      "volume bola besi jauh lebih besar daripada volume bola plastik",
      "massa suatu benda selalu ditentukan hanya oleh bentuk luarnya"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (benda yang berukuran sama belum tentu memiliki massa yang sama).</strong></p>
      <p>Meskipun ukuran (volume) bola besi dan bola plastik sama, bahan penyusun bola besi jauh lebih padat dan banyak sehingga <strong>massanya lebih besar</strong>. Keduanya tetap termasuk materi karena memiliki massa dan menempati ruang.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Massa menunjukkan banyaknya bahan penyusun benda, sehingga dua benda berukuran sama bisa memiliki massa yang berbeda."
  },
  {
    id: "b2-l3",
    soal: "Perhatikan gambar susunan partikel tiga wujud zat berikut! Wujud zat yang memiliki bentuk dan volume tetap ditunjukkan oleh gambar (1), sedangkan wujud zat yang bentuk dan volumenya berubah memenuhi ruangan ditunjukkan oleh gambar (3). Secara berturut-turut, gambar (1) dan (3) adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="220" rx="14" fill="#f8fafc"/>

      <!-- Panel (1) -->
      <rect x="20" y="18" width="172" height="184" rx="12" fill="#ffffff" stroke="#fdba74" stroke-width="1.8"/>
      <rect x="20" y="18" width="172" height="34" rx="12" fill="#ffedd5"/>
      <text x="106" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#9a3412">(1)</text>
      <rect x="64" y="72" width="84" height="84" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
      <circle cx="80" cy="88" r="8" fill="#f97316"/><circle cx="106" cy="88" r="8" fill="#f97316"/><circle cx="132" cy="88" r="8" fill="#f97316"/>
      <circle cx="80" cy="114" r="8" fill="#f97316"/><circle cx="106" cy="114" r="8" fill="#f97316"/><circle cx="132" cy="114" r="8" fill="#f97316"/>
      <circle cx="80" cy="140" r="8" fill="#f97316"/><circle cx="106" cy="140" r="8" fill="#f97316"/><circle cx="132" cy="140" r="8" fill="#f97316"/>
      <text x="106" y="182" text-anchor="middle" font-size="11" fill="#475569">Partikel rapat &amp; teratur</text>

      <!-- Panel (2) -->
      <rect x="214" y="18" width="172" height="184" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>
      <rect x="214" y="18" width="172" height="34" rx="12" fill="#dcfce7"/>
      <text x="300" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">(2)</text>
      <path d="M 258 72 L 258 148 Q 258 156 266 156 L 334 156 Q 342 156 342 148 L 342 72" fill="none" stroke="#16a34a" stroke-width="2"/>
      <rect x="260" y="102" width="80" height="52" rx="5" fill="#bbf7d0" opacity="0.6"/>
      <circle cx="275" cy="116" r="7.5" fill="#16a34a"/><circle cx="300" cy="113" r="7.5" fill="#16a34a"/><circle cx="325" cy="118" r="7.5" fill="#16a34a"/>
      <circle cx="286" cy="138" r="7.5" fill="#16a34a"/><circle cx="314" cy="140" r="7.5" fill="#16a34a"/><circle cx="270" cy="142" r="7.5" fill="#16a34a"/>
      <text x="300" y="182" text-anchor="middle" font-size="11" fill="#475569">Partikel agak renggang</text>

      <!-- Panel (3) -->
      <rect x="408" y="18" width="172" height="184" rx="12" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.8"/>
      <rect x="408" y="18" width="172" height="34" rx="12" fill="#e0f2fe"/>
      <text x="494" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#075985">(3)</text>
      <rect x="452" y="72" width="84" height="84" rx="12" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5 4"/>
      <circle cx="468" cy="88" r="6.5" fill="#0284c7"/><circle cx="518" cy="86" r="6.5" fill="#0284c7"/>
      <circle cx="494" cy="114" r="6.5" fill="#0284c7"/>
      <circle cx="466" cy="140" r="6.5" fill="#0284c7"/><circle cx="520" cy="138" r="6.5" fill="#0284c7"/>
      <text x="494" y="182" text-anchor="middle" font-size="11" fill="#475569">Partikel sangat renggang</text>
    </svg>`,
    gambarCaption: "Perbandingan susunan partikel tiga wujud zat: (1) zat padat (rapat dan teratur), (2) zat cair (agak renggang), dan (3) zat gas (sangat renggang memenuhi ruangan).",
    opsi: [
      "zat cair dan zat gas",
      "zat padat dan zat cair",
      "zat padat dan zat gas",
      "zat gas dan zat padat"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (zat padat dan zat gas).</strong></p>
      <ul>
        <li><strong>(1) Zat padat:</strong> partikelnya tersusun rapat dan teratur sehingga bentuk serta volumenya selalu tetap.</li>
        <li><strong>(2) Zat cair:</strong> partikelnya agak renggang sehingga bentuknya mengikuti wadah, tetapi volumenya tetap.</li>
        <li><strong>(3) Zat gas:</strong> partikelnya sangat renggang dan bergerak bebas sehingga bentuk serta volumenya berubah memenuhi ruangan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Hanya zat PADAT yang bentuknya tetap, dan hanya zat GAS yang volumenya bisa berubah."
  },
  {
    id: "b2-l4",
    soal: "Ibu menuangkan 250 mL susu dari kotak kemasan ke dalam gelas tinggi, lalu memindahkannya lagi ke dalam mangkuk lebar. Sifat zat cair yang tampak pada peristiwa tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bentuk dan volumenya selalu tetap di segala wadah",
      "bentuknya tetap, tetapi volumenya bertambah saat di mangkuk",
      "bentuk dan volumenya berubah memenuhi seluruh ruangan",
      "bentuknya berubah mengikuti wadah, tetapi volumenya tetap"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (bentuknya berubah mengikuti wadah, tetapi volumenya tetap).</strong></p>
      <p>Susu termasuk <strong>zat cair</strong>. Saat dipindahkan dari kotak ke gelas lalu ke mangkuk, bentuk susu berubah mengikuti bentuk wadahnya, namun jumlah isinya (volumenya) tetap 250 mL.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Zat cair memiliki sifat bentuk berubah sesuai wadahnya, tetapi volumenya selalu tetap."
  },
  {
    id: "b2-l5",
    soal: "Saat ulang tahun adiknya, Riko meniup balon karet hingga mengembang besar dan terasa kencang di semua sisi. Peristiwa tersebut membuktikan sifat benda gas, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengalir dari tempat tinggi ke tempat yang lebih rendah",
      "memenuhi ruangan dan menekan ke segala arah",
      "memiliki bentuk yang tetap meskipun wadahnya berubah",
      "dapat meresap melalui celah-celah kecil pada dinding balon"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (memenuhi ruangan dan menekan ke segala arah).</strong></p>
      <p>Udara yang ditiupkan ke dalam balon merupakan <strong>zat gas</strong>. Gas mengisi seluruh ruang di dalam balon dan <strong>menekan ke segala arah</strong> sehingga permukaan balon mengembang merata.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Sifat khas gas: tidak selalu terlihat mata, memenuhi seluruh ruangan, dan menekan ke segala arah."
  },
  {
    id: "b2-l6",
    soal: "Untuk membuat nasi goreng, ayah meletakkan sepotong mentega padat ke atas wajan yang sedang dipanaskan. Tidak lama kemudian, mentega berubah menjadi cairan berwarna kuning. Perubahan wujud zat yang terjadi disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mencair",
      "membeku",
      "menguap",
      "mengembun"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (mencair).</strong></p>
      <p><strong>Mencair</strong> adalah perubahan wujud zat dari <strong>padat menjadi cair</strong> karena terkena panas (menyerap kalor). Contoh lainnya adalah es batu di ruang terbuka dan lilin yang meleleh saat dibakar.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Padat → Cair karena dipanaskan = MENCAIR."
  },
  {
    id: "b2-l7",
    soal: "Nadia menjemur seragam sekolahnya yang masih basah di bawah terik sinar matahari. Pada sore hari, seragam tersebut sudah kering sepenuhnya. Perubahan wujud yang terjadi pada air di seragam Nadia adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membeku karena air berubah menjadi padat",
      "mengembun karena uap air menempel di kain",
      "menguap karena air berubah menjadi gas akibat panas matahari",
      "menyublim karena kain menyerap panas matahari"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (menguap karena air berubah menjadi gas akibat panas matahari).</strong></p>
      <p>Air yang membasahi pakaian (zat cair) menerima panas dari sinar matahari sehingga berubah menjadi uap air (zat gas) dan terbang ke udara. Perubahan dari <strong>cair menjadi gas</strong> disebut <strong>menguap</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menguap (Cair → Gas) terjadi saat benda cair terkena panas, seperti menjemur baju dan memasak air."
  },
  {
    id: "b2-l8",
    soal: "Perhatikan gambar gelas berisi air es berikut! Setelah dibiarkan beberapa menit di atas meja, muncul titik-titik air pada bagian luar dinding gelas yang ditunjuk panah X. Penyebab munculnya titik-titik air tersebut adalah ....",
    gambar: "img/ipas4-bab2-soal-gelas-es.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi gelas bening berisi air dan potongan es batu, dengan tanda panah X menunjuk titik-titik air yang menempel di bagian luar dinding gelas (tanpa teks keterangan proses).",
    opsi: [
      "air es di dalam gelas merembes keluar menembus kaca",
      "es batu di dalam gelas menyublim menjadi titik air",
      "air di dalam gelas menguap lalu menempel di luar gelas",
      "uap air di udara sekitar gelas mengembun karena suhu dingin"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (uap air di udara sekitar gelas mengembun karena suhu dingin).</strong></p>
      <p>Titik-titik air di bagian luar gelas es <strong>bukan</strong> berasal dari air yang merembes menembus kaca, melainkan dari <strong>uap air (gas) di udara sekitar</strong> yang menyentuh dinding gelas dingin sehingga berubah menjadi titik-titik air (cair). Peristiwa ini disebut <strong>mengembun</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Waspada jebakan! Titik air di luar gelas es selalu terjadi karena peristiwa MENGEMBUN (Gas → Cair), bukan air yang rembes."
  },
  {
    id: "b2-l9",
    soal: "Ibu meletakkan beberapa butir kapur barus (kamper) di dalam lemari pakaian agar baju tetap harum dan terhindar dari serangga. Setelah beberapa minggu, ukuran kapur barus mengecil lalu habis, sementara lemari berbau harum. Perubahan wujud yang terjadi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menguap",
      "menyublim",
      "mengkristal",
      "mencair"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (menyublim).</strong></p>
      <p>Kapur barus (zat padat) berubah langsung menjadi gas harum tanpa menjadi cair terlebih dahulu. Perubahan wujud dari <strong>padat langsung menjadi gas</strong> disebut <strong>menyublim</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Benda padat yang lama-lama habis berubah jadi bau/asap (kapur barus, dry ice) = MENYUBLIM."
  },
  {
    id: "b2-l10",
    soal: "Perhatikan diagram segitiga perubahan wujud zat berikut! Proses perubahan wujud yang ditunjukkan oleh panah X dan panah Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 270" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-m-b2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="panah-b-b2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="270" rx="14" fill="#f8fafc"/>

      <!-- Node GAS -->
      <rect x="240" y="20" width="120" height="42" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="300" y="46" text-anchor="middle" font-size="15" font-weight="bold" fill="#075985">GAS</text>

      <!-- Node PADAT -->
      <rect x="60" y="196" width="120" height="42" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="120" y="222" text-anchor="middle" font-size="15" font-weight="bold" fill="#9a3412">PADAT</text>

      <!-- Node CAIR -->
      <rect x="420" y="196" width="120" height="42" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="480" y="222" text-anchor="middle" font-size="15" font-weight="bold" fill="#166534">CAIR</text>

      <!-- Panah Padat <-> Cair (tanpa teks jawaban) -->
      <line x1="186" y1="210" x2="410" y2="210" stroke="#dc2626" stroke-width="2.2" marker-end="url(#panah-m-b2)"/>
      <line x1="414" y1="226" x2="190" y2="226" stroke="#2563eb" stroke-width="2.2" marker-end="url(#panah-b-b2)"/>

      <!-- Panah Padat -> Gas (X) -->
      <line x1="108" y1="190" x2="232" y2="54" stroke="#dc2626" stroke-width="2.5" marker-end="url(#panah-m-b2)"/>
      <circle cx="152" cy="112" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="152" y="117" text-anchor="middle" font-size="14" font-weight="bold" fill="#991b1b">X</text>

      <!-- Panah Gas -> Padat (Y) -->
      <line x1="252" y1="68" x2="136" y2="190" stroke="#2563eb" stroke-width="2.5" marker-end="url(#panah-b-b2)"/>
      <circle cx="212" cy="140" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="212" y="145" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e40af">Y</text>

      <!-- Panah Cair <-> Gas -->
      <line x1="492" y1="190" x2="368" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#panah-m-b2)"/>
      <line x1="348" y1="68" x2="464" y2="190" stroke="#2563eb" stroke-width="2.2" marker-end="url(#panah-b-b2)"/>
    </svg>`,
    gambarCaption: "Diagram segitiga perubahan wujud zat: panah X menunjukkan perubahan dari padat ke gas (menyublim), sedangkan panah Y menunjukkan perubahan dari gas ke padat (mengkristal/deposisi).",
    opsi: [
      "menyublim dan mengkristal",
      "mengkristal dan menyublim",
      "menguap dan mengembun",
      "mencair dan membeku"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (menyublim dan mengkristal).</strong></p>
      <ul>
        <li><strong>Panah X</strong> bergerak dari <strong>PADAT → GAS</strong>, yaitu peristiwa <strong>menyublim</strong> (menyerap panas).</li>
        <li><strong>Panah Y</strong> bergerak dari <strong>GAS → PADAT</strong>, yaitu peristiwa <strong>mengkristal (deposisi)</strong> (melepas panas), contohnya terbentuknya salju dan bunga es di <em>freezer</em>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Padat → Gas = Menyublim; Gas → Padat = Mengkristal (Deposisi)."
  },
  {
    id: "b2-l11",
    soal: "Perubahan wujud zat sangat dipengaruhi oleh kenaikan atau penurunan suhu. Kelompok peristiwa perubahan wujud berikut yang semuanya terjadi karena benda menyerap panas (dipanaskan) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membeku, mengembun, dan mengkristal",
      "mencair, membeku, dan menguap",
      "mencair, menguap, dan menyublim",
      "mengembun, menyublim, dan mengkristal"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (mencair, menguap, dan menyublim).</strong></p>
      <p>Berdasarkan pengaruh suhu (panas/kalor):</p>
      <ul>
        <li><strong>Menyerap panas (suhu naik):</strong> mencair, menguap, dan menyublim.</li>
        <li><strong>Melepas panas (suhu turun/didinginkan):</strong> membeku, mengembun, dan mengkristal.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat 3 perubahan yang butuh panas (dipanaskan): Mencair, Menguap, dan Menyublim."
  },
  {
    id: "b2-l12",
    soal: "Di alam, panas matahari membuat air laut naik ke langit membentuk awan. Kemudian, saat terkena suhu udara yang dingin di langit, uap air tersebut berubah kembali menjadi titik-titik air hujan. Urutan perubahan wujud yang terjadi pada peristiwa tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membeku lalu mencair",
      "menyublim lalu mengkristal",
      "mengembun lalu menguap",
      "menguap lalu mengembun"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (menguap lalu mengembun).</strong></p>
      <ul>
        <li>Air laut (cair) yang terkena panas matahari berubah menjadi uap air (gas) disebut <strong>menguap</strong>.</li>
        <li>Uap air (gas) yang terkena suhu dingin di langit berubah menjadi titik-titik air hujan (cair) disebut <strong>mengembun</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Pembentukan hujan di alam melibatkan dua proses utama: menguap (akibat panas matahari) lalu mengembun (akibat suhu dingin di langit)."
  }
],
      sas: [
  {
    id: "b2-s1",
    soal: "Perhatikan gambar dua alat ukur berikut! Jika Pak Guru meminta siswa mengukur banyaknya bahan penyusun batu (massa) dan ruang yang ditempati minyak goreng (volume), alat ukur yang harus digunakan secara berturut-turut adalah ....",
    gambar: "img/ipas4-bab2-sas-ukur-massa-volume.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi dua alat ukur tanpa teks nama: P adalah timbangan/neraca untuk mengukur massa benda, dan Q adalah gelas ukur berskala untuk mengukur volume zat cair.",
    opsi: [
      "Q dan P",
      "P dan P",
      "P dan Q",
      "Q dan Q"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (P dan Q).</strong></p>
      <ul>
        <li><strong>Massa</strong> adalah banyaknya bahan penyusun suatu benda, diukur menggunakan <strong>timbangan atau neraca (P)</strong> dengan satuan gram atau kilogram.</li>
        <li><strong>Volume</strong> adalah ukuran ruang yang ditempati suatu benda, untuk zat cair seperti minyak goreng diukur menggunakan <strong>gelas ukur (Q)</strong> dengan satuan mililiter atau liter.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Ingat pasangannya: Massa = timbangan/neraca (g/kg), Volume cair = gelas ukur (mL/L)."
  },
  {
    id: "b2-s2",
    soal: "Perhatikan tiga peristiwa berikut: (1) Pensil yang dimasukkan ke dalam kotak tetap berbentuk panjang. (2) Air teh mengalir dari teko menuju cangkir di bawahnya. (3) Asap obat nyamuk menyebar memenuhi seluruh sudut kamar. Wujud zat pada peristiwa (1), (2), dan (3) secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "padat, cair, dan gas",
      "padat, gas, dan cair",
      "cair, padat, dan gas",
      "gas, cair, dan padat"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (padat, cair, dan gas).</strong></p>
      <ul>
        <li><strong>(1) Pensil (padat):</strong> bentuk dan volumenya tetap meskipun dipindahkan ke wadah lain.</li>
        <li><strong>(2) Air teh (cair):</strong> selalu mengalir dari tempat tinggi ke tempat rendah dan mengikuti bentuk wadah.</li>
        <li><strong>(3) Asap (gas):</strong> menyebar dan berubah bentuk serta volume untuk memenuhi seluruh ruangan.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Bentuk tetap = padat; mengalir ke tempat rendah = cair; memenuhi seluruh ruangan = gas."
  },
  {
    id: "b2-s3",
    soal: "Kakak membuat agar-agar untuk acara keluarga. Mula-mula, larutan agar-agar yang masih panas berwujud cair dituang ke dalam cetakan. Setelah didiamkan beberapa jam hingga dingin, agar-agar berubah menjadi padat dan kenyal. Perubahan wujud zat yang terjadi pada proses tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mencair",
      "menguap",
      "mengembun",
      "membeku"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (membeku).</strong></p>
      <p><strong>Membeku</strong> adalah perubahan wujud dari <strong>cair menjadi padat</strong> karena didinginkan (melepas panas). Selain cairan agar-agar yang mengeras saat dingin, contoh lainnya adalah air yang menjadi es batu di dalam <em>freezer</em>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Cair → Padat karena didinginkan = MEMBEKU."
  },
  {
    id: "b2-s4",
    soal: "Pada pagi hari yang sejuk, Fajar melihat banyak titik-titik air menempel pada permukaan daun rumput di halaman rumah, padahal malam harinya tidak turun hujan. Peristiwa sehari-hari yang mengalami jenis perubahan wujud yang sama dengan fenomena tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "minyak wangi yang dibiarkan terbuka lama-lama habis",
      "munculnya titik-titik air di bagian dalam tutup panci saat memasak",
      "lilin yang meleleh ketika sumbunya dinyalakan",
      "es kering (dry ice) yang mengeluarkan asap putih di udara"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (munculnya titik-titik air di bagian dalam tutup panci saat memasak).</strong></p>
      <p>Titik-titik air pada daun di pagi hari terjadi karena uap air di udara (gas) berubah menjadi titik air (cair) akibat suhu dingin, yang disebut <strong>mengembun</strong>.</p>
      <ul>
        <li>Titik air di bagian dalam tutup panci juga merupakan peristiwa <strong>mengembun</strong>.</li>
        <li>Minyak wangi habis = menguap; lilin meleleh = mencair; <em>dry ice</em> berasap = menyublim.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika di soal muncul frasa 'terbentuk titik-titik air' (di daun pagi hari, tutup panci, atau luar gelas es), pasti itu peristiwa MENGEMBUN."
  },
  {
    id: "b2-s5",
    soal: "Di dalam ruang pembeku (freezer) kulkas yang jarang dibersihkan, sering muncul lapisan bunga es padat yang menempel pada dindingnya. Terbentuknya bunga es dari uap air dingin tersebut merupakan contoh peristiwa ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengkristal",
      "menyublim",
      "membeku",
      "mengembun"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (mengkristal).</strong></p>
      <p><strong>Mengkristal (deposisi)</strong> adalah perubahan wujud dari <strong>gas langsung menjadi padat</strong> karena melepas panas (pendinginan ekstrem). Contohnya adalah terbentuknya bunga es pada dinding dalam <em>freezer</em> dan terbentuknya butiran salju dari uap air di awan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Uap air (gas) langsung berubah menjadi salju atau bunga es (padat) = MENGKRISTAL."
  },
  {
    id: "b2-s6",
    soal: "Perhatikan bagan pengelompokan perubahan wujud zat berdasarkan pengaruh suhu berikut! Perubahan wujud yang tepat untuk melengkapi bagian X dan Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="220" rx="14" fill="#f8fafc"/>

      <!-- Judul Bagan -->
      <rect x="130" y="14" width="340" height="36" rx="10" fill="#334155"/>
      <text x="300" y="37" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">Pengaruh Suhu pada Perubahan Wujud Zat</text>

      <!-- Garis Penghubung -->
      <line x1="300" y1="50" x2="300" y2="68" stroke="#64748b" stroke-width="2"/>
      <line x1="155" y1="68" x2="445" y2="68" stroke="#64748b" stroke-width="2"/>
      <line x1="155" y1="68" x2="155" y2="84" stroke="#64748b" stroke-width="2"/>
      <line x1="445" y1="68" x2="445" y2="84" stroke="#64748b" stroke-width="2"/>

      <!-- Kelompok Kiri: Melepas Panas -->
      <rect x="30" y="84" width="250" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="155" y="107" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">Melepas Panas (Suhu Turun)</text>

      <rect x="30" y="126" width="250" height="78" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="50" y="148" font-size="12" fill="#334155">1. Membeku</text>
      <text x="50" y="170" font-size="12" fill="#334155">2. Mengembun</text>
      <text x="50" y="192" font-size="12.5" font-weight="bold" fill="#2563eb">3. X</text>

      <!-- Kelompok Kanan: Menyerap Panas -->
      <rect x="320" y="84" width="250" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="445" y="107" text-anchor="middle" font-size="12" font-weight="bold" fill="#991b1b">Menyerap Panas (Suhu Naik)</text>

      <rect x="320" y="126" width="250" height="78" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="340" y="148" font-size="12" fill="#334155">1. Mencair</text>
      <text x="340" y="170" font-size="12" fill="#334155">2. Menguap</text>
      <text x="340" y="192" font-size="12.5" font-weight="bold" fill="#dc2626">3. Y</text>
    </svg>`,
    gambarCaption: "Bagan pengaruh suhu terhadap perubahan wujud zat: kelompok melepas panas terdiri dari membeku, mengembun, dan X (mengkristal); kelompok menyerap panas terdiri dari mencair, menguap, dan Y (menyublim).",
    opsi: [
      "menyublim dan mengkristal",
      "mencair dan membeku",
      "mengkristal dan menyublim",
      "menguap dan mengembun"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (mengkristal dan menyublim).</strong></p>
      <ul>
        <li>Perubahan wujud yang <strong>melepas panas (suhu turun/didinginkan)</strong> ada tiga: membeku, mengembun, dan <strong>mengkristal (X)</strong>.</li>
        <li>Perubahan wujud yang <strong>menyerap panas (suhu naik/dipanaskan)</strong> ada tiga: mencair, menguap, dan <strong>menyublim (Y)</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangannya: Menyublim butuh panas (suhu naik), sedangkan Mengkristal melepas panas (suhu turun/dingin)."
  }
],
    },

    // =====================================================================
    // BAB 3
    // =====================================================================
    {
      id: "bab-3",
      nomor: 3,
      judul: "Gaya dan Pengaruhnya terhadap Benda",

      materi: [
  {
    judul: "Mengenal Gaya: Tarikan dan Dorongan",
    gambar: "img/ipas4-bab3-tarik-dorong.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi contoh gaya tarik (menarik gerobak/timba) dan gaya dorong (mendorong meja/pintu) menggunakan tenaga otot.",
    isi: `
      <p>Saat kamu membuka pintu, menendang bola, atau mengangkat tas, kamu sedang memberikan <strong>gaya</strong> pada benda tersebut. Gaya tidak dapat dilihat bentuknya, tetapi pengaruhnya dapat kita rasakan dan amati.</p>
      <div class="formula-box"><strong>Gaya</strong> adalah tarikan atau dorongan yang dapat memengaruhi gerak atau bentuk suatu benda.</div>
      <ul>
        <li><strong>Gaya Dorong:</strong> Gaya yang membuat benda bergerak menjauh dari kita. Contoh: mendorong meja, mengayuh pedal sepeda, dan menekan sakelar lampu.</li>
        <li><strong>Gaya Tarik:</strong> Gaya yang membuat benda bergerak mendekat ke arah kita. Contoh: menarik tali timba air, bermain tarik tambang, dan menarik laci meja.</li>
        <li><strong>Gaya Otot:</strong> Gaya tarikan atau dorongan yang dihasilkan oleh tenaga otot manusia maupun hewan, misalnya kuda menarik delman atau siswa mengangkat buku.</li>
      </ul>
    `,
    catatan: "Tips cepat ingat: Mendorong = menjauhkan benda dari tubuh kita. Menarik = mendekatkan benda ke arah kita."
  },
  {
    judul: "Gaya Gesek dan Gaya Gravitasi",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 182" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-dorong" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
        <marker id="panah-gerak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <marker id="panah-gesek" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="panah-grav" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="182" rx="12" fill="#f8fafc"/>

      <!-- Lantai -->
      <rect x="18" y="114" width="384" height="8" rx="3" fill="#cbd5e1"/>

      <!-- Kotak Benda -->
      <rect x="155" y="48" width="110" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="210" y="85" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400e">BENDA</text>

      <!-- Gaya Dorong -->
      <text x="96" y="60" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">Gaya Dorong</text>
      <line x1="48" y1="72" x2="146" y2="72" stroke="#2563eb" stroke-width="2.5" marker-end="url(#panah-dorong)"/>

      <!-- Arah Gerak -->
      <text x="322" y="60" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">Arah Gerak</text>
      <line x1="274" y1="72" x2="368" y2="72" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#panah-gerak)"/>

      <!-- Gaya Gesek -->
      <line x1="150" y1="108" x2="54" y2="108" stroke="#dc2626" stroke-width="2.5" marker-end="url(#panah-gesek)"/>
      <text x="102" y="142" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">Gaya Gesek</text>
      <text x="102" y="157" text-anchor="middle" font-size="9.5" fill="#64748b">(Berlawanan arah gerak)</text>

      <!-- Gaya Gravitasi -->
      <line x1="210" y1="118" x2="210" y2="164" stroke="#ea580c" stroke-width="2.5" marker-end="url(#panah-grav)"/>
      <text x="224" y="144" font-size="11" font-weight="bold" fill="#c2410c">Gaya Gravitasi</text>
      <text x="224" y="159" font-size="9.5" fill="#64748b">(Menarik ke pusat bumi)</text>
    </svg>`,
    gambarCaption: "Skema arah gaya dorong, gaya gesek yang menahan gerak di permukaan, dan gaya gravitasi yang menarik benda ke bawah.",
    isi: `
      <p>Saat benda bergerak di permukaan lantai atau jatuh dari ketinggian, ada dua gaya penting yang selalu bekerja di sekitar kita:</p>
      <ul>
        <li><strong>Gaya Gesek:</strong> Gaya yang muncul ketika dua permukaan benda saling bersentuhan. Arah gaya gesek <strong>selalu berlawanan</strong> dengan arah gerak benda sehingga dapat memperlambat atau menghentikan gerakan.</li>
        <li><strong>Pengaruh Permukaan:</strong> Semakin <strong>kasar</strong> permukaan, gaya gesek semakin besar (contoh: alur pada sol sepatu dan ban motor agar tidak licin). Semakin <strong>licin/halus</strong> permukaan, gaya gesek semakin kecil (contoh: memberi oli pada rantai sepeda atau memasang roda pada koper).</li>
        <li><strong>Gaya Gravitasi:</strong> Gaya tarik bumi yang menarik semua benda menuju pusat bumi. Akibat gravitasi, buah yang matang selalu jatuh ke tanah dan kita dapat berpijak di permukaan bumi tanpa melayang.</li>
      </ul>
    `,
    catatan: "Jebakan umum: Arah gaya gesek selalu BERLAWANAN dengan arah gerak benda. Jika benda didorong ke kanan, gaya geseknya mengarah ke kiri."
  },
  {
    judul: "Gaya Magnet dan Sifat-Sifatnya",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 166" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-tarik" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <marker id="panah-tolak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="166" rx="12" fill="#f8fafc"/>

      <!-- Panel Kiri: Tarik-Menarik -->
      <rect x="14" y="14" width="188" height="138" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
      <rect x="14" y="14" width="188" height="28" rx="10" fill="#dcfce7"/>
      <text x="108" y="33" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">Tarik-Menarik</text>

      <!-- Magnet 1 Kiri (U - S) -->
      <rect x="24" y="64" width="32" height="28" rx="3" fill="#ef4444"/>
      <text x="40" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">U</text>
      <rect x="56" y="64" width="32" height="28" rx="3" fill="#3b82f6"/>
      <text x="72" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">S</text>

      <!-- Panah Mendekat -->
      <line x1="91" y1="78" x2="104" y2="78" stroke="#16a34a" stroke-width="2.2" marker-end="url(#panah-tarik)"/>
      <line x1="125" y1="78" x2="112" y2="78" stroke="#16a34a" stroke-width="2.2" marker-end="url(#panah-tarik)"/>

      <!-- Magnet 2 Kiri (U - S) -->
      <rect x="128" y="64" width="32" height="28" rx="3" fill="#ef4444"/>
      <text x="144" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">U</text>
      <rect x="160" y="64" width="32" height="28" rx="3" fill="#3b82f6"/>
      <text x="176" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">S</text>

      <text x="108" y="118" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Kutub tidak senama</text>
      <text x="108" y="134" text-anchor="middle" font-size="9.5" fill="#64748b">(Selatan bertemu Utara)</text>

      <!-- Panel Kanan: Tolak-Menolak -->
      <rect x="218" y="14" width="188" height="138" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
      <rect x="218" y="14" width="188" height="28" rx="10" fill="#fee2e2"/>
      <text x="312" y="33" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">Tolak-Menolak</text>

      <!-- Magnet 1 Kanan (S - U) -->
      <rect x="228" y="64" width="32" height="28" rx="3" fill="#3b82f6"/>
      <text x="244" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">S</text>
      <rect x="260" y="64" width="32" height="28" rx="3" fill="#ef4444"/>
      <text x="276" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">U</text>

      <!-- Panah Menjauh -->
      <line x1="308" y1="78" x2="295" y2="78" stroke="#dc2626" stroke-width="2.2" marker-end="url(#panah-tolak)"/>
      <line x1="316" y1="78" x2="329" y2="78" stroke="#dc2626" stroke-width="2.2" marker-end="url(#panah-tolak)"/>

      <!-- Magnet 2 Kanan (U - S) -->
      <rect x="332" y="64" width="32" height="28" rx="3" fill="#ef4444"/>
      <text x="348" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">U</text>
      <rect x="364" y="64" width="32" height="28" rx="3" fill="#3b82f6"/>
      <text x="380" y="83" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">S</text>

      <text x="312" y="118" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Kutub senama</text>
      <text x="312" y="134" text-anchor="middle" font-size="9.5" fill="#64748b">(Utara bertemu Utara)</text>
    </svg>`,
    gambarCaption: "Sifat interaksi kutub magnet: kutub tidak senama saling tarik-menarik, sedangkan kutub senama saling tolak-menolak.",
    isi: `
      <p><strong>Gaya magnet</strong> adalah gaya tarik atau tolak yang dihasilkan oleh magnet. Setiap magnet memiliki dua ujung dengan gaya tarik terkuat yang disebut <strong>kutub Utara (U)</strong> dan <strong>kutub Selatan (S)</strong>.</p>
      <ul>
        <li><strong>Kutub tidak senama</strong> (Utara bertemu Selatan) akan saling <strong>tarik-menarik</strong>.</li>
        <li><strong>Kutub senama</strong> (Utara bertemu Utara, atau Selatan bertemu Selatan) akan saling <strong>tolak-menolak</strong>.</li>
        <li><strong>Benda Magnetis:</strong> Benda yang dapat ditarik kuat oleh magnet, terbuat dari logam tertentu seperti <strong>besi, baja, nikel, dan kobalt</strong> (contoh: paku, penjepit kertas, gunting).</li>
        <li><strong>Benda Nonmagnetis:</strong> Benda yang tidak dapat ditarik oleh magnet (contoh: kayu, plastik, kaca, kertas, karet, dan kain).</li>
      </ul>
    `,
    catatan: "Kata kunci pembeda: Tidak semua logam ditarik magnet! Benda nonlogam seperti plastik dan kayu pasti nonmagnetis, sedangkan besi dan baja selalu magnetis."
  },
  {
    judul: "Gaya Pegas dan Benda Elastis",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Pernahkah kamu menarik karet gelang atau melompat di atas trampolin? Benda-benda lentur yang dapat kembali ke bentuk semula setelah ditarik atau ditekan disebut <strong>benda elastis</strong>.</p>
      <p><strong>Gaya pegas</strong> adalah gaya dorong atau tarik yang dihasilkan oleh benda elastis saat diregangkan atau ditekan.</p>
      <ul>
        <li><strong>Ketapel dan Busur Panah:</strong> Saat karet ketapel atau tali busur ditarik lalu dilepaskan, gaya pegas akan melontarkan batu atau anak panah melesat jauh ke depan.</li>
        <li><strong>Per (Pegas) pada Kendaraan:</strong> Suspensi atau per pada sepeda motor dan mobil meredam guncangan saat melewati jalan berlubang sehingga penumpang merasa nyaman.</li>
        <li><strong>Kasur Pegas dan Trampolin:</strong> Pegas di dalamnya memantulkan tubuh saat mendapat tekanan dari atas.</li>
      </ul>
    `,
    catatan: "Semakin kuat karet atau pegas ditarik (selama belum putus), semakin besar gaya pegas yang dihasilkan untuk melontarkan benda."
  },
  {
    judul: "Pengaruh Gaya terhadap Arah, Gerak, dan Bentuk Benda",
    gambar: "img/ipas4-bab3-pengaruh-gaya.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi pengaruh gaya terhadap benda: menendang bola diam, mengerem sepeda hingga berhenti, memukul bola agar berbelok, dan membentuk plastisin.",
    isi: `
      <p>Ketika suatu benda dikenai gaya, keadaan benda tersebut dapat berubah. Berikut lima pengaruh utama gaya terhadap benda:</p>
      <ul>
        <li><strong>Membuat benda diam menjadi bergerak:</strong> Contohnya bola yang diam di lapangan akan meluncur saat ditendang, atau meja bergeser saat didorong.</li>
        <li><strong>Membuat benda bergerak menjadi diam:</strong> Contohnya kiper menangkap bola yang melaju kencang, atau sepeda yang berhenti saat tuas rem ditekan.</li>
        <li><strong>Mempercepat atau memperlambat gerak benda:</strong> Contohnya mengayuh sepeda lebih kuat membuat laju sepeda semakin cepat, sedangkan mengerem perlahan membuat sepeda melambat.</li>
        <li><strong>Mengubah arah gerak benda:</strong> Contohnya pemain kasti memukul bola yang datang sehingga berbalik arah, atau memutar setang sepeda untuk berbelok.</li>
        <li><strong>Mengubah bentuk benda:</strong> Contohnya menekan plastisin atau tanah liat menjadi berbagai bentuk mainan, meremas botol plastik bekas, dan memecahkan telur.</li>
      </ul>
    `,
    catatan: "Trik menjawab soal: Perhatikan keadaan AWAL dan AKHIR benda pada cerita soal (diam → gerak, gerak → berhenti, arah lurus → berbelok, atau bentuk utuh → penyok)."
  },
  {
    judul: "Pemanfaatan Gaya dalam Aktivitas Sehari-hari",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Berbagai jenis gaya sering bekerja bersama-sama untuk mempermudah aktivitas manusia sehari-hari, mulai dari kegiatan sederhana di rumah hingga teknologi transportasi.</p>
      <table>
        <tr>
          <th>Jenis Gaya</th>
          <th>Contoh Pemanfaatan Sehari-hari</th>
        </tr>
        <tr>
          <td><strong>Gaya Otot</strong></td>
          <td>Berjalan, berolahraga, menulis, mendorong gerobak, dan memindahkan barang.</td>
        </tr>
        <tr>
          <td><strong>Gaya Gesek</strong></td>
          <td>Rem sepeda untuk berhenti, alur ban kendaraan agar tidak tergelincir, dan penghapus untuk membersihkan tulisan pensil.</td>
        </tr>
        <tr>
          <td><strong>Gaya Gravitasi</strong></td>
          <td>Menjaga semua benda tetap berada di permukaan bumi, aliran air sungai ke dataran rendah, dan olahraga terjun payung.</td>
        </tr>
        <tr>
          <td><strong>Gaya Magnet</strong></td>
          <td>Jarum kompas penunjuk arah, perekat pintu kulkas dan kotak pensil, hingga kereta cepat magnet (<em>maglev</em>).</td>
        </tr>
        <tr>
          <td><strong>Gaya Pegas</strong></td>
          <td>Suspensi/peredam kejut motor dan mobil, pulpen mekanik (klik), ketapel, dan timbangan pegas.</td>
        </tr>
      </table>
    `,
    catatan: "Gaya gesek bisa menguntungkan (rem sepeda, alas sepatu bergerigi) dan bisa merugikan (membuat ban cepat aus atau engsel pintu berdecit)."
  }
],
      latihan: [
  {
    id: "b3-l1",
    soal: "Saat membantu ibu merapikan ruang tamu, Andi menggeser kursi menjauh dari tubuhnya. Kegiatan yang dilakukan Andi merupakan contoh pemberian ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya tarik",
      "gaya dorong",
      "gaya magnet",
      "gaya gravitasi"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (gaya dorong).</strong></p>
      <p><strong>Gaya dorong</strong> adalah gaya yang membuat benda bergerak <strong>menjauh</strong> dari tubuh kita, seperti mendorong kursi, mengayuh pedal sepeda, atau menekan sakelar lampu.</p>
      <ul>
        <li>Sebaliknya, <strong>gaya tarik</strong> membuat benda bergerak mendekat ke arah kita (contohnya menarik laci atau tali timba).</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Mendorong = menjauhkan benda dari tubuh kita; Menarik = mendekatkan benda ke arah kita."
  },
  {
    id: "b3-l2",
    soal: "Di sebuah desa wisata, seekor kuda menarik kereta delman yang berisi beberapa penumpang. Jenis gaya utama yang digunakan kuda untuk menggerakkan delman tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya otot",
      "gaya pegas",
      "gaya magnet",
      "gaya listrik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (gaya otot).</strong></p>
      <p><strong>Gaya otot</strong> adalah gaya tarikan atau dorongan yang dihasilkan oleh tenaga otot manusia maupun hewan. Kuda menggunakan kekuatan otot tubuhnya untuk menarik delman agar dapat berjalan.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Aktivitas yang mengandalkan tenaga tubuh manusia atau hewan (mengangkat, mendorong, menarik delman) menggunakan GAYA OTOT."
  },
  {
    id: "b3-l3",
    soal: "Sepatu olahraga dan ban sepeda motor sengaja dibuat memiliki alur atau gerigi pada bagian permukaannya. Tujuan utama pembuatan alur tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "memperkecil gaya gesek agar dapat meluncur sangat cepat",
      "menghilangkan gaya gravitasi saat melewati jalan menanjak",
      "memperbesar gaya gesek agar tidak mudah tergelincir di jalan licin",
      "menghasilkan gaya pegas agar sepatu terasa lebih empuk"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (memperbesar gaya gesek agar tidak mudah tergelincir di jalan licin).</strong></p>
      <p>Semakin kasar atau beralur suatu permukaan, <strong>gaya geseknya semakin besar</strong>. Alur pada sol sepatu dan ban kendaraan berfungsi memperbesar gaya gesek dengan permukaan jalan sehingga tidak licin dan aman digunakan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Permukaan kasar/beralur = gaya gesek besar (mencegah terpeleset); permukaan licin/halus = gaya gesek kecil."
  },
  {
    id: "b3-l4",
    soal: "Perhatikan skema sebuah kotak yang didorong ke arah kanan di atas lantai berikut! Panah yang menunjukkan arah gaya gesek dan arah gaya gravitasi secara berturut-turut ditunjukkan oleh huruf ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b3-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
        <marker id="panah-b3-q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <marker id="panah-b3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="panah-b3-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="230" rx="14" fill="#f8fafc"/>

      <!-- Lantai -->
      <rect x="30" y="142" width="540" height="10" rx="4" fill="#cbd5e1"/>

      <!-- Kotak Benda -->
      <rect x="230" y="60" width="140" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
      <text x="300" y="106" text-anchor="middle" font-size="15" font-weight="bold" fill="#92400e">KOTAK</text>

      <!-- Panah P: Gaya Dorong ke Kanan -->
      <line x1="90" y1="90" x2="218" y2="90" stroke="#2563eb" stroke-width="3" marker-end="url(#panah-b3-p)"/>
      <circle cx="150" cy="64" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="150" y="69" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">P</text>

      <!-- Panah Q: Arah Gerak ke Kanan -->
      <line x1="382" y1="90" x2="510" y2="90" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#panah-b3-q)"/>
      <circle cx="446" cy="64" r="15" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="446" y="69" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">Q</text>

      <!-- Panah R: Gaya Gesek ke Kiri -->
      <line x1="224" y1="134" x2="96" y2="134" stroke="#dc2626" stroke-width="3" marker-end="url(#panah-b3-r)"/>
      <circle cx="150" cy="176" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="150" y="181" text-anchor="middle" font-size="13" font-weight="bold" fill="#991b1b">R</text>

      <!-- Panah S: Gaya Gravitasi ke Bawah -->
      <line x1="300" y1="148" x2="300" y2="210" stroke="#ea580c" stroke-width="3" marker-end="url(#panah-b3-s)"/>
      <circle cx="332" cy="184" r="15" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="332" y="189" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">S</text>
    </svg>`,
    gambarCaption: "Skema arah gaya pada kotak yang didorong ke kanan: P = gaya dorong, Q = arah gerak benda, R = gaya gesek (berlawanan arah gerak), dan S = gaya gravitasi (menarik ke pusat bumi).",
    opsi: [
      "P dan Q",
      "Q dan R",
      "P dan S",
      "R dan S"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (R dan S).</strong></p>
      <ul>
        <li><strong>Panah R (Gaya gesek):</strong> arahnya selalu <strong>berlawanan</strong> dengan arah gerak benda (benda bergerak ke kanan, maka gaya gesek mengarah ke kiri).</li>
        <li><strong>Panah S (Gaya gravitasi):</strong> selalu menarik benda lurus <strong>ke bawah</strong> menuju pusat bumi.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Arah gaya gesek selalu BERLAWANAN dengan arah gerak benda, sedangkan gaya gravitasi selalu mengarah ke BAWAH."
  },
  {
    id: "b3-l5",
    soal: "Ayah meneteskan minyak pelumas (oli) pada rantai sepeda yang terasa berat saat dikayuh. Setelah diberi oli, rantai sepeda kembali berputar ringan dan halus. Tujuan pemberian oli tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "memperbesar gaya gesek antarlogam rantai",
      "memperkecil gaya gesek sehingga gerak rantai menjadi licin",
      "menambah gaya magnet pada roda sepeda",
      "mengubah arah gerak sepeda menjadi lebih lambat"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (memperkecil gaya gesek sehingga gerak rantai menjadi licin).</strong></p>
      <p>Minyak pelumas (oli) membuat permukaan rantai yang saling bersentuhan menjadi lebih licin sehingga <strong>gaya geseknya mengecil</strong>. Akibatnya, rantai tidak cepat aus dan lebih ringan saat dikayuh.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Cara memperkecil gaya gesek: memberi pelumas/oli, menghaluskan permukaan, atau memasang roda."
  },
  {
    id: "b3-l6",
    soal: "Saat buah mangga yang sudah sangat matang terlepas dari tangkainya, buah tersebut selalu jatuh ke tanah dan tidak melayang ke langit. Peristiwa ini terjadi karena adanya ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya gravitasi bumi",
      "gaya gesek udara",
      "gaya pegas ranting",
      "gaya magnet tanah"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (gaya gravitasi bumi).</strong></p>
      <p><strong>Gaya gravitasi</strong> adalah gaya tarik bumi yang menarik semua benda menuju pusat bumi. Itulah sebabnya buah yang jatuh dari pohon selalu mengarah ke tanah dan kita dapat berpijak di bumi tanpa melayang.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Semua benda yang dilempar ke atas atau terlepas dari ketinggian selalu jatuh ke bawah akibat GAYA GRAVITASI."
  },
  {
    id: "b3-l7",
    soal: "Perhatikan gambar dua pasang magnet batang yang didekatkan berikut! Interaksi yang terjadi pada pasangan magnet (1) dan pasangan magnet (2) secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="200" rx="14" fill="#f8fafc"/>

      <!-- Panel (1): S - U  bertemu  U - S (Tolak-menolak) -->
      <rect x="20" y="20" width="268" height="160" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <rect x="20" y="20" width="268" height="34" rx="12" fill="#e2e8f0"/>
      <text x="154" y="42" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">Pasangan (1)</text>

      <rect x="38" y="90" width="48" height="38" rx="4" fill="#3b82f6"/>
      <text x="62" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">S</text>
      <rect x="86" y="90" width="48" height="38" rx="4" fill="#ef4444"/>
      <text x="110" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">U</text>

      <rect x="174" y="90" width="48" height="38" rx="4" fill="#ef4444"/>
      <text x="198" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">U</text>
      <rect x="222" y="90" width="48" height="38" rx="4" fill="#3b82f6"/>
      <text x="246" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">S</text>

      <!-- Panel (2): U - S  bertemu  U - S (Tarik-menarik) -->
      <rect x="312" y="20" width="268" height="160" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <rect x="312" y="20" width="268" height="34" rx="12" fill="#e2e8f0"/>
      <text x="446" y="42" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">Pasangan (2)</text>

      <rect x="330" y="90" width="48" height="38" rx="4" fill="#ef4444"/>
      <text x="354" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">U</text>
      <rect x="378" y="90" width="48" height="38" rx="4" fill="#3b82f6"/>
      <text x="402" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">S</text>

      <rect x="466" y="90" width="48" height="38" rx="4" fill="#ef4444"/>
      <text x="490" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">U</text>
      <rect x="514" y="90" width="48" height="38" rx="4" fill="#3b82f6"/>
      <text x="538" y="114" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffffff">S</text>
    </svg>`,
    gambarCaption: "Dua pasang magnet batang yang didekatkan: Pasangan (1) mempertemukan kutub Utara dengan Utara (tolak-menolak), sedangkan Pasangan (2) mempertemukan kutub Selatan dengan Utara (tarik-menarik).",
    opsi: [
      "tarik-menarik dan tolak-menolak",
      "keduanya saling tarik-menarik",
      "tolak-menolak dan tarik-menarik",
      "keduanya saling tolak-menolak"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (tolak-menolak dan tarik-menarik).</strong></p>
      <ul>
        <li><strong>Pasangan (1):</strong> kutub yang berdekatan adalah <strong>Utara (U) dan Utara (U)</strong> (kutub senama), sehingga akan saling <strong>tolak-menolak</strong>.</li>
        <li><strong>Pasangan (2):</strong> kutub yang berdekatan adalah <strong>Selatan (S) dan Utara (U)</strong> (kutub tidak senama), sehingga akan saling <strong>tarik-menarik</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kutub magnet senama (U–U atau S–S) = tolak-menolak; kutub tidak senama (U–S) = tarik-menarik."
  },
  {
    id: "b3-l8",
    soal: "Siska melakukan percobaan mendekatkan sebuah magnet batang ke beberapa benda di atas meja: paku besi, penggaris plastik, penjepit kertas baja, penghapus karet, dan gunting. Kelompok benda yang dapat ditarik kuat oleh magnet (benda magnetis) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "penggaris plastik, penghapus karet, dan paku besi",
      "paku besi, penggaris plastik, dan gunting",
      "penjepit kertas baja, penghapus karet, dan gunting",
      "paku besi, penjepit kertas baja, dan gunting"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (paku besi, penjepit kertas baja, dan gunting).</strong></p>
      <p><strong>Benda magnetis</strong> adalah benda yang dapat ditarik kuat oleh magnet karena terbuat dari logam tertentu seperti besi, baja, nikel, atau kobalt (contoh: paku besi, penjepit kertas baja, dan gunting).</p>
      <ul>
        <li>Penggaris plastik dan penghapus karet termasuk <strong>benda nonmagnetis</strong> yang tidak dapat ditarik magnet.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Benda magnetis = terbuat dari besi, baja, nikel, atau kobalt. Plastik, kayu, kaca, dan karet pasti nonmagnetis."
  },
  {
    id: "b3-l9",
    soal: "Karet gelang, tali busur panah, dan per (pegas) pada kasur dapat kembali ke bentuk semula setelah ditarik atau ditekan. Benda-benda yang memiliki sifat lentur seperti itu disebut benda ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "magnetis",
      "elastis",
      "konduktor",
      "nonmagnetis"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (elastis).</strong></p>
      <p><strong>Benda elastis</strong> adalah benda lentur yang dapat kembali ke bentuk semula setelah gaya tarik atau tekanannya dilepaskan. Benda elastis menghasilkan <strong>gaya pegas</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Benda lentur yang kembali ke bentuk semula setelah ditarik/ditekan = benda ELASTIS (penghasil gaya pegas)."
  },
  {
    id: "b3-l10",
    soal: "Saat bermain ketapel di lapangan terbuka, Bagas menarik karet ketapel lebih jauh ke belakang dibandingkan tarikan pertamanya, lalu melepaskannya. Akibat dari tarikan yang lebih kuat tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya pegas yang dihasilkan semakin besar sehingga batu melesat lebih jauh",
      "gaya pegas menghilang sehingga batu langsung jatuh di depan kaki",
      "gaya gravitasi menjadi lebih kecil sehingga batu tidak pernah jatuh",
      "gaya gesek karet membuat batu bergerak ke arah belakang"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (gaya pegas yang dihasilkan semakin besar sehingga batu melesat lebih jauh).</strong></p>
      <p>Semakin kuat atau jauh karet ketapel ditarik (selama belum putus), semakin besar <strong>gaya pegas</strong> yang tersimpan dan dihasilkan untuk melontarkan batu melesat lebih jauh ke depan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Besar gaya pegas sebanding dengan kuatnya tarikan atau tekanan pada benda elastis."
  },
  {
    id: "b3-l11",
    soal: "Saat bermain sepak bola, seorang kiper dengan sigap menangkap bola yang melaju kencang ke arah gawang sehingga bola berhenti di tangannya. Peristiwa tersebut menunjukkan bahwa gaya dapat ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengubah bentuk benda",
      "membuat benda diam menjadi bergerak",
      "membuat benda bergerak menjadi diam",
      "mempercepat laju benda yang sedang bergerak"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (membuat benda bergerak menjadi diam).</strong></p>
      <p>Keadaan awal bola adalah <strong>bergerak</strong> kencang, lalu setelah ditangkap oleh tangan kiper keadaan akhirnya menjadi <strong>diam</strong>. Hal ini membuktikan gaya dapat menghentikan gerak benda.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cek keadaan AWAL dan AKHIR benda pada soal: bergerak → berhenti/diam = gaya membuat benda bergerak menjadi diam."
  },
  {
    id: "b3-l12",
    soal: "Perhatikan gambar seorang anak yang sedang menekan dan membentuk tanah liat (plastisin) menjadi mainan hewan berikut! Pengaruh gaya yang ditunjukkan oleh aktivitas pada gambar adalah ....",
    gambar: "img/ipas4-bab3-soal-plastisin.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi tangan seorang anak yang sedang menekan dan membentuk gumpalan plastisin berwarna-warni menjadi bentuk mainan di atas meja (tanpa teks keterangan pengaruh gaya).",
    opsi: [
      "membuat benda diam menjadi bergerak",
      "mengubah arah gerak benda",
      "memperlambat gerak benda",
      "mengubah bentuk benda"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (mengubah bentuk benda).</strong></p>
      <p>Tekanan dari tangan (gaya otot) pada plastisin atau tanah liat menyebabkan bentuk benda yang semula berupa gumpalan berubah menjadi bentuk mainan baru. Contoh lain gaya mengubah bentuk benda adalah meremas botol plastik bekas dan memecahkan telur.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Membentuk plastisin/tanah liat atau meremas botol adalah contoh nyata gaya dapat MENGUBAH BENTUK benda."
  },
  {
    id: "b3-l13",
    soal: "Dalam permainan bola kasti, seorang pemukul memukul bola yang datang lurus ke arahnya sehingga bola memantul berbalik arah menuju lapangan. Peristiwa ini membuktikan pengaruh gaya dapat ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mengubah bentuk bola menjadi pipih",
      "mengubah arah gerak benda",
      "membuat bola melayang tanpa gravitasi",
      "menghentikan bola di udara"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (mengubah arah gerak benda).</strong></p>
      <p>Bola yang semula bergerak lurus menuju pemukul berubah arah menjadi berbalik ke lapangan setelah dipukul. Contoh lain gaya mengubah arah gerak adalah memutar setang sepeda untuk berbelok.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Kata kunci 'memantul', 'berbalik arah', atau 'berbelok' = gaya MENGUBAH ARAH gerak benda."
  },
  {
    id: "b3-l14",
    soal: "Pintu kulkas di rumah dapat menutup dengan rapat secara otomatis dan jarum kompas selalu menunjuk arah utara–selatan. Kedua benda tersebut memanfaatkan jenis gaya yang sama dalam kehidupan sehari-hari, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya magnet",
      "gaya pegas",
      "gaya gesek",
      "gaya otot"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (gaya magnet).</strong></p>
      <p>Pemanfaatan <strong>gaya magnet</strong> dalam kehidupan sehari-hari antara lain pada perekat pintu kulkas, perekat kotak pensil, jarum kompas penunjuk arah, hingga kereta cepat magnet (<em>maglev</em>).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Contoh pemanfaatan gaya magnet: pintu kulkas, kotak pensil bermagnet, kompas, dan kereta maglev."
  },
  {
    id: "b3-l15",
    soal: "Dalam kehidupan sehari-hari, gaya gesek ada yang menguntungkan dan ada pula yang merugikan. Berikut ini yang merupakan contoh gaya gesek yang merugikan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "rem sepeda yang dapat menghentikan laju sepeda saat ditekan",
      "penghapus karet yang membersihkan tulisan pensil di kertas",
      "ban sepeda yang menjadi gundul dan aus karena sering bergesekan dengan aspal",
      "alas sepatu bergerigi agar siswa tidak terpeleset saat berlari"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (ban sepeda yang menjadi gundul dan aus karena sering bergesekan dengan aspal).</strong></p>
      <p>Gaya gesek dikatakan <strong>merugikan</strong> jika menyebabkan benda cepat rusak/aus atau menghambat gerakan yang diinginkan (seperti ban cepat aus atau engsel pintu berdecit).</p>
      <ul>
        <li>Sementara itu, rem sepeda, penghapus pensil, dan alas sepatu bergerigi adalah contoh gaya gesek yang <strong>menguntungkan</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Gaya gesek menguntungkan = membantu berhenti/tidak licin; gaya gesek merugikan = membuat benda cepat aus atau berdecit."
  }
],
      sas: [
  {
    id: "b3-s1",
    soal: "Pada perlombaan Hari Kemerdekaan di sekolah, dua regu siswa mengikuti lomba tarik tambang dengan sekuat tenaga. Jenis gaya yang digunakan kedua regu tersebut secara bersamaan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya dorong dan gaya pegas",
      "gaya dorong dan gaya magnet",
      "gaya tarik dan gaya otot",
      "gaya gravitasi dan gaya pegas"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (gaya tarik dan gaya otot).</strong></p>
      <p>Dalam lomba tarik tambang, siswa mengerahkan tenaga tubuhnya (<strong>gaya otot</strong>) untuk menarik tali agar bergerak mendekat ke arah regunya (<strong>gaya tarik</strong>).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menarik tali mendekat ke arah tubuh menggunakan tenaga manusia merupakan gabungan gaya tarik dan gaya otot."
  },
  {
    id: "b3-s2",
    soal: "Koper yang berisi banyak pakaian terasa sangat berat jika digeser langsung di atas lantai. Oleh karena itu, bagian bawah koper biasanya dilengkapi dengan roda kecil agar mudah ditarik. Pemasangan roda pada koper bertujuan untuk ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "memperkecil gaya gesek antara koper dan lantai",
      "memperbesar gaya gesek agar koper tidak mudah bergerak",
      "menghilangkan gaya gravitasi yang menarik koper ke bawah",
      "menambah gaya otot yang harus dikeluarkan saat menarik koper"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (memperkecil gaya gesek antara koper dan lantai).</strong></p>
      <p>Memasang roda pada koper atau gerobak mengurangi bidang sentuhan langsung dengan lantai sehingga <strong>gaya geseknya menjadi lebih kecil</strong>. Akibatnya, koper jauh lebih ringan dan mudah dipindahkan.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Roda dan pelumas (oli) memiliki tujuan yang sama: MEMPERKECIL gaya gesek agar benda lebih mudah bergerak."
  },
  {
    id: "b3-s3",
    soal: "Saat bermain bola basket di halaman sekolah, Tino melempar bola melambung tinggi ke udara. Meskipun dilempar kuat ke atas, bola tersebut akhirnya selalu turun kembali ke permukaan lapangan. Fenomena ini membuktikan pengaruh ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya magnet bumi yang menolak bola karet",
      "gaya pegas udara yang menekan bola ke bawah",
      "gaya gesek lantai yang menarik bola dari jauh",
      "gaya gravitasi bumi yang menarik benda menuju pusat bumi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (gaya gravitasi bumi yang menarik benda menuju pusat bumi).</strong></p>
      <p><strong>Gaya gravitasi bumi</strong> menarik semua benda di sekitar permukaan bumi menuju pusat bumi. Itulah sebabnya bola yang dilempar ke atas tidak terus melayang ke angkasa, melainkan jatuh kembali ke tanah.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Setiap benda yang dilempar ke atas selalu kembali jatuh ke tanah karena tarikan gaya gravitasi bumi."
  },
  {
    id: "b3-s4",
    soal: "Perhatikan gambar dua magnet batang yang saling tarik-menarik berikut! Jika ujung kiri Magnet 1 adalah kutub Utara (U) dan ujung kanannya adalah kutub Selatan (S), maka kutub magnet pada huruf X dan Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-sas-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="180" rx="14" fill="#f8fafc"/>

      <text x="155" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">Magnet 1</text>
      <text x="445" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">Magnet 2</text>

      <!-- Magnet 1: U - S -->
      <rect x="65" y="64" width="90" height="52" rx="5" fill="#ef4444"/>
      <text x="110" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#ffffff">U</text>
      <rect x="155" y="64" width="90" height="52" rx="5" fill="#3b82f6"/>
      <text x="200" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#ffffff">S</text>

      <!-- Panah Saling Mendekat -->
      <line x1="258" y1="90" x2="290" y2="90" stroke="#16a34a" stroke-width="3" marker-end="url(#panah-sas-m)"/>
      <line x1="342" y1="90" x2="310" y2="90" stroke="#16a34a" stroke-width="3" marker-end="url(#panah-sas-m)"/>
      <text x="300" y="146" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">Saling tarik-menarik</text>

      <!-- Magnet 2: X - Y -->
      <rect x="355" y="64" width="90" height="52" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
      <text x="400" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">X</text>
      <rect x="445" y="64" width="90" height="52" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
      <text x="490" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">Y</text>
    </svg>`,
    gambarCaption: "Dua magnet batang yang saling tarik-menarik: kutub Selatan (S) pada Magnet 1 berhadapan dengan X (kutub Utara) pada Magnet 2, sehingga Y adalah kutub Selatan.",
    opsi: [
      "Selatan dan Utara",
      "Utara dan Selatan",
      "Utara dan Utara",
      "Selatan dan Selatan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (Utara dan Selatan).</strong></p>
      <p>Dua magnet akan saling <strong>tarik-menarik</strong> jika kutub yang berhadapan <strong>tidak senama</strong>:</p>
      <ul>
        <li>Karena ujung kanan Magnet 1 adalah kutub <strong>Selatan (S)</strong>, maka ujung X yang berhadapan dengannya pasti kutub <strong>Utara (U)</strong>.</li>
        <li>Karena setiap magnet memiliki dua kutub berbeda, maka ujung Y di sisi lainnya adalah kutub <strong>Selatan (S)</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika dua magnet tarik-menarik, kutub yang bertemu pasti BERLAWANAN (Selatan bertemu Utara)."
  },
  {
    id: "b3-s5",
    soal: "Saat ayah mengendarai sepeda motor melewati jalan yang berlubang, guncangan terasa lebih ringan dan penumpang tetap nyaman karena adanya per (suspensi) pada kendaraan. Jenis gaya yang dimanfaatkan pada bagian tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya magnet",
      "gaya gravitasi",
      "gaya pegas",
      "gaya otot"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (gaya pegas).</strong></p>
      <p>Per atau suspensi pada kendaraan bermotor terbuat dari bahan elastis yang mampu meredam guncangan saat mendapat tekanan lalu kembali ke bentuk semula. Gaya yang dihasilkan oleh per tersebut adalah <strong>gaya pegas</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Per (suspensi kendaraan), trampolin, kasur pegas, ketapel, dan pulpen klik semuanya memanfaatkan GAYA PEGAS."
  },
  {
    id: "b3-s6",
    soal: "Perhatikan gambar seorang anak yang sedang menendang bola yang semula tergeletak di atas rumput berikut! Pengaruh gaya terhadap benda yang ditunjukkan oleh peristiwa tersebut adalah ....",
    gambar: "img/ipas4-bab3-sas-tendang-bola.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi seorang anak menendang bola sepak yang semula diam di atas lapangan rumput hingga bola meluncur ke depan (tanpa teks keterangan pengaruh gaya).",
    opsi: [
      "membuat benda diam menjadi bergerak",
      "membuat benda bergerak menjadi diam",
      "mengubah bentuk benda menjadi pipih",
      "memperlambat laju benda yang sedang meluncur"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (membuat benda diam menjadi bergerak).</strong></p>
      <p>Keadaan awal bola adalah <strong>diam</strong> di atas rumput. Setelah dikenai gaya dorong dari tendangan kaki, bola meluncur (<strong>bergerak</strong>) ke depan.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Perhatikan keadaan awal dan akhir benda: diam → meluncur = gaya membuat benda diam menjadi bergerak."
  },
  {
    id: "b3-s7",
    soal: "Nita bersepeda menuju taman. Mula-mula ia mengayuh pedal sepeda agar melaju. Ketika melihat tikungan tajam di depan, ia menekan tuas rem agar laju sepedanya melambat. Dua jenis gaya utama yang bekerja secara berturut-turut pada kedua kegiatan tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "gaya pegas dan gaya gravitasi",
      "gaya magnet dan gaya gesek",
      "gaya gesek dan gaya pegas",
      "gaya otot dan gaya gesek"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (gaya otot dan gaya gesek).</strong></p>
      <ul>
        <li>Saat kaki mengayuh pedal sepeda, Nita menggunakan tenaga tubuhnya, yaitu <strong>gaya otot</strong>.</li>
        <li>Saat tuas rem ditekan, kampas rem bergesekan dengan roda sehingga menimbulkan <strong>gaya gesek</strong> yang memperlambat laju sepeda.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Berbagai jenis gaya sering bekerja bersama dalam satu aktivitas, seperti gaya otot (mengayuh) dan gaya gesek (mengerem) saat bersepeda."
  }
],
    },

    // =====================================================================
    // BAB 4
    // =====================================================================
    {
      id: "bab-4",
      nomor: 4,
      judul: "Sumber, Bentuk, dan Perubahan Energi",

      materi: [
  {
    judul: "Mengenal Energi dan Sumber-Sumbernya",
    gambar: "img/ipas4-bab4-sumber-energi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi berbagai sumber energi di sekitar kita: matahari, makanan, bahan bakar, listrik, angin, dan aliran air.",
    isi: `
      <p>Untuk berlari, belajar, menyalakan lampu, atau menggerakkan kendaraan, kita membutuhkan <strong>energi</strong>. Tanpa energi, tidak ada aktivitas yang dapat dilakukan.</p>
      <div class="formula-box"><strong>Energi</strong> adalah kemampuan untuk melakukan kerja atau usaha.</div>
      <p>Segala sesuatu di sekitar kita yang dapat menghasilkan energi disebut <strong>sumber energi</strong>. Berikut sumber energi yang paling sering kita manfaatkan:</p>
      <ul>
        <li><strong>Matahari:</strong> Sumber energi terbesar dan utama di bumi yang menghasilkan panas serta cahaya bagi tumbuhan, hewan, dan manusia.</li>
        <li><strong>Makanan:</strong> Sumber energi bagi manusia dan hewan agar dapat bergerak, tumbuh, dan beraktivitas.</li>
        <li><strong>Bahan Bakar (Minyak dan Gas):</strong> Seperti bensin, solar, dan gas elpiji yang digunakan untuk menggerakkan kendaraan serta memasak.</li>
        <li><strong>Listrik:</strong> Sumber energi praktis yang menyalakan lampu, televisi, kulkas, hingga komputer di rumah.</li>
        <li><strong>Angin dan Air:</strong> Udara yang bergerak (angin) dan air yang mengalir deras dapat memutar kincir atau turbin pembangkit listrik.</li>
      </ul>
    `,
    catatan: "Konsep kunci: Matahari adalah sumber energi terbesar di bumi karena memancarkan cahaya dan panas yang tidak pernah habis."
  },
  {
    judul: "Bentuk-Bentuk Energi di Sekitar Kita",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Energi hadir dalam berbagai bentuk yang berbeda-beda. Setiap bentuk energi memiliki ciri dan kegunaan masing-masing dalam kehidupan sehari-hari:</p>
      <table>
        <tr>
          <th>Bentuk Energi</th>
          <th>Penjelasan &amp; Contoh</th>
        </tr>
        <tr>
          <td><strong>Energi Panas (Kalor)</strong></td>
          <td>Energi yang membuat benda menjadi hangat atau panas. Contoh: panas matahari, api kompor, dan setrika yang menyala.</td>
        </tr>
        <tr>
          <td><strong>Energi Cahaya</strong></td>
          <td>Energi yang membuat kita dapat melihat benda di sekitar. Contoh: sinar matahari, lampu, dan api lilin.</td>
        </tr>
        <tr>
          <td><strong>Energi Gerak (Kinetik)</strong></td>
          <td>Energi yang dimiliki oleh benda yang sedang bergerak. Contoh: kipas angin berputar, anak berlari, dan aliran sungai.</td>
        </tr>
        <tr>
          <td><strong>Energi Potensial</strong></td>
          <td>Energi yang tersimpan pada benda karena posisi ketinggiannya atau kelenturannya. Contoh: buah di atas pohon dan karet ketapel yang ditarik.</td>
        </tr>
        <tr>
          <td><strong>Energi Kimia</strong></td>
          <td>Energi yang tersimpan di dalam bahan makanan, baterai, aki, dan bahan bakar (bensin, kayu bakar).</td>
        </tr>
        <tr>
          <td><strong>Energi Listrik</strong></td>
          <td>Energi yang berasal dari aliran muatan listrik pada kabel untuk mengoperasikan alat elektronik.</td>
        </tr>
        <tr>
          <td><strong>Energi Bunyi</strong></td>
          <td>Energi yang dihasilkan oleh benda yang bergetar sehingga dapat kita dengar. Contoh: suara gitar, lonceng, dan klakson.</td>
        </tr>
      </table>
    `,
    catatan: "Kata kunci pembeda: Baterai, makanan, dan bensin menyimpan energi KIMIA, bukan energi listrik atau gerak secara langsung."
  },
  {
    judul: "Energi Potensial dan Energi Kinetik",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 184" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b4-ubah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
        <marker id="panah-b4-gerak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="184" rx="12" fill="#f8fafc"/>

      <!-- Badge Kiri: Energi Potensial -->
      <rect x="16" y="12" width="166" height="38" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="99" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">Energi Potensial</text>
      <text x="99" y="42" text-anchor="middle" font-size="9.5" fill="#c2410c">Tersimpan di tempat tinggi</text>

      <!-- Panah Perubahan -->
      <line x1="186" y1="31" x2="212" y2="31" stroke="#475569" stroke-width="2" marker-end="url(#panah-b4-ubah)"/>

      <!-- Badge Kanan: Energi Kinetik -->
      <rect x="218" y="12" width="186" height="38" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="311" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Energi Kinetik</text>
      <text x="311" y="42" text-anchor="middle" font-size="9.5" fill="#15803d">Muncul saat benda bergerak</text>

      <!-- Lintasan / Bukit -->
      <path d="M 20 154 L 20 88 L 104 88 C 154 88 184 154 240 154 L 400 154 L 400 172 L 20 172 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>

      <!-- Garis Bantu -->
      <line x1="62" y1="50" x2="62" y2="59" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="3 2"/>
      <line x1="322" y1="50" x2="322" y2="122" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="3 2"/>

      <!-- Bola 1: Diam di atas -->
      <circle cx="62" cy="75" r="13" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <text x="62" y="106" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#475569">Diam di atas</text>

      <!-- Bola 2: Menggelinding turun -->
      <path d="M 110 78 Q 142 82 158 100" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#panah-b4-gerak)"/>
      <circle cx="176" cy="110" r="13" fill="#22c55e" stroke="#15803d" stroke-width="2"/>

      <!-- Bola 3: Melaju di lintasan datar -->
      <line x1="258" y1="141" x2="298" y2="141" stroke="#16a34a" stroke-width="2" marker-end="url(#panah-b4-gerak)"/>
      <circle cx="322" cy="141" r="13" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <line x1="342" y1="141" x2="384" y2="141" stroke="#16a34a" stroke-width="2" marker-end="url(#panah-b4-gerak)"/>
      <text x="322" y="167" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#475569">Melaju cepat</text>
    </svg>`,
    gambarCaption: "Skema perubahan energi potensial pada bola di atas bukit menjadi energi kinetik saat menggelinding turun.",
    isi: `
      <p>Banyak energi di sekitar kita awalnya tersimpan diam di dalam suatu benda sebelum akhirnya membuat benda bergerak. Inilah hubungan antara <strong>energi potensial</strong> dan <strong>energi kinetik</strong>:</p>
      <ul>
        <li><strong>Energi Potensial (Energi Tersimpan):</strong> Energi yang masih tersimpan di dalam benda dan siap digunakan. Contohnya:
          <ul>
            <li><em>Potensial gravitasi:</em> Buah kelapa di pohon tinggi atau air bendungan di tempat tinggi.</li>
            <li><em>Potensial pegas:</em> Karet ketapel atau busur panah yang sedang ditarik.</li>
            <li><em>Potensial kimia:</em> Energi yang tersimpan di dalam makanan, baterai, dan bensin.</li>
          </ul>
        </li>
        <li><strong>Energi Kinetik (Energi Gerak):</strong> Energi yang muncul ketika benda mulai bergerak. Misalnya buah kelapa yang jatuh ke tanah, anak panah yang melesat, atau bola yang menggelinding menuruni bukit.</li>
      </ul>
    `,
    catatan: "Tips cepat ingat: Potensial = 'Posisi / Tersimpan' (belum bergerak), Kinetik = 'Kencang / Bergerak' (sedang melaju)."
  },
  {
    judul: "Perubahan Bentuk Energi dalam Kehidupan Sehari-hari",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 218" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b4-flow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="218" rx="12" fill="#f8fafc"/>

      <!-- Baris 1 -->
      <rect x="14" y="16" width="116" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <text x="72" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">Energi Listrik</text>
      <line x1="134" y1="34" x2="158" y2="34" stroke="#475569" stroke-width="2" marker-end="url(#panah-b4-flow)"/>
      <rect x="164" y="16" width="116" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="222" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">Energi Panas</text>
      <rect x="290" y="16" width="116" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="348" y="38" text-anchor="middle" font-size="10.5" fill="#334155">Setrika, Oven</text>

      <!-- Baris 2 -->
      <rect x="14" y="66" width="116" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <text x="72" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">Energi Listrik</text>
      <line x1="134" y1="84" x2="158" y2="84" stroke="#475569" stroke-width="2" marker-end="url(#panah-b4-flow)"/>
      <rect x="164" y="66" width="116" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="222" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Energi Gerak</text>
      <rect x="290" y="66" width="116" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="348" y="88" text-anchor="middle" font-size="10.5" fill="#334155">Kipas, Blender</text>

      <!-- Baris 3 -->
      <rect x="14" y="116" width="116" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="72" y="138" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">Energi Kimia</text>
      <line x1="134" y1="134" x2="158" y2="134" stroke="#475569" stroke-width="2" marker-end="url(#panah-b4-flow)"/>
      <rect x="164" y="116" width="116" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="222" y="138" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Energi Gerak</text>
      <rect x="290" y="116" width="116" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="348" y="138" text-anchor="middle" font-size="10.5" fill="#334155">Tubuh, Mobil</text>

      <!-- Baris 4 -->
      <rect x="14" y="166" width="116" height="36" rx="8" fill="#fef08a" stroke="#eab308" stroke-width="1.5"/>
      <text x="72" y="188" text-anchor="middle" font-size="11" font-weight="bold" fill="#854d0e">Energi Cahaya</text>
      <line x1="134" y1="184" x2="158" y2="184" stroke="#475569" stroke-width="2" marker-end="url(#panah-b4-flow)"/>
      <rect x="164" y="166" width="116" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="222" y="188" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">Energi Kimia</text>
      <rect x="290" y="166" width="116" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="348" y="188" text-anchor="middle" font-size="10.5" fill="#334155">Fotosintesis</text>
    </svg>`,
    gambarCaption: "Skema beberapa contoh perubahan bentuk energi yang paling sering ditemui dalam kehidupan sehari-hari.",
    isi: `
      <p>Energi memiliki sifat istimewa: energi <strong>tidak dapat diciptakan dan tidak dapat dimusnahkan</strong>, tetapi dapat <strong>berubah bentuk</strong> dari satu bentuk ke bentuk lainnya.</p>
      <div class="formula-box">Energi Awal (Sumber) → Alat / Proses → Energi Baru yang Dimanfaatkan</div>
      <table>
        <tr>
          <th>Alat / Peristiwa</th>
          <th>Perubahan Bentuk Energi</th>
        </tr>
        <tr>
          <td><strong>Setrika, Penanak Nasi, Kompor Listrik</strong></td>
          <td>Energi listrik → Energi panas</td>
        </tr>
        <tr>
          <td><strong>Lampu Listrik</strong></td>
          <td>Energi listrik → Energi cahaya (dan sedikit panas)</td>
        </tr>
        <tr>
          <td><strong>Kipas Angin, Blender, Mesin Cuci</strong></td>
          <td>Energi listrik → Energi gerak</td>
        </tr>
        <tr>
          <td><strong>Radio, Pengeras Suara, Bel Listrik</strong></td>
          <td>Energi listrik → Energi bunyi</td>
        </tr>
        <tr>
          <td><strong>Televisi dan Ponsel</strong></td>
          <td>Energi listrik → Energi cahaya dan bunyi</td>
        </tr>
        <tr>
          <td><strong>Senter Baterai</strong></td>
          <td>Energi kimia → Energi listrik → Energi cahaya</td>
        </tr>
        <tr>
          <td><strong>Panel Surya (Sel Surya)</strong></td>
          <td>Energi cahaya matahari → Energi listrik</td>
        </tr>
        <tr>
          <td><strong>Sepeda Motor / Mobil Bensin</strong></td>
          <td>Energi kimia (bahan bakar) → Energi gerak</td>
        </tr>
      </table>
    `,
    catatan: "Jebakan umum: Pada senter yang memakai baterai, energi AWALNYA adalah energi KIMIA (dari baterai), lalu berubah menjadi listrik dan cahaya."
  },
  {
    judul: "Pemanfaatan Energi Secara Bijak dan Hemat",
    gambar: "img/ipas4-bab4-hemat-energi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perilaku hemat energi di rumah dan sekolah: mematikan lampu siang hari, mencabut steker, dan menggunakan sepeda untuk jarak dekat.",
    isi: `
      <p>Sebagian besar listrik dan bahan bakar kendaraan saat ini masih berasal dari <strong>bahan bakar fosil</strong> (minyak bumi, gas alam, dan batu bara) yang jumlahnya terbatas dan dapat habis jika dipakai secara boros. Selain itu, asap pembakarannya dapat mencemari udara.</p>
      <p>Oleh karena itu, manusia mulai beralih menggunakan <strong>energi terbarukan</strong> yang ramah lingkungan—seperti panel surya, kincir angin, tenaga air, serta kendaraan listrik—sekaligus menerapkan kebiasaan <strong>hemat energi</strong> setiap hari:</p>
      <ul>
        <li><strong>Matikan lampu dan alat elektronik</strong> (TV, kipas angin, AC) jika ruangan sedang tidak digunakan.</li>
        <li><strong>Manfaatkan cahaya matahari</strong> dengan membuka jendela dan tirai pada siang hari agar tidak perlu menyalakan lampu.</li>
        <li><strong>Cabut kabel pengisi daya (<em>charger</em>)</strong> dari stopkontak setelah baterai gawai penuh.</li>
        <li><strong>Gunakan air secukupnya</strong> dan segera tutup keran setelah selesai mencuci tangan atau mandi (pompa air memakai listrik).</li>
        <li><strong>Berjalan kaki atau bersepeda</strong> untuk bepergian ke tempat yang dekat guna menghemat bahan bakar minyak.</li>
      </ul>
    `,
    catatan: "Menghemat energi berarti memakai energi sesuai kebutuhan—tidak membiarkan alat elektronik menyala tanpa dimanfaatkan."
  }
],
      latihan: [
  {
    id: "b4-l1",
    soal: "Setiap pagi, Pak Tani menjemur gabah di halaman dan tumbuhan hijau di kebun mulai melakukan fotosintesis. Sumber energi terbesar dan utama di bumi yang memancarkan panas serta cahaya untuk kedua kegiatan tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "listrik",
      "matahari",
      "bahan bakar minyak",
      "angin"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (matahari).</strong></p>
      <p><strong>Matahari</strong> adalah sumber energi terbesar dan utama di bumi yang memancarkan energi panas dan energi cahaya yang tidak pernah habis. Panas matahari dimanfaatkan untuk mengeringkan gabah dan pakaian, sedangkan cahayanya diperlukan tumbuhan untuk fotosintesis.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Matahari merupakan sumber energi terbesar di bumi yang menghasilkan energi panas sekaligus energi cahaya."
  },
  {
    id: "b4-l2",
    soal: "Sebelum berangkat ke sekolah dan mengikuti pelajaran olahraga, Rina selalu sarapan pagi terlebih dahulu agar tubuhnya bertenaga saat berlari. Sumber energi utama bagi manusia dan hewan untuk bergerak serta beraktivitas adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "makanan",
      "listrik",
      "batu bara",
      "angin"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (makanan).</strong></p>
      <p><strong>Makanan</strong> merupakan sumber energi bagi manusia dan hewan. Energi kimia yang tersimpan di dalam makanan diolah oleh tubuh agar kita dapat bergerak, tumbuh, belajar, dan beraktivitas sehari-hari.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Manusia dan hewan memperoleh energi untuk beraktivitas dari makanan yang dikonsumsi."
  },
  {
    id: "b4-l3",
    soal: "Baterai pada jam dinding, bensin di dalam tangki sepeda motor, dan nasi yang kita makan semuanya menyimpan bentuk energi yang sama sebelum digunakan. Bentuk energi yang tersimpan di dalam ketiga benda tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi listrik",
      "energi bunyi",
      "energi kimia",
      "energi cahaya"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (energi kimia).</strong></p>
      <p><strong>Energi kimia</strong> adalah energi yang tersimpan di dalam bahan makanan, baterai, aki, serta bahan bakar (seperti bensin, solar, dan kayu bakar).</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Baterai, makanan, aki, dan bensin semuanya menyimpan energi KIMIA, bukan energi listrik atau gerak secara langsung."
  },
  {
    id: "b4-l4",
    soal: "Saat jam istirahat tiba, bel sekolah berbunyi nyaring hingga terdengar sampai ke dalam kelas. Begitu pula saat senar gitar dipetik, suara merdu langsung terdengar di telinga kita. Energi yang dihasilkan oleh benda yang bergetar tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi panas",
      "energi cahaya",
      "energi potensial",
      "energi bunyi"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (energi bunyi).</strong></p>
      <p><strong>Energi bunyi</strong> adalah energi yang dihasilkan oleh benda yang bergetar sehingga dapat didengar oleh telinga kita, seperti suara bel sekolah, senar gitar yang dipetik, dan klakson kendaraan.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Benda yang bergetar dan menghasilkan suara = sumber ENERGI BUNYI."
  },
  {
    id: "b4-l5",
    soal: "Perhatikan skema bola yang semula diam di puncak bukit (posisi P), lalu menggelinding melaju cepat di lintasan bawah (posisi Q) berikut! Bentuk energi yang dimiliki bola pada posisi P dan posisi Q secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b4-l5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="230" rx="14" fill="#f8fafc"/>

      <!-- Lintasan Bukit -->
      <path d="M 30 190 L 30 104 L 150 104 C 220 104 260 190 340 190 L 570 190 L 570 212 L 30 212 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/>

      <!-- Badge P -->
      <rect x="44" y="22" width="92" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="90" y="45" text-anchor="middle" font-size="14" font-weight="bold" fill="#9a3412">Posisi P</text>
      <line x1="90" y1="58" x2="90" y2="70" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 3"/>

      <!-- Bola P: Diam di atas -->
      <circle cx="90" cy="87" r="16" fill="#f97316" stroke="#c2410c" stroke-width="2.2"/>
      <text x="90" y="126" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">Diam di atas</text>

      <!-- Bola di tengah: Menggelinding -->
      <path d="M 164 92 Q 204 98 228 122" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#panah-b4-l5)"/>
      <circle cx="252" cy="136" r="16" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>

      <!-- Badge Q -->
      <rect x="414" y="22" width="92" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="460" y="45" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">Posisi Q</text>
      <line x1="460" y1="58" x2="460" y2="152" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 3"/>

      <!-- Bola Q: Melaju cepat -->
      <line x1="366" y1="173" x2="424" y2="173" stroke="#16a34a" stroke-width="2.4" marker-end="url(#panah-b4-l5)"/>
      <circle cx="460" cy="173" r="16" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>
      <line x1="486" y1="173" x2="544" y2="173" stroke="#16a34a" stroke-width="2.4" marker-end="url(#panah-b4-l5)"/>
      <text x="460" y="206" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">Melaju cepat</text>
    </svg>`,
    gambarCaption: "Skema perubahan energi pada bola di lintasan bukit: Posisi P (diam di tempat tinggi) memiliki energi potensial, sedangkan Posisi Q (melaju cepat) memiliki energi kinetik.",
    opsi: [
      "energi kinetik dan energi potensial",
      "energi potensial dan energi kinetik",
      "energi kimia dan energi panas",
      "energi listrik dan energi gerak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (energi potensial dan energi kinetik).</strong></p>
      <ul>
        <li><strong>Posisi P:</strong> bola masih diam dan tersimpan di tempat tinggi, sehingga memiliki <strong>energi potensial</strong> (potensial gravitasi).</li>
        <li><strong>Posisi Q:</strong> bola sudah menggelinding dan melaju cepat, sehingga energinya berubah menjadi <strong>energi kinetik</strong> (energi gerak).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat bedanya: Potensial = 'Posisi / Tersimpan' (belum bergerak), Kinetik = 'Kencang / Bergerak' (sedang melaju)."
  },
  {
    id: "b4-l6",
    soal: "Buah kelapa yang masih menggantung di atas pohon tinggi dan karet ketapel yang sedang ditarik ke belakang sama-sama memiliki energi yang tersimpan dan siap digunakan. Bentuk energi tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi potensial",
      "energi kinetik",
      "energi bunyi",
      "energi cahaya"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (energi potensial).</strong></p>
      <p><strong>Energi potensial</strong> adalah energi yang masih tersimpan di dalam suatu benda karena posisi ketinggiannya (buah kelapa di pohon → potensial gravitasi) atau kelenturannya (karet ketapel ditarik → potensial pegas).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Benda di tempat tinggi atau benda elastis yang ditarik menyimpan ENERGI POTENSIAL."
  },
  {
    id: "b4-l7",
    soal: "Perhatikan skema perubahan bentuk energi pada peralatan listrik rumah tangga berikut! Bentuk energi yang tepat untuk mengisi kotak X dan kotak Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b4-l7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="180" rx="14" fill="#f8fafc"/>

      <!-- Baris 1 -->
      <rect x="24" y="26" width="160" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="104" y="57" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e40af">Energi Listrik</text>
      <line x1="190" y1="52" x2="232" y2="52" stroke="#475569" stroke-width="2.4" marker-end="url(#panah-b4-l7)"/>
      <rect x="240" y="26" width="150" height="52" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="315" y="57" text-anchor="middle" font-size="15" font-weight="bold" fill="#991b1b">X</text>
      <rect x="410" y="26" width="166" height="52" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="493" y="57" text-anchor="middle" font-size="12.5" fill="#334155">Setrika, Penanak Nasi</text>

      <!-- Baris 2 -->
      <rect x="24" y="102" width="160" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="104" y="133" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e40af">Energi Listrik</text>
      <line x1="190" y1="128" x2="232" y2="128" stroke="#475569" stroke-width="2.4" marker-end="url(#panah-b4-l7)"/>
      <rect x="240" y="102" width="150" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="315" y="133" text-anchor="middle" font-size="15" font-weight="bold" fill="#166534">Y</text>
      <rect x="410" y="102" width="166" height="52" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="493" y="133" text-anchor="middle" font-size="12.5" fill="#334155">Kipas Angin, Blender</text>
    </svg>`,
    gambarCaption: "Skema perubahan energi listrik pada alat rumah tangga: X adalah energi panas (setrika, penanak nasi) dan Y adalah energi gerak (kipas angin, blender).",
    opsi: [
      "energi bunyi dan energi cahaya",
      "energi gerak dan energi panas",
      "energi panas dan energi gerak",
      "energi kimia dan energi cahaya"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (energi panas dan energi gerak).</strong></p>
      <ul>
        <li><strong>X (Energi panas):</strong> setrika, penanak nasi, dan oven mengubah energi listrik menjadi energi panas.</li>
        <li><strong>Y (Energi gerak):</strong> kipas angin, blender, dan mesin cuci mengubah energi listrik menjadi energi gerak.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Setrika & penanak nasi: listrik → panas; Kipas angin & blender: listrik → gerak."
  },
  {
    id: "b4-l8",
    soal: "Saat terjadi pemadaman listrik di malam hari, ayah menyalakan senter yang menggunakan dua buah baterai agar ruangan menjadi terang. Urutan perubahan bentuk energi yang terjadi pada senter tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi cahaya → energi listrik → energi kimia",
      "energi listrik → energi gerak → energi cahaya",
      "energi panas → energi kimia → energi cahaya",
      "energi kimia → energi listrik → energi cahaya"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (energi kimia → energi listrik → energi cahaya).</strong></p>
      <p>Baterai di dalam senter menyimpan <strong>energi kimia</strong>. Ketika tombol senter dinyalakan, energi kimia berubah menjadi <strong>energi listrik</strong> yang mengalir ke lampu senter sehingga menghasilkan <strong>energi cahaya</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Waspada jebakan! Pada alat yang memakai baterai (seperti senter), energi AWALNYA selalu energi KIMIA."
  },
  {
    id: "b4-l9",
    soal: "Di atap beberapa rumah dan lampu jalan modern kini terpasang panel surya (sel surya) untuk menyalakan lampu di malam hari secara ramah lingkungan. Perubahan bentuk energi yang terjadi pada panel surya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi listrik → energi cahaya",
      "energi cahaya matahari → energi listrik",
      "energi gerak → energi panas",
      "energi kimia → energi gerak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (energi cahaya matahari → energi listrik).</strong></p>
      <p><strong>Panel surya (sel surya)</strong> bekerja dengan menangkap <strong>energi cahaya matahari</strong> lalu mengubahnya secara langsung menjadi <strong>energi listrik</strong> yang ramah lingkungan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Panel surya (sel surya) mengubah energi cahaya matahari menjadi energi listrik."
  },
  {
    id: "b4-l10",
    soal: "Saat menonton siaran berita di televisi ruang keluarga, kita dapat melihat gambar yang terang di layar sekaligus mendengar suara penyiarnya. Perubahan bentuk energi yang terjadi pada televisi adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi listrik → energi cahaya dan energi bunyi",
      "energi listrik → energi gerak dan energi panas",
      "energi kimia → energi cahaya dan energi gerak",
      "energi bunyi → energi listrik dan energi cahaya"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (energi listrik → energi cahaya dan energi bunyi).</strong></p>
      <p>Televisi dan ponsel memanfaatkan <strong>energi listrik</strong> untuk menghasilkan <strong>energi cahaya</strong> (gambar pada layar) sekaligus <strong>energi bunyi</strong> (suara dari pengeras suara).</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Televisi mengubah energi listrik menjadi energi cahaya dan energi bunyi secara bersamaan."
  },
  {
    id: "b4-l11",
    soal: "Perhatikan gambar suasana sebuah ruangan pada siang hari yang cerah berikut! Tindakan hemat energi yang paling tepat dilakukan oleh penghuni rumah sesuai kondisi gambar adalah ....",
    gambar: "img/ipas4-bab4-soal-hemat-listrik.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi ruang tamu pada siang hari yang cerah dengan matahari bersinar dari luar jendela, namun tirai masih tertutup, lampu ruangan dan televisi menyala padahal tidak ada orang yang menonton (tanpa teks keterangan).",
    opsi: [
      "menyalakan kipas angin agar suhu ruangan menjadi lebih sejuk",
      "menutup jendela rapat-rapat agar cahaya matahari tidak masuk",
      "membuka tirai jendela serta mematikan lampu dan televisi yang tidak digunakan",
      "membiarkan televisi tetap menyala agar ruangan tidak terasa sepi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (membuka tirai jendela serta mematikan lampu dan televisi yang tidak digunakan).</strong></p>
      <p>Perilaku <strong>hemat energi</strong> pada siang hari dapat dilakukan dengan memanfaatkan cahaya matahari alami (membuka jendela dan tirai) serta mematikan lampu dan alat elektronik (seperti TV) yang tidak sedang digunakan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hemat energi berarti memakai energi sesuai kebutuhan—matikan lampu/TV saat tidak dipakai dan manfaatkan cahaya matahari siang hari."
  },
  {
    id: "b4-l12",
    soal: "Jarak rumah Dito ke sekolah hanya sekitar 400 meter. Untuk membantu menghemat bahan bakar minyak sekaligus mengurangi polusi udara, kebiasaan bijak yang sebaiknya dilakukan Dito saat berangkat sekolah adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "meminta diantar menggunakan mobil pribadi setiap hari",
      "menggunakan sepeda motor dengan kecepatan tinggi",
      "membiarkan kabel charger ponsel tetap menancap di stopkontak",
      "berjalan kaki atau mengendarai sepeda ke sekolah"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (berjalan kaki atau mengendarai sepeda ke sekolah).</strong></p>
      <p>Berjalan kaki atau bersepeda untuk bepergian jarak dekat tidak membutuhkan bahan bakar minyak (fosil) dan tidak menghasilkan asap knalpot, sehingga sangat efektif menghemat energi dan menjaga kebersihan udara.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Untuk jarak dekat, berjalan kaki atau bersepeda adalah pilihan paling hemat bahan bakar dan ramah lingkungan."
  }
],
      sas: [
  {
    id: "b4-s1",
    soal: "Di beberapa wilayah pegunungan dan pesisir pantai di Indonesia, pemerintah membangun turbin dan kincir besar untuk menghasilkan listrik tanpa menggunakan bahan bakar minyak. Sumber energi alam yang dimanfaatkan untuk memutar turbin dan kincir tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "batu bara dan gas elpiji",
      "makanan dan baterai",
      "aliran air dan angin",
      "minyak bumi dan solar"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (aliran air dan angin).</strong></p>
      <p>Udara yang bergerak (<strong>angin</strong>) dan <strong>air</strong> yang mengalir deras memiliki energi gerak yang mampu memutar kincir atau turbin pembangkit listrik secara ramah lingkungan tanpa menghasilkan asap polusi.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Angin dan aliran air merupakan sumber energi alami yang dapat memutar kincir atau turbin pembangkit listrik."
  },
  {
    id: "b4-s2",
    soal: "Saat mengikuti kegiatan berkemah di malam hari yang dingin dan gelap, regu pramuka menyalakan api unggun. Kehadiran api unggun membuat tubuh para peserta terasa hangat sekaligus menerangi tenda di sekitarnya. Dua bentuk energi yang dihasilkan secara langsung oleh api unggun adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "energi panas dan energi cahaya",
      "energi listrik dan energi bunyi",
      "energi gerak dan energi potensial",
      "energi kimia dan energi listrik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (energi panas dan energi cahaya).</strong></p>
      <ul>
        <li><strong>Energi panas (kalor):</strong> membuat tubuh dan udara di sekitar api unggun terasa hangat.</li>
        <li><strong>Energi cahaya:</strong> menerangi area tenda yang gelap agar benda di sekitar dapat terlihat.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Membuat hangat = energi PANAS; menerangi tempat gelap = energi CAHAYA."
  },
  {
    id: "b4-s3",
    soal: "Perhatikan gambar kegiatan memanah berikut! Perubahan bentuk energi yang terjadi saat tali busur yang semula ditarik (Gambar 1) kemudian dilepaskan sehingga anak panah melesat ke depan (Gambar 2) adalah ....",
    gambar: "img/ipas4-bab4-sas-panah.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi dua tahap memanah tanpa teks keterangan energi: Gambar (1) seorang pemanah menarik tali busur ke belakang hingga melengkung, dan Gambar (2) tali busur dilepaskan sehingga anak panah melesat cepat ke depan.",
    opsi: [
      "energi kinetik menjadi energi potensial gravitasi",
      "energi kimia menjadi energi panas",
      "energi listrik menjadi energi gerak",
      "energi potensial pegas menjadi energi kinetik"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (energi potensial pegas menjadi energi kinetik).</strong></p>
      <ul>
        <li>Pada <strong>Gambar (1)</strong>, tali busur yang ditarik menyimpan <strong>energi potensial pegas</strong> karena sifat kelenturannya.</li>
        <li>Pada <strong>Gambar (2)</strong>, saat tali dilepaskan, energi yang tersimpan berubah menjadi <strong>energi kinetik (energi gerak)</strong> yang membuat anak panah melesat cepat.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Energi yang tersimpan pada benda elastis yang ditarik (energi potensial pegas) berubah menjadi energi kinetik saat benda mulai melesat."
  },
  {
    id: "b4-s4",
    soal: "Perhatikan bagan perubahan bentuk energi pada beberapa peristiwa dan alat berikut! Bentuk energi yang tepat untuk mengisi kotak X dan kotak Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b4-s4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="180" rx="14" fill="#f8fafc"/>

      <!-- Baris 1 -->
      <rect x="24" y="26" width="160" height="52" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="104" y="57" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#9a3412">Energi Kimia</text>
      <line x1="190" y1="52" x2="232" y2="52" stroke="#475569" stroke-width="2.4" marker-end="url(#panah-b4-s4)"/>
      <rect x="240" y="26" width="150" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="315" y="57" text-anchor="middle" font-size="15" font-weight="bold" fill="#166534">X</text>
      <rect x="410" y="26" width="166" height="52" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="493" y="57" text-anchor="middle" font-size="12.5" fill="#334155">Mobil Bensin, Tubuh</text>

      <!-- Baris 2 -->
      <rect x="24" y="102" width="160" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="104" y="133" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e40af">Energi Listrik</text>
      <line x1="190" y1="128" x2="232" y2="128" stroke="#475569" stroke-width="2.4" marker-end="url(#panah-b4-s4)"/>
      <rect x="240" y="102" width="150" height="52" rx="10" fill="#fef08a" stroke="#eab308" stroke-width="1.8"/>
      <text x="315" y="133" text-anchor="middle" font-size="15" font-weight="bold" fill="#854d0e">Y</text>
      <rect x="410" y="102" width="166" height="52" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="493" y="133" text-anchor="middle" font-size="12.5" fill="#334155">Radio, Bel Listrik</text>
    </svg>`,
    gambarCaption: "Skema perubahan bentuk energi: X adalah energi gerak (pada mobil bensin dan tubuh manusia) dan Y adalah energi bunyi (pada radio dan bel listrik).",
    opsi: [
      "energi panas dan energi cahaya",
      "energi gerak dan energi bunyi",
      "energi cahaya dan energi panas",
      "energi bunyi dan energi gerak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (energi gerak dan energi bunyi).</strong></p>
      <ul>
        <li><strong>X (Energi gerak):</strong> bensin pada mobil dan makanan dalam tubuh menyimpan energi kimia yang diubah menjadi energi gerak untuk melaju atau beraktivitas.</li>
        <li><strong>Y (Energi bunyi):</strong> radio, pengeras suara, dan bel listrik mengubah energi listrik menjadi energi bunyi.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Cocokkan dengan manfaat utama alatnya: mobil/tubuh untuk bergerak (gerak), radio/bel untuk mengeluarkan suara (bunyi)."
  },
  {
    id: "b4-s5",
    soal: "Sebagian besar listrik dan bahan bakar saat ini masih berasal dari bahan bakar fosil seperti minyak bumi dan batu bara yang jumlahnya terbatas. Tindakan sehari-hari di rumah yang tepat untuk menghemat energi listrik adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "mencabut kabel pengisi daya (charger) dari stopkontak setelah baterai gawai penuh",
      "membiarkan keran air terus mengalir saat menyikat gigi agar pompa air terus menyala",
      "menyalakan lampu kamar tidur sepanjang hari meskipun sinar matahari cerah",
      "membiarkan kipas angin tetap berputar kencang di ruangan yang kosong"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (mencabut kabel pengisi daya (charger) dari stopkontak setelah baterai gawai penuh).</strong></p>
      <p>Mencabut <em>charger</em> yang sudah penuh mencegah aliran listrik terbuang percuma. Sebaliknya, membiarkan keran air mengalir terus (membuat pompa listrik terus bekerja), menyalakan lampu di siang hari, dan membiarkan kipas menyala di ruang kosong merupakan perilaku boros energi.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menghemat air juga berarti menghemat listrik, karena pompa air di rumah menggunakan energi listrik untuk mengalirkan air."
  }
],
    },

    // =====================================================================
    // BAB 5 (Hapus dari garis atas BAB 5 sampai kurung '},' jika hanya 4 bab)
    // =====================================================================
    {
      id: "bab-5",
      nomor: 5,
      judul: "Peta dan Letak Wilayah Tempat Tinggalku",

      materi: [
  {
    judul: "Mengenal Peta dan Komponen Utamanya",
    gambar: "img/ipas4-bab5-komponen-peta.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi peta wilayah yang dilengkapi label komponen utama peta: judul, arah mata angin, skala, simbol, legenda, garis tepi, dan inset.",
    isi: `
      <p>Saat ingin mengetahui letak suatu kota, sungai, atau jalan di wilayah yang luas, kita dapat menggunakan <strong>peta</strong>.</p>
      <div class="formula-box"><strong>Peta</strong> adalah gambaran sebagian atau seluruh permukaan bumi pada bidang datar yang diperkecil menggunakan skala tertentu.</div>
      <p>Agar mudah dibaca dan dipahami, peta yang lengkap memiliki beberapa <strong>komponen utama</strong>:</p>
      <ul>
        <li><strong>Judul Peta:</strong> Menunjukkan isi atau wilayah yang digambarkan (misalnya <em>Peta Provinsi Jawa Barat</em>).</li>
        <li><strong>Arah Mata Angin (Orientasi):</strong> Penunjuk arah pada peta agar pembaca tahu arah utara, selatan, timur, dan barat.</li>
        <li><strong>Skala Peta:</strong> Perbandingan jarak pada peta dengan jarak sebenarnya di permukaan bumi.</li>
        <li><strong>Simbol Peta:</strong> Tanda atau gambar kecil yang mewakili kenampakan alam dan buatan (seperti gunung, sungai, jalan, atau kota).</li>
        <li><strong>Legenda:</strong> Kotak keterangan yang menjelaskan arti dari setiap simbol dan warna yang digunakan pada peta.</li>
        <li><strong>Garis Tepi dan Inset:</strong> Garis tepi membatasi gambar peta agar rapi, sedangkan <em>inset</em> adalah peta kecil tambahan untuk menunjukkan letak wilayah tersebut di wilayah yang lebih luas.</li>
      </ul>
    `,
    catatan: "Tips cepat ingat: SIMBOL adalah tandanya di dalam peta, sedangkan LEGENDA adalah daftar penjelas arti simbol-simbol tersebut."
  },
  {
    judul: "Arah Mata Angin untuk Orientasi Peta",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 218" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="218" rx="12" fill="#f8fafc"/>

      <!-- Lingkaran Kompas -->
      <circle cx="210" cy="110" r="62" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="210" cy="110" r="44" fill="none" stroke="#e2e8f0" stroke-width="1"/>

      <!-- Arah Antara (4 arah sekunder) -->
      <polygon points="210,110 210,98 242,78 222,110" fill="#94a3b8"/>
      <polygon points="210,110 222,110 242,142 210,122" fill="#94a3b8"/>
      <polygon points="210,110 210,122 178,142 198,110" fill="#94a3b8"/>
      <polygon points="210,110 198,110 178,78 210,98" fill="#94a3b8"/>

      <!-- Arah Utama (4 arah primer) -->
      <polygon points="210,110 201,100 210,50 219,100" fill="#ef4444" stroke="#b91c1c" stroke-width="1"/>
      <polygon points="210,110 201,120 210,170 219,120" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/>
      <polygon points="210,110 220,101 270,110 220,119" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/>
      <polygon points="210,110 200,101 150,110 200,119" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/>

      <!-- Titik Tengah -->
      <circle cx="210" cy="110" r="6" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>

      <!-- Label Arah Utama -->
      <text x="210" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">UTARA (U)</text>
      <text x="210" y="196" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">SELATAN (S)</text>
      <text x="282" y="114" text-anchor="start" font-size="12" font-weight="bold" fill="#1e40af">TIMUR (T)</text>
      <text x="138" y="114" text-anchor="end" font-size="12" font-weight="bold" fill="#1e40af">BARAT (B)</text>

      <!-- Label Arah Antara -->
      <text x="252" y="72" text-anchor="start" font-size="10" font-weight="bold" fill="#475569">Timur Laut (TL)</text>
      <text x="252" y="154" text-anchor="start" font-size="10" font-weight="bold" fill="#475569">Tenggara (TG)</text>
      <text x="168" y="154" text-anchor="end" font-size="10" font-weight="bold" fill="#475569">Barat Daya (BD)</text>
      <text x="168" y="72" text-anchor="end" font-size="10" font-weight="bold" fill="#475569">Barat Laut (BL)</text>
    </svg>`,
    gambarCaption: "Diagram kompas delapan arah mata angin: empat arah utama (Utara, Timur, Selatan, Barat) dan empat arah antara.",
    isi: `
      <p>Untuk menentukan posisi suatu tempat di peta maupun di lapangan, kita menggunakan <strong>arah mata angin</strong>. Alat yang digunakan untuk menunjuk arah mata angin disebut <strong>kompas</strong>.</p>
      <ul>
        <li><strong>Empat Arah Utama:</strong> <strong>Utara (U)</strong>, <strong>Timur (T)</strong>, <strong>Selatan (S)</strong>, dan <strong>Barat (B)</strong>.</li>
        <li><strong>Empat Arah Antara:</strong>
          <ul>
            <li><strong>Timur Laut (TL):</strong> Di antara Utara dan Timur.</li>
            <li><strong>Tenggara (TG):</strong> Di antara Timur dan Selatan.</li>
            <li><strong>Barat Daya (BD):</strong> Di antara Selatan dan Barat.</li>
            <li><strong>Barat Laut (BL):</strong> Di antara Barat dan Utara.</li>
          </ul>
        </li>
      </ul>
      <p>Pada umumnya, bagian <strong>atas peta selalu menunjukkan arah Utara</strong>. Di luar ruangan tanpa kompas, kita bisa menentukan arah dari posisi matahari: matahari selalu terbit di sebelah <strong>Timur</strong> dan terbenam di sebelah <strong>Barat</strong>.</p>
    `,
    catatan: "Trik cepat: Jika kamu menghadap ke Utara, maka kananmu adalah Timur, kirimu adalah Barat, dan belakangmu adalah Selatan."
  },
  {
    judul: "Membaca Simbol, Warna, dan Skala Sederhana",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 198" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="198" rx="12" fill="#f8fafc"/>

      <!-- Panel Kiri: Simbol -->
      <rect x="14" y="14" width="190" height="170" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="14" y="14" width="190" height="28" rx="10" fill="#e0f2fe"/>
      <text x="109" y="33" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#075985">Contoh Simbol Peta</text>

      <!-- Gunung -->
      <polygon points="36,72 45,55 54,72" fill="#dc2626"/>
      <text x="68" y="68" font-size="10.5" fill="#334155">Gunung Berapi</text>

      <!-- Ibu Kota -->
      <rect x="38" y="88" width="14" height="14" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="45" cy="95" r="3" fill="#dc2626"/>
      <text x="68" y="99" font-size="10.5" fill="#334155">Ibu Kota Provinsi</text>

      <!-- Sungai -->
      <path d="M 30 128 Q 38 120 45 128 T 60 128" fill="none" stroke="#0284c7" stroke-width="2.5"/>
      <text x="68" y="131" font-size="10.5" fill="#334155">Aliran Sungai</text>

      <!-- Batas Wilayah -->
      <line x1="30" y1="158" x2="60" y2="158" stroke="#475569" stroke-width="2.2" stroke-dasharray="6 3 2 3"/>
      <text x="68" y="162" font-size="10.5" fill="#334155">Batas Wilayah</text>

      <!-- Panel Kanan: Warna -->
      <rect x="216" y="14" width="190" height="170" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="216" y="14" width="190" height="28" rx="10" fill="#dcfce7"/>
      <text x="311" y="33" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">Arti Warna pada Peta</text>

      <!-- Hijau -->
      <rect x="230" y="54" width="24" height="18" rx="4" fill="#4ade80" stroke="#16a34a" stroke-width="1"/>
      <text x="262" y="67" font-size="10.5" fill="#334155">Hijau: Dataran rendah</text>

      <!-- Kuning -->
      <rect x="230" y="86" width="24" height="18" rx="4" fill="#facc15" stroke="#ca8a04" stroke-width="1"/>
      <text x="262" y="99" font-size="10.5" fill="#334155">Kuning: Dataran tinggi</text>

      <!-- Cokelat -->
      <rect x="230" y="118" width="24" height="18" rx="4" fill="#92400e" stroke="#78350f" stroke-width="1"/>
      <text x="262" y="131" font-size="10.5" fill="#334155">Cokelat: Pegunungan</text>

      <!-- Biru -->
      <rect x="230" y="150" width="24" height="18" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
      <text x="262" y="163" font-size="10.5" fill="#334155">Biru: Perairan / Laut</text>
    </svg>`,
    gambarCaption: "Contoh simbol dasar dan kode warna yang umum digunakan untuk membaca kondisi wilayah pada peta.",
    isi: `
      <p>Peta menggunakan <strong>simbol</strong> dan <strong>warna</strong> agar informasi yang banyak dapat ditampilkan secara ringkas dan jelas:</p>
      <ul>
        <li><strong>Simbol Titik:</strong> Mewakili lokasi tertentu, seperti segitiga untuk gunung, kotak bertitik untuk ibu kota, atau gambar pesawat untuk bandara.</li>
        <li><strong>Simbol Garis:</strong> Mewakili kenampakan memanjang, seperti garis biru berkelok untuk sungai, garis merah untuk jalan raya, dan garis putus-putus untuk batas wilayah.</li>
        <li><strong>Simbol Warna:</strong> Menunjukkan ketinggian daratan dan kedalaman perairan. Semakin tua warna <strong>cokelat</strong> berarti pegunungan semakin tinggi, sedangkan semakin tua warna <strong>biru</strong> berarti laut semakin dalam.</li>
      </ul>
      <div class="formula-box"><strong>Contoh Skala 1 : 100.000</strong><br>Artinya 1 cm pada peta sama dengan 100.000 cm (atau 1 km) jarak sebenarnya di lapangan.</div>
    `,
    catatan: "Kata kunci soal: Warna HIJAU di peta bukan berarti hutan/rumput saja, melainkan menunjukkan wilayah DATARAN RENDAH."
  },
  {
    judul: "Peta Konvensional dan Peta Digital",
    gambar: "img/ipas4-bab5-peta-konvensional-digital.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan membaca peta konvensional (atlas/peta cetak) dengan menggunakan aplikasi peta digital pada gawai.",
    isi: `
      <p>Berdasarkan bentuk penyajiannya, peta yang kita gunakan sehari-hari terbagi menjadi <strong>peta konvensional</strong> (cetak) dan <strong>peta digital</strong> (elektronik).</p>
      <table>
        <tr>
          <th>Aspek</th>
          <th>Peta Konvensional</th>
          <th>Peta Digital</th>
        </tr>
        <tr>
          <td><strong>Bentuk</strong></td>
          <td>Dicetak di atas kertas (peta dinding, peta lipat, atlas).</td>
          <td>Ditampilkan di layar HP, tablet, atau komputer (misal Google Maps).</td>
        </tr>
        <tr>
          <td><strong>Keunggulan</strong></td>
          <td>Tidak butuh baterai atau sinyal internet; tetap bisa dipakai di mana saja.</td>
          <td>Bisa diperbesar/diperkecil (<em>zoom</em>), menunjukkan rute tercepat, jarak, dan kondisi kemacetan secara langsung.</td>
        </tr>
        <tr>
          <td><strong>Keterbatasan</strong></td>
          <td>Data sulit diperbarui cepat dan ukurannya tetap.</td>
          <td>Membutuhkan daya baterai serta jaringan internet/GPS.</td>
        </tr>
      </table>
      <p>Untuk menggunakan <strong>peta digital</strong>, kita cukup mengetik nama tempat (misalnya nama sekolah, kabupaten, atau kota) pada kolom pencarian, lalu melihat posisi titik lokasi, batas wilayah, dan jalur jalan menuju tempat tersebut.</p>
    `,
    catatan: "Meskipun peta digital sangat praktis, keterampilan membaca arah mata angin dan simbol peta tetap dibutuhkan agar tidak salah arah."
  },
  {
    judul: "Mengenal Letak Kabupaten/Kota dan Provinsi Tempat Tinggal",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 214" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-wilayah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="214" rx="12" fill="#f8fafc"/>

      <!-- Level 1: RT/RW -->
      <rect x="135" y="12" width="150" height="28" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="210" y="30" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">RT / RW</text>
      <line x1="210" y1="40" x2="210" y2="50" stroke="#64748b" stroke-width="1.6" marker-end="url(#panah-wilayah)"/>

      <!-- Level 2: Desa / Kelurahan -->
      <rect x="108" y="52" width="204" height="28" rx="7" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="210" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Desa / Kelurahan</text>
      <line x1="210" y1="80" x2="210" y2="90" stroke="#64748b" stroke-width="1.6" marker-end="url(#panah-wilayah)"/>

      <!-- Level 3: Kecamatan -->
      <rect x="80" y="92" width="260" height="28" rx="7" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
      <text x="210" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Kecamatan</text>
      <line x1="210" y1="120" x2="210" y2="130" stroke="#64748b" stroke-width="1.6" marker-end="url(#panah-wilayah)"/>

      <!-- Level 4: Kabupaten / Kota -->
      <rect x="52" y="132" width="316" height="28" rx="7" fill="#fef08a" stroke="#eab308" stroke-width="1.8"/>
      <text x="210" y="150" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#854d0e">Kabupaten / Kota</text>
      <line x1="210" y1="160" x2="210" y2="170" stroke="#64748b" stroke-width="1.6" marker-end="url(#panah-wilayah)"/>

      <!-- Level 5: Provinsi -->
      <rect x="24" y="172" width="372" height="30" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="210" y="191" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#9a3412">Provinsi (Bagian dari Negara Indonesia)</text>
    </svg>`,
    gambarCaption: "Urutan tingkatan wilayah tempat tinggal dari lingkup terkecil (RT/RW) hingga lingkup provinsi.",
    isi: `
      <p>Tempat tinggal kita merupakan bagian dari susunan wilayah yang lebih luas. Gabungan beberapa RT dan RW membentuk <strong>desa/kelurahan</strong>, gabungan beberapa desa/kelurahan membentuk <strong>kecamatan</strong>, gabungan beberapa kecamatan membentuk <strong>kabupaten/kota</strong>, dan gabungan beberapa kabupaten/kota membentuk <strong>provinsi</strong>.</p>
      <ul>
        <li><strong>Kabupaten:</strong> Dipimpin oleh seorang <strong>Bupati</strong>. Umumnya memiliki wilayah yang luas dengan banyak area pertanian, perkebunan, atau pedesaan.</li>
        <li><strong>Kota:</strong> Dipimpin oleh seorang <strong>Wali Kota</strong>. Umumnya padat penduduk dengan banyak pusat perdagangan, perkantoran, dan pemukiman.</li>
        <li><strong>Provinsi:</strong> Dipimpin oleh seorang <strong>Gubernur</strong> dan memiliki satu <strong>ibu kota provinsi</strong> sebagai pusat pemerintahan.</li>
      </ul>
      <p>Saat mengamati letak kabupaten/kota dan provinsi tempat tinggal pada peta, perhatikan <strong>garis batas wilayahnya</strong> serta nama daerah atau laut yang berbatasan di sebelah <strong>Utara, Selatan, Timur, dan Barat</strong>.</p>
    `,
    catatan: "Trik menjawab soal peta wilayah: Cari dulu simbol arah mata angin (U) pada peta, lalu cocokkan batas atas (Utara), bawah (Selatan), kanan (Timur), dan kiri (Barat)."
  }
],
      latihan: [
  {
    id: "b5-l1",
    soal: "Saat membaca peta Provinsi Jawa Barat di kelas, Rina melihat sebuah kotak kecil di sudut peta yang berisi daftar gambar segitiga merah, garis biru berkelok, dan kotak bertitik lengkap dengan arti masing-masing tanda tersebut. Komponen peta yang sedang dibaca Rina adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "judul peta",
      "legenda",
      "skala peta",
      "garis tepi"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (legenda).</strong></p>
      <p><strong>Legenda</strong> adalah kotak keterangan pada peta yang menjelaskan arti dari setiap simbol dan warna yang digunakan di dalam peta agar pembaca mudah memahaminya.</p>
      <ul>
        <li><strong>Judul peta</strong> menunjukkan isi atau wilayah yang digambarkan.</li>
        <li><strong>Skala peta</strong> menunjukkan perbandingan jarak di peta dengan jarak sebenarnya.</li>
        <li><strong>Garis tepi</strong> membatasi gambar peta agar terlihat rapi.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "SIMBOL adalah tandanya di dalam peta, sedangkan LEGENDA adalah kotak daftar penjelas arti simbol-simbol tersebut."
  },
  {
    id: "b5-l2",
    soal: "Pada peta Kabupaten Bekasi, terdapat sebuah peta kecil tambahan di bagian pojok yang menunjukkan letak Kabupaten Bekasi di dalam wilayah Provinsi Jawa Barat secara lebih luas. Komponen peta yang dimaksud adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "inset",
      "orientasi",
      "simbol garis",
      "legenda"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (inset).</strong></p>
      <p><strong>Inset</strong> adalah peta kecil tambahan yang disisipkan pada peta utama untuk menunjukkan posisi wilayah yang digambarkan terhadap wilayah lain yang lebih luas.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Inset = peta kecil tambahan untuk memperjelas letak suatu daerah di wilayah yang lebih luas."
  },
  {
    id: "b5-l3",
    soal: "Perhatikan diagram kompas delapan arah mata angin berikut! Arah mata angin antara yang ditunjukkan oleh huruf X dan huruf Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="240" rx="14" fill="#f8fafc"/>

      <!-- Lingkaran Kompas -->
      <circle cx="300" cy="120" r="72" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="5 4"/>
      <circle cx="300" cy="120" r="50" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>

      <!-- Arah Antara -->
      <polygon points="300,120 300,106 338,82 314,120" fill="#94a3b8"/>
      <polygon points="300,120 314,120 338,158 300,134" fill="#94a3b8"/>
      <polygon points="300,120 300,134 262,158 286,120" fill="#94a3b8"/>
      <polygon points="300,120 286,120 262,82 300,106" fill="#94a3b8"/>

      <!-- Arah Utama -->
      <polygon points="300,120 290,108 300,50 310,108" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>
      <polygon points="300,120 290,132 300,190 310,132" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>
      <polygon points="300,120 312,110 370,120 312,130" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>
      <polygon points="300,120 288,110 230,120 288,130" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>

      <!-- Titik Tengah -->
      <circle cx="300" cy="120" r="7" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>

      <!-- Label Arah Utama -->
      <text x="300" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">UTARA (U)</text>
      <text x="300" y="216" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e40af">SELATAN (S)</text>
      <text x="384" y="125" text-anchor="start" font-size="14" font-weight="bold" fill="#1e40af">TIMUR (T)</text>
      <text x="216" y="125" text-anchor="end" font-size="14" font-weight="bold" fill="#1e40af">BARAT (B)</text>

      <!-- Penanda X (Timur Laut) -->
      <circle cx="362" cy="70" r="16" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <text x="362" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#854d0e">X</text>

      <!-- Penanda Y (Barat Daya) -->
      <circle cx="238" cy="170" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="238" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">Y</text>
    </svg>`,
    gambarCaption: "Diagram kompas delapan arah mata angin: X berada di antara Utara dan Timur (Timur Laut), sedangkan Y berada di antara Selatan dan Barat (Barat Daya).",
    opsi: [
      "Tenggara dan Barat Laut",
      "Barat Laut dan Tenggara",
      "Timur Laut dan Barat Daya",
      "Barat Daya dan Timur Laut"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (Timur Laut dan Barat Daya).</strong></p>
      <ul>
        <li><strong>X (Timur Laut):</strong> terletak di antara arah <strong>Utara</strong> dan <strong>Timur</strong>.</li>
        <li><strong>Y (Barat Daya):</strong> terletak di antara arah <strong>Selatan</strong> dan <strong>Barat</strong>.</li>
      </ul>
      <p>Sementara itu, antara Timur dan Selatan adalah Tenggara, serta antara Barat dan Utara adalah Barat Laut.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Empat arah antara searah jarum jam dari Utara: Timur Laut (U–T), Tenggara (T–S), Barat Daya (S–B), dan Barat Laut (B–U)."
  },
  {
    id: "b5-l4",
    soal: "Pada pagi hari yang cerah, Bima berdiri di lapangan upacara menghadap lurus ke arah matahari terbit. Jika Bima merentangkan kedua tangannya, maka arah yang berada di sebelah kiri dan sebelah kanan Bima secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Timur dan Barat",
      "Selatan dan Utara",
      "Barat dan Timur",
      "Utara dan Selatan"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (Utara dan Selatan).</strong></p>
      <p>Matahari selalu terbit di sebelah <strong>Timur</strong>. Jika tubuh menghadap ke arah <strong>Timur</strong>, maka:</p>
      <ul>
        <li>Bagian belakang adalah <strong>Barat</strong>.</li>
        <li>Sebelah kiri adalah <strong>Utara</strong>.</li>
        <li>Sebelah kanan adalah <strong>Selatan</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat patokan matahari: terbit di Timur, terbenam di Barat. Jika menghadap Timur, tangan kiri menunjuk Utara dan tangan kanan menunjuk Selatan."
  },
  {
    id: "b5-l5",
    soal: "Perhatikan empat simbol peta berikut! Simbol yang digunakan untuk menggambarkan aliran sungai dan ibu kota provinsi secara berturut-turut ditunjukkan oleh nomor ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="170" rx="14" fill="#f8fafc"/>

      <!-- Kotak (1): Gunung Berapi -->
      <rect x="20" y="20" width="126" height="130" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="83" y="46" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">(1)</text>
      <polygon points="58,116 83,70 108,116" fill="#dc2626"/>

      <!-- Kotak (2): Ibu Kota Provinsi -->
      <rect x="164" y="20" width="126" height="130" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="227" y="46" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">(2)</text>
      <rect x="207" y="76" width="40" height="40" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>
      <circle cx="227" cy="96" r="8" fill="#dc2626"/>

      <!-- Kotak (3): Aliran Sungai -->
      <rect x="308" y="20" width="126" height="130" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="371" y="46" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">(3)</text>
      <path d="M 332 98 Q 352 76 371 98 T 410 98" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>

      <!-- Kotak (4): Batas Wilayah -->
      <rect x="452" y="20" width="126" height="130" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="515" y="46" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">(4)</text>
      <line x1="476" y1="98" x2="554" y2="98" stroke="#475569" stroke-width="3.5" stroke-dasharray="12 6 4 6"/>
    </svg>`,
    gambarCaption: "Empat contoh simbol peta: (1) gunung berapi, (2) ibu kota provinsi, (3) aliran sungai, dan (4) batas wilayah.",
    opsi: [
      "(1) dan (2)",
      "(3) dan (2)",
      "(3) dan (4)",
      "(4) dan (1)"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B ((3) dan (2)).</strong></p>
      <ul>
        <li><strong>(1) Segitiga merah:</strong> simbol gunung berapi.</li>
        <li><strong>(2) Kotak bertitik merah:</strong> simbol ibu kota provinsi.</li>
        <li><strong>(3) Garis biru berkelok:</strong> simbol aliran sungai.</li>
        <li><strong>(4) Garis putus-putus:</strong> simbol batas wilayah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Simbol garis biru berkelok = sungai; simbol kotak bertitik = ibu kota provinsi."
  },
  {
    id: "b5-l6",
    soal: "Saat mengamati peta Pulau Jawa, Tika melihat sebagian besar wilayah pesisir utara diberi warna hijau, sedangkan bagian tengah pulau banyak berwarna cokelat tua. Arti warna hijau pada peta tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "wilayah dataran rendah",
      "wilayah pegunungan tinggi",
      "wilayah perairan laut dalam",
      "wilayah dataran tinggi"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (wilayah dataran rendah).</strong></p>
      <p>Arti warna ketinggian dan kedalaman pada peta adalah:</p>
      <ul>
        <li><strong>Hijau:</strong> dataran rendah.</li>
        <li><strong>Kuning:</strong> dataran tinggi.</li>
        <li><strong>Cokelat:</strong> pegunungan (semakin tua berarti semakin tinggi).</li>
        <li><strong>Biru:</strong> perairan atau laut (semakin tua berarti semakin dalam).</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Warna HIJAU di peta menunjukkan DATARAN RENDAH, bukan sekadar hutan atau rumput."
  },
  {
    id: "b5-l7",
    soal: "Pada sebuah peta tertulis skala 1 : 100.000. Artinya, setiap jarak 1 cm pada peta tersebut sama dengan jarak sebenarnya di lapangan sejauh ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "100 meter",
      "10 kilometer",
      "1 kilometer (100.000 cm)",
      "100 kilometer"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (1 kilometer (100.000 cm)).</strong></p>
      <p>Skala <strong>1 : 100.000</strong> berarti 1 cm pada peta mewakili <strong>100.000 cm</strong> jarak sebenarnya di permukaan bumi. Karena 1 km = 100.000 cm, maka jarak sebenarnya adalah <strong>1 km</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Skala 1 : 100.000 artinya 1 cm di peta = 100.000 cm = 1 km jarak sebenarnya."
  },
  {
    id: "b5-l8",
    soal: "Tim pecinta alam akan melakukan pendakian di daerah pegunungan yang belum terjangkau sinyal internet dan tidak ada sumber listrik untuk mengisi daya ponsel. Jenis peta yang paling tepat mereka bawa beserta alasannya adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "peta digital karena ukurannya bisa diperbesar tanpa baterai",
      "peta digital karena dapat menampilkan kemacetan di gunung",
      "peta konvensional karena datanya selalu berubah otomatis setiap detik",
      "peta konvensional karena tidak membutuhkan baterai maupun sinyal internet"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (peta konvensional karena tidak membutuhkan baterai maupun sinyal internet).</strong></p>
      <p><strong>Peta konvensional</strong> (peta cetak/lipat) memiliki keunggulan utama yaitu tidak bergantung pada daya baterai maupun jaringan internet/GPS, sehingga tetap dapat digunakan di lokasi terpencil.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Keunggulan peta konvensional: praktis tanpa baterai dan tanpa sinyal internet."
  },
  {
    id: "b5-l9",
    soal: "Ayah hendak mengantar keluarga berkunjung ke rumah paman di kota lain. Ayah membuka aplikasi peta di ponselnya agar bisa memperbesar tampilan jalan (zoom), memilih rute tercepat, dan menghindari jalan yang macet. Peta yang digunakan ayah termasuk ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "peta konvensional",
      "peta digital",
      "peta dinding",
      "atlas cetak"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (peta digital).</strong></p>
      <p><strong>Peta digital</strong> (seperti Google Maps) ditampilkan pada layar gawai atau komputer. Keunggulannya adalah dapat diperbesar/diperkecil (<em>zoom</em>), menunjukkan rute tercepat, jarak tempuh, serta informasi kemacetan secara langsung.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Bisa di-zoom, menampilkan rute tercepat dan info kemacetan di layar gawai = PETA DIGITAL."
  },
  {
    id: "b5-l10",
    soal: "Perhatikan bagan urutan tingkatan wilayah tempat tinggal dari lingkup terkecil hingga terbesar berikut! Nama tingkatan wilayah yang tepat untuk mengisi kotak X dan kotak Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 246" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b5-l10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="246" rx="14" fill="#f8fafc"/>

      <!-- Level 1: RT/RW -->
      <rect x="200" y="14" width="200" height="32" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="300" y="35" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">RT / RW</text>
      <line x1="300" y1="46" x2="300" y2="58" stroke="#64748b" stroke-width="1.8" marker-end="url(#panah-b5-l10)"/>

      <!-- Level 2: X (Desa / Kelurahan) -->
      <rect x="160" y="60" width="280" height="32" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="300" y="81" text-anchor="middle" font-size="14" font-weight="bold" fill="#075985">X</text>
      <line x1="300" y1="92" x2="300" y2="104" stroke="#64748b" stroke-width="1.8" marker-end="url(#panah-b5-l10)"/>

      <!-- Level 3: Kecamatan -->
      <rect x="120" y="106" width="360" height="32" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
      <text x="300" y="127" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">Kecamatan</text>
      <line x1="300" y1="138" x2="300" y2="150" stroke="#64748b" stroke-width="1.8" marker-end="url(#panah-b5-l10)"/>

      <!-- Level 4: Kabupaten / Kota -->
      <rect x="80" y="152" width="440" height="32" rx="8" fill="#fef08a" stroke="#eab308" stroke-width="1.8"/>
      <text x="300" y="173" text-anchor="middle" font-size="13" font-weight="bold" fill="#854d0e">Kabupaten / Kota</text>
      <line x1="300" y1="184" x2="300" y2="196" stroke="#64748b" stroke-width="1.8" marker-end="url(#panah-b5-l10)"/>

      <!-- Level 5: Y (Provinsi) -->
      <rect x="40" y="198" width="520" height="34" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="300" y="220" text-anchor="middle" font-size="14" font-weight="bold" fill="#9a3412">Y</text>
    </svg>`,
    gambarCaption: "Urutan tingkatan wilayah tempat tinggal dari terkecil hingga terbesar: RT/RW → X (Desa/Kelurahan) → Kecamatan → Kabupaten/Kota → Y (Provinsi).",
    opsi: [
      "Desa/Kelurahan dan Provinsi",
      "Provinsi dan Desa/Kelurahan",
      "Negara dan Desa/Kelurahan",
      "Dusun dan Negara"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (Desa/Kelurahan dan Provinsi).</strong></p>
      <p>Urutan tingkatan wilayah dari lingkup terkecil hingga provinsi adalah:</p>
      <p><strong>RT/RW → Desa/Kelurahan (X) → Kecamatan → Kabupaten/Kota → Provinsi (Y)</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Hafalkan urutannya: RT/RW → Desa/Kelurahan → Kecamatan → Kabupaten/Kota → Provinsi."
  },
  {
    id: "b5-l11",
    soal: "Wilayah tempat tinggal Sari memiliki area pertanian dan perkebunan yang luas serta dipimpin oleh seorang Bupati. Sementara itu, sepupunya tinggal di wilayah yang padat penduduk dengan banyak pusat perdagangan dan dipimpin oleh seorang Wali Kota. Wilayah tempat tinggal Sari dan sepupunya secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kota dan kabupaten",
      "provinsi dan kota",
      "kabupaten dan kota",
      "kecamatan dan provinsi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (kabupaten dan kota).</strong></p>
      <ul>
        <li><strong>Kabupaten:</strong> dipimpin oleh seorang <strong>Bupati</strong> dan umumnya memiliki banyak area pertanian, perkebunan, atau pedesaan.</li>
        <li><strong>Kota:</strong> dipimpin oleh seorang <strong>Wali Kota</strong> dan umumnya padat penduduk dengan banyak pusat perdagangan serta perkantoran.</li>
        <li>Sedangkan <strong>Provinsi</strong> dipimpin oleh seorang <strong>Gubernur</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Ingat pasangan pemimpinnya: Bupati = Kabupaten, Wali Kota = Kota, Gubernur = Provinsi."
  },
  {
    id: "b5-l12",
    soal: "Ketika siswa diminta mengamati peta untuk menentukan daerah atau laut apa saja yang berbatasan langsung di sebelah Utara, Selatan, Timur, dan Barat dari kabupaten tempat tinggalnya, langkah paling awal yang harus dicek pada peta adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menghitung jumlah warna kuning di seluruh halaman atlas",
      "mencari harga jual peta dan nama penerbitnya",
      "mengukur tebal garis tepi menggunakan penggaris",
      "mencari simbol arah mata angin (U) dan garis batas wilayahnya"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (mencari simbol arah mata angin (U) dan garis batas wilayahnya).</strong></p>
      <p>Untuk membaca batas wilayah dengan benar, kita harus memastikan dulu posisi <strong>arah mata angin (orientasi)</strong> agar tahu mana atas (Utara), bawah (Selatan), kanan (Timur), dan kiri (Barat), lalu mencocokkan nama wilayah di sekitar <strong>garis batas wilayahnya</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Selalu cek arah mata angin (U) terlebih dahulu sebelum menentukan batas Utara, Selatan, Timur, dan Barat suatu wilayah pada peta."
  }
],
      sas: [
  {
    id: "b5-s1",
    soal: "Sebelum mulai mengamati letak sungai dan kota pada sebuah lembar peta baru, Edo membaca tulisan besar di bagian atas peta untuk mengetahui wilayah apa yang digambarkan, lalu mencari tanda panah bertuliskan huruf 'U'. Dua komponen peta yang sedang diperhatikan Edo secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "skala peta dan legenda",
      "simbol peta dan garis tepi",
      "judul peta dan arah mata angin (orientasi)",
      "inset dan simbol warna"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (judul peta dan arah mata angin (orientasi)).</strong></p>
      <ul>
        <li><strong>Judul peta</strong> terletak di bagian atas untuk menunjukkan isi atau nama wilayah yang digambarkan pada peta.</li>
        <li><strong>Arah mata angin (orientasi)</strong> yang ditandai panah huruf 'U' berfungsi menunjukkan arah Utara, Selatan, Timur, dan Barat agar pembaca tidak salah arah.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Judul peta menunjukkan isi/wilayah peta, sedangkan orientasi (arah mata angin) menunjukkan arah pada peta."
  },
  {
    id: "b5-s2",
    soal: "Perhatikan denah sederhana lingkungan sekitar sekolah berikut! Jika kamu berdiri di Sekolah, maka letak Taman dan Pasar secara berturut-turut berada di arah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="240" rx="14" fill="#f8fafc"/>

      <!-- Kompas Mini (Pojok Kanan Atas) -->
      <circle cx="535" cy="52" r="26" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <polygon points="535,32 529,52 541,52" fill="#ef4444"/>
      <polygon points="535,72 529,52 541,52" fill="#94a3b8"/>
      <text x="535" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">U</text>

      <!-- Garis Bantu Arah -->
      <line x1="300" y1="120" x2="155" y2="55" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
      <line x1="300" y1="120" x2="445" y2="185" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
      <line x1="300" y1="120" x2="300" y2="190" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="300" y1="120" x2="445" y2="120" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>

      <!-- Pusat: Sekolah -->
      <rect x="242" y="96" width="116" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="300" y="125" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e40af">SEKOLAH</text>

      <!-- Taman (Barat Laut) -->
      <rect x="92" y="34" width="120" height="42" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="152" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">Taman</text>

      <!-- Pasar (Tenggara) -->
      <rect x="392" y="166" width="120" height="42" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="452" y="192" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">Pasar</text>

      <!-- Masjid (Timur) -->
      <rect x="424" y="100" width="96" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="472" y="124" text-anchor="middle" font-size="12" fill="#475569">Masjid</text>

      <!-- Klinik (Selatan) -->
      <rect x="252" y="180" width="96" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="300" y="204" text-anchor="middle" font-size="12" fill="#475569">Klinik</text>
    </svg>`,
    gambarCaption: "Denah lingkungan sekitar sekolah dengan penunjuk arah Utara (U) di atas: Taman terletak di kiri atas (Barat Laut) dan Pasar terletak di kanan bawah (Tenggara) dari Sekolah.",
    opsi: [
      "Barat Laut dan Tenggara",
      "Timur Laut dan Barat Daya",
      "Barat Daya dan Timur Laut",
      "Tenggara dan Barat Laut"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (Barat Laut dan Tenggara).</strong></p>
      <p>Dengan patokan arah <strong>Utara (U)</strong> di bagian atas peta:</p>
      <ul>
        <li><strong>Taman</strong> berada di sebelah kiri atas (antara Barat dan Utara), yaitu arah <strong>Barat Laut</strong>.</li>
        <li><strong>Pasar</strong> berada di sebelah kanan bawah (antara Timur dan Selatan), yaitu arah <strong>Tenggara</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika Utara di atas: kiri atas = Barat Laut, kanan atas = Timur Laut, kiri bawah = Barat Daya, kanan bawah = Tenggara."
  },
  {
    id: "b5-s3",
    soal: "Pada sebuah peta geografi, perbedaan ketinggian daratan dan kedalaman laut digambarkan menggunakan kode warna. Wilayah dataran tinggi dan perairan laut yang sangat dalam secara berturut-turut ditunjukkan oleh warna ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "hijau dan biru muda",
      "cokelat tua dan hijau",
      "biru tua dan cokelat",
      "kuning dan biru tua"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (kuning dan biru tua).</strong></p>
      <p>Aturan simbol warna pada peta meliputi:</p>
      <ul>
        <li><strong>Kuning:</strong> menunjukkan wilayah <strong>dataran tinggi</strong>.</li>
        <li><strong>Biru tua:</strong> menunjukkan <strong>perairan laut yang sangat dalam</strong> (semakin tua warna birunya, laut semakin dalam).</li>
        <li>Sedangkan warna <strong>hijau</strong> menunjukkan dataran rendah dan <strong>cokelat</strong> menunjukkan pegunungan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Warna peta: Hijau = dataran rendah, Kuning = dataran tinggi, Cokelat = pegunungan, Biru = perairan (makin tua makin dalam)."
  },
  {
    id: "b5-s4",
    soal: "Di kota tempat tinggal Farhan, baru saja dibangun sebuah jalan tol baru dan taman kota. Peta cetak (konvensional) yang dibeli ayah tiga tahun lalu belum menampilkan jalan tol tersebut, sedangkan aplikasi peta di ponsel sudah langsung menampilkannya. Hal ini menunjukkan keterbatasan peta konvensional, yaitu ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "membutuhkan jaringan internet dan GPS agar bisa dibaca",
      "datanya sulit diperbarui dengan cepat dan ukurannya tetap",
      "hanya bisa digunakan pada siang hari saat ada cahaya matahari",
      "tidak memiliki simbol dan legenda untuk membaca jalan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (datanya sulit diperbarui dengan cepat dan ukurannya tetap).</strong></p>
      <p><strong>Peta konvensional</strong> (peta cetak) memiliki keterbatasan yaitu tidak bisa diperbesar/diperkecil (ukurannya tetap) dan <strong>datanya sulit diperbarui dengan cepat</strong> jika ada perubahan di lapangan, berbeda dengan peta digital yang dapat diperbarui sewaktu-waktu.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Keterbatasan peta konvensional: data sulit diperbarui cepat dan ukurannya tetap. Keterbatasan peta digital: butuh baterai dan sinyal internet."
  },
  {
    id: "b5-s5",
    soal: "Gabungan dari beberapa kabupaten dan kota akan membentuk wilayah pemerintahan yang lebih luas yang disebut provinsi. Setiap provinsi memiliki satu ibu kota provinsi sebagai pusat pemerintahan dan dipimpin oleh seorang ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Bupati",
      "Wali Kota",
      "Gubernur",
      "Camat"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (Gubernur).</strong></p>
      <p>Susunan pemimpin wilayah pemerintahan daerah di Indonesia adalah:</p>
      <ul>
        <li><strong>Provinsi</strong> dipimpin oleh seorang <strong>Gubernur</strong>.</li>
        <li><strong>Kabupaten</strong> dipimpin oleh seorang <strong>Bupati</strong>.</li>
        <li><strong>Kota</strong> dipimpin oleh seorang <strong>Wali Kota</strong>.</li>
        <li><strong>Kecamatan</strong> dipimpin oleh seorang <strong>Camat</strong>.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Provinsi → Gubernur; Kabupaten → Bupati; Kota → Wali Kota."
  }
],
    },

    // =====================================================================
    // BAB 6 (Hapus dari garis atas BAB 6 sampai kurung '},' jika hanya 5 bab)
    // =====================================================================
    {
      id: "bab-6",
      nomor: 6,
      judul: "Pelestarian Sumber Daya Alam dan Perubahan Iklim",

      materi: [
  {
    judul: "Mengenal Sumber Daya Alam dan Jenis-Jenisnya",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 206" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="206" rx="12" fill="#f8fafc"/>
      <!-- Judul Bagan -->
      <rect x="85" y="14" width="250" height="34" rx="8" fill="#16a34a"/>
      <text x="210" y="35" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">Jenis Sumber Daya Alam (SDA)</text>

      <!-- Garis Penghubung -->
      <line x1="210" y1="48" x2="210" y2="62" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="62" x2="312" y2="62" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="62" x2="108" y2="76" stroke="#64748b" stroke-width="1.8"/>
      <line x1="312" y1="62" x2="312" y2="76" stroke="#64748b" stroke-width="1.8"/>

      <!-- Cabang Kiri: Dapat Diperbarui -->
      <rect x="16" y="76" width="184" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="108" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Dapat Diperbarui</text>

      <rect x="16" y="108" width="184" height="84" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="25" y="126" font-size="10" fill="#334155">• Tersedia terus / cepat pulih</text>
      <text x="25" y="144" font-size="10" fill="#334155">• Air, udara, sinar matahari</text>
      <text x="25" y="162" font-size="10" fill="#334155">• Tumbuhan dan hewan</text>
      <text x="25" y="180" font-size="10" fill="#334155">• Tanah yang subur</text>

      <!-- Cabang Kanan: Tidak Dapat Diperbarui -->
      <rect x="220" y="76" width="184" height="28" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="312" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">Tidak Dapat Diperbarui</text>

      <rect x="220" y="108" width="184" height="84" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="229" y="126" font-size="10" fill="#334155">• Jumlah terbatas, bisa habis</text>
      <text x="229" y="144" font-size="10" fill="#334155">• Minyak bumi dan gas alam</text>
      <text x="229" y="162" font-size="10" fill="#334155">• Batu bara</text>
      <text x="229" y="180" font-size="10" fill="#334155">• Tambang (emas, besi, nikel)</text>
    </svg>`,
    gambarCaption: "Bagan pembagian sumber daya alam berdasarkan ketersediaannya di alam.",
    isi: `
      <p><strong>Sumber daya alam (SDA)</strong> adalah segala kekayaan yang berasal dari alam dan dapat dimanfaatkan manusia untuk memenuhi kebutuhan hidupnya.</p>
      <p>Berdasarkan ketersediaannya, sumber daya alam dibedakan menjadi dua jenis:</p>
      <ul>
        <li><strong>SDA Dapat Diperbarui:</strong> Kekayaan alam yang tidak mudah habis karena dapat terus dihasilkan kembali oleh alam dalam waktu relatif cepat. Contohnya: air, udara, cahaya matahari, tanah, tumbuhan, dan hewan.</li>
        <li><strong>SDA Tidak Dapat Diperbarui:</strong> Kekayaan alam yang jumlahnya terbatas dan membutuhkan waktu jutaan tahun untuk terbentuk kembali sehingga dapat habis jika terus diambil. Contohnya: minyak bumi, gas alam, batu bara, emas, besi, dan nikel.</li>
      </ul>
      <p>Selain itu, berdasarkan asalnya, SDA juga dibagi menjadi <strong>SDA hayati</strong> (berasal dari makhluk hidup seperti tumbuhan dan hewan) serta <strong>SDA nonhayati</strong> (berasal dari benda tak hidup seperti air, tanah, sinar matahari, dan barang tambang).</p>
    `,
    catatan: "Jebakan umum: Walaupun air dan tumbuhan termasuk SDA dapat diperbarui, keduanya tetap bisa rusak atau punah jika kita mencemari dan menebangnya secara sembarangan."
  },
  {
    judul: "Manfaat Sumber Daya Alam bagi Kehidupan",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    isi: `
      <p>Hampir semua barang yang kita makan, pakai, dan gunakan setiap hari berasal dari pengolahan sumber daya alam. Berikut manfaat utama SDA dalam kehidupan kita:</p>
      <table>
        <tr>
          <th>Bidang Kebutuhan</th>
          <th>Sumber Daya Alam yang Dimanfaatkan</th>
          <th>Contoh Hasil / Kegunaan</th>
        </tr>
        <tr>
          <td><strong>Pangan (Makanan)</strong></td>
          <td>Padi, jagung, sayuran, buah, ikan, sapi, ayam.</td>
          <td>Nasi, lauk-pauk, susu, telur, dan air minum.</td>
        </tr>
        <tr>
          <td><strong>Sandang (Pakaian)</strong></td>
          <td>Tanaman kapas, ulat sutra, bulu domba.</td>
          <td>Kain katun, kain sutra, dan baju hangat wol.</td>
        </tr>
        <tr>
          <td><strong>Papan (Tempat Tinggal)</strong></td>
          <td>Kayu jati, bambu, pasir, batu, tanah liat.</td>
          <td>Rumah, meja, kursi, batu bata, dan genteng.</td>
        </tr>
        <tr>
          <td><strong>Energi &amp; Bahan Bakar</strong></td>
          <td>Minyak bumi, gas alam, batu bara, matahari, air, angin.</td>
          <td>Bensin kendaraan, gas elpiji memasak, dan pembangkit listrik.</td>
        </tr>
        <tr>
          <td><strong>Kesehatan</strong></td>
          <td>Jahe, kunyit, temulawak, lidah buaya, daun sirih.</td>
          <td>Obat tradisional (jamu) dan bahan vitamin.</td>
        </tr>
      </table>
    `,
    catatan: "Konsep kunci: Manusia sangat bergantung pada alam, sehingga menjaga kelestarian SDA berarti menjaga keberlangsungan hidup kita sendiri."
  },
  {
    judul: "Mengenal Cuaca, Musim, Iklim, dan Perubahan Iklim",
    gambar: "img/ipas4-bab6-perubahan-iklim.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi fenomena perubahan iklim dan pemanasan global: suhu bumi meningkat, cuaca ekstrem, kekeringan, serta es di kutub mencair.",
    isi: `
      <p>Kondisi udara di sekitar kita tidak selalu sama setiap waktu. Agar tidak tertukar, pahami perbedaan antara <strong>cuaca</strong>, <strong>musim</strong>, dan <strong>iklim</strong>:</p>
      <ul>
        <li><strong>Cuaca:</strong> Keadaan udara di suatu tempat pada waktu singkat (harian atau jam), misalnya pagi cerah lalu sore hujan.</li>
        <li><strong>Musim:</strong> Keadaan cuaca yang berlangsung lebih lama (beberapa bulan). Indonesia yang beriklim tropis memiliki dua musim, yaitu <strong>musim hujan</strong> dan <strong>musim kemarau</strong>.</li>
        <li><strong>Iklim:</strong> Pola rata-rata cuaca di suatu wilayah luas dalam waktu sangat panjang (puluhan tahun).</li>
      </ul>
      <div class="formula-box"><strong>Perubahan Iklim</strong> adalah perubahan pola cuaca dan kenaikan suhu rata-rata bumi secara drastis dalam jangka panjang.</div>
      <p>Saat ini bumi mengalami <strong>pemanasan global</strong> karena gas buang dari asap kendaraan, pabrik, dan pembakaran hutan menumpuk di atmosfer sehingga memerangkap panas matahari. Akibatnya, terjadilah <strong>cuaca ekstrem</strong> (panas sangat menyengat, badai, banjir, kekeringan panjang), musim tanam menjadi tidak menentu, dan es di kutub terus mencair.</p>
    `,
    catatan: "Trik cepat beda waktu: Cuaca = harian/sebentar, Musim = bulanan, Iklim = puluhan tahun."
  },
  {
    judul: "Masalah Lingkungan Akibat Eksploitasi Berlebihan",
    gambar: "img/ipas4-bab6-kerusakan-lingkungan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi dampak eksploitasi alam berlebihan: hutan gundul akibat penebangan liar (deforestasi), asap polusi, dan sungai tercemar sampah plastik.",
    isi: `
      <p>Pengambilan sumber daya alam secara besar-besaran tanpa memikirkan kelestariannya disebut <strong>eksploitasi berlebihan</strong>. Perilaku ini memicu berbagai masalah lingkungan di sekitar kita:</p>
      <ul>
        <li><strong>Deforestasi (Penggundulan Hutan):</strong> Penebangan pohon secara liar menghilangkan penyerap karbon dioksida, membuat udara makin panas, menghilangkan habitat satwa, serta memicu banjir dan tanah longsor saat hujan deras.</li>
        <li><strong>Kebakaran Hutan dan Lahan:</strong> Menghasilkan kabut asap tebal yang mengganggu pernapasan sekaligus mempercepat pemanasan global.</li>
        <li><strong>Tumpukan Sampah Plastik:</strong> Sampah plastik membutuhkan waktu ratusan tahun untuk terurai. Jika dibuang ke selokan atau sungai, plastik menyumbat aliran air (penyebab banjir) dan membahayakan ikan di laut.</li>
        <li><strong>Pencemaran (Polusi):</strong> Membuang limbah pabrik atau rumah tangga ke sungai menyebabkan <em>pencemaran air</em>, asap kendaraan dan pembakaran sampah menyebabkan <em>pencemaran udara</em>, sedangkan limbah kimia merusak kesuburan tanah (<em>pencemaran tanah</em>).</li>
      </ul>
    `,
    catatan: "Kata kunci penting: Deforestasi berarti penebangan atau penggundulan hutan. Tanpa akar pohon, air hujan tidak terserap tanah sehingga mudah terjadi banjir dan longsor."
  },
  {
    judul: "Upaya Pelestarian Alam sebagai Mitigasi Perubahan Iklim",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="170" rx="12" fill="#f8fafc"/>

      <!-- Kartu 1: Reduce -->
      <rect x="14" y="14" width="124" height="142" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
      <rect x="14" y="14" width="124" height="30" rx="10" fill="#fee2e2"/>
      <text x="76" y="34" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">1. REDUCE</text>
      <circle cx="76" cy="70" r="16" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <line x1="68" y1="70" x2="84" y2="70" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <text x="76" y="106" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Mengurangi</text>
      <text x="76" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Kurangi plastik</text>
      <text x="76" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">sekali pakai</text>

      <!-- Kartu 2: Reuse -->
      <rect x="148" y="14" width="124" height="142" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <rect x="148" y="14" width="124" height="30" rx="10" fill="#dbeafe"/>
      <text x="210" y="34" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">2. REUSE</text>
      <circle cx="210" cy="70" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <path d="M 203 66 A 8 8 0 1 1 203 74" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="200,63 206,66 202,70" fill="#2563eb"/>
      <text x="210" y="106" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Memakai Ulang</text>
      <text x="210" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Bawa tumbler &amp;</text>
      <text x="210" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">tas belanja kain</text>

      <!-- Kartu 3: Recycle -->
      <rect x="282" y="14" width="124" height="142" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
      <rect x="282" y="14" width="124" height="30" rx="10" fill="#dcfce7"/>
      <text x="344" y="34" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">3. RECYCLE</text>
      <circle cx="344" cy="70" r="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <polygon points="344,61 352,75 336,75" fill="none" stroke="#16a34a" stroke-width="2" stroke-linejoin="round"/>
      <text x="344" y="106" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Mendaur Ulang</text>
      <text x="344" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Olah sampah jadi</text>
      <text x="344" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">kompos / kerajinan</text>
    </svg>`,
    gambarCaption: "Prinsip 3R (Reduce, Reuse, Recycle) sebagai langkah sederhana mengelola sampah untuk menjaga lingkungan.",
    isi: `
      <p><strong>Mitigasi perubahan iklim</strong> adalah usaha nyata untuk mengurangi penyebab dan dampak buruk perubahan iklim. Menjaga kelestarian bumi bukan hanya tugas pemerintah, melainkan tanggung jawab kita semua mulai dari tindakan sederhana:</p>
      <ul>
        <li><strong>Menerapkan Prinsip 3R:</strong>
          <ul>
            <li><strong>Reduce (Mengurangi):</strong> Mengurangi penggunaan barang sekali pakai seperti kantong kresek dan sedotan plastik.</li>
            <li><strong>Reuse (Memakai Ulang):</strong> Menggunakan kembali barang yang masih layak, misalnya membawa botol minum (<em>tumbler</em>), kotak bekal, dan tas belanja kain.</li>
            <li><strong>Recycle (Mendaur Ulang):</strong> Mengolah sampah menjadi barang baru yang bermanfaat, seperti mengolah sampah daun/sisa makanan menjadi pupuk kompos atau botol bekas menjadi pot tanaman.</li>
          </ul>
        </li>
        <li><strong>Menanam Pohon (Reboisasi / Penghijauan):</strong> Menanam kembali hutan gundul serta menanam tanaman di halaman rumah dan sekolah agar udara bersih, sejuk, dan air hujan mudah meresap ke tanah.</li>
        <li><strong>Menerapkan Tebang Pilih:</strong> Hanya menebang pohon yang sudah tua dan segera menanam bibit baru sebagai penggantinya.</li>
        <li><strong>Menghemat Air, Listrik, dan Bahan Bakar:</strong> Mematikan lampu saat tidak dipakai serta berjalan kaki atau bersepeda untuk jarak dekat agar mengurangi asap polusi.</li>
      </ul>
    `,
    catatan: "Trik hafal 3R: Reduce = kurangi dari awal, Reuse = pakai lagi benda yang sama, Recycle = ubah bentuk sampah menjadi barang baru."
  }
],
      latihan: [
  {
    id: "b6-l1",
    soal: "Indonesia memiliki kekayaan alam yang sangat melimpah, seperti minyak bumi, gas alam, batu bara, dan emas. Kekayaan alam tersebut digolongkan sebagai sumber daya alam yang tidak dapat diperbarui karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "berasal dari makhluk hidup yang berkembang biak cepat",
      "hanya bisa ditemukan di wilayah pegunungan yang dingin",
      "jumlahnya terbatas dan butuh waktu jutaan tahun untuk terbentuk kembali",
      "selalu tersedia terus-menerus tanpa pernah habis meskipun dipakai boros"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (jumlahnya terbatas dan butuh waktu jutaan tahun untuk terbentuk kembali).</strong></p>
      <p><strong>Sumber daya alam (SDA) tidak dapat diperbarui</strong> seperti minyak bumi, gas alam, batu bara, emas, besi, dan nikel memiliki ketersediaan terbatas. Jika terus diambil secara berlebihan, kekayaan alam ini dapat habis karena proses pembentukannya memakan waktu hingga jutaan tahun.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "SDA tidak dapat diperbarui = jumlah terbatas dan butuh jutaan tahun untuk terbentuk kembali (minyak bumi, gas alam, batu bara, barang tambang)."
  },
  {
    id: "b6-l2",
    soal: "Di sebuah desa terdapat sawah padi, peternakan sapi, aliran sungai jernih, dan perbukitan batu kapur. Berdasarkan asalnya, kelompok yang termasuk sumber daya alam hayati adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "padi dan sapi",
      "air sungai dan batu kapur",
      "padi dan air sungai",
      "sapi dan batu kapur"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (padi dan sapi).</strong></p>
      <ul>
        <li><strong>SDA hayati</strong> berasal dari makhluk hidup, yaitu tumbuhan (padi) dan hewan (sapi).</li>
        <li><strong>SDA nonhayati</strong> berasal dari benda tak hidup, seperti air, tanah, sinar matahari, dan batu kapur.</li>
      </ul>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Hayati = berasal dari makhluk hidup (tumbuhan & hewan); Nonhayati = berasal dari benda tak hidup (air, tanah, tambang)."
  },
  {
    id: "b6-l3",
    soal: "Untuk membuat pakaian hangat dari kain wol, kain katun, dan kain sutra, manusia memanfaatkan kekayaan alam di sekitarnya. Pasangan sumber daya alam yang dimanfaatkan untuk memenuhi kebutuhan sandang (pakaian) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kayu jati, pasir, dan tanah liat",
      "tanaman kapas, ulat sutra, dan bulu domba",
      "jahe, kunyit, dan temulawak",
      "minyak bumi, batu bara, dan gas alam"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (tanaman kapas, ulat sutra, dan bulu domba).</strong></p>
      <p>Pemanfaatan SDA sesuai bidang kebutuhannya:</p>
      <ul>
        <li><strong>Sandang (pakaian):</strong> tanaman kapas (kain katun), ulat sutra (kain sutra), dan bulu domba (kain wol).</li>
        <li><strong>Papan (tempat tinggal):</strong> kayu jati, bambu, pasir, batu, dan tanah liat.</li>
        <li><strong>Kesehatan:</strong> jahe, kunyit, temulawak, dan daun sirih.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kebutuhan pokok dari SDA: Pangan (makanan), Sandang (pakaian: kapas, sutra, wol), dan Papan (tempat tinggal: kayu, batu, tanah liat)."
  },
  {
    id: "b6-l4",
    soal: "Perhatikan bagan pengelompokan sumber daya alam berdasarkan ketersediaannya berikut! Contoh yang tepat untuk mengisi kotak X dan kotak Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="220" rx="14" fill="#f8fafc"/>

      <!-- Judul Bagan -->
      <rect x="150" y="16" width="300" height="38" rx="10" fill="#16a34a"/>
      <text x="300" y="40" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#ffffff">Jenis Sumber Daya Alam (SDA)</text>

      <!-- Garis Penghubung -->
      <line x1="300" y1="54" x2="300" y2="74" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="74" x2="450" y2="74" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="74" x2="150" y2="94" stroke="#64748b" stroke-width="2"/>
      <line x1="450" y1="74" x2="450" y2="94" stroke="#64748b" stroke-width="2"/>

      <!-- Cabang Kiri -->
      <rect x="36" y="94" width="228" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="150" y="117" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">Dapat Diperbarui</text>

      <rect x="36" y="138" width="228" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="150" y="162" text-anchor="middle" font-size="11.5" fill="#475569">Air, sinar matahari, tanah</text>
      <text x="150" y="185" text-anchor="middle" font-size="14" font-weight="bold" fill="#15803d">X</text>

      <!-- Cabang Kanan -->
      <rect x="336" y="94" width="228" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="450" y="117" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#9a3412">Tidak Dapat Diperbarui</text>

      <rect x="336" y="138" width="228" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="450" y="162" text-anchor="middle" font-size="11.5" fill="#475569">Minyak bumi, gas alam</text>
      <text x="450" y="185" text-anchor="middle" font-size="14" font-weight="bold" fill="#c2410c">Y</text>
    </svg>`,
    gambarCaption: "Bagan pembagian sumber daya alam berdasarkan ketersediaannya: X adalah contoh SDA dapat diperbarui (tumbuhan dan hewan) dan Y adalah contoh SDA tidak dapat diperbarui (batu bara dan nikel).",
    opsi: [
      "batu bara dan tumbuhan",
      "emas dan hewan ternak",
      "nikel dan udara",
      "tumbuhan dan batu bara"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (tumbuhan dan batu bara).</strong></p>
      <ul>
        <li><strong>X (SDA dapat diperbarui):</strong> kekayaan alam yang dapat pulih atau berkembang biak kembali, contohnya <strong>tumbuhan</strong>, hewan, air, udara, dan sinar matahari.</li>
        <li><strong>Y (SDA tidak dapat diperbarui):</strong> kekayaan alam yang terbatas dan bisa habis, contohnya <strong>batu bara</strong>, minyak bumi, gas alam, emas, besi, dan nikel.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Pastikan urutan jawabannya sesuai: X harus dari kelompok dapat diperbarui (tumbuhan/hewan/udara), Y harus dari barang tambang/fosil."
  },
  {
    id: "b6-l5",
    soal: "Saat nenek merasa kurang enak badan, ibu merebus rimpang jahe, kunyit, dan temulawak dari kebun belakang rumah untuk dibuat minuman jamu tradisional. Contoh tersebut menunjukkan pemanfaatan sumber daya alam dalam bidang ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kesehatan",
      "papan",
      "sandang",
      "energi listrik"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (kesehatan).</strong></p>
      <p>Tanaman obat keluarga (TOGA) seperti jahe, kunyit, temulawak, lidah buaya, dan daun sirih dimanfaatkan manusia dalam bidang <strong>kesehatan</strong> sebagai bahan obat tradisional (jamu) dan menjaga daya tahan tubuh.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Jahe, kunyit, temulawak, lidah buaya, dan daun sirih = manfaat SDA di bidang KESEHATAN."
  },
  {
    id: "b6-l6",
    soal: "Pada pagi hari langit di kota Rina terlihat sangat cerah, namun menjelang sore tiba-tiba turun hujan deras disertai angin. Kondisi udara yang cepat berubah dalam waktu singkat (harian atau jam) disebut ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "iklim",
      "musim",
      "cuaca",
      "pemanasan global"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (cuaca).</strong></p>
      <p>Perbedaan rentang waktu antara cuaca, musim, dan iklim adalah:</p>
      <ul>
        <li><strong>Cuaca:</strong> keadaan udara di suatu tempat dalam waktu singkat (jam atau harian).</li>
        <li><strong>Musim:</strong> keadaan cuaca yang berlangsung selama beberapa bulan (Indonesia memiliki musim hujan dan musim kemarau).</li>
        <li><strong>Iklim:</strong> pola rata-rata cuaca di wilayah luas dalam waktu sangat panjang (puluhan tahun).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Beda waktunya jelas: Cuaca = harian/sebentar, Musim = bulanan, Iklim = puluhan tahun."
  },
  {
    id: "b6-l7",
    soal: "Akhir-akhir ini, suhu udara di berbagai belahan bumi terasa semakin panas, musim hujan dan kemarau menjadi tidak menentu, serta es di kutub terus mencair. Penyebab utama terjadinya pemanasan global dan perubahan iklim tersebut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "banyaknya warga yang menanam pohon di pekarangan rumah",
      "menumpuknya gas buang dari asap kendaraan, pabrik, dan pembakaran hutan di atmosfer",
      "penggunaan botol minum isi ulang dan tas belanja kain di pasar",
      "berubahnya cuaca dari pagi yang cerah menjadi hujan di sore hari"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (menumpuknya gas buang dari asap kendaraan, pabrik, dan pembakaran hutan di atmosfer).</strong></p>
      <p><strong>Pemanasan global</strong> terjadi karena gas buang hasil pembakaran (dari kendaraan bermotor, pabrik, dan kebakaran hutan) menumpuk di atmosfer lalu memerangkap panas matahari. Akibatnya suhu bumi naik dan memicu <strong>perubahan iklim</strong> serta cuaca ekstrem.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Asap kendaraan, pabrik, dan kebakaran hutan memerangkap panas di atmosfer → pemanasan global → perubahan iklim."
  },
  {
    id: "b6-l8",
    soal: "Perhatikan gambar kondisi lereng bukit berikut! Jika hujan deras terus mengguyur wilayah tersebut, bencana alam yang paling rawan terjadi akibat hilangnya akar pohon sebagai penyerap air adalah ....",
    gambar: "img/ipas4-bab6-soal-deforestasi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi lereng bukit yang hutannya gundul penuh tunggul kayu bekas penebangan liar di bawah awan hujan gelap (tanpa teks keterangan bencana).",
    opsi: [
      "gempa bumi dan gunung meletus",
      "kekeringan dan badai salju",
      "tsunami dan angin topan",
      "banjir dan tanah longsor"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (banjir dan tanah longsor).</strong></p>
      <p>Penggundulan hutan atau <strong>deforestasi</strong> akibat penebangan liar membuat tanah kehilangan akar-akar pohon yang berfungsi menyerap air hujan dan menahan struktur tanah. Saat hujan deras turun, air langsung mengalir deras dan tanah mudah runtuh sehingga memicu <strong>banjir dan tanah longsor</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Deforestasi (hutan gundul) menghilangkan akar penyerap air → rawan banjir dan tanah longsor saat hujan deras."
  },
  {
    id: "b6-l9",
    soal: "Membuang sampah kantong plastik secara sembarangan ke selokan dan sungai sangat berbahaya bagi kelestarian lingkungan karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "plastik butuh waktu ratusan tahun untuk terurai, menyumbat aliran air, dan membahayakan ikan",
      "plastik cepat membusuk dalam dua hari sehingga membuat air sungai menjadi terlalu subur",
      "sampah plastik dapat berubah otomatis menjadi pupuk kompos bagi tumbuhan air",
      "plastik membuat aliran air sungai menjadi semakin jernih dan bebas banjir"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (plastik butuh waktu ratusan tahun untuk terurai, menyumbat aliran air, dan membahayakan ikan).</strong></p>
      <p>Sampah plastik sangat sulit hancur di alam (membutuhkan ratusan tahun untuk terurai). Jika menumpuk di selokan atau sungai, plastik akan menyumbat saluran air (penyebab banjir) dan mencemari perairan sehingga membahayakan ikan serta hewan laut lainnya.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Bahaya sampah plastik: sangat sulit terurai (ratusan tahun), menyumbat sungai (banjir), dan membahayakan satwa air."
  },
  {
    id: "b6-l10",
    soal: "Perhatikan diagram prinsip 3R dalam mengelola sampah berikut! Kegiatan yang tepat sesuai dengan langkah (1) dan langkah (3) secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="190" rx="14" fill="#f8fafc"/>

      <!-- Kartu (1): Reduce -->
      <rect x="20" y="18" width="172" height="154" rx="12" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>
      <rect x="20" y="18" width="172" height="36" rx="12" fill="#fee2e2"/>
      <text x="106" y="41" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#991b1b">(1) REDUCE</text>
      <circle cx="106" cy="92" r="22" fill="#fef2f2" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="94" y1="92" x2="118" y2="92" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
      <text x="106" y="142" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Mengurangi</text>

      <!-- Kartu (2): Reuse -->
      <rect x="214" y="18" width="172" height="154" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>
      <rect x="214" y="18" width="172" height="36" rx="12" fill="#dbeafe"/>
      <text x="300" y="41" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e40af">(2) REUSE</text>
      <circle cx="300" cy="92" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <path d="M 291 86 A 11 11 0 1 1 291 98" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"/>
      <polygon points="287,82 295,86 290,92" fill="#2563eb"/>
      <text x="300" y="142" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Memakai Ulang</text>

      <!-- Kartu (3): Recycle -->
      <rect x="408" y="18" width="172" height="154" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>
      <rect x="408" y="18" width="172" height="36" rx="12" fill="#dcfce7"/>
      <text x="494" y="41" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#166534">(3) RECYCLE</text>
      <circle cx="494" cy="92" r="22" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.4"/>
      <polygon points="494,80 505,100 483,100" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="494" y="142" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Mendaur Ulang</text>
    </svg>`,
    gambarCaption: "Diagram prinsip pengelolaan sampah 3R: (1) Reduce (mengurangi penggunaan barang sekali pakai), (2) Reuse (memakai ulang barang layak pakai), dan (3) Recycle (mendaur ulang sampah menjadi barang baru).",
    opsi: [
      "mengolah daun kering jadi kompos dan memakai botol minum tumbler",
      "membawa tas belanja kain dan menolak sedotan plastik",
      "mengurangi pemakaian kantong kresek dan mengolah botol bekas menjadi pot tanaman",
      "membakar sampah plastik dan menimbun kaleng bekas di halaman"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (mengurangi pemakaian kantong kresek dan mengolah botol bekas menjadi pot tanaman).</strong></p>
      <ul>
        <li><strong>(1) Reduce (Mengurangi):</strong> mengurangi penggunaan barang sekali pakai dari awal, seperti kantong kresek dan sedotan plastik.</li>
        <li><strong>(2) Reuse (Memakai ulang):</strong> memakai kembali barang yang masih layak, seperti membawa <em>tumbler</em> dan tas kain.</li>
        <li><strong>(3) Recycle (Mendaur ulang):</strong> mengolah sampah menjadi barang baru yang bermanfaat, seperti botol bekas menjadi pot tanaman atau daun kering menjadi pupuk kompos.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Reduce = kurangi dari awal; Reuse = pakai lagi benda yang sama; Recycle = ubah bentuk sampah menjadi barang baru."
  },
  {
    id: "b6-l11",
    soal: "Untuk memanfaatkan kayu dari hutan secara bertanggung jawab agar hutan tidak menjadi gundul, perusahaan kayu dan masyarakat wajib menerapkan sistem tebang pilih. Makna dari sistem tebang pilih adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "menebang seluruh pohon di hutan agar lahan cepat terbuka",
      "hanya menebang pohon yang sudah tua lalu segera menanam bibit baru sebagai penggantinya",
      "membakar sisa ranting dan semak di hutan agar tanah mudah ditanami",
      "melarang semua orang menanam pohon baru di sekitar kawasan hutan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (hanya menebang pohon yang sudah tua lalu segera menanam bibit baru sebagai penggantinya).</strong></p>
      <p><strong>Tebang pilih</strong> adalah cara pemanfaatan hasil hutan secara lestari dengan memilih hanya pohon yang sudah tua atau cukup umur untuk ditebang, sementara pohon muda dibiarkan tumbuh, disertai penanaman bibit baru (reboisasi) sebagai penggantinya.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tebang pilih = tebang pohon yang sudah tua saja + tanam bibit baru agar kelestarian hutan terjaga."
  },
  {
    id: "b6-l12",
    soal: "Mitigasi perubahan iklim dapat dimulai dari kebiasaan sederhana siswa kelas IV SD di rumah dan sekolah. Berikut ini yang merupakan contoh nyata upaya mitigasi perubahan iklim adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "meminta diantar menggunakan mobil pribadi meski jarak sekolah sangat dekat",
      "membiarkan lampu dan kipas angin kelas menyala saat jam pulang sekolah",
      "membeli minuman kemasan gelas plastik setiap hari lalu membuangnya ke selokan",
      "menanam tanaman di halaman sekolah, membawa tumbler, dan bersepeda untuk jarak dekat"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (menanam tanaman di halaman sekolah, membawa tumbler, dan bersepeda untuk jarak dekat).</strong></p>
      <p><strong>Mitigasi perubahan iklim</strong> adalah usaha mengurangi penyebab dan dampak buruk perubahan iklim, antara lain dengan menanam pohon (penghijauan untuk menyerap karbon dioksida), mengurangi sampah plastik (membawa <em>tumbler</em>), serta menghemat energi dan mengurangi asap kendaraan dengan berjalan kaki atau bersepeda.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Aksi mitigasi perubahan iklim oleh siswa: tanam pohon, terapkan 3R, hemat listrik/air, dan jalan kaki atau bersepeda untuk jarak dekat."
  }
],
      sas: [
  {
    id: "b6-s1",
    soal: "Air bersih dan tumbuhan di hutan sama-sama termasuk sumber daya alam yang dapat diperbarui karena dapat pulih kembali secara alami. Meskipun demikian, kita tetap dilarang mencemari sungai atau menebang pohon secara sembarangan karena ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "air dan tumbuhan akan langsung berubah menjadi barang tambang",
      "keduanya tetap bisa rusak, tercemar, atau punah jika tidak dijaga kelestariannya",
      "keduanya membutuhkan waktu jutaan tahun untuk terbentuk kembali",
      "air dan tumbuhan hanya bisa dimanfaatkan oleh hewan di hutan"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (keduanya tetap bisa rusak, tercemar, atau punah jika tidak dijaga kelestariannya).</strong></p>
      <p>Walaupun air dan tumbuhan digolongkan sebagai <strong>SDA dapat diperbarui</strong>, ketersediaannya tetap bergantung pada keseimbangan alam. Jika air terus dicemari limbah dan tumbuhan ditebang liar tanpa ditanam kembali, kualitas air akan rusak dan jenis tumbuhan tertentu bisa punah.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "SDA dapat diperbarui bukan berarti boleh dirusak—tanpa pelestarian, air bisa tercemar dan tumbuhan/hewan tetap bisa punah."
  },
  {
    id: "b6-s2",
    soal: "Pak Rudi sedang membangun rumah untuk keluarganya. Ia memanfaatkan kayu jati untuk rangka atap dan pintu, tanah liat yang dibakar menjadi batu bata dan genteng, serta pasir untuk campuran semen. Pemanfaatan sumber daya alam tersebut ditujukan untuk memenuhi kebutuhan bidang ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "pangan (makanan)",
      "sandang (pakaian)",
      "kesehatan",
      "papan (tempat tinggal)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (papan (tempat tinggal)).</strong></p>
      <p>Kayu jati, bambu, pasir, batu, dan tanah liat merupakan sumber daya alam yang diolah untuk membuat rumah, perabotan, batu bata, serta genteng guna memenuhi kebutuhan <strong>papan (tempat tinggal)</strong>.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kayu, bambu, pasir, batu, dan tanah liat = bahan baku SDA untuk bidang PAPAN (tempat tinggal)."
  },
  {
    id: "b6-s3",
    soal: "Perhatikan diagram perbandingan rentang waktu kondisi udara di bumi berikut! Istilah yang tepat untuk mengisi kotak (2) dan kotak (3) secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b6-s3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="185" rx="14" fill="#f8fafc"/>

      <!-- Kotak (1): Cuaca -->
      <rect x="20" y="26" width="160" height="132" rx="12" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
      <rect x="20" y="26" width="160" height="36" rx="12" fill="#e0f2fe"/>
      <text x="100" y="49" text-anchor="middle" font-size="14" font-weight="bold" fill="#075985">Cuaca</text>
      <text x="100" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Waktu Singkat</text>
      <text x="100" y="118" text-anchor="middle" font-size="11" fill="#64748b">(Jam atau harian)</text>

      <!-- Panah 1 -->
      <line x1="184" y1="92" x2="214" y2="92" stroke="#64748b" stroke-width="2.2" marker-end="url(#panah-b6-s3)"/>

      <!-- Kotak (2): Musim -->
      <rect x="220" y="26" width="160" height="132" rx="12" fill="#ffffff" stroke="#fbbf24" stroke-width="1.8"/>
      <rect x="220" y="26" width="160" height="36" rx="12" fill="#fef08a"/>
      <text x="300" y="49" text-anchor="middle" font-size="15" font-weight="bold" fill="#854d0e">(2)</text>
      <text x="300" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Waktu Menengah</text>
      <text x="300" y="118" text-anchor="middle" font-size="11" fill="#64748b">(Beberapa bulan)</text>

      <!-- Panah 2 -->
      <line x1="384" y1="92" x2="414" y2="92" stroke="#64748b" stroke-width="2.2" marker-end="url(#panah-b6-s3)"/>

      <!-- Kotak (3): Iklim -->
      <rect x="420" y="26" width="160" height="132" rx="12" fill="#ffffff" stroke="#fb923c" stroke-width="1.8"/>
      <rect x="420" y="26" width="160" height="36" rx="12" fill="#ffedd5"/>
      <text x="500" y="49" text-anchor="middle" font-size="15" font-weight="bold" fill="#9a3412">(3)</text>
      <text x="500" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Waktu Sangat Lama</text>
      <text x="500" y="118" text-anchor="middle" font-size="11" fill="#64748b">(Puluhan tahun)</text>
    </svg>`,
    gambarCaption: "Diagram urutan rentang waktu kondisi udara: Cuaca (jam/harian), (2) Musim (beberapa bulan, seperti musim hujan dan kemarau), dan (3) Iklim (pola rata-rata puluhan tahun).",
    opsi: [
      "musim dan iklim",
      "iklim dan musim",
      "pemanasan global dan musim",
      "cuaca ekstrem dan iklim"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (musim dan iklim).</strong></p>
      <ul>
        <li><strong>(2) Musim:</strong> keadaan cuaca yang berlangsung selama beberapa bulan (di Indonesia terdapat musim hujan dan musim kemarau).</li>
        <li><strong>(3) Iklim:</strong> pola rata-rata cuaca di suatu wilayah luas dalam jangka waktu yang sangat panjang (puluhan tahun).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Urutan dari waktu terpendek ke terpanjang: Cuaca (harian) → Musim (bulanan) → Iklim (puluhan tahun)."
  },
  {
    id: "b6-s4",
    soal: "Perhatikan gambar aktivitas pabrik yang tidak ramah lingkungan berikut! Dua jenis pencemaran (polusi) yang langsung terjadi akibat tindakan pada gambar adalah ....",
    gambar: "img/ipas4-bab6-sas-polusi.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi sebuah pabrik yang membuang asap hitam pekat dari cerobong tinggi ke langit sekaligus mengalirkan limbah cair berwarna gelap melalui pipa langsung ke aliran sungai di sebelahnya (tanpa teks keterangan jenis polusi).",
    opsi: [
      "pencemaran tanah dan pencemaran suara",
      "pencemaran udara dan pencemaran cahaya",
      "pencemaran udara dan pencemaran air",
      "pencemaran air dan deforestasi"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (pencemaran udara dan pencemaran air).</strong></p>
      <ul>
        <li>Asap hitam pekat dari cerobong pabrik yang dilepas ke langit menyebabkan <strong>pencemaran udara</strong>.</li>
        <li>Limbah cair pabrik yang dibuang langsung ke sungai menyebabkan <strong>pencemaran air</strong> yang membahayakan ekosistem sungai.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Limbah dibuang ke sungai = pencemaran air; asap pabrik/kendaraan = pencemaran udara; limbah kimia merusak kesuburan tanah = pencemaran tanah."
  },
  {
    id: "b6-s5",
    soal: "Dalam proyek peduli lingkungan di sekolah, Kelompok A membiasakan diri membawa kotak bekal dan botol minum (tumbler) sendiri setiap hari agar tidak membeli kemasan sekali pakai. Sementara itu, Kelompok B mengumpulkan daun kering di halaman sekolah untuk diolah menjadi pupuk kompos. Prinsip 3R yang diterapkan Kelompok A dan Kelompok B secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Recycle dan Reduce",
      "Reuse dan Recycle",
      "Reduce dan Reuse",
      "Recycle dan Reuse"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (Reuse dan Recycle).</strong></p>
      <ul>
        <li><strong>Kelompok A (Reuse / Memakai Ulang):</strong> menggunakan kembali barang yang masih layak dipakai berulang-ulang, seperti kotak bekal dan botol minum (<em>tumbler</em>).</li>
        <li><strong>Kelompok B (Recycle / Mendaur Ulang):</strong> mengolah sampah (daun kering) menjadi produk baru yang bermanfaat (pupuk kompos).</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Memakai benda yang sama berulang kali (tumbler/kotak bekal) = REUSE; mengolah sampah jadi barang baru (kompos/kerajinan) = RECYCLE."
  }
],
    },
    
    // =====================================================================
    // BAB 7 (Hapus dari garis atas BAB 7 sampai kurung '},' jika hanya 6 bab)
    // =====================================================================
    {
      id: "bab-7",
      nomor: 7,
      judul: "Nilai Mata Uang dan Pengelolaan Keuangan",

      materi: [
  {
    judul: "Mengenal Mata Uang Rupiah (Kertas dan Logam)",
    gambar: "img/ipas4-bab7-mata-uang-rupiah.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi berbagai pecahan uang kertas dan uang logam Rupiah yang berlaku resmi di Indonesia.",
    isi: `
      <p>Setiap negara memiliki mata uang resmi sendiri. Mata uang resmi negara Indonesia adalah <strong>Rupiah</strong> yang disingkat <strong>Rp</strong> dan diterbitkan oleh <strong>Bank Indonesia (BI)</strong>.</p>
      <p>Uang Rupiah yang kita gunakan sehari-hari terdiri atas dua jenis:</p>
      <ul>
        <li><strong>Uang Logam:</strong> Terbuat dari bahan logam yang kuat dan tahan lama. Pecahan yang berlaku antara lain <strong>Rp100, Rp200, Rp500, dan Rp1.000</strong>.</li>
        <li><strong>Uang Kertas:</strong> Terbuat dari bahan kertas khusus berbahan serat kapas yang tidak mudah robek. Pecahan yang berlaku meliputi <strong>Rp1.000, Rp2.000, Rp5.000, Rp10.000, Rp20.000, Rp50.000, Rp75.000 (uang peringatan), dan Rp100.000</strong>.</li>
      </ul>
      <div class="formula-box"><strong>Cek Keaslian Uang Kertas dengan 3D:</strong><br>Dilihat (warna &amp; benang pengaman) • Diraba (terasa kasar pada angka &amp; gambar) • Diterawang (muncul tanda air pahlawan)</div>
      <p>Kita juga harus merawat uang Rupiah dengan tidak melipat terlalu keras, tidak mencoret, tidak membasahi, dan tidak meremasnya.</p>
    `,
    catatan: "Tips cepat ingat: Penulisan nilai uang yang benar adalah tanpa spasi setelah Rp dan memakai tanda titik untuk ribuan, contohnya Rp10.000."
  },
  {
    judul: "Alat Pembayaran Tunai dan Nontunai (Digital)",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 198" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="198" rx="12" fill="#f8fafc"/>
      <!-- Judul Bagan -->
      <rect x="85" y="14" width="250" height="32" rx="8" fill="#0284c7"/>
      <text x="210" y="34" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">Cara Pembayaran Sehari-hari</text>

      <!-- Garis Penghubung -->
      <line x1="210" y1="46" x2="210" y2="60" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="60" x2="312" y2="60" stroke="#64748b" stroke-width="1.8"/>
      <line x1="108" y1="60" x2="108" y2="74" stroke="#64748b" stroke-width="1.8"/>
      <line x1="312" y1="60" x2="312" y2="74" stroke="#64748b" stroke-width="1.8"/>

      <!-- Cabang Kiri: Tunai -->
      <rect x="16" y="74" width="184" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="108" y="92" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Pembayaran Tunai</text>

      <rect x="16" y="106" width="184" height="78" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="26" y="125" font-size="10.2" fill="#334155">• Pakai uang fisik langsung</text>
      <text x="26" y="144" font-size="10.2" fill="#334155">• Uang kertas &amp; uang logam</text>
      <text x="26" y="163" font-size="10.2" fill="#334155">• Bisa dipakai di mana saja</text>

      <!-- Cabang Kanan: Nontunai -->
      <rect x="220" y="74" width="184" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <text x="312" y="92" text-anchor="middle" font-size="11" font-weight="bold" fill="#075985">Pembayaran Nontunai</text>

      <rect x="220" y="106" width="184" height="78" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="230" y="125" font-size="10.2" fill="#334155">• Kartu uang elektronik</text>
      <text x="230" y="144" font-size="10.2" fill="#334155">• Kartu debit / transfer bank</text>
      <text x="230" y="163" font-size="10.2" fill="#334155">• Dompet digital &amp; QRIS</text>
    </svg>`,
    gambarCaption: "Perbandingan jenis pembayaran tunai menggunakan uang fisik dan pembayaran nontunai secara digital.",
    isi: `
      <p>Seiring perkembangan teknologi, transaksi jual beli kini tidak hanya menggunakan uang fisik (<strong>tunai</strong>), tetapi juga menggunakan alat pembayaran <strong>nontunai (digital)</strong>.</p>
      <ul>
        <li><strong>Uang Elektronik (<em>E-Money</em>):</strong> Berbentuk kartu yang diisi saldo untuk membayar tol, kereta, atau bus secara cepat dengan cara ditempelkan.</li>
        <li><strong>Dompet Digital (<em>E-Wallet</em>) dan QRIS:</strong> Aplikasi penyimpanan uang di ponsel yang memudahkan pembayaran cukup dengan memindai kode kotak (<em>QR code</em>) di kasir.</li>
        <li><strong>Kartu Debit / ATM:</strong> Kartu dari bank yang langsung memotong saldo tabungan saat digunakan untuk berbelanja.</li>
      </ul>
      <p>Pembayaran digital sangat praktis karena tidak perlu membawa banyak uang tunai dan tidak repot mencari uang kembalian. Meski begitu, penggunaannya tetap harus bijak, hemat, dan selalu dalam pengawasan orang tua.</p>
    `,
    catatan: "Jebakan umum: Saldo di dompet digital atau kartu elektronik tetaplah uang asli! Jangan boros hanya karena tidak melihat uang kertas yang keluar."
  },
  {
    judul: "Fungsi Utama Uang dalam Kehidupan Sehari-hari",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 168" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="420" height="168" rx="12" fill="#f8fafc"/>

      <!-- Kartu 1: Alat Tukar -->
      <rect x="14" y="14" width="124" height="140" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
      <rect x="14" y="14" width="124" height="30" rx="10" fill="#dcfce7"/>
      <text x="76" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">1. ALAT TUKAR</text>
      <circle cx="76" cy="70" r="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <path d="M 67 66 L 83 66 M 79 62 L 83 66 L 79 70" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 85 74 L 69 74 M 73 70 L 69 74 L 73 78" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="76" y="106" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#334155">Jual Beli Mudah</text>
      <text x="76" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Menukar uang</text>
      <text x="76" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">dengan barang/jasa</text>

      <!-- Kartu 2: Satuan Hitung -->
      <rect x="148" y="14" width="124" height="140" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <rect x="148" y="14" width="124" height="30" rx="10" fill="#dbeafe"/>
      <text x="210" y="34" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e40af">2. SATUAN HITUNG</text>
      <circle cx="210" cy="70" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="210" y="75" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563eb">Rp</text>
      <text x="210" y="106" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#334155">Pengukur Harga</text>
      <text x="210" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Menentukan nilai</text>
      <text x="210" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">harga suatu barang</text>

      <!-- Kartu 3: Penyimpan Nilai -->
      <rect x="282" y="14" width="124" height="140" rx="10" fill="#ffffff" stroke="#fdba74" stroke-width="1.5"/>
      <rect x="282" y="14" width="124" height="30" rx="10" fill="#ffedd5"/>
      <text x="344" y="34" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#9a3412">3. PENYIMPAN NILAI</text>
      <circle cx="344" cy="70" r="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <rect x="335" y="64" width="18" height="13" rx="2" fill="none" stroke="#ea580c" stroke-width="2"/>
      <line x1="340" y1="68" x2="348" y2="68" stroke="#ea580c" stroke-width="2"/>
      <text x="344" y="106" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#334155">Bisa Ditabung</text>
      <text x="344" y="122" text-anchor="middle" font-size="9.5" fill="#64748b">Disimpan untuk</text>
      <text x="344" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">kebutuhan nanti</text>
    </svg>`,
    gambarCaption: "Tiga fungsi utama uang yang memudahkan kegiatan ekonomi manusia setiap hari.",
    isi: `
      <p>Dahulu, sebelum uang ditemukan, orang memenuhi kebutuhan dengan cara <strong>barter</strong>, yaitu menukar barang dengan barang lain (misalnya menukar beras dengan ikan). Namun, barter sering menyulitkan karena belum tentu kedua pihak saling membutuhkan barang yang ditukar.</p>
      <p>Kehadiran uang menyelesaikan masalah tersebut melalui <strong>tiga fungsi utama</strong>:</p>
      <ul>
        <li><strong>Sebagai Alat Tukar:</strong> Uang diterima semua orang untuk membeli barang atau membayar jasa, seperti membeli alat tulis di toko atau membayar ongkos angkutan.</li>
        <li><strong>Sebagai Alat Satuan Hitung (Pengukur Nilai):</strong> Uang digunakan untuk menunjukkan harga barang sehingga mudah dibandingkan. Contoh: harga pensil Rp3.000 dan harga buku tulis Rp6.000, berarti harga buku dua kali lipat harga pensil.</li>
        <li><strong>Sebagai Alat Penyimpan Nilai:</strong> Uang dapat disimpan atau ditabung tanpa cepat rusak sehingga nilainya bisa digunakan untuk keperluan di masa mendatang.</li>
      </ul>
    `,
    catatan: "Kata kunci soal: Membayar belanjaan = alat tukar; melihat label harga barang = satuan hitung; memasukkan uang ke celengan/bank = penyimpan nilai."
  },
  {
    judul: "Membedakan Kebutuhan dan Keinginan",
    gambar: "img/ipas4-bab7-kebutuhan-keinginan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi perbandingan antara kebutuhan pokok (makanan sehat, seragam, buku sekolah) dan keinginan (mainan baru, jajan berlebihan).",
    isi: `
      <p>Agar tidak kehabisan uang sebelum waktunya, langkah paling penting adalah mampu membedakan mana yang termasuk <strong>kebutuhan</strong> dan mana yang hanya <strong>keinginan</strong>.</p>
      <table>
        <tr>
          <th>Pembeda</th>
          <th>Kebutuhan</th>
          <th>Keinginan</th>
        </tr>
        <tr>
          <td><strong>Pengertian</strong></td>
          <td>Segala sesuatu yang <strong>harus dipenuhi</strong> agar hidup sehat, aman, dan aktivitas berjalan baik.</td>
          <td>Sesuatu yang <strong>bersifat tambahan</strong> untuk kesenangan atau kepuasan semata.</td>
        </tr>
        <tr>
          <td><strong>Sifatnya</strong></td>
          <td>Wajib didahulukan dan tidak bisa ditunda terlalu lama.</td>
          <td>Boleh ditunda atau tidak dibeli jika uang sedang terbatas.</td>
        </tr>
        <tr>
          <td><strong>Contoh</strong></td>
          <td>Makanan bergizi, air minum, pakaian, rumah, obat saat sakit, dan buku sekolah.</td>
          <td>Mainan mahal terbaru, jajan es krim setiap hari, atau sepatu baru padahal sepatu lama masih bagus.</td>
        </tr>
      </table>
      <p>Berdasarkan tingkat kepentingannya, kebutuhan manusia meliputi <strong>kebutuhan primer</strong> (paling pokok: pangan/makanan, sandang/pakaian, papan/tempat tinggal), <strong>kebutuhan sekunder</strong> (pelengkap seperti sepeda atau lemari), dan <strong>kebutuhan tersier</strong> (barang mewah).</p>
    `,
    catatan: "Trik cepat bedakan di soal: Tanya pada dirimu, 'Kalau tidak dibeli sekarang, apakah kesehatan atau belajarku terganggu?' Jika YA = Kebutuhan; jika TIDAK = Keinginan."
  },
  {
    judul: "Cara Mengelola Keuangan Secara Bijak dan Menabung",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 420 176" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-uang" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="420" height="176" rx="12" fill="#f8fafc"/>

      <!-- Sumber Uang -->
      <rect x="16" y="56" width="108" height="64" rx="10" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
      <text x="70" y="83" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#854d0e">Uang Saku</text>
      <text x="70" y="101" text-anchor="middle" font-size="10" fill="#a16207">Dikelola Bijak</text>

      <!-- Panah Pembagian -->
      <line x1="124" y1="74" x2="176" y2="38" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-uang)"/>
      <line x1="124" y1="88" x2="176" y2="88" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-uang)"/>
      <line x1="124" y1="102" x2="176" y2="138" stroke="#475569" stroke-width="1.8" marker-end="url(#panah-uang)"/>

      <!-- Pos 1: Kebutuhan -->
      <rect x="182" y="16" width="222" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="194" y="34" font-size="11" font-weight="bold" fill="#166534">1. Kebutuhan Utama (Prioritas)</text>
      <text x="194" y="48" font-size="9.5" fill="#15803d">Makan sehat, alat tulis, dan perlengkapan sekolah</text>

      <!-- Pos 2: Menabung -->
      <rect x="182" y="68" width="222" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <text x="194" y="86" font-size="11" font-weight="bold" fill="#1e40af">2. Menabung &amp; Berbagi</text>
      <text x="194" y="100" font-size="9.5" fill="#1d4ed8">Disisihkan rutin untuk rencana masa depan</text>

      <!-- Pos 3: Keinginan -->
      <rect x="182" y="120" width="222" height="40" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="194" y="138" font-size="11" font-weight="bold" fill="#9a3412">3. Keinginan (Secukupnya)</text>
      <text x="194" y="152" font-size="9.5" fill="#c2410c">Jajan ringan atau hiburan jika anggaran cukup</text>
    </svg>`,
    gambarCaption: "Skema pembagian uang saku secara bijak berdasarkan urutan prioritas kebutuhan.",
    isi: `
      <p>Mengelola keuangan dengan bijak dapat dilatih sejak kelas 4 SD, dimulai dari cara kita mengatur uang saku. Berikut langkah-langkah praktisnya:</p>
      <ul>
        <li><strong>Susun Skala Prioritas:</strong> Dahulukan membeli barang yang paling dibutuhkan, bukan yang paling menarik mata.</li>
        <li><strong>Buat Rencana Anggaran Sederhana:</strong> Catat berapa uang yang dimiliki dan rencanakan penggunaannya sebelum berbelanja.</li>
        <li><strong>Biasakan Hidup Hemat:</strong> Membawa bekal makanan dan minum dari rumah membantu menghemat uang saku sekaligus lebih sehat.</li>
        <li><strong>Rutin Menabung:</strong> Sisihkan sebagian uang di celengan atau tabungan bank untuk mewujudkan rencana (misalnya membeli buku cerita atau sepeda) dan persiapan kebutuhan mendadak.</li>
      </ul>
      <p>Contoh rencana anggaran uang saku <strong>Rp50.000 untuk satu minggu</strong>:</p>
      <table>
        <tr>
          <th>Penggunaan</th>
          <th>Jenis</th>
          <th>Jumlah</th>
        </tr>
        <tr>
          <td>Makan siang / bekal sekolah</td>
          <td>Kebutuhan</td>
          <td>Rp20.000</td>
        </tr>
        <tr>
          <td>Membeli buku dan alat tulis</td>
          <td>Kebutuhan</td>
          <td>Rp15.000</td>
        </tr>
        <tr>
          <td>Menabung di celengan</td>
          <td>Rencana Masa Depan</td>
          <td>Rp10.000</td>
        </tr>
        <tr>
          <td>Jajan es krim</td>
          <td>Keinginan</td>
          <td>Rp5.000</td>
        </tr>
      </table>
    `,
    catatan: "Tips emas menabung: Sisihkan uang untuk ditabung di AWAL begitu menerima uang saku, jangan menunggu sisa setelah jajan!"
  }
],
      latihan: [
  {
    id: "b7-l1",
    soal: "Saat menerima uang kertas pecahan Rp50.000 dari pembeli di warung, Ibu Sari memeriksa keasliannya dengan cara mengangkat uang ke arah cahaya lampu untuk melihat tanda air bergambar pahlawan. Langkah pengecekan keaslian uang 3D yang sedang dilakukan Ibu Sari adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "diraba",
      "diterawang",
      "dilihat",
      "dilipat"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (diterawang).</strong></p>
      <p>Cara mengecek keaslian uang kertas Rupiah dikenal dengan prinsip <strong>3D</strong>:</p>
      <ul>
        <li><strong>Dilihat:</strong> mengamati warna uang dan benang pengaman.</li>
        <li><strong>Diraba:</strong> merasakan tekstur kasar pada angka nominal dan gambar utama.</li>
        <li><strong>Diterawang:</strong> mengarahkan uang ke cahaya agar muncul tanda air (<em>watermark</em>) bergambar pahlawan.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Cek keaslian uang kertas dengan 3D: Dilihat (warna & benang), Diraba (terasa kasar), Diterawang (tanda air pahlawan)."
  },
  {
    id: "b7-l2",
    soal: "Mata uang resmi negara Indonesia adalah Rupiah yang diterbitkan oleh Bank Indonesia (BI). Penulisan nominal uang lima belas ribu rupiah yang paling tepat sesuai kaidah adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Rp15.000",
      "Rp 15,000",
      "RP. 15.000",
      "Rp. 15000"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (Rp15.000).</strong></p>
      <p>Aturan penulisan nilai mata uang Rupiah yang benar adalah menulis singkatan <strong>Rp</strong> (huruf R besar dan p kecil) <strong>tanpa titik dan tanpa spasi</strong> sebelum angka, serta menggunakan <strong>tanda titik</strong> sebagai pemisah ribuan, yaitu <strong>Rp15.000</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Penulisan Rupiah yang benar: tanpa titik setelah Rp, tanpa spasi, dan memakai tanda titik untuk ribuan (contoh: Rp10.000)."
  },
  {
    id: "b7-l3",
    soal: "Perhatikan bagan pengelompokan cara pembayaran sehari-hari berikut! Contoh alat pembayaran yang tepat untuk mengisi kotak X dan kotak Y secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="220" rx="14" fill="#f8fafc"/>

      <!-- Judul Bagan -->
      <rect x="150" y="16" width="300" height="36" rx="10" fill="#0284c7"/>
      <text x="300" y="39" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#ffffff">Cara Pembayaran Sehari-hari</text>

      <!-- Garis Penghubung -->
      <line x1="300" y1="52" x2="300" y2="72" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="72" x2="450" y2="72" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="72" x2="150" y2="92" stroke="#64748b" stroke-width="2"/>
      <line x1="450" y1="72" x2="450" y2="92" stroke="#64748b" stroke-width="2"/>

      <!-- Cabang Kiri: Tunai -->
      <rect x="36" y="92" width="228" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="150" y="115" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">Pembayaran Tunai</text>

      <rect x="36" y="136" width="228" height="64" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="150" y="160" text-anchor="middle" font-size="11.5" fill="#475569">Menggunakan uang fisik</text>
      <text x="150" y="184" text-anchor="middle" font-size="14" font-weight="bold" fill="#15803d">X</text>

      <!-- Cabang Kanan: Nontunai -->
      <rect x="336" y="92" width="228" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="450" y="115" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#075985">Pembayaran Nontunai</text>

      <rect x="336" y="136" width="228" height="64" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="450" y="160" text-anchor="middle" font-size="11.5" fill="#475569">Transaksi digital / kartu</text>
      <text x="450" y="184" text-anchor="middle" font-size="14" font-weight="bold" fill="#0369a1">Y</text>
    </svg>`,
    gambarCaption: "Bagan perbandingan cara pembayaran: X adalah contoh pembayaran tunai (uang kertas dan uang logam) dan Y adalah contoh pembayaran nontunai (kartu e-money, kartu debit, dan QRIS).",
    opsi: [
      "kartu debit dan uang logam",
      "dompet digital dan uang kertas",
      "uang kertas/logam dan kartu e-money/QRIS",
      "QRIS dan kartu uang elektronik"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (uang kertas/logam dan kartu e-money/QRIS).</strong></p>
      <ul>
        <li><strong>X (Pembayaran tunai):</strong> menggunakan uang fisik secara langsung, yaitu <strong>uang kertas dan uang logam</strong>.</li>
        <li><strong>Y (Pembayaran nontunai):</strong> transaksi secara digital atau kartu, seperti <strong>kartu uang elektronik (<em>e-money</em>), kartu debit/ATM, dompet digital (<em>e-wallet</em>), dan QRIS</strong>.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Tunai = uang fisik (kertas & logam); Nontunai = kartu e-money, kartu debit, transfer bank, dompet digital, dan QRIS."
  },
  {
    id: "b7-l4",
    soal: "Saat ini banyak orang berbelanja dengan memindai kode kotak (QRIS) melalui dompet digital di ponsel karena sangat praktis dan tidak repot mencari kembalian. Sikap bijak yang tetap harus diingat saat menggunakan pembayaran digital adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "bebas membeli apa saja karena uang kertas di dompet tidak berkurang",
      "tidak perlu mencatat pengeluaran karena saldo akan terisi sendiri",
      "membagikan kata sandi dompet digital kepada semua teman",
      "tetap berhemat dan menggunakan sesuai kebutuhan karena saldo digital adalah uang asli"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (tetap berhemat dan menggunakan sesuai kebutuhan karena saldo digital adalah uang asli).</strong></p>
      <p>Meskipun kita tidak melihat uang kertas yang berpindah tangan, saldo di dalam dompet digital atau kartu elektronik tetap merupakan <strong>uang asli</strong>. Oleh karena itu, penggunaannya harus tetap hemat, bijak, dan dalam pengawasan orang tua.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Saldo di dompet digital atau e-money tetaplah uang asli—jangan boros hanya karena tidak melihat uang fisik keluar."
  },
  {
    id: "b7-l5",
    soal: "Dahulu, sebelum uang ditemukan, Pak Tani yang memiliki beras harus mencari nelayan yang memiliki ikan dan kebetulan sedang membutuhkan beras agar bisa saling bertukar. Cara transaksi menukar barang dengan barang tersebut dinamakan ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "barter",
      "nontunai",
      "menabung",
      "anggaran"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (barter).</strong></p>
      <p><strong>Barter</strong> adalah sistem transaksi pada zaman dahulu dengan cara menukar barang dengan barang lain secara langsung. Sistem ini sering menyulitkan karena belum tentu kedua pihak saling membutuhkan barang yang ditukar, sehingga akhirnya diciptakanlah uang.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Barter = menukar barang dengan barang sebelum uang ditemukan."
  },
  {
    id: "b7-l6",
    soal: "Di sebuah toko alat tulis, Dika melihat label harga sebuah pensil Rp3.000 dan sebuah buku tulis Rp6.000. Dari label tersebut, Dika langsung mengetahui bahwa harga satu buku tulis sama dengan dua kali harga pensil. Peristiwa ini menunjukkan fungsi uang sebagai ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "alat tukar",
      "alat penyimpan nilai",
      "alat satuan hitung (pengukur nilai)",
      "alat barter"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (alat satuan hitung (pengukur nilai)).</strong></p>
      <p>Uang berfungsi sebagai <strong>alat satuan hitung (pengukur nilai)</strong> ketika digunakan untuk menentukan dan membandingkan nilai harga suatu barang dengan barang lainnya.</p>
      <ul>
        <li><strong>Alat tukar:</strong> saat uang dipakai membayar belanjaan atau jasa.</li>
        <li><strong>Alat penyimpan nilai:</strong> saat uang disimpan atau ditabung untuk kebutuhan masa depan.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Membayar belanjaan = alat tukar; melihat/membandingkan label harga = satuan hitung; menabung di celengan/bank = penyimpan nilai."
  },
  {
    id: "b7-l7",
    soal: "Setiap hari Jumat, Nisa menyisihkan sebagian uang sakunya dan memasukkannya ke dalam celengan di kamar agar kelak bisa digunakan untuk membeli tas sekolah baru. Kegiatan Nisa memanfaatkan fungsi uang sebagai ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "alat tukar langsung",
      "alat penyimpan nilai",
      "alat satuan hitung",
      "alat pembayaran nontunai"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (alat penyimpan nilai).</strong></p>
      <p><strong>Fungsi uang sebagai alat penyimpan nilai</strong> artinya uang dapat disimpan atau ditabung dalam waktu lama tanpa cepat rusak (berbeda dengan buah atau ikan), sehingga nilainya tetap dapat digunakan untuk keperluan di masa mendatang.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menyimpan uang di celengan atau bank memanfaatkan fungsi uang sebagai ALAT PENYIMPAN NILAI."
  },
  {
    id: "b7-l8",
    soal: "Perhatikan gambar empat benda berikut! Jika uang saku yang dimiliki sedang terbatas, benda yang tergolong sebagai keinginan (boleh ditunda pembeliannya) ditunjukkan oleh nomor ....",
    gambar: "img/ipas4-bab7-soal-kebutuhan-keinginan.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi empat benda tanpa teks kategori, hanya diberi label angka: (1) sepiring makanan bergizi dan air minum, (2) seragam dan buku sekolah, (3) obat saat sakit, dan (4) robot mainan mewah terbaru.",
    opsi: [
      "(1)",
      "(2)",
      "(3)",
      "(4)"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D ((4)).</strong></p>
      <ul>
        <li><strong>(1) Makanan bergizi, (2) buku/seragam sekolah, dan (3) obat</strong> merupakan <strong>kebutuhan</strong> yang wajib didahulukan agar hidup sehat dan belajar berjalan baik.</li>
        <li><strong>(4) Robot mainan mewah terbaru</strong> merupakan <strong>keinginan</strong> yang bersifat tambahan untuk kesenangan semata sehingga boleh ditunda atau tidak dibeli jika uang terbatas.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Tanyakan: 'Kalau tidak dibeli sekarang, apakah kesehatan atau belajarku terganggu?' Jika YA = Kebutuhan; jika TIDAK = Keinginan."
  },
  {
    id: "b7-l9",
    soal: "Berdasarkan tingkat kepentingannya, kebutuhan manusia dibedakan menjadi kebutuhan primer, sekunder, dan tersier. Kelompok yang semuanya termasuk kebutuhan primer (paling pokok) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "makanan (pangan), pakaian (sandang), dan rumah (papan)",
      "sepeda, lemari pakaian, dan televisi",
      "makanan, mainan mahal, dan jam tangan mewah",
      "rumah, mobil sport, dan perhiasan emas"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (makanan (pangan), pakaian (sandang), dan rumah (papan)).</strong></p>
      <p>Tingkatan kebutuhan manusia meliputi:</p>
      <ul>
        <li><strong>Kebutuhan primer:</strong> kebutuhan paling pokok untuk bertahan hidup, yaitu <strong>pangan (makanan), sandang (pakaian), dan papan (tempat tinggal)</strong>.</li>
        <li><strong>Kebutuhan sekunder:</strong> kebutuhan pelengkap, seperti sepeda, lemari, atau meja belajar.</li>
        <li><strong>Kebutuhan tersier:</strong> barang mewah untuk prestise, seperti mobil sport atau perhiasan mahal.</li>
      </ul>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Kebutuhan primer = 3 kebutuhan paling pokok: Pangan (makanan), Sandang (pakaian), dan Papan (tempat tinggal)."
  },
  {
    id: "b7-l10",
    soal: "Perhatikan skema pembagian uang saku secara bijak berdasarkan urutan prioritas berikut! Pos pengeluaran yang tepat untuk mengisi kotak (1) dan kotak (2) secara berturut-turut adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <defs>
        <marker id="panah-b7-l10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="210" rx="14" fill="#f8fafc"/>

      <!-- Sumber Uang -->
      <rect x="24" y="68" width="142" height="74" rx="12" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
      <text x="95" y="100" text-anchor="middle" font-size="14" font-weight="bold" fill="#854d0e">Uang Saku</text>
      <text x="95" y="122" text-anchor="middle" font-size="11.5" fill="#a16207">Dikelola Bijak</text>

      <!-- Panah -->
      <line x1="166" y1="88" x2="236" y2="44" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-b7-l10)"/>
      <line x1="166" y1="105" x2="236" y2="105" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-b7-l10)"/>
      <line x1="166" y1="122" x2="236" y2="166" stroke="#475569" stroke-width="2.2" marker-end="url(#panah-b7-l10)"/>

      <!-- Pos (1) -->
      <rect x="244" y="18" width="332" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="262" y="40" font-size="13.5" font-weight="bold" fill="#166534">Prioritas (1)</text>
      <text x="262" y="56" font-size="11" fill="#15803d">Makan sehat, alat tulis, dan perlengkapan sekolah</text>

      <!-- Pos (2) -->
      <rect x="244" y="81" width="332" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="262" y="103" font-size="13.5" font-weight="bold" fill="#1e40af">Prioritas (2)</text>
      <text x="262" y="119" font-size="11" fill="#1d4ed8">Disisihkan rutin untuk rencana masa depan</text>

      <!-- Pos (3) -->
      <rect x="244" y="144" width="332" height="48" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="262" y="166" font-size="13.5" font-weight="bold" fill="#9a3412">3. Keinginan (Secukupnya)</text>
      <text x="262" y="182" font-size="11" fill="#c2410c">Jajan ringan atau hiburan jika anggaran cukup</text>
    </svg>`,
    gambarCaption: "Skema pembagian uang saku berdasarkan urutan prioritas: Prioritas (1) adalah Kebutuhan Utama, Prioritas (2) adalah Menabung & Berbagi, dan terakhir (3) Keinginan secukupnya.",
    opsi: [
      "jajan berlebihan dan membeli mainan",
      "kebutuhan utama dan menabung/berbagi",
      "menabung dan kebutuhan tersier",
      "keinginan dan kebutuhan mewah"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (kebutuhan utama dan menabung/berbagi).</strong></p>
      <p>Urutan skala prioritas dalam mengelola uang saku secara bijak adalah:</p>
      <ol>
        <li><strong>Kebutuhan utama:</strong> makan sehat, alat tulis, dan perlengkapan sekolah.</li>
        <li><strong>Menabung dan berbagi:</strong> disisihkan rutin untuk rencana masa depan.</li>
        <li><strong>Keinginan secukupnya:</strong> jajan ringan atau hiburan jika anggaran masih mencukupi.</li>
      </ol>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Urutan prioritas uang saku: 1) Kebutuhan utama → 2) Menabung & berbagi → 3) Keinginan secukupnya."
  },
  {
    id: "b7-l11",
    soal: "Budi sering gagal menabung karena ia selalu menunggu sisa uang saku setelah selesai jajan di sekolah. Agar Budi bisa rutin menabung dengan berhasil, tips mengelola uang yang paling tepat ia terapkan adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "meminta tambahan uang saku setiap kali ingin membeli mainan",
      "membelanjakan seluruh uang saku di hari Senin agar tidak repot",
      "tidak usah makan siang sama sekali di sekolah",
      "menyisihkan uang untuk ditabung di awal begitu menerima uang saku dan membawa bekal dari rumah"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (menyisihkan uang untuk ditabung di awal begitu menerima uang saku dan membawa bekal dari rumah).</strong></p>
      <p>Kunci sukses menabung adalah <strong>menyisihkan uang di awal</strong> begitu menerima uang saku, bukan menunggu sisa setelah jajan. Selain itu, membawa bekal makanan dan minum dari rumah membantu menghemat uang saku sekaligus lebih sehat.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Tips emas menabung: Sisihkan tabungan di AWAL saat menerima uang saku, jangan menunggu sisa setelah jajan!"
  },
  {
    id: "b7-l12",
    soal: "Sinta mendapat uang saku mingguan sebesar Rp50.000. Ia membuat rencana anggaran: Rp20.000 untuk bekal/makan siang, Rp15.000 untuk membeli buku tulis yang habis, dan Rp10.000 untuk ditabung di celengan. Sisa uang yang boleh digunakan Sinta untuk jajan ringan (keinginan) adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "Rp15.000",
      "Rp10.000",
      "Rp5.000",
      "Rp2.000"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (Rp5.000).</strong></p>
      <p>Mari hitung total anggaran prioritas Sinta terlebih dahulu:</p>
      <ul>
        <li>Bekal/makan siang (kebutuhan) = Rp20.000</li>
        <li>Buku tulis (kebutuhan) = Rp15.000</li>
        <li>Menabung = Rp10.000</li>
        <li><strong>Total pengeluaran prioritas:</strong> Rp20.000 + Rp15.000 + Rp10.000 = <strong>Rp45.000</strong></li>
      </ul>
      <p>Maka sisa uang untuk jajan ringan (keinginan) adalah Rp50.000 − Rp45.000 = <strong>Rp5.000</strong>.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jumlahkan dulu semua pos kebutuhan dan tabungan, lalu kurangkan dari total uang saku untuk mengetahui sisa anggaran keinginan."
  }
],
      sas: [
  {
    id: "b7-s1",
    soal: "Uang kertas Rupiah terbuat dari bahan kertas khusus berserat kapas agar tidak mudah robek. Selain memeriksa keasliannya dengan cara 3D, kita juga wajib merawat uang Rupiah dengan baik. Sikap yang menunjukkan cara merawat uang Rupiah dengan benar adalah ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "melipat uang kertas berkali-kali hingga sangat kecil agar muat di saku",
      "mencoret-coret bagian pinggir uang kertas sebagai tanda kepemilikan",
      "menyimpan uang kertas secara rapi di dalam dompet tanpa diremas atau dibasahi",
      "menstaples beberapa lembar uang kertas agar tidak tercecer saat dibawa"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (menyimpan uang kertas secara rapi di dalam dompet tanpa diremas atau dibasahi).</strong></p>
      <p>Uang Rupiah merupakan simbol kedaulatan negara yang harus dirawat agar tetap layak edar. Cara merawat uang kertas yang benar adalah menyimpannya dengan rapi, <strong>tidak melipat terlalu keras, tidak mencoret, tidak membasahi, dan tidak meremasnya</strong>.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Merawat uang Rupiah berarti menjaga kondisi fisiknya tetap baik: tidak dilipat keras, tidak dicoret, tidak dibasahi, dan tidak diremas."
  },
  {
    id: "b7-s2",
    soal: "Perhatikan gambar transaksi yang dilakukan penumpang saat hendak masuk ke stasiun kereta berikut! Alat pembayaran nontunai yang digunakan penumpang pada gambar adalah ....",
    gambar: "img/ipas4-bab7-sas-pembayaran-nontunai.png",
    gambarSvg: ``,
    gambarCaption: "Ilustrasi seorang penumpang menempelkan sebuah kartu plastik ke mesin pemindai di gerbang masuk stasiun kereta agar pintu gerbang otomatis terbuka (tanpa teks nama alat pembayaran).",
    opsi: [
      "uang elektronik (e-money)",
      "uang logam",
      "barter",
      "uang kertas peringatan"
    ],
    kunci: 0,
    pembahasan: `
      <p><strong>Jawaban benar: A (uang elektronik (e-money)).</strong></p>
      <p><strong>Uang elektronik (<em>e-money</em>)</strong> berbentuk kartu yang diisi saldo untuk membayar tol, kereta, atau bus secara cepat cukup dengan cara menempelkannya pada mesin pemindai di gerbang masuk.</p>
    `,
    highlightTipe: "Kata Kunci",
    highlightIsi: "Kartu yang diisi saldo dan ditempelkan untuk bayar tol, bus, atau kereta = UANG ELEKTRONIK (E-MONEY)."
  },
  {
    id: "b7-s3",
    soal: "Pulang sekolah, Rani mampir ke koperasi untuk membeli sebatang pensil dan sebuah penghapus. Ia menyerahkan uang Rp5.000 kepada penjaga koperasi, lalu menerima alat tulis yang dibelinya. Peristiwa transaksi tersebut menunjukkan fungsi utama uang sebagai ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "alat penyimpan nilai",
      "alat satuan hitung",
      "alat barter",
      "alat tukar"
    ],
    kunci: 3,
    pembahasan: `
      <p><strong>Jawaban benar: D (alat tukar).</strong></p>
      <p>Uang berfungsi sebagai <strong>alat tukar</strong> ketika digunakan dan diterima secara sah untuk menukar uang dengan barang atau jasa yang dibutuhkan, seperti membeli alat tulis di koperasi atau membayar ongkos angkutan.</p>
    `,
    highlightTipe: "Konsep Kunci",
    highlightIsi: "Menyerahkan uang untuk memperoleh barang atau jasa merupakan fungsi uang sebagai ALAT TUKAR."
  },
  {
    id: "b7-s4",
    soal: "Sepatu sekolah milik Arya masih sangat bagus, bersih, dan muat dipakai. Namun, saat pergi ke mal bersama orang tuanya, Arya melihat sepatu baru bermodel keren dan langsung merengek ingin membelinya. Berdasarkan kondisinya, sepatu baru yang diminta Arya termasuk ....",
    gambar: "",
    gambarSvg: ``,
    gambarCaption: "",
    opsi: [
      "kebutuhan primer yang wajib dibeli saat itu juga",
      "keinginan yang boleh ditunda karena sepatu lama masih layak pakai",
      "kebutuhan mendesak yang mengganggu kesehatan jika tidak dibeli",
      "kebutuhan pokok yang tidak bisa digantikan benda lain"
    ],
    kunci: 1,
    pembahasan: `
      <p><strong>Jawaban benar: B (keinginan yang boleh ditunda karena sepatu lama masih layak pakai).</strong></p>
      <p>Suatu barang yang sebenarnya sudah dimiliki dalam kondisi masih bagus dan layak pakai, namun tetap ingin dibeli hanya karena modelnya menarik, tergolong sebagai <strong>keinginan</strong> (bersifat tambahan untuk kesenangan semata) sehingga sebaiknya ditunda.</p>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Jika barang lama masih bagus dan layak dipakai, membeli barang baru hanya karena modelnya keren termasuk KEINGINAN, bukan kebutuhan."
  },
  {
    id: "b7-s5",
    soal: "Perhatikan diagram rencana anggaran uang saku Fajar selama satu minggu sebesar Rp40.000 berikut! Jika Fajar ingin menyisihkan Rp10.000 untuk menabung (pos X), maka besar anggaran maksimal untuk jajan ringan (pos Y) adalah ....",
    gambar: "",
    gambarSvg: `<svg viewBox="0 0 600 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect x="0" y="0" width="600" height="205" rx="14" fill="#f8fafc"/>

      <!-- Judul -->
      <rect x="130" y="14" width="340" height="34" rx="8" fill="#1e293b"/>
      <text x="300" y="36" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">Rencana Anggaran Uang Saku: Rp40.000</text>

      <!-- Kartu 1: Makan Siang -->
      <rect x="20" y="66" width="130" height="118" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <rect x="20" y="66" width="130" height="32" rx="10" fill="#dcfce7"/>
      <text x="85" y="87" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">Makan Siang</text>
      <text x="85" y="128" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">Rp15.000</text>
      <text x="85" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">(Kebutuhan)</text>

      <!-- Kartu 2: Alat Tulis -->
      <rect x="163" y="66" width="130" height="118" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <rect x="163" y="66" width="130" height="32" rx="10" fill="#dcfce7"/>
      <text x="228" y="87" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">Alat Tulis</text>
      <text x="228" y="128" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">Rp10.000</text>
      <text x="228" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">(Kebutuhan)</text>

      <!-- Kartu 3: Menabung (X) -->
      <rect x="306" y="66" width="130" height="118" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="306" y="66" width="130" height="32" rx="10" fill="#dbeafe"/>
      <text x="371" y="87" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">Pos X</text>
      <text x="371" y="128" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">Rp10.000</text>
      <text x="371" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">(Menabung)</text>

      <!-- Kartu 4: Jajan Ringan (Y) -->
      <rect x="449" y="66" width="130" height="118" rx="10" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
      <rect x="449" y="66" width="130" height="32" rx="10" fill="#ffedd5"/>
      <text x="514" y="87" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#9a3412">Pos Y</text>
      <text x="514" y="128" text-anchor="middle" font-size="16" font-weight="bold" fill="#c2410c">?</text>
      <text x="514" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">(Keinginan)</text>
    </svg>`,
    gambarCaption: "Diagram rencana anggaran uang saku Rp40.000: Makan siang Rp15.000, Alat tulis Rp10.000, Pos X (Menabung) Rp10.000, sehingga sisa untuk Pos Y (Jajan ringan/keinginan) adalah Rp5.000.",
    opsi: [
      "Rp15.000",
      "Rp10.000",
      "Rp5.000",
      "Rp2.500"
    ],
    kunci: 2,
    pembahasan: `
      <p><strong>Jawaban benar: C (Rp5.000).</strong></p>
      <p>Langkah menghitung sisa anggaran untuk keinginan (Pos Y):</p>
      <ul>
        <li>Total kebutuhan dan tabungan = Rp15.000 (makan siang) + Rp10.000 (alat tulis) + Rp10.000 (menabung) = <strong>Rp35.000</strong>.</li>
        <li>Sisa untuk Pos Y (jajan ringan) = Rp40.000 − Rp35.000 = <strong>Rp5.000</strong>.</li>
      </ul>
    `,
    highlightTipe: "Trik Menjawab",
    highlightIsi: "Dalam membuat anggaran, dahulukan menjumlahkan pos kebutuhan dan tabungan, baru sisanya dialokasikan untuk keinginan."
  }
],
    },
  ]
});