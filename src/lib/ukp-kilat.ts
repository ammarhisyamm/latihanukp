import type { UkpLevel, UkpTopic } from "./ukp";

/**
 * Rangkuman kilat: versi satu halaman dari 18 infografis rangkuman UKP yang
 * beredar di Threads (November 2026), disusun ulang supaya mudah dibaca di
 * ponsel dan sudah dicek ke aturan yang berlaku per Desember 2026.
 */

export type KilatBlock = {
  title: string;
  levels: readonly UkpLevel[];
  /** Id bagian rangkuman lengkap untuk tautan "baca lengkap". */
  section?: string;
  /** Poin singkat. Teks sebelum " — " ditebalkan sebagai label. */
  facts?: readonly string[];
  /** Alur bertahap, mis. penagihan atau sengketa. */
  steps?: readonly { label: string; when: string; note?: string }[];
  table?: { head: readonly string[]; rows: readonly (readonly string[])[] };
  /** Ditandai "Sering keluar" di halaman. */
  hot?: boolean;
  /** Rumus atau hafalan inti yang ditonjolkan. */
  formula?: readonly string[];
};

export type KilatTopic = {
  topic: UkpTopic;
  tone: "blue" | "green" | "orange" | "violet" | "rose" | "teal";
  blocks: readonly KilatBlock[];
};

export type KilatCorrection = {
  topic: UkpTopic;
  claim: string;
  fact: string;
  legal: string;
};

const AB = ["a", "b"] as const;
const B = ["b"] as const;

export const kilatTopics: readonly KilatTopic[] = [
  {
    topic: "kup",
    tone: "blue",
    blocks: [
      {
        title: "Alur penagihan aktif",
        hot: true,
        levels: AB,
        section: "penagihan",
        steps: [
          { label: "Jatuh tempo", when: "SKPKB/STP: 1 bulan sejak terbit" },
          { label: "Surat Teguran", when: "lewat 7 hari dari jatuh tempo" },
          { label: "Surat Paksa", when: "lewat 21 hari dari Teguran", note: "kekuatan eksekutorial" },
          { label: "Sita (SPMP)", when: "lewat 2 × 24 jam dari Surat Paksa" },
          { label: "Pengumuman lelang", when: "paling cepat 14 hari setelah sita" },
          { label: "Lelang", when: "paling cepat 14 hari setelah pengumuman" },
        ],
        facts: [
          "Pencegahan dan penyanderaan — utang paling sedikit Rp100 juta, 6 bulan dan dapat diperpanjang 6 bulan.",
          "Daluwarsa penagihan — 5 tahun, tertangguh antara lain bila Surat Paksa terbit.",
        ],
      },
      {
        title: "Alur sengketa pajak",
        hot: true,
        levels: AB,
        section: "sengketa",
        steps: [
          { label: "Keberatan ke DJP", when: "3 bulan sejak SKP dikirim", note: "diputus 12 bulan" },
          { label: "Banding ke Pengadilan Pajak", when: "3 bulan sejak keputusan keberatan diterima", note: "diputus 12 bulan, +3 bulan" },
          { label: "Peninjauan kembali ke MA", when: "umumnya 3 bulan", note: "sekali saja, tidak menunda eksekusi" },
        ],
        table: {
          head: ["Gugatan atas", "Tenggat", "Diputus"],
          rows: [
            ["Pelaksanaan penagihan (Surat Paksa, sita, lelang)", "14 hari", "6 bulan"],
            ["Keputusan lain selain keberatan", "30 hari", "6 bulan"],
          ],
        },
        facts: [
          "Syarat bayar — keberatan: lunasi jumlah yang disetujui saat pembahasan akhir. Banding: tidak perlu bayar 50%; sisa utang tertangguh sampai 1 bulan setelah putusan banding.",
          "Sanksi bila ditolak — keberatan 30%, banding 60% dari pajak yang belum dibayar.",
        ],
      },
      {
        title: "Produk hukum DJP",
        levels: AB,
        section: "stp-skp",
        table: {
          head: ["Produk", "Kapan terbit"],
          rows: [
            ["STP", "Menagih bunga/denda atau pajak kurang bayar dari SPT"],
            ["SKPKB", "Pajak kurang dibayar hasil pemeriksaan"],
            ["SKPKBT", "Ada data baru (novum) setelah SKP terbit"],
            ["SKPN", "Kredit pajak = pajak terutang"],
            ["SKPLB", "Kredit pajak > pajak terutang"],
          ],
        },
      },
      {
        title: "Angka wajib hafal",
        hot: true,
        levels: AB,
        section: "bayar-lapor",
        facts: [
          "Setor PPh potput & PPh 25 — tanggal 15 bulan berikutnya (PMK 81/2024). Lapor SPT Masa PPh tanggal 20.",
          "PPN — setor dan lapor paling lambat akhir bulan berikutnya.",
          "SPT Tahunan — OP 3 bulan, badan 4 bulan setelah akhir tahun pajak; dapat diperpanjang 2 bulan.",
          "Pengukuhan PKP — omzet > Rp4,8 miliar, lapor paling lambat akhir tahun buku saat batas terlampaui.",
          "Pembukuan — huruf Latin, angka Arab, Rupiah, bahasa Indonesia; simpan 10 tahun.",
          "Bunga — (suku bunga acuan + uplift) ÷ 12 per bulan, maks. 24 bulan. Uplift 0% / 5% / 10% / 15%.",
          "Restitusi — SKP terbit paling lama 12 bulan sejak permohonan lengkap.",
          "Pidana — ultimum remedium: penyidikan dapat dihentikan bila kerugian negara + sanksi dilunasi (Pasal 44B).",
        ],
      },
    ],
  },
  {
    topic: "pph-potong-pungut",
    tone: "violet",
    blocks: [
      {
        title: "Kategori TER bulanan",
        hot: true,
        levels: AB,
        section: "tarif-ter",
        table: {
          head: ["TER", "Status PTKP", "PTKP setahun"],
          rows: [
            ["A", "TK/0 · TK/1 · K/0", "Rp54 jt · Rp58,5 jt · Rp58,5 jt"],
            ["B", "TK/2 · TK/3 · K/1 · K/2", "Rp63 jt · Rp67,5 jt · Rp63 jt · Rp67,5 jt"],
            ["C", "K/3", "Rp72 jt"],
          ],
        },
        facts: [
          "TER harian — sampai Rp450 rb 0%; di atas Rp450 rb s.d. Rp2,5 jt 0,5%; di atas Rp2,5 jt tarif Pasal 17 × 50% bruto.",
        ],
      },
      {
        title: "Cara hitung PPh 21 (poin 7 a–g)",
        hot: true,
        levels: AB,
        section: "hitung-21",
        table: {
          head: ["Kondisi", "Rumus"],
          rows: [
            ["a. Pegawai tetap, penghasilan teratur (Jan–Nov)", "Bruto sebulan × TER bulanan"],
            ["b. Ada THR/bonus bulan itu", "(Teratur + tidak teratur) × TER bulanan"],
            ["c. Masa terakhir (Des / berhenti, tetap WPDN)", "PPh setahun tarif Pasal 17 − PPh Jan–Nov"],
            ["d. Pindah ke luar negeri selamanya", "Neto disetahunkan → PPh setahun × bulan kerja/12 − PPh sebelumnya"],
            ["e. Bukan pegawai (dokter, konsultan, notaris)", "50% × bruto × tarif Pasal 17"],
            ["f. Pegawai tidak tetap dibayar harian", "Bruto harian × TER harian"],
            ["g. Peserta kegiatan, mantan pegawai", "Bruto × tarif Pasal 17"],
          ],
        },
        formula: [
          "PKP setahun = bruto − biaya jabatan − iuran pensiun/JHT pegawai − zakat lewat pemberi kerja − PTKP",
          "Contoh: PKP Rp85 jt → 5% × 60 jt + 15% × 25 jt = Rp6,75 jt (bukan 85 jt × 5%)",
        ],
      },
      {
        title: "Pengurang penghasilan bruto",
        levels: AB,
        section: "pengurang",
        table: {
          head: ["Pengurang", "Batas"],
          rows: [
            ["Biaya jabatan (pegawai)", "5% bruto, maks. Rp500 rb/bln · Rp6 jt/th"],
            ["Biaya pensiun (penerima pensiun)", "5% bruto, maks. Rp200 rb/bln · Rp2,4 jt/th"],
            ["Iuran pensiun/JHT/THT dibayar pegawai", "Seluruhnya, tanpa batas"],
            ["Zakat/sumbangan keagamaan wajib lewat pemberi kerja", "Sebesar yang dibayar"],
          ],
        },
      },
      {
        title: "Natura yang dikecualikan (PMK 66/2023)",
        hot: true,
        levels: AB,
        section: "natura",
        table: {
          head: ["Jenis", "Batas bebas PPh"],
          rows: [
            ["Makanan/minuman untuk seluruh pegawai", "Tanpa batas"],
            ["Bingkisan hari raya keagamaan (Idulfitri, Natal, Nyepi, Waisak, Imlek) untuk seluruh pegawai", "Tanpa batas"],
            ["Bingkisan lain (ulang tahun perusahaan, tahun baru)", "Rp3 jt/pegawai/tahun"],
            ["Laptop, HP, pulsa, internet penunjang kerja", "Tanpa batas"],
            ["Mess, asrama, pondokan (komunal)", "Tanpa batas"],
            ["Rumah/apartemen perseorangan", "Rp2 jt/pegawai/bulan"],
            ["Fasilitas olahraga (bukan golf, pacuan kuda, perahu motor, terbang layang, otomotif)", "Rp1,5 jt/pegawai/tahun"],
            ["Kesehatan: kecelakaan/penyakit kerja, darurat, lanjutan", "Tanpa batas"],
            ["Kendaraan: bukan pemegang saham DAN bruto dari pemberi kerja ≤ Rp100 jt/bln", "Tanpa batas"],
          ],
        },
        facts: ["Lewat batas — hanya selisihnya yang menjadi objek. Sewa apartemen Rp5 jt → objek Rp3 jt."],
      },
      {
        title: "PPh 21 final sekaligus",
        hot: true,
        levels: AB,
        section: "final-21",
        table: {
          head: ["Lapisan pesangon", "Tarif"],
          rows: [
            ["s.d. Rp50 jt", "0%"],
            ["> Rp50 jt – Rp100 jt", "5%"],
            ["> Rp100 jt – Rp500 jt", "15%"],
            ["> Rp500 jt", "25%"],
          ],
        },
        facts: ["JHT/THT/pensiun sekaligus — s.d. Rp50 jt 0%, di atasnya 5%."],
      },
      {
        title: "Peta tarif PPh potong/pungut",
        hot: true,
        levels: AB,
        section: "pph23",
        table: {
          head: ["Pasal", "Objek", "Tarif"],
          rows: [
            ["22", "Impor dengan API / tanpa API", "2,5% / 7,5% nilai impor"],
            ["22", "Pembelian oleh bendahara (> Rp2 jt, tidak dipecah)", "1,5%"],
            ["22", "Industri ke distributor: semen · kertas · baja · otomotif · farmasi", "0,25% · 0,1% · 0,3% · 0,45% · 0,3%"],
            ["23", "Dividen, bunga, royalti, hadiah", "15%"],
            ["23", "Sewa harta selain tanah/bangunan, jasa", "2%"],
            ["4(2)", "Sewa tanah/bangunan", "10%"],
            ["4(2)", "Pengalihan hak tanah/bangunan", "2,5% (RSS 1%)"],
            ["4(2)", "Bunga deposito/tabungan", "20%"],
            ["4(2)", "UMKM PP 55/2022", "0,5% omzet"],
            ["4(2)", "Penjualan saham di bursa", "0,1%"],
            ["26", "Dividen, bunga, royalti, sewa, jasa ke WPLN", "20% bruto (atau P3B)"],
            ["26", "Laba setelah pajak BUT (BPT)", "20%"],
          ],
        },
        facts: [
          "Tanpa NPWP — PPh 23 lebih tinggi 100% (jasa 4%).",
          "Deposito — tidak dipotong bila jumlah deposito (bukan bunganya) ≤ Rp7,5 jt.",
          "PPh 22 BBM/BBG/pelumas ke penyalur — final; ke selain penyalur tidak final.",
        ],
      },
    ],
  },
  {
    topic: "pph-orang-pribadi",
    tone: "green",
    blocks: [
      {
        title: "PTKP dan tarif Pasal 17",
        hot: true,
        levels: AB,
        section: "ptkp-tarif",
        table: {
          head: ["Lapisan PKP setahun", "Tarif"],
          rows: [
            ["s.d. Rp60 jt", "5%"],
            ["> Rp60 jt – Rp250 jt", "15%"],
            ["> Rp250 jt – Rp500 jt", "25%"],
            ["> Rp500 jt – Rp5 M", "30%"],
            ["> Rp5 M", "35%"],
          ],
        },
        facts: [
          "PTKP — diri Rp54 jt, kawin +Rp4,5 jt, tanggungan +Rp4,5 jt (maks. 3), istri digabung +Rp54 jt.",
        ],
      },
      {
        title: "PH, MT, dan NPPN",
        hot: true,
        levels: AB,
        section: "keluarga",
        table: {
          head: ["", "PH / MT", "NPPN"],
          rows: [
            ["Dasar", "PH: perjanjian pisah harta. MT: istri memilih sendiri", "OP usaha/pekerjaan bebas, omzet < Rp4,8 M"],
            ["Cara hitung", "Neto suami + istri → PPh gabungan (PTKP K/I) → dibagi sebanding neto", "Neto = omzet × % norma"],
            ["Kewajiban", "Masing-masing lapor SPT", "Beri tahu DJP dalam 3 bulan pertama tahun pajak"],
          ],
        },
        formula: [
          "Contoh PH: neto 150 jt + 100 jt; PKP 250 − 112,5 = 137,5 jt; PPh 14,625 jt; bagian istri 100/250 × 14,625 jt = Rp5,85 jt",
        ],
      },
    ],
  },
  {
    topic: "pph-badan",
    tone: "orange",
    blocks: [
      {
        title: "Pasal 31E menurut omzet",
        hot: true,
        levels: B,
        section: "tarif-31e",
        table: {
          head: ["Omzet", "Fasilitas", "Tarif"],
          rows: [
            ["≤ Rp4,8 M", "Penuh", "11% atas seluruh PKP"],
            ["> Rp4,8 M – Rp50 M", "Proporsional", "11% × PKP fasilitas + 22% × sisanya"],
            ["> Rp50 M", "Tidak dapat", "22% (Tbk memenuhi syarat 19%)"],
          ],
        },
        formula: [
          "PKP fasilitas = (Rp4,8 M ÷ omzet) × PKP",
          "Omzet Rp30 M, PKP Rp2 M → 320 jt × 11% + 1,68 M × 22% = Rp404,8 jt",
        ],
      },
      {
        title: "Penyusutan fiskal (PMK 72/2023)",
        hot: true,
        levels: B,
        section: "penyusutan",
        table: {
          head: ["Kelompok", "Masa manfaat", "Garis lurus", "Saldo menurun"],
          rows: [
            ["1", "4 tahun", "25%", "50%"],
            ["2", "8 tahun", "12,5%", "25%"],
            ["3", "16 tahun", "6,25%", "12,5%"],
            ["4", "20 tahun", "5%", "10%"],
            ["Bangunan permanen", "20 tahun", "5%", "—"],
            ["Bangunan tidak permanen", "10 tahun", "10%", "—"],
          ],
        },
        facts: ["Mulai — bulan perolehan, pro rata. Mesin kelompok 2 Rp480 jt dibeli April, saldo menurun: 25% × 480 jt × 9/12 = Rp90 jt."],
      },
      {
        title: "Ketentuan lain yang sering keluar",
        levels: B,
        section: "pph25",
        facts: [
          "Kompensasi rugi — 5 tahun berturut-turut, sisanya hangus; tidak untuk penghasilan final.",
          "Tbk — ≥ 40% saham di BEI + syarat tertentu: tarif 19%.",
          "PPh 25 — (PPh terutang tahun lalu − kredit PPh 22, 23, 24) ÷ 12.",
          "PPh 29 — lunasi sebelum SPT 1771 disampaikan (paling lambat 4 bulan setelah tahun buku).",
          "Natura pegawai — boleh dibiayakan pemberi kerja (3M) sejak UU HPP, tidak dikoreksi positif.",
          "Super deduction — vokasi s.d. 200%, litbang s.d. 300%.",
        ],
      },
    ],
  },
  {
    topic: "bea-meterai",
    tone: "teal",
    blocks: [
      {
        title: "Bea Meterai dalam satu kartu",
        levels: AB,
        section: "objek-tarif",
        facts: [
          "Tarif — tunggal Rp10.000 (UU 10/2020, sejak 1 Januari 2021).",
          "Objek — surat perjanjian, akta notaris/PPAT, surat berharga, dokumen lelang, dan dokumen yang menyebut uang > Rp5 jt.",
          "Saat terutang — dibubuhi tanda tangan, selesai dibuat, atau diserahkan (dokumen satu pihak).",
          "Pihak terutang — penerima manfaat, kecuali ditentukan lain; pemungut untuk dokumen tertentu.",
          "Bukan objek — ijazah, tanda terima gaji/pensiun, dokumen yang menyebut uang ≤ Rp5 jt, dokumen lalu lintas orang/barang.",
        ],
      },
    ],
  },
  {
    topic: "ppn",
    tone: "rose",
    blocks: [
      {
        title: "PPN dalam satu kartu",
        hot: true,
        levels: AB,
        section: "dpp-tarif",
        facts: [
          "Tarif — 12% sejak 1 Januari 2025; bukan barang mewah memakai DPP nilai lain 11/12 × harga jual (efektif 11%).",
          "PKP — wajib bila omzet > Rp4,8 M setahun; pengusaha kecil boleh memilih.",
          "Mekanisme — PPN kurang/lebih bayar = Pajak Keluaran − Pajak Masukan.",
          "Pajak Masukan — boleh dikreditkan pada masa yang tidak sama, paling lama 3 masa setelah berakhirnya masa pajak.",
          "Faktur — dibuat saat penyerahan, pembayaran, atau termin; Faktur tidak lengkap tidak dapat dikreditkan pembeli.",
          "Kode 07 (tidak dipungut) — Pajak Masukan tetap dapat dikreditkan. Kode 08 (dibebaskan) — tidak dapat dikreditkan.",
        ],
      },
    ],
  },
  {
    topic: "pbb-p5l",
    tone: "green",
    blocks: [
      {
        title: "PBB-P5L dalam satu kartu",
        hot: true,
        levels: B,
        section: "njkp-tarif",
        formula: ["PBB = 0,5% × NJKP · NJKP = 40% × (NJOP − NJOPTKP Rp12 jt)"],
        facts: [
          "Sektor utama — perkebunan, perhutanan, migas, panas bumi, minerba: NJKP 40%.",
          "Sektor lainnya — NJOP ≥ Rp1 M NJKP 40%, di bawahnya 20%.",
          "NJOPTKP — sekali per wajib pajak, pada objek dengan NJOP terbesar.",
        ],
      },
    ],
  },
];

export const kilatCorrections: readonly KilatCorrection[] = [
  {
    topic: "pph-orang-pribadi",
    claim: "Tarif progresif Pasal 17 berhenti di 30% untuk PKP di atas Rp500 juta.",
    fact: "Ada lima lapisan: 30% hanya sampai Rp5 miliar, di atasnya 35%.",
    legal: "UU PPh Pasal 17 ayat (1) huruf a s.t.d.t.d. UU HPP",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Contoh masa Desember: PKP Rp85 juta × 5% = Rp4.250.000.",
    fact: "Tarif dikenakan per lapisan: 5% × 60 jt + 15% × 25 jt = Rp6.750.000, sehingga PPh Desember Rp3.550.000.",
    legal: "UU PPh Pasal 17; PMK 168/2023",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Contoh disetahunkan: PKP Rp126 juta × 15% = Rp18.900.000.",
    fact: "5% × 60 jt + 15% × 66 jt = Rp12.900.000; bagian 6 bulan Rp6.450.000; masa terakhir Rp450.000.",
    legal: "UU PPh Pasal 17; PMK 168/2023",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Iuran pensiun/JHT pegawai dibatasi 2% bruto atau Rp200 ribu per bulan.",
    fact: "Iuran yang dibayar pegawai dikurangkan seluruhnya. Batas Rp200 ribu/bulan adalah biaya pensiun bagi penerima pensiun.",
    legal: "PMK 168/2023",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Zakat lewat pemberi kerja dibatasi 2,5% bruto atau Rp500 ribu per bulan.",
    fact: "Tidak ada batas tersebut. Zakat atau sumbangan keagamaan wajib dikurangkan sebesar yang dibayar melalui pemberi kerja.",
    legal: "UU PPh Pasal 9 ayat (1) huruf g; PP 60/2010; PMK 168/2023",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Lapisan pesangon: Rp50–250 juta 5%, Rp250–500 juta 15%.",
    fact: "Rp50–100 juta 5%, Rp100–500 juta 15%, di atas Rp500 juta 25%.",
    legal: "PP 68/2009 s.t.d.d. PP 58/2023",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Setor PPh 21, 22 impor, 23, dan 4(2) paling lambat tanggal 10; pelaporan lewat e-Bupot 21/26.",
    fact: "Sejak 2025 batas setor diseragamkan tanggal 15 bulan berikutnya; bukti potong dan SPT Masa lewat Coretax.",
    legal: "PMK 81/2024",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Daftar natura yang dikecualikan berhenti di bingkisan, fasilitas kerja, tempat tinggal, dan kendaraan.",
    fact: "Masih ada fasilitas olahraga (Rp1,5 juta/tahun, kecuali golf dan sejenisnya), kesehatan, dan makanan/minuman untuk seluruh pegawai.",
    legal: "PMK 66/2023 Lampiran A",
  },
  {
    topic: "kup",
    claim: "Banding mensyaratkan pelunasan 50% pajak terutang.",
    fact: "Tidak ada syarat itu untuk pajak pusat. Pelunasan tertangguh sampai 1 bulan sejak putusan banding.",
    legal: "UU KUP Pasal 27 ayat (5a)",
  },
  {
    topic: "kup",
    claim: "Pengadilan Pajak memutus banding 12 bulan, dapat diperpanjang 6 bulan.",
    fact: "Perpanjangannya paling lama 3 bulan. Angka 6 bulan adalah jangka putusan gugatan.",
    legal: "UU 14/2002 Pasal 81",
  },
  {
    topic: "kup",
    claim: "Keberatan diajukan 3 bulan sejak SKP diterima.",
    fact: "Dihitung sejak tanggal SKP dikirim (atau tanggal pemotongan/pemungutan).",
    legal: "UU KUP Pasal 25 ayat (3)",
  },
  {
    topic: "kup",
    claim: "Pengukuhan PKP mengikuti PMK 197/2013.",
    fact: "Batas lapor pengukuhan sekarang akhir tahun buku saat omzet Rp4,8 miliar terlampaui.",
    legal: "PMK 164/2023; PMK 81/2024",
  },
  {
    topic: "kup",
    claim: "PK diajukan 3 bulan sejak putusan Pengadilan Pajak berkekuatan hukum tetap.",
    fact: "Tenggat 3 bulan dihitung menurut alasannya: sejak diketahui kebohongan/tipu muslihat, sejak tanggal ditemukan bukti baru (novum), atau sejak putusan dikirim untuk alasan lainnya.",
    legal: "UU 14/2002 Pasal 92",
  },
  {
    topic: "pph-potong-pungut",
    claim: "Dasar hukum tarif dan pengecualian PPh 22 ditulis PMK 81/2024.",
    fact: "Tarif dan pengecualian PPh 22 diatur PMK 34/2017 s.t.d.t.d. PMK 41/2022; PMK 81/2024 mengatur tata cara setor dan lapornya.",
    legal: "PMK 34/2017 s.t.d.t.d. PMK 41/2022; PMK 81/2024",
  },
  {
    topic: "pph-badan",
    claim: "Contoh Pasal 31E menulis omzet Rp30 miliar.",
    fact: "Hitungannya memakai Rp20 miliar. Dengan omzet Rp30 miliar dan PKP Rp2 miliar, PPh terutang Rp404,8 juta.",
    legal: "UU PPh Pasal 31E",
  },
  {
    topic: "pph-badan",
    claim: "Natura yang melebihi batas PMK dikoreksi fiskal positif.",
    fact: "Sejak UU HPP biaya natura boleh dibiayakan pemberi kerja (3M). Batas PMK 66/2023 hanya menentukan objek PPh 21 penerima.",
    legal: "UU PPh Pasal 6 dan 9; PMK 66/2023",
  },
  {
    topic: "ppn",
    claim: "Pajak Masukan atas sedan dan station wagon tidak dapat dikreditkan kecuali barang dagangan atau disewakan.",
    fact: "Larangan khusus itu (Pasal 9 ayat (8) huruf c lama) sudah dihapus UU HPP. PM kendaraan dapat dikreditkan bila berhubungan langsung dengan kegiatan usaha; yang tidak dapat dikreditkan hanya perolehan yang tidak berhubungan dengan usaha (huruf b).",
    legal: "UU PPN Pasal 9 ayat (8) s.t.d.t.d. UU HPP",
  },
];
