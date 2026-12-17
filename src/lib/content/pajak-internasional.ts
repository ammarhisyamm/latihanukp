import type { TopicContent } from "./types";

const C = ["c"] as const;

const content: TopicContent = {
  summary: [
    {
      id: "spdn-spln-but",
      title: "SPLN, Uji 183 Hari, dan Bentuk Usaha Tetap (BUT)",
      levels: C,
      points: [
        "Orang pribadi WNA menjadi SPDN jika berada di Indonesia lebih dari 183 hari dalam jangka waktu 12 bulan atau berniat bertempat tinggal di Indonesia.",
        "Bentuk Usaha Tetap (BUT) adalah bentuk usaha yang dipergunakan SPLN untuk menjalankan usaha di Indonesia; perlakuan perpajakannya dipersamakan dengan WP Badan Dalam Negeri.",
        "Penghasilan BUT meliputi atribusi faktual, force of attraction (usaha/kegiatan sejenis kantor pusat di Indonesia), dan effectively connected income (penghasilan pasif yang berhubungan efektif dengan BUT).",
        "Biaya administrasi kantor pusat yang boleh dibebankan BUT dibatasi proporsi peredaran bruto BUT terhadap peredaran bruto dunia kantor pusat (PER-62/PJ/1995).",
        "PKP sesudah dikurangi PPh Badan pada BUT dikenai Branch Profit Tax (BPT) Pasal 26 ayat (4) sebesar 20% (atau tarif P3B), kecuali seluruhnya ditanamkan kembali di Indonesia sesuai syarat PMK 14/PMK.03/2011.",
      ],
      table: {
        head: ["Aspek BUT", "Ketentuan Pokok"],
        rows: [
          ["Tarif PPh Badan BUT", "22% dari PKP BUT (tidak berhak fasilitas Pasal 31E jika tidak memenuhi kriteria WP Badan DN tertentu)"],
          ["Branch Profit Tax (BPT)", "20% × (PKP − PPh Badan), atau tarif P3B jika ada DGT"],
          ["Pembebasan BPT", "Ditanamkan kembali di Indonesia paling lama akhir tahun pajak berikutnya (PMK 14/PMK.03/2011)"],
          ["Pembayaran ke kantor pusat", "Royalti, imbalan jasa manajemen, dan bunga (kecuali perbankan) tidak boleh dibiayakan BUT (Pasal 5 ayat (3) huruf c)"],
        ],
      },
      traps: [
        "BUT bukan subjek pajak dalam negeri, tetapi kewajiban dan tarif PPh Badannya dipersamakan dengan WP Badan DN.",
        "Bunga, royalti, dan imbalan jasa yang dibayar BUT kepada kantor pusat tidak dapat dibiayakan (non-deductible), kecuali bunga usaha perbankan.",
        "BPT dihitung dari PKP SETELAH dikurangi PPh Badan, bukan dari PKP sebelum pajak.",
      ],
      legal: "UU PPh Pasal 2 ayat (4)–(5), Pasal 5, Pasal 26 ayat (4); PMK 14/PMK.03/2011",
    },
    {
      id: "p3b-tax-treaty",
      title: "P3B (Tax Treaty), Beneficial Owner, dan Formulir DGT",
      levels: C,
      points: [
        "P3B bersifat lex specialis terhadap UU PPh domestik: P3B membatasi hak pemajakan (mengurangi/membebaskan tarif), tidak pernah menciptakan pajak baru yang tidak ada di UU domestik.",
        "Konflik residensi ganda (dual residence) orang pribadi diselesaikan melalui tie-breaker rule: permanent home → center of vital interests → habitual abode → nationality → MAP.",
        "Untuk memanfaatkan tarif P3B di Indonesia, SPLN wajib menyampaikan Formulir DGT yang telah disahkan otoritas pajak negara mitra (CoR) sebelum pemotongan (PMK 112/2025).",
        "Manfaat P3B ditolak apabila terjadi penyalahgunaan P3B (treaty shopping), penerima bukan beneficial owner, atau tidak lolos Principal Purpose Test (PPT) dalam MLI.",
      ],
      table: {
        head: ["Uji / Syarat P3B", "Konsekuensi"],
        rows: [
          ["Ada Form DGT sah + lolos uji penyalahgunaan", "Berlaku tarif P3B (mis. 10% atau 15% atau 0%)"],
          ["Tanpa Form DGT / tidak sah", "Wajib potong tarif domestik PPh Pasal 26 sebesar 20%"],
          ["Bukan Beneficial Owner (conduit/agen)", "Manfaat tarif P3B atas dividen/bunga/royalti ditolak"],
          ["Principal Purpose Test (PPT · MLI)", "Manfaat P3B ditolak jika tujuan utama transaksi semata memperoleh fasilitas P3B"],
        ],
      },
      traps: [
        "Jika tarif domestik lebih rendah dari tarif P3B, yang berlaku adalah tarif domestik karena P3B tidak boleh memberatkan WP.",
        "Keterlambatan penyampaian Form DGT membuat pemotong wajib memotong 20%; SPLN dapat meminta pengembalian kelebihan pajak sesuai ketentuan.",
      ],
      legal: "UU PPh Pasal 32A; PMK 112/2025; MLI (Perpres 77/2019)",
    },
    {
      id: "pph26-lintas-batas",
      title: "PPh Pasal 26 Lintas Batas dan Tarif Efektif Khusus",
      levels: C,
      points: [
        "Tarif umum PPh Pasal 26 ayat (1) adalah 20% dari jumlah bruto atas dividen, bunga, royalti, sewa, imbalan jasa, hadiah, dan pensiun yang dibayarkan kepada SPLN selain BUT.",
        "Untuk objek tertentu (Pasal 26 ayat (2)), tarif 20% dikenakan atas perkiraan penghasilan neto: penjualan saham PT DN nonbursa oleh SPLN (perkiraan neto 25% → efektif 5%) dan premi asuransi ke LN.",
        "Premi asuransi langsung ke perusahaan asuransi LN memiliki perkiraan neto 50% (efektif 10%); melalui perusahaan asuransi DN 10% (efektif 2%); dan reasuransi 5% (efektif 1%).",
        "Di Coretax, pemotongan PPh 26 atas jasa orang pribadi SPLN memakai BP26 (SPT Masa PPh 21/26), sedangkan dividen/bunga/royalti/jasa badan LN memakai BPNR (SPT Masa PPh Unifikasi).",
      ],
      table: {
        head: ["Objek PPh Pasal 26 (Tanpa P3B)", "Perkiraan Neto", "Tarif Efektif"],
        rows: [
          ["Dividen, bunga, royalti, jasa ke SPLN", "100% bruto", "20%"],
          ["Penjualan saham PT DN nonbursa oleh SPLN", "25% harga jual", "5%"],
          ["Premi asuransi langsung tertanggung DN ke LN", "50% premi", "10%"],
          ["Premi asuransi oleh perusahaan asuransi DN ke LN", "10% premi", "2%"],
          ["Premi reasuransi oleh perusahaan reasuransi DN ke LN", "5% premi", "1%"],
        ],
      },
      traps: [
        "Penjualan saham perusahaan antara (conduit/SPC) di tax haven yang memiliki saham PT DN juga dapat dikenai PPh 26 efektif 5% (Pasal 18 ayat (3c) UU PPh).",
        "Jangan tertukar antara BP26 (orang pribadi SPLN) dan BPNR (badan LN / unifikasi).",
      ],
      legal: "UU PPh Pasal 26; KMK 624/KMK.04/1994; KMK 434/KMK.04/1999; PER-11/PJ/2025",
    },
    {
      id: "transfer-pricing",
      title: "Transfer Pricing dan Prinsip Kewajaran (PMK 172/2023)",
      levels: C,
      points: [
        "Hubungan istimewa terjadi karena kepemilikan modal langsung/tidak langsung minimal 25%, penguasaan manajemen/teknologi, atau hubungan keluarga sedarah/semenda satu derajat.",
        "Transaksi yang dipengaruhi hubungan istimewa wajib menerapkan Prinsip Kewajaran dan Kelaziman Usaha (PKKU / Arm's Length Principle) secara ex-ante berdasarkan analisis kesebandingan FAR (Fungsi, Aset, Risiko).",
        "PMK 172/2023 mengatur 8 metode TP: 5 metode tradisional/laba (CUP, RPM, CPM, TNMM, PSM) ditambah 3 metode lain (CUT, Penilaian Harta Berwujud/Tak Berwujud, dan Penilaian Bisnis).",
        "Jika hasil transaksi berada di luar rentang kewajaran (interkuartil Q1–Q3), DJP melakukan penyesuaian (primary adjustment) ke titik paling tepat atau median, dan selisihnya dapat diperlakukan sebagai dividen terselubung (secondary adjustment).",
      ],
      table: {
        head: ["Metode Transfer Pricing", "Kesesuaian Utama"],
        rows: [
          ["CUP (Comparable Uncontrolled Price)", "Produk identik/komoditas, bunga pinjaman, royalti dengan pembanding langsung"],
          ["RPM (Resale Price Method)", "Distributor yang membeli dari afiliasi dan menjual ke pihak independen tanpa nilai tambah besar"],
          ["CPM (Cost Plus Method)", "Pabrikan kontrak (contract manufacturer) atau penyedia jasa rutin"],
          ["TNMM (Transactional Net Margin Method)", "Uji margin laba bersih (ROS, ROA, Berry Ratio) saat data gross margin sulit sebanding"],
          ["PSM (Profit Split Method)", "Transaksi sangat terintegrasi atau kedua pihak berkontribusi aset tak berwujud unik"],
        ],
      },
      traps: [
        "PMK 172/2023 mensyaratkan penerapan PKKU secara ex-ante (saat penetapan harga), bukan baru dicari pembenaran setelah akhir tahun.",
        "Secondary adjustment atas koreksi TP dapat dikenai PPh 23/26 sebagai dividen terselubung kecuali WP melakukan repatriasi dana sesuai ketentuan.",
      ],
      legal: "UU PPh Pasal 18 ayat (3)–(4); PMK 172/2023",
    },
    {
      id: "tp-doc",
      title: "Dokumentasi Harga Transfer (TP Doc: MF, LF, CbCR)",
      levels: C,
      points: [
        "WP yang melakukan transaksi afiliasi wajib menyelenggarakan Dokumen Induk (Master File) dan Dokumen Lokal (Local File) jika memenuhi salah satu ambang batas PMK 172/2023.",
        "Ambang batas MF/LF: peredaran bruto tahun sebelumnya > Rp50 miliar, ATAU transaksi afiliasi barang berwujud > Rp20 miliar, ATAU transaksi afiliasi jasa/bunga/royalti/lainnya > Rp5 miliar, ATAU transaksi dengan afiliasi di yurisdiksi tarif PPh lebih rendah dari Indonesia.",
        "Master File dan Local File wajib tersedia paling lama 4 bulan setelah akhir tahun pajak (ikhtisarnya dilampirkan di SPT Tahunan PPh Badan).",
        "Laporan per Negara (CbCR) wajib dibuat oleh Entitas Induk Utama (UPE) di Indonesia dengan peredaran bruto konsolidasi grup ≥ Rp11 triliun, tersedia paling lama 12 bulan setelah akhir tahun pajak.",
      ],
      table: {
        head: ["Dokumen TP Doc", "Ambang Batas", "Batas Tersedia"],
        rows: [
          ["Master File & Local File", "Omzet tahun lalu > Rp50M; atau barang > Rp20M; atau jasa/bunga/royalti > Rp5M; atau negara tarif < 22%", "4 bulan setelah akhir tahun pajak"],
          ["CbCR (Laporan per Negara)", "Omzet konsolidasi grup ≥ Rp11 triliun (atau EUR 750 juta untuk UPE LN)", "12 bulan setelah akhir tahun pajak"],
        ],
      },
      traps: [
        "Ambang Rp50 miliar, Rp20 miliar, dan Rp5 miliar bersifat alternatif (ATAU), bukan kumulatif.",
        "Batas Rp50 miliar dilihat dari peredaran bruto tahun pajak SEBELUMNYA, sedangkan ambang Rp20M/Rp5M dilihat dari nilai transaksi afiliasi tahun pajak berjalan.",
      ],
      legal: "PMK 172/2023 Pasal 16–32",
    },
    {
      id: "anti-avoidance-cfc",
      title: "CFC Rules, Thin Capitalization, dan Anti-Avoidance",
      levels: C,
      points: [
        "Controlled Foreign Company (CFC Rules, PMK 93/2019) berlaku bagi WP DN yang memiliki penyertaan modal langsung/tidak langsung ≥ 50% pada Badan Usaha Luar Negeri (BULN) nonbursa.",
        "Saat diperolehnya deemed dividend ditetapkan pada akhir bulan ke-4 setelah batas waktu penyampaian SPT di negara BULN, atau akhir bulan ke-7 setelah tahun pajak berakhir bila negara BULN tidak mewajibkan SPT.",
        "Berdasarkan PMK 93/2019, dasar penghitungan deemed dividend hanya atas penghasilan neto pasif tertentu BULN (dividen, bunga, sewa, royalti, keuntungan pengalihan harta), bukan seluruh laba usaha aktif.",
        "Pembatasan biaya pinjaman (Thin Capitalization) membatasi rasio utang terhadap modal (DER) maksimal 4:1 (PMK 169/2015), dikecualikan untuk sektor perbankan, pembiayaan, asuransi, pertambangan kontrak tertentu, dan infrastruktur.",
      ],
      table: {
        head: ["Instrumen Anti-Avoidance", "Ambang / Aturan Kunci"],
        rows: [
          ["CFC Rules (PMK 93/2019)", "Kepemilikan ≥ 50% BULN nonbursa; objek hanya penghasilan pasif tertentu"],
          ["Saat Deemed Dividend", "Bulan ke-4 setelah batas SPT BULN, atau bulan ke-7 jika tanpa kewajiban SPT"],
          ["Thin Capitalization (DER)", "Maksimal 4:1 (PMK 169/2015)"],
          ["Penjualan saham SPC (Pasal 18(3c))", "PPh 26 efektif 5% atas pengalihan saham perusahaan antara di tax haven"],
        ],
      },
      traps: [
        "BULN yang sahamnya diperdagangkan di bursa efek (terbuka) tidak terkena ketentuan CFC Rules.",
        "Dividen yang benar-benar dibagikan kemudian oleh BULN dapat diperhitungkan dengan deemed dividend yang sudah dipajaki dalam 5 tahun terakhir agar tidak terjadi pajak berganda.",
      ],
      legal: "UU PPh Pasal 18 ayat (1)–(3c); PMK 169/2015; PMK 93/PMK.03/2019",
    },
    {
      id: "map-apa",
      title: "MAP dan Advance Pricing Agreement (APA)",
      levels: C,
      points: [
        "Mutual Agreement Procedure (MAP) adalah prosedur penyelesaian sengketa pajak berganda antarotoritas pajak negara mitra P3B (Competent Authority).",
        "Permohonan MAP diajukan paling lama 3 tahun sejak pemberitahuan pertama tindakan yang menimbulkan pemajakan tidak sesuai P3B (atau sesuai batas waktu P3B terkait).",
        "MAP dapat berjalan paralel dengan upaya hukum domestik (keberatan, banding, atau pengurangan ketetapan); jika Putusan Banding/PK telah diucapkan sebelum kesepakatan MAP, DJP mengakhiri perundingan MAP terkait materi yang diputus.",
        "Advance Pricing Agreement (APA) adalah perjanjian tertulis antara DJP dan WP (unilateral) atau dengan otoritas pajak negara mitra (bilateral/multilateral) untuk menyepakati kriteria harga transfer di muka.",
        "Periode APA berlaku paling lama 5 tahun pajak, dan dapat diberlakukan mundur (roll-back) maksimal 5 tahun pajak sebelumnya sepanjang memenuhi syarat (belum diperiksa/disidik dan fakta material sama).",
      ],
      table: {
        head: ["Mekanisme", "Jangka Waktu / Batas"],
        rows: [
          ["Pengajuan MAP", "Maksimal 3 tahun (atau sesuai P3B)"],
          ["Perundingan MAP", "Batas waktu negosiasi 24 bulan sejak permintaan diterima/dikirim"],
          ["Periode APA", "Maksimal 5 tahun pajak ke depan"],
          ["Roll-back APA", "Maksimal 5 tahun pajak ke belakang"],
        ],
      },
      traps: [
        "Pengajuan MAP tidak menunda kewajiban pembayaran pajak yang terutang berdasarkan SKP.",
        "APA diajukan sebelum periode APA dimulai (dalam rentang 12 s.d. 6 bulan sebelum dimulainya periode APA).",
      ],
      legal: "UU PPh Pasal 18 ayat (3a); UU KUP Pasal 27C; PMK 172/2023",
    },
    {
      id: "pajak-global-ma",
      title: "Pajak Minimum Global (Pillar Two), M&A Nilai Buku, dan Pembukuan Valas",
      levels: C,
      points: [
        "Pajak Minimum Global (Global Minimum Tax / Pillar Two, PMK 136/2024 mulai berlaku 2025) berlaku bagi Grup Perusahaan Multinasional dengan peredaran bruto konsolidasi ≥ EUR 750 juta minimal 2 dari 4 tahun sebelumnya.",
        "Jika Tarif Pajak Efektif (ETR) suatu yurisdiksi di bawah 15%, dikenakan Pajak Tambahan (Top-up Tax) melalui mekanisme DMTT (Domestic Minimum Top-up Tax), IIR (Income Inclusion Rule), atau UTPR.",
        "Penggabungan, peleburan, pemekaran, dan pengambilalihan usaha pada umumnya menggunakan nilai pasar, kecuali memperoleh persetujuan DJP untuk menggunakan nilai buku (business purpose test, syarat fiskal terpenuhi).",
        "WP tertentu (PMA, BUT, KKS migas, kontrak karya, entitas berpelaporan USD) dapat menyelenggarakan pembukuan dalam bahasa Inggris dan mata uang Dolar AS dengan izin atau pemberitahuan kepada DJP.",
      ],
      table: {
        head: ["Topik Lanjutan C", "Angka / Ketentuan Kunci"],
        rows: [
          ["Ambang GMT Pillar Two", "Omzet konsolidasi grup ≥ EUR 750 juta (2 dari 4 tahun sebelumnya)"],
          ["Tarif Minimum Global", "15% (Top-up Tax = (15% − ETR) × Excess Profit)"],
          ["M&A Nilai Buku", "Wajib persetujuan DJP + lulus business purpose test; rugi fiskal tidak boleh dialihkan"],
          ["Pembukuan USD", "Bahasa Inggris & USD; pembayaran PPh Badan dapat dilakukan dalam USD"],
        ],
      },
      traps: [
        "Dalam M&A dengan nilai buku, kerugian fiskal entitas yang menggabungkan diri tidak boleh dialihkan ke entitas penerima penggabungan.",
        "Pajak Minimum Global hanya berlaku untuk grup multinasional besar (≥ EUR 750 juta), bukan seluruh WP PMA di Indonesia.",
      ],
      legal: "UU PPh Pasal 10 ayat (3); UU KUP Pasal 28; PMK 136/2024; PMK 81/2024",
    },
  ],
  questions: [
    // --- spdn-spln-but (5 soal) ---
    {
      id: "pi-001",
      levels: C,
      section: "spdn-spln-but",
      kind: "konsep",
      prompt:
        "Kapan seorang warga negara asing (WNA) yang bekerja di Indonesia diklasifikasikan sebagai Subjek Pajak Dalam Negeri (SPDN) menurut UU PPh?",
      options: [
        "Berada di Indonesia lebih dari 183 hari dalam jangka waktu 12 bulan, atau dalam suatu tahun pajak berada di Indonesia dan mempunyai niat bertempat tinggal di Indonesia",
        "Hanya apabila WNA tersebut telah memiliki KITAS dan bekerja lebih dari 365 hari berturut-turut",
        "Seketika pada hari pertama ia menerima penghasilan dari pemberi kerja di Indonesia tanpa melihat lama tinggal",
        "Hanya jika WNA tersebut tidak memiliki rumah tetap di negara asalnya",
      ],
      answer: 0,
      explanation:
        "Pasal 2 ayat (3) huruf a UU PPh menetapkan orang pribadi menjadi SPDN bila bertempat tinggal di Indonesia, berada di Indonesia lebih dari 183 hari dalam 12 bulan, atau dalam satu tahun pajak berada di Indonesia dan berniat bertempat tinggal di Indonesia.",
      legal: "UU PPh Pasal 2 ayat (3) huruf a",
    },
    {
      id: "pi-002",
      levels: C,
      section: "spdn-spln-but",
      kind: "konsep",
      prompt:
        "Manakah pembayaran dari Bentuk Usaha Tetap (BUT) di Indonesia kepada kantor pusatnya di luar negeri yang BOLEH dibiayakan secara fiskal oleh BUT?",
      options: [
        "Pembayaran bunga oleh BUT yang bergerak di bidang usaha perbankan",
        "Pembayaran royalti penggunaan merek dagang milik kantor pusat",
        "Pembayaran imbalan jasa manajemen kepada kantor pusat",
        "Pembayaran sewa perangkat lunak milik kantor pusat",
      ],
      answer: 0,
      explanation:
        "Pasal 5 ayat (3) huruf c UU PPh melarang pembebanan royalti, imbalan jasa, dan bunga yang dibayar BUT kepada kantor pusat, KECUALI bunga yang berkenaan dengan usaha perbankan.",
      legal: "UU PPh Pasal 5 ayat (3) huruf c",
    },
    {
      id: "pi-003",
      levels: C,
      section: "spdn-spln-but",
      kind: "hitung",
      prompt:
        "BUT Alpha Tech (berasal dari negara tanpa P3B dengan Indonesia) pada Tahun Pajak 2026 mencatat Penghasilan Kena Pajak sebesar Rp2.000.000.000. Seluruh laba setelah pajak ditransfer ke kantor pusat di luar negeri. Berapa Branch Profit Tax (PPh Pasal 26 ayat (4)) yang terutang?",
      options: ["Rp312.000.000", "Rp400.000.000", "Rp440.000.000", "Rp156.000.000"],
      answer: 0,
      explanation:
        "PPh Badan BUT = 22% × Rp2.000 juta = Rp440 juta. PKP setelah dikurangi PPh Badan = Rp2.000 juta − Rp440 juta = Rp1.560 juta. Branch Profit Tax (tanpa P3B) = 20% × Rp1.560 juta = Rp312.000.000.",
      legal: "UU PPh Pasal 17 & Pasal 26 ayat (4)",
    },
    {
      id: "pi-004",
      levels: C,
      section: "spdn-spln-but",
      kind: "kasus",
      prompt:
        "BUT Beta Engineering (berasal dari negara mitra P3B dengan tarif Branch Profit Tax 10%, Form DGT sah) mencatat PKP Tahun Pajak 2026 sebesar Rp1.000.000.000. Sebesar Rp780.000.000 laba setelah pajak tidak ditanamkan kembali di Indonesia. Berapa total PPh Badan ditambah Branch Profit Tax yang harus dibayar BUT Beta Engineering?",
      options: ["Rp298.000.000", "Rp320.000.000", "Rp376.000.000", "Rp220.000.000"],
      answer: 0,
      explanation:
        "PPh Badan = 22% × Rp1.000 juta = Rp220 juta. Laba setelah pajak = Rp780 juta. Karena Form DGT sah, berlaku tarif BPT P3B 10% × Rp780 juta = Rp78 juta. Total PPh Badan + BPT = Rp220 juta + Rp78 juta = Rp298.000.000.",
      legal: "UU PPh Pasal 17, Pasal 26 ayat (4); PMK 112/2025",
    },
    {
      id: "pi-005",
      levels: C,
      section: "spdn-spln-but",
      kind: "hitung",
      prompt:
        "Kantor pusat Omega Corp di luar negeri membukukan peredaran bruto dunia USD100.000.000 dan biaya administrasi kantor pusat yang berkaitan dengan usaha sebesar USD4.000.000. BUT Omega di Indonesia mencatat peredaran bruto USD15.000.000. Berapa maksimal alokasi biaya administrasi kantor pusat yang dapat dibiayakan oleh BUT Omega?",
      options: ["USD600.000", "USD4.000.000", "USD880.000", "USD400.000"],
      answer: 0,
      explanation:
        "Sesuai Pasal 5 ayat (3) huruf a UU PPh dan PER-62/PJ/1995, biaya administrasi kantor pusat yang dapat dibebankan BUT dibatasi proporsi peredaran bruto BUT terhadap peredaran bruto dunia: (USD15 jt / USD100 jt) × USD4 jt = 15% × USD4 jt = USD600.000.",
      legal: "UU PPh Pasal 5 ayat (3) huruf a; PER-62/PJ/1995",
    },

    // --- p3b-tax-treaty (5 soal) ---
    {
      id: "pi-006",
      levels: C,
      section: "p3b-tax-treaty",
      kind: "konsep",
      prompt:
        "Bagaimana hubungan kedudukan antara Persetujuan Penghindaran Pajak Berganda (P3B) dengan Undang-Undang PPh domestik Indonesia?",
      options: [
        "P3B bersifat lex specialis untuk membatasi hak pemajakan dan mengurangi tarif, tetapi tidak dapat menciptakan pajak yang tidak diatur UU domestik",
        "P3B selalu menggantikan UU PPh termasuk mengenakan tarif lebih tinggi jika tarif P3B lebih besar dari tarif domestik",
        "UU PPh domestik selalu lebih tinggi kedudukannya sehingga tarif 20% tetap berlaku meski ada P3B",
        "P3B hanya berlaku untuk pajak tidak langsung seperti PPN dan Bea Meterai",
      ],
      answer: 0,
      explanation:
        "P3B berfungsi membatasi hak pemajakan negara sumber dan menghilangkan pajak berganda. Jika tarif domestik lebih rendah dari tarif P3B, tarif domestik yang dipakai.",
      legal: "UU PPh Pasal 32A",
    },
    {
      id: "pi-007",
      levels: C,
      section: "p3b-tax-treaty",
      kind: "kasus",
      prompt:
        "Tuan Kenji dianggap sebagai subjek pajak dalam negeri oleh Indonesia dan Jepang sekaligus (dual residence). Ia memiliki rumah tetap di kedua negara, namun pusat kepentingan ekonomi dan keluarganya berada di Indonesia. Menurut tie-breaker rule P3B, di negara mana Tuan Kenji dianggap sebagai residen?",
      options: [
        "Indonesia, berdasarkan kriteria center of vital interests",
        "Jepang, berdasarkan kewarganegaraan tanpa melihat kepentingan ekonomi",
        "Keduanya tetap memajaki penghasilan dunia secara penuh",
        "Langsung diputuskan melalui Pengadilan Pajak Indonesia",
      ],
      answer: 0,
      explanation:
        "Urutan tie-breaker rule P3B untuk orang pribadi: (1) permanent home, (2) center of vital interests, (3) habitual abode, (4) nationality, (5) MAP. Karena rumah tetap ada di kedua negara, penentunya adalah center of vital interests (Indonesia).",
      legal: "OECD/UN Model Tax Convention Article 4(2)",
    },
    {
      id: "pi-008",
      levels: C,
      section: "p3b-tax-treaty",
      kind: "kasus",
      prompt:
        "PT Nusantara membayar royalti Rp1 miliar kepada ShellCo Ltd di negara mitra P3B (tarif P3B 10%). Namun ShellCo Ltd hanya bertindak sebagai perusahaan perantara (conduit) yang wajib meneruskan 98% royalti tersebut ke pemilik hak cipta di negara tax haven tanpa P3B. Bagaimana pemotongan PPh Pasal 26 yang tepat?",
      options: [
        "Manfaat P3B ditolak karena ShellCo bukan beneficial owner; dipotong PPh Pasal 26 tarif domestik 20% (Rp200 juta)",
        "Tetap dipotong 10% (Rp100 juta) sepanjang ShellCo melampirkan Certificate of Residence",
        "Dibebaskan dari PPh Pasal 26 karena ShellCo tidak menikmati penghasilan tersebut",
        "Dipotong PPh Pasal 23 sebesar 15% (Rp150 juta)",
      ],
      answer: 0,
      explanation:
        "Sesuai PMK 112/2025 dan prinsip beneficial owner, conduit company yang berkewajiban meneruskan penghasilan kepada pihak lain tidak berhak atas tarif P3B. Pemotong wajib menerapkan tarif domestik PPh Pasal 26 sebesar 20%.",
      legal: "UU PPh Pasal 26 & Pasal 32A; PMK 112/2025",
    },
    {
      id: "pi-009",
      levels: C,
      section: "p3b-tax-treaty",
      kind: "konsep",
      prompt:
        "Apa tujuan utama penerapan Principal Purpose Test (PPT) dalam Multilateral Instrument (MLI) yang diratifikasi Indonesia?",
      options: [
        "Menolak pemberian manfaat P3B apabila salah satu tujuan utama dari suatu pengaturan atau transaksi adalah semata-mata untuk memperoleh manfaat P3B",
        "Menentukan metode transfer pricing terbaik untuk transaksi afiliasi",
        "Menetapkan batas minimal omzet grup multinasional sebesar EUR 750 juta",
        "Menghapus kewajiban penyampaian Formulir DGT bagi seluruh WP luar negeri",
      ],
      answer: 0,
      explanation:
        "PPT (Pasal 7 MLI) merupakan aturan anti-penyalahgunaan umum yang menolak fasilitas P3B jika dapat disimpulkan secara wajar bahwa memperoleh manfaat P3B merupakan salah satu tujuan utama transaksi.",
      legal: "Perpres 77/2019 (MLI); PMK 112/2025",
    },
    {
      id: "pi-010",
      levels: C,
      section: "p3b-tax-treaty",
      kind: "kasus",
      prompt:
        "PT Karya membayar bunga pinjaman Rp400 juta kepada bank di negara mitra P3B (tarif P3B 10%), namun hingga saat pemotongan dan pelaporan SPT Masa, bank tersebut belum menyerahkan Formulir DGT yang disahkan. Berapa PPh Pasal 26 yang wajib dipotong PT Karya saat pembayaran?",
      options: ["Rp80.000.000", "Rp40.000.000", "Rp60.000.000", "Rp0"],
      answer: 0,
      explanation:
        "Tanpa Formulir DGT yang sah sebelum pemotongan, pemotong tidak boleh menerapkan tarif P3B dan wajib memotong tarif domestik PPh Pasal 26 sebesar 20% × Rp400 juta = Rp80.000.000.",
      legal: "UU PPh Pasal 26; PMK 112/2025",
    },

    // --- pph26-lintas-batas (5 soal) ---
    {
      id: "pi-011",
      levels: C,
      section: "pph26-lintas-batas",
      kind: "hitung",
      prompt:
        "Oceanic Ventures (SPLN dari negara tanpa P3B dengan Indonesia) menjual seluruh sahamnya di PT Merah Putih (PT nonbursa di Indonesia) kepada investor lain dengan harga jual Rp10.000.000.000. Berapa PPh Pasal 26 yang terutang atas penjualan saham tersebut?",
      options: ["Rp500.000.000", "Rp2.000.000.000", "Rp10.000.000", "Rp250.000.000"],
      answer: 0,
      explanation:
        "Berdasarkan Pasal 26 ayat (2) UU PPh dan KMK 434/KMK.04/1999, penjualan saham PT DN nonbursa oleh SPLN dikenai PPh 26 sebesar 20% × perkiraan penghasilan neto 25% = 5% efektif × Rp10 miliar = Rp500.000.000.",
      legal: "UU PPh Pasal 26 ayat (2); KMK 434/KMK.04/1999",
    },
    {
      id: "pi-012",
      levels: C,
      section: "pph26-lintas-batas",
      kind: "hitung",
      prompt:
        "PT Logistik Nasional (tertanggung dalam negeri, bukan perusahaan asuransi) membayar premi asuransi kapal langsung sebesar Rp2.000.000.000 kepada perusahaan asuransi di negara tanpa P3B. Berapa PPh Pasal 26 yang wajib dipotong PT Logistik Nasional?",
      options: ["Rp200.000.000", "Rp400.000.000", "Rp40.000.000", "Rp20.000.000"],
      answer: 0,
      explanation:
        "Berdasarkan KMK 624/KMK.04/1994, premi asuransi yang dibayar langsung oleh tertanggung di Indonesia kepada perusahaan asuransi di luar negeri memiliki perkiraan penghasilan neto 50%. PPh 26 = 20% × 50% × Rp2 miliar = 10% × Rp2 miliar = Rp200.000.000.",
      legal: "UU PPh Pasal 26 ayat (2); KMK 624/KMK.04/1994",
    },
    {
      id: "pi-013",
      levels: C,
      section: "pph26-lintas-batas",
      kind: "hitung",
      prompt:
        "PT Asuransi Nusantara (perusahaan asuransi dalam negeri) membayar premi reasuransi sebesar Rp5.000.000.000 kepada perusahaan reasuransi di luar negeri (tanpa P3B). Berapa PPh Pasal 26 yang wajib dipotong?",
      options: ["Rp100.000.000", "Rp50.000.000", "Rp500.000.000", "Rp1.000.000.000"],
      answer: 0,
      explanation:
        "Premi yang dibayarkan perusahaan asuransi di Indonesia kepada perusahaan asuransi di luar negeri memiliki perkiraan penghasilan neto 10% (tarif efektif 20% × 10% = 2%). PPh 26 = 2% × Rp5 miliar = Rp100.000.000. (Jika dibayar perusahaan reasuransi DN ke LN, perkiraan neto 5% = 1% efektif).",
      legal: "KMK 624/KMK.04/1994 Pasal 2",
    },
    {
      id: "pi-014",
      levels: C,
      section: "pph26-lintas-batas",
      kind: "kasus",
      prompt:
        "PT Indoparts membagikan dividen Rp1.500.000.000 kepada induk usahanya di negara mitra P3B yang memiliki 60% saham PT Indoparts. P3B menetapkan tarif dividen 10% untuk kepemilikan minimal 25% dan 15% untuk lainnya. Form DGT sah telah diterima sebelum pemotongan. Berapa PPh Pasal 26 dan bukti potong Coretax apa yang dibuat?",
      options: [
        "Rp150.000.000 dengan bukti potong BPNR",
        "Rp225.000.000 dengan bukti potong BPNR",
        "Rp300.000.000 dengan bukti potong BP26",
        "Rp150.000.000 dengan bukti potong BPPU",
      ],
      answer: 0,
      explanation:
        "Kepemilikan 60% memenuhi syarat ≥ 25% dan Form DGT sah, sehingga berlaku tarif P3B 10% × Rp1.500 juta = Rp150.000.000. Dividen ke badan luar negeri dicatat pada BPNR di SPT Masa PPh Unifikasi Coretax.",
      legal: "UU PPh Pasal 26; PMK 112/2025; PER-11/PJ/2025",
    },
    {
      id: "pi-015",
      levels: C,
      section: "pph26-lintas-batas",
      kind: "kasus",
      prompt:
        "PT Global Media mendatangkan konsultan pemasaran perorangan warga negara Australia selama 14 hari di Indonesia (tidak membentuk BUT, tidak memenuhi syarat pengecualian P3B) dengan honorarium Rp100 juta. Tanpa fasilitas pembebasan P3B, berapa PPh Pasal 26 dan formulir Coretax apa yang dibuat?",
      options: [
        "Rp20.000.000 dengan bukti potong BP26 (SPT Masa PPh 21/26)",
        "Rp20.000.000 dengan bukti potong BPNR (SPT Masa PPh Unifikasi)",
        "Rp2.500.000 dengan bukti potong BP21 (SPT Masa PPh 21/26)",
        "Rp10.000.000 dengan bukti potong BPPU",
      ],
      answer: 0,
      explanation:
        "Imbalan jasa orang pribadi SPLN tanpa pembebasan P3B dikenai PPh Pasal 26 sebesar 20% × bruto = Rp20.000.000. Di Coretax, pemotongan PPh 26 atas jasa orang pribadi SPLN memakai BP26 pada SPT Masa PPh 21/26.",
      legal: "UU PPh Pasal 26; PMK 168/2023; PER-11/PJ/2025",
    },

    // --- transfer-pricing (5 soal) ---
    {
      id: "pi-016",
      levels: C,
      section: "transfer-pricing",
      kind: "konsep",
      prompt:
        "Menurut Pasal 18 ayat (4) UU PPh, minimal berapa persen penyertaan modal langsung atau tidak langsung yang menimbulkan hubungan istimewa antardua Wajib Pajak?",
      options: ["25%", "20%", "50%", "10%"],
      answer: 0,
      explanation:
        "Pasal 18 ayat (4) huruf a UU PPh menetapkan hubungan istimewa dianggap ada apabila WP mempunyai penyertaan modal langsung atau tidak langsung paling rendah 25% pada WP lain.",
      legal: "UU PPh Pasal 18 ayat (4) huruf a",
    },
    {
      id: "pi-017",
      levels: C,
      section: "transfer-pricing",
      kind: "hitung",
      prompt:
        "PT Distro Indo (distributor terbatas) membeli produk elektronik dari induk afiliasinya di luar negeri seharga Rp850 juta dan menjualnya ke pihak independen seharga Rp1.000 juta. Berdasarkan Resale Price Method (RPM), margin laba kotor wajar pembanding independen adalah 25%. Berapa koreksi fiskal positif atas harga beli tersebut?",
      options: ["Rp100.000.000", "Rp150.000.000", "Rp250.000.000", "Rp750.000.000"],
      answer: 0,
      explanation:
        "Harga beli wajar (ALP) menurut RPM = Harga jual independen × (1 − margin wajar) = Rp1.000 jt × (1 − 25%) = Rp750 juta. Karena PT Distro Indo membeli Rp850 juta (terlalu mahal Rp100 juta), koreksi fiskal positif = Rp850 jt − Rp750 jt = Rp100.000.000.",
      legal: "UU PPh Pasal 18 ayat (3); PMK 172/2023",
    },
    {
      id: "pi-018",
      levels: C,
      section: "transfer-pricing",
      kind: "hitung",
      prompt:
        "PT Pabrikindo (contract manufacturer) memproduksi komponen dengan HPP Rp600 juta dan menjualnya kepada afiliasi di luar negeri seharga Rp650 juta. Berdasarkan Cost Plus Method (CPM), mark-up laba kotor wajar pembanding independen adalah 20%. Berapa koreksi fiskal positif atas penjualan afiliasi tersebut?",
      options: ["Rp70.000.000", "Rp120.000.000", "Rp50.000.000", "Rp720.000.000"],
      answer: 0,
      explanation:
        "Harga jual wajar menurut CPM = HPP × (1 + mark-up wajar) = Rp600 jt × 1,20 = Rp720 juta. Karena dijual ke afiliasi Rp650 juta (terlalu rendah Rp70 juta), koreksi fiskal positif = Rp720 jt − Rp650 jt = Rp70.000.000.",
      legal: "UU PPh Pasal 18 ayat (3); PMK 172/2023",
    },
    {
      id: "pi-019",
      levels: C,
      section: "transfer-pricing",
      kind: "kasus",
      prompt:
        "Dalam pengujian TNMM, rentang kewajaran interkuartil pembanding independen menunjukkan Q1 = 6%, Median = 8%, dan Q3 = 10%, sementara margin laba bersih WP yang diuji hanya 4% (di bawah Q1). Berdasarkan PMK 172/2023, ke titik mana DJP melakukan penyesuaian (primary adjustment) apabila tidak ada titik tertentu yang lebih tepat?",
      options: [
        "Ke titik median (8%)",
        "Ke titik kuartil pertama (6%)",
        "Ke titik kuartil ketiga (10%)",
        "Tidak dilakukan penyesuaian selama WP masih memperoleh laba positif",
      ],
      answer: 0,
      explanation:
        "Sesuai PMK 172/2023, jika indikator harga/laba transaksi afiliasi berada di luar rentang kewajaran, penentuan harga transfer wajar dilakukan menggunakan titik yang paling tepat atau titik median (8%) dalam rentang kewajaran.",
      legal: "PMK 172/2023 Pasal 13 & Pasal 36",
    },
    {
      id: "pi-020",
      levels: C,
      section: "transfer-pricing",
      kind: "konsep",
      prompt:
        "Apa yang dimaksud dengan secondary adjustment dalam koreksi transfer pricing menurut PMK 172/2023?",
      options: [
        "Koreksi lanjutan yang memperlakukan selisih koreksi primer (primary adjustment) sebagai pembagian laba secara tidak langsung (dividen terselubung) yang terutang PPh",
        "Koreksi kedua yang dilakukan Pengadilan Pajak setelah Putusan Banding",
        "Penyesuaian otomatis harga transfer oleh otoritas pajak negara mitra melalui MAP",
        "Pengurangan tarif PPh Badan sebesar 50% bagi WP yang patuh menyusun TP Doc",
      ],
      answer: 0,
      explanation:
        "PMK 172/2023 menegaskan selisih antara nilai transaksi afiliasi dan nilai wajar (primary adjustment) diperlakukan sebagai pembagian laba tidak langsung (secondary adjustment) yang dikenai PPh dividen sesuai ketentuan, kecuali dilakukan repatriasi dana.",
      legal: "PMK 172/2023 Pasal 37",
    },

    // --- tp-doc (5 soal) ---
    {
      id: "pi-021",
      levels: C,
      section: "tp-doc",
      kind: "kasus",
      prompt:
        "PT Karya Mandiri pada Tahun Pajak 2025 mencatat peredaran bruto Rp35 miliar. Pada Tahun Pajak 2026, perusahaan membayar jasa manajemen Rp6 miliar kepada afiliasi di negara dengan tarif PPh 25%, tanpa transaksi afiliasi lain. Apakah PT Karya Mandiri wajib menyelenggarakan Master File dan Local File untuk Tahun Pajak 2026?",
      options: [
        "Wajib, karena nilai transaksi afiliasi jasa melebihi ambang batas Rp5 miliar",
        "Tidak wajib, karena peredaran bruto tahun sebelumnya di bawah Rp50 miliar",
        "Tidak wajib, karena negara afiliasi memiliki tarif PPh lebih tinggi dari Indonesia",
        "Hanya wajib menyelenggarakan Country-by-Country Report (CbCR)",
      ],
      answer: 0,
      explanation:
        "Ambang batas kewajiban Master File & Local File bersifat alternatif (ATAU). Meskipun omzet tahun lalu ≤ Rp50 miliar dan tarif negara mitra > 22%, transaksi afiliasi jasa Rp6 miliar melebihi ambang Rp5 miliar sehingga tetap wajib MF dan LF.",
      legal: "PMK 172/2023 Pasal 16",
    },
    {
      id: "pi-022",
      levels: C,
      section: "tp-doc",
      kind: "konsep",
      prompt:
        "Paling lama berapa bulan setelah akhir Tahun Pajak Dokumen Induk (Master File) dan Dokumen Lokal (Local File) wajib tersedia menurut PMK 172/2023?",
      options: [
        "4 bulan setelah akhir Tahun Pajak",
        "12 bulan setelah akhir Tahun Pajak",
        "3 bulan setelah akhir Tahun Pajak",
        "6 bulan setelah akhir Tahun Pajak",
      ],
      answer: 0,
      explanation:
        "Master File dan Local File wajib tersedia paling lama 4 bulan setelah akhir Tahun Pajak (bersamaan dengan batas waktu SPT Tahunan PPh Badan), sedangkan CbCR paling lama 12 bulan.",
      legal: "PMK 172/2023 Pasal 18",
    },
    {
      id: "pi-023",
      levels: C,
      section: "tp-doc",
      kind: "konsep",
      prompt:
        "Berapa ambang batas peredaran bruto konsolidasi grup usaha bagi Entitas Induk Utama (UPE) di Indonesia untuk wajib menyelenggarakan Laporan per Negara (CbCR)?",
      options: [
        "Minimal Rp11 triliun",
        "Minimal Rp50 miliar",
        "Minimal Rp1 triliun",
        "Minimal Rp4,8 triliun",
      ],
      answer: 0,
      explanation:
        "PMK 172/2023 menetapkan kewajiban penyelenggaraan CbCR bagi Entitas Induk di Indonesia dengan peredaran bruto konsolidasi paling sedikit Rp11 triliun pada Tahun Pajak bersangkutan.",
      legal: "PMK 172/2023 Pasal 16 ayat (3)",
    },
    {
      id: "pi-024",
      levels: C,
      section: "tp-doc",
      kind: "kasus",
      prompt:
        "PT Tech Nusantara (omzet tahun sebelumnya Rp20 miliar) pada 2026 membeli lisensi perangkat lunak Rp3 miliar dari afiliasinya yang berdomisili di negara dengan tarif PPh Badan 17%. Apakah PT Tech Nusantara wajib menyelenggarakan Master File dan Local File?",
      options: [
        "Wajib, karena bertransaksi dengan afiliasi di yurisdiksi dengan tarif PPh lebih rendah dari tarif Pasal 17 UU PPh (22%)",
        "Tidak wajib, karena nilai transaksi afiliasi jasa/lisensi di bawah Rp5 miliar",
        "Tidak wajib, karena omzet tahun sebelumnya di bawah Rp50 miliar",
        "Hanya wajib jika nilai pembelian barang berwujud melebihi Rp20 miliar",
      ],
      answer: 0,
      explanation:
        "Transaksi afiliasi dengan pihak di negara/yurisdiksi yang tarif PPh-nya lebih rendah dari tarif Pasal 17 UU PPh (22%) langsung memicu kewajiban MF & LF tanpa melihat besaran nominal transaksi atau omzet.",
      legal: "PMK 172/2023 Pasal 16 ayat (2) huruf c",
    },
    {
      id: "pi-025",
      levels: C,
      section: "tp-doc",
      kind: "konsep",
      prompt:
        "Kapan Laporan per Negara (CbCR) wajib tersedia dan disampaikan dalam bentuk notifikasi/pelaporan kepada DJP?",
      options: [
        "Paling lama 12 bulan setelah akhir Tahun Pajak",
        "Paling lama 4 bulan setelah akhir Tahun Pajak",
        "Paling lama 3 bulan setelah akhir Tahun Pajak",
        "Hanya apabila diminta saat pemeriksaan pajak",
      ],
      answer: 0,
      explanation:
        "CbCR wajib tersedia paling lama 12 bulan setelah akhir Tahun Pajak dan disampaikan kepada DJP bersamaan dengan penyampaian SPT Tahunan PPh Badan Tahun Pajak berikutnya.",
      legal: "PMK 172/2023 Pasal 25–28",
    },

    // --- anti-avoidance-cfc (5 soal) ---
    {
      id: "pi-026",
      levels: C,
      section: "anti-avoidance-cfc",
      kind: "kasus",
      prompt:
        "PT Induk Nusantara memiliki 60% saham pada Alpha Holding Ltd (BULN nonbursa di Negara X). Tahun 2026, Alpha Holding mencatat laba setelah pajak Rp2 miliar, terdiri atas penghasilan pasif (bunga dan royalti neto) Rp1 miliar dan penghasilan aktif perdagangan Rp1 miliar. Tidak ada dividen yang dibagikan. Berapa deemed dividend yang wajib diakui PT Induk Nusantara menurut PMK 93/2019?",
      options: ["Rp600.000.000", "Rp1.200.000.000", "Rp1.000.000.000", "Rp0"],
      answer: 0,
      explanation:
        "PMK 93/PMK.03/2019 menetapkan dasar pengenaan deemed dividend hanya atas jumlah neto setelah pajak dari penghasilan pasif tertentu BULN (dividen, bunga, sewa, royalti, keuntungan penjualan harta), bukan laba usaha aktif. Deemed dividend = 60% × Rp1 miliar = Rp600.000.000.",
      legal: "UU PPh Pasal 18 ayat (2); PMK 93/PMK.03/2019",
    },
    {
      id: "pi-027",
      levels: C,
      section: "anti-avoidance-cfc",
      kind: "konsep",
      prompt:
        "Apabila BULN nonbursa terkendali (CFC) berdomisili di negara yang TIDAK memiliki kewajiban penyampaian SPT Tahunan PPh, kapan saat diperolehnya deemed dividend bagi WP Dalam Negeri?",
      options: [
        "Pada akhir bulan ke-7 setelah Tahun Pajak BULN berakhir",
        "Pada akhir bulan ke-4 setelah Tahun Pajak BULN berakhir",
        "Pada tanggal 31 Desember Tahun Pajak berjalan",
        "Baru diakui saat dividen tunai benar-benar diterima di Indonesia",
      ],
      answer: 0,
      explanation:
        "Saat diperolehnya deemed dividend adalah akhir bulan ke-4 setelah batas waktu penyampaian SPT di negara BULN, atau akhir bulan ke-7 setelah berakhirnya tahun pajak jika negara BULN tidak mewajibkan SPT.",
      legal: "PMK 107/PMK.03/2017 s.t.d.d. PMK 93/PMK.03/2019",
    },
    {
      id: "pi-028",
      levels: C,
      section: "anti-avoidance-cfc",
      kind: "konsep",
      prompt:
        "Manakah penyertaan modal WP Dalam Negeri pada badan usaha di luar negeri yang DIKECUALIKAN dari penerapan CFC Rules?",
      options: [
        "Penyertaan modal 60% pada BULN yang sahamnya diperdagangkan di bursa efek luar negeri",
        "Penyertaan modal langsung 50% pada BULN nonbursa yang memperoleh pendapatan bunga",
        "Penyertaan modal bersama-sama dengan WP DN lain dengan total 55% pada BULN nonbursa",
        "Penyertaan modal tidak langsung 70% melalui perusahaan antara di luar negeri pada BULN nonbursa",
      ],
      answer: 0,
      explanation:
        "Pasal 18 ayat (2) UU PPh hanya mengenakan CFC Rules atas BULN yang sahamnya TIDAK dijual di bursa efek (nonbursa). BULN terbuka/tercatat di bursa dikecualikan.",
      legal: "UU PPh Pasal 18 ayat (2)",
    },
    {
      id: "pi-029",
      levels: C,
      section: "anti-avoidance-cfc",
      kind: "kasus",
      prompt:
        "Manakah sektor usaha berikut yang DIKECUALIKAN dari batasan perbandingan utang dan modal (DER 4:1) berdasarkan PMK 169/PMK.010/2015?",
      options: [
        "WP bank, lembaga pembiayaan, asuransi, dan WP yang menjalankan usaha di bidang infrastruktur",
        "WP manufaktur penanaman modal asing (PMA) yang seluruh pinjamannya dari pemegang saham luar negeri",
        "WP perdagangan besar yang seluruh penghasilannya dikenai tarif umum PPh Badan",
        "WP jasa konsultasi manajemen dengan omzet di atas Rp50 miliar",
      ],
      answer: 0,
      explanation:
        "PMK 169/PMK.010/2015 mengecualikan WP bank, lembaga pembiayaan, asuransi/reasuransi, pertambangan dalam kontrak bagi hasil/karya tertentu, WP yang seluruh penghasilannya dikenai PPh final, dan WP bidang infrastruktur.",
      legal: "PMK 169/PMK.010/2015 Pasal 2",
    },
    {
      id: "pi-030",
      levels: C,
      section: "anti-avoidance-cfc",
      kind: "kasus",
      prompt:
        "Investor luar negeri mendirikan Special Purpose Company (SPC) di negara tax haven semata-mata untuk memiliki saham PT Bumi Indonesia (nonbursa). Kemudian investor tersebut menjual saham SPC itu kepada pihak ketiga. Berdasarkan Pasal 18 ayat (3c) UU PPh, bagaimana perlakuan pajaknya di Indonesia?",
      options: [
        "Dapat ditetapkan sebagai penjualan saham PT Bumi Indonesia sehingga terutang PPh Pasal 26 efektif 5% dari harga jual",
        "Tidak terutang pajak di Indonesia karena transaksi dilakukan di luar negeri antar-SPLN",
        "Dikenai PPh Final 0,1% seperti penjualan saham di bursa efek",
        "Hanya terutang Bea Meterai Rp10.000",
      ],
      answer: 0,
      explanation:
        "Pasal 18 ayat (3c) UU PPh dan PMK 258/PMK.03/2008 memberi wewenang menetapkan penjualan saham perusahaan antara (conduit/SPC) di tax haven sebagai penjualan saham badan di Indonesia yang terutang PPh 26 sebesar 20% × 25% = 5% efektif.",
      legal: "UU PPh Pasal 18 ayat (3c); PMK 258/PMK.03/2008",
    },

    // --- map-apa (5 soal) ---
    {
      id: "pi-031",
      levels: C,
      section: "map-apa",
      kind: "konsep",
      prompt:
        "Berapa batas waktu umum pengajuan permohonan Mutual Agreement Procedure (MAP) kepada DJP sejak pemberitahuan pertama tindakan yang menimbulkan pemajakan tidak sesuai P3B?",
      options: [
        "3 tahun (atau sesuai batas waktu dalam P3B yang bersangkutan)",
        "3 bulan sejak SKPKB diterbitkan",
        "12 bulan sejak Keputusan Keberatan diterima",
        "5 tahun sejak berakhirnya Tahun Pajak",
      ],
      answer: 0,
      explanation:
        "Sesuai OECD/UN Model dan PMK 172/2023, permohonan MAP diajukan dalam batas waktu sebagaimana diatur dalam P3B, atau paling lama 3 tahun sejak pemberitahuan pertama tindakan yang tidak sesuai P3B.",
      legal: "UU KUP Pasal 27C; PMK 172/2023",
    },
    {
      id: "pi-032",
      levels: C,
      section: "map-apa",
      kind: "kasus",
      prompt:
        "PT Multinasional mengajukan permohonan MAP atas koreksi transfer pricing dalam SKPKB sekaligus mengajukan Banding ke Pengadilan Pajak atas materi yang sama. Sebelum perundingan MAP menghasilkan kesepakatan, Pengadilan Pajak telah mengucapkan Putusan Banding. Apa dampaknya terhadap proses MAP?",
      options: [
        "DJP mengakhiri perundingan MAP atas materi sengketa yang telah diputus oleh Pengadilan Pajak",
        "Putusan Pengadilan Pajak otomatis dibatalkan menunggu hasil MAP",
        "WP wajib mencabut Putusan Banding melalui permohonan pembetulan Pasal 16",
        "Perundingan MAP tetap dilanjutkan dan hasilnya mengesampingkan Putusan Banding",
      ],
      answer: 0,
      explanation:
        "Sesuai Pasal 27C UU KUP dan PMK 172/2023, MAP dapat berjalan paralel dengan banding, namun bila Putusan Banding/PK diucapkan terlebih dahulu sebelum kesepakatan MAP tercapai, DJP mengakhiri perundingan MAP atas materi yang diputus tersebut.",
      legal: "UU KUP Pasal 27C; PMK 172/2023",
    },
    {
      id: "pi-033",
      levels: C,
      section: "map-apa",
      kind: "konsep",
      prompt:
        "Berapa jangka waktu maksimal berlakunya Advance Pricing Agreement (APA) ke depan dan pemberlakuan mundurnya (roll-back) menurut PMK 172/2023?",
      options: [
        "Periode APA paling lama 5 tahun pajak ke depan, dan roll-back paling lama 5 tahun pajak ke belakang",
        "Periode APA paling lama 3 tahun pajak ke depan, tanpa fasilitas roll-back",
        "Periode APA paling lama 10 tahun pajak ke depan, dan roll-back paling lama 2 tahun",
        "Periode APA hanya berlaku 1 tahun pajak dan harus diperpanjang tiap tahun",
      ],
      answer: 0,
      explanation:
        "PMK 172/2023 menetapkan periode APA paling lama 5 tahun pajak, dan dapat mencakup pemberlakuan mundur (roll-back) paling lama 5 tahun pajak sebelum periode APA bila syarat terpenuhi.",
      legal: "UU PPh Pasal 18 ayat (3a); PMK 172/2023",
    },
    {
      id: "pi-034",
      levels: C,
      section: "map-apa",
      kind: "konsep",
      prompt:
        "Kapan permohonan Advance Pricing Agreement (APA) harus disampaikan oleh Wajib Pajak kepada DJP sebelum periode APA dimulai?",
      options: [
        "Dalam jangka waktu 12 bulan sampai dengan 6 bulan sebelum dimulainya Periode APA",
        "Paling lambat 3 bulan setelah Periode APA berakhir",
        "Kapan saja selama sedang dilakukan pemeriksaan bukti permulaan",
        "Tepat pada tanggal penyampaian SPT Tahunan PPh Badan",
      ],
      answer: 0,
      explanation:
        "Permohonan APA diajukan secara tertulis dalam rentang 12 bulan s.d. 6 bulan sebelum dimulainya Periode APA agar terdapat waktu memadai untuk pengujian dan perundingan.",
      legal: "PMK 172/2023 Pasal 57",
    },
    {
      id: "pi-035",
      levels: C,
      section: "map-apa",
      kind: "konsep",
      prompt:
        "Apakah pengajuan permohonan MAP oleh Wajib Pajak menunda kewajiban pelunasan pajak yang terutang berdasarkan SKPKB?",
      options: [
        "Tidak menunda kewajiban pembayaran pajak yang terutang maupun pelaksanaan penagihan pajak",
        "Otomatis menunda pembayaran hingga 24 bulan sejak permohonan MAP diterima",
        "Menghapus seluruh sanksi administrasi bunga secara otomatis",
        "Menunda jatuh tempo pembayaran sampai negara mitra menyetujui MAP",
      ],
      answer: 0,
      explanation:
        "Pengajuan permohonan MAP tidak menunda kewajiban membayar pajak yang terutang maupun pelaksanaan penagihan pajak sesuai ketentuan UU KUP.",
      legal: "UU KUP Pasal 27C; PMK 172/2023",
    },

    // --- pajak-global-ma (5 soal) ---
    {
      id: "pi-036",
      levels: C,
      section: "pajak-global-ma",
      kind: "konsep",
      prompt:
        "Berdasarkan PMK 136/2024 tentang Pengenaan Pajak Minimum Global (Pillar Two), grup perusahaan multinasional mana yang masuk dalam cakupan penerapan tarif minimum 15%?",
      options: [
        "Grup multinasional dengan peredaran bruto konsolidasi minimal EUR 750 juta dalam sedikitnya 2 dari 4 tahun pajak sebelumnya",
        "Seluruh perusahaan PMA di Indonesia dengan omzet di atas Rp50 miliar",
        "Seluruh perusahaan terbuka (Tbk) yang terdaftar di Bursa Efek Indonesia tanpa batas omzet",
        "Hanya perusahaan teknologi digital dengan omzet minimal Rp11 miliar",
      ],
      answer: 0,
      explanation:
        "PMK 136/2024 menerapkan Pillar Two (tarif efektif minimum 15%) khusus bagi Grup PMN dengan peredaran bruto konsolidasi tahunan paling sedikit EUR 750 juta pada minimal 2 dari 4 tahun pajak sebelum tahun pajak pengenaan.",
      legal: "PMK 136/2024",
    },
    {
      id: "pi-037",
      levels: C,
      section: "pajak-global-ma",
      kind: "hitung",
      prompt:
        "Sebuah Grup PMN yang tercakup Pajak Minimum Global (omzet konsolidasi EUR 900 juta) memiliki entitas konstituen di Yurisdiksi Y dengan Laba GloBE EUR 10.000.000 dan Pajak Tercakup Disesuaikan (Adjusted Covered Taxes) EUR 1.000.000. Abaikan pengecualian berbasis substansi (SBIE). Berapa Pajak Tambahan (Top-up Tax) atas Yurisdiksi Y?",
      options: ["EUR 500.000", "EUR 1.500.000", "EUR 1.000.000", "EUR 250.000"],
      answer: 0,
      explanation:
        "ETR Yurisdiksi Y = EUR 1 jt / EUR 10 jt = 10% (di bawah tarif minimum 15%). Persentase Pajak Tambahan = 15% − 10% = 5%. Top-up Tax = 5% × EUR 10.000.000 = EUR 500.000.",
      legal: "PMK 136/2024",
    },
    {
      id: "pi-038",
      levels: C,
      section: "pajak-global-ma",
      kind: "konsep",
      prompt:
        "Apa syarat utama agar penggabungan usaha (merger) antar-WP Badan dapat menggunakan nilai buku (book value) alih-alih nilai pasar menurut Pasal 10 ayat (3) UU PPh?",
      options: [
        "Memperoleh persetujuan DJP, memenuhi tujuan bisnis (business purpose test), dan melunasi seluruh utang pajak dari tiap badan usaha terkait",
        "Cukup dilaporkan dalam akta notaris tanpa persetujuan DJP",
        "Wajib mengalihkan seluruh kerugian fiskal badan yang menggabungkan diri ke badan penerima",
        "Hanya dapat digunakan oleh perusahaan yang mengalami kerugian 3 tahun berturut-turut",
      ],
      answer: 0,
      explanation:
        "Penggunaan nilai buku dalam penggabungan/peleburan/pemekaran/pengambilalihan wajib mendapat persetujuan DJP, lulus business purpose test, dan memenuhi syarat administrasi/pelunasan pajak. Kerugian fiskal entitas yang menggabungkan diri tidak boleh dialihkan.",
      legal: "UU PPh Pasal 10 ayat (3); PMK 81/2024",
    },
    {
      id: "pi-039",
      levels: C,
      section: "pajak-global-ma",
      kind: "kasus",
      prompt:
        "PT A (memiliki sisa rugi fiskal Rp4 miliar) bergabung ke dalam PT B dengan persetujuan penggunaan nilai buku dari DJP. Bagaimana perlakuan sisa rugi fiskal PT A setelah penggabungan?",
      options: [
        "Tidak boleh dialihkan dan tidak dapat dikompensasikan oleh PT B",
        "Seluruhnya dialihkan dan dapat dikompensasikan PT B selama 5 tahun baru",
        "Boleh dikompensasikan maksimal 50% oleh PT B",
        "Diakui sebagai Aset Pajak Tangguhan yang langsung dikreditkan terhadap PPh 29 PT B",
      ],
      answer: 0,
      explanation:
        "Dalam penggabungan usaha menggunakan nilai buku, WP yang menerima pengalihan harta (PT B) tidak boleh mengompensasikan kerugian fiskal dari WP yang mengalihkan harta (PT A).",
      legal: "UU PPh Pasal 10 ayat (3); PMK 81/2024",
    },
    {
      id: "pi-040",
      levels: C,
      section: "pajak-global-ma",
      kind: "konsep",
      prompt:
        "Manakah Wajib Pajak berikut yang dapat menyelenggarakan pembukuan dengan menggunakan bahasa Inggris dan satuan mata uang Dolar Amerika Serikat (USD) setelah memperoleh izin atau menyampaikan pemberitahuan kepada DJP?",
      options: [
        "WP dalam rangka Penanaman Modal Asing (PMA), BUT, Kontrak Karya, dan KKS migas",
        "Seluruh UMKM orang pribadi yang mengekspor barang ke luar negeri",
        "Setiap WP Badan DN tanpa perlu izin maupun pemberitahuan",
        "Hanya WP Badan yang seluruh pemegang sahamnya adalah WNI",
      ],
      answer: 0,
      explanation:
        "Berdasarkan Pasal 28 ayat (8) UU KUP dan PMK 81/2024, pembukuan bahasa Inggris dan mata uang USD dapat dilakukan oleh WP tertentu seperti PMA, BUT, KKS migas, Kontrak Karya, WP yang mencatatkan saham di bursa luar negeri, atau entitas anak perusahaan induk luar negeri.",
      legal: "UU KUP Pasal 28 ayat (8); PMK 81/2024",
    },
  ],
  flashcards: [
    {
      front: "Batas lama tinggal WNA di Indonesia agar menjadi SPDN?",
      back: "Lebih dari 183 hari dalam jangka waktu 12 bulan (atau berniat bertempat tinggal di Indonesia).",
      levels: C,
      section: "spdn-spln-but",
    },
    {
      front: "Tarif dan dasar pengenaan Branch Profit Tax (BPT) BUT tanpa P3B?",
      back: "20% × (PKP BUT − PPh Badan terutang), dikecualikan bila ditanamkan kembali di Indonesia sesuai syarat PMK 14/PMK.03/2011.",
      levels: C,
      section: "spdn-spln-but",
    },
    {
      front: "Pembayaran BUT ke kantor pusat yang tetap boleh dibiayakan?",
      back: "Bunga yang berkenaan dengan usaha perbankan (royalti, jasa manajemen, dan bunga non-bank tidak boleh dibiayakan).",
      levels: C,
      section: "spdn-spln-but",
    },
    {
      front: "Urutan tie-breaker rule P3B untuk dual residence orang pribadi?",
      back: "Permanent home → Center of vital interests → Habitual abode → Nationality → MAP.",
      levels: C,
      section: "p3b-tax-treaty",
    },
    {
      front: "Syarat administratif memanfaatkan tarif P3B di Indonesia?",
      back: "SPLN menyerahkan Formulir DGT yang disahkan otoritas pajak negara mitra sebelum pemotongan (PMK 112/2025) dan lolos uji beneficial owner / PPT.",
      levels: C,
      section: "p3b-tax-treaty",
    },
    {
      front: "Tarif efektif PPh 26 penjualan saham PT DN nonbursa oleh SPLN (tanpa P3B)?",
      back: "5% dari harga jual (20% × perkiraan penghasilan neto 25%, KMK 434/1999).",
      levels: C,
      section: "pph26-lintas-batas",
    },
    {
      front: "Tarif efektif PPh 26 premi asuransi ke LN (langsung / via asuransi DN / reasuransi)?",
      back: "Langsung tertanggung DN: 10% (neto 50%); oleh perusahaan asuransi DN: 2% (neto 10%); oleh perusahaan reasuransi DN: 1% (neto 5%).",
      levels: C,
      section: "pph26-lintas-batas",
    },
    {
      front: "Ambang kepemilikan modal yang menimbulkan hubungan istimewa (Pasal 18 ayat (4))?",
      back: "Minimal 25% secara langsung atau tidak langsung.",
      levels: C,
      section: "transfer-pricing",
    },
    {
      front: "8 metode Transfer Pricing dalam PMK 172/2023?",
      back: "CUP, RPM, CPM, TNMM, PSM + 3 metode baru: CUT, Penilaian Harta Berwujud/Tak Berwujud, dan Penilaian Bisnis.",
      levels: C,
      section: "transfer-pricing",
    },
    {
      front: "Ambang batas wajib Master File & Local File (PMK 172/2023)?",
      back: "Omzet tahun lalu > Rp50M, ATAU afiliasi barang > Rp20M, ATAU jasa/bunga/royalti > Rp5M, ATAU transaksi dengan negara tarif PPh < 22%.",
      levels: C,
      section: "tp-doc",
    },
    {
      front: "Batas waktu tersedianya Master File/Local File dan CbCR?",
      back: "Master File & Local File: 4 bulan setelah akhir tahun pajak. CbCR (omzet konsolidasi ≥ Rp11 triliun): 12 bulan setelah akhir tahun pajak.",
      levels: C,
      section: "tp-doc",
    },
    {
      front: "Ambang kepemilikan dan objek CFC Rules (PMK 93/2019)?",
      back: "Penyertaan ≥ 50% pada BULN nonbursa; dasar deemed dividend hanya atas penghasilan pasif tertentu (dividen, bunga, sewa, royalti, gain harta).",
      levels: C,
      section: "anti-avoidance-cfc",
    },
    {
      front: "Saat diperolehnya deemed dividend CFC Rules?",
      back: "Akhir bulan ke-4 setelah batas SPT di negara BULN, atau akhir bulan ke-7 setelah akhir tahun pajak jika tidak ada kewajiban SPT.",
      levels: C,
      section: "anti-avoidance-cfc",
    },
    {
      front: "Batas pengajuan MAP dan periode maksimal APA + roll-back (PMK 172/2023)?",
      back: "MAP: maks 3 tahun (negosiasi 24 bulan). APA: maks 5 tahun ke depan + roll-back maks 5 tahun ke belakang.",
      levels: C,
      section: "map-apa",
    },
    {
      front: "Ambang omzet dan tarif minimum Pajak Minimum Global (Pillar Two, PMK 136/2024)?",
      back: "Omzet konsolidasi grup multinasional ≥ EUR 750 juta (min. 2 dari 4 tahun lalu) dengan tarif pajak efektif minimum 15%.",
      levels: C,
      section: "pajak-global-ma",
    },
    {
      front: "Perlakuan sisa rugi fiskal dalam merger nilai buku?",
      back: "Tidak boleh dialihkan dari entitas yang menggabungkan diri ke entitas penerima penggabungan.",
      levels: C,
      section: "pajak-global-ma",
    },
  ],
};

export default content;
