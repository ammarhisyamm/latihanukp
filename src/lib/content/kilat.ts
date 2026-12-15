import type { UkpTopic } from "../ukp";
import type { BankItem } from "./types";

/**
 * Paket soal "Rangkuman kilat": soal gaya ujian yang menguji butir-butir pada
 * infografis rangkuman UKP yang beredar di Threads (November 2026). Banyak
 * soal sengaja menyasar bagian infografis yang keliru atau sudah usang, supaya
 * peserta yang belajar dari gambar itu tidak terjebak. Koreksinya dicatat di
 * `src/lib/ukp-kilat.ts` dan tampil di halaman Rangkuman kilat.
 */

const AB = ["a", "b"] as const;
const B = ["b"] as const;
const SOURCE = "Paket rangkuman kilat (infografis Threads, dikoreksi)";

export const KILAT_PREFIX = "kl-";

export const kilatQuestions: Partial<Record<UkpTopic, BankItem[]>> = {
  kup: [
    {
      id: "kl-001",
      levels: AB,
      section: "sengketa",
      kind: "konsep",
      prompt:
        "Pengadilan Pajak memeriksa banding dengan acara biasa dan belum dapat memutus dalam jangka waktu normal. Berapa lama jangka waktu putusan banding dan perpanjangannya?",
      options: [
        "12 bulan sejak surat banding diterima, dapat diperpanjang paling lama 3 bulan",
        "12 bulan sejak surat banding diterima, dapat diperpanjang paling lama 6 bulan",
        "6 bulan sejak surat banding diterima, dapat diperpanjang paling lama 6 bulan",
        "3 bulan sejak surat banding diterima, tanpa perpanjangan",
      ],
      answer: 0,
      explanation:
        "Banding diputus paling lama 12 bulan sejak surat banding diterima dan dapat diperpanjang paling lama 3 bulan. Angka 6 bulan adalah jangka putusan gugatan, bukan perpanjangan banding.",
      legal: "UU 14/2002 Pasal 81",
      source: SOURCE,
    },
    {
      id: "kl-002",
      levels: AB,
      section: "sengketa",
      kind: "kasus",
      prompt:
        "PT Lentera menerima keputusan keberatan yang menolak seluruh keberatannya atas SKPKB Rp800 juta. Pembahasan akhir menyetujui Rp0. PT Lentera hendak mengajukan banding. Pernyataan mana yang benar?",
      options: [
        "Banding hanya dapat diajukan setelah PT Lentera melunasi 50% pajak terutang",
        "Banding hanya dapat diajukan setelah seluruh SKPKB dilunasi",
        "Kewajiban melunasi pajak yang belum dibayar tertangguh sampai 1 bulan sejak putusan banding",
        "Banding diajukan ke Mahkamah Agung paling lama 3 bulan sejak keputusan keberatan",
      ],
      answer: 2,
      explanation:
        "Dengan UU KUP Pasal 27 ayat (5a), jangka waktu pelunasan pajak yang belum dibayar saat keberatan tertangguh sampai 1 bulan sejak putusan banding. Syarat bayar 50% tidak dipakai lagi untuk sengketa pajak pusat. Banding diajukan ke Pengadilan Pajak, bukan Mahkamah Agung.",
      legal: "UU KUP Pasal 27 ayat (5a); UU 14/2002 Pasal 35",
      source: SOURCE,
    },
    {
      id: "kl-003",
      levels: AB,
      section: "pembetulan-keberatan",
      kind: "konsep",
      prompt:
        "SKPKB dikirim DJP tanggal 4 Februari dan diterima wajib pajak tanggal 9 Februari. Sejak kapan tenggat 3 bulan untuk mengajukan keberatan dihitung?",
      options: [
        "Sejak tanggal SKPKB diterima wajib pajak, 9 Februari",
        "Sejak tanggal SKPKB dikirim, 4 Februari",
        "Sejak tanggal jatuh tempo pelunasan SKPKB",
        "Sejak Surat Teguran atas SKPKB disampaikan",
      ],
      answer: 1,
      explanation:
        "Keberatan diajukan paling lama 3 bulan sejak tanggal dikirim surat ketetapan pajak (atau sejak tanggal pemotongan/pemungutan). Banding berbeda: dihitung sejak keputusan keberatan diterima.",
      legal: "UU KUP Pasal 25 ayat (3)",
      source: SOURCE,
    },
    {
      id: "kl-004",
      levels: AB,
      section: "penagihan",
      kind: "konsep",
      prompt: "Manakah urutan tindakan penagihan aktif beserta jedanya yang benar?",
      options: [
        "Surat Teguran (lewat 7 hari dari jatuh tempo) → Surat Paksa (lewat 21 hari dari Teguran) → SPMP (lewat 2 × 24 jam dari Surat Paksa) → lelang",
        "Surat Paksa (lewat 7 hari dari jatuh tempo) → Surat Teguran (lewat 21 hari) → SPMP → lelang",
        "Surat Teguran (lewat 21 hari dari jatuh tempo) → Surat Paksa (lewat 7 hari) → SPMP → lelang",
        "Surat Teguran (lewat 7 hari) → SPMP (lewat 2 × 24 jam dari Teguran) → Surat Paksa → lelang",
      ],
      answer: 0,
      explanation:
        "Teguran terbit setelah 7 hari sejak jatuh tempo, Surat Paksa setelah 21 hari sejak Teguran disampaikan, dan penyitaan (SPMP) bila utang tidak dilunasi dalam 2 × 24 jam sejak Surat Paksa diberitahukan.",
      legal: "UU PPSP Pasal 8, 11, 12; PMK 61/2023",
      source: SOURCE,
    },
    {
      id: "kl-005",
      levels: AB,
      section: "sengketa",
      kind: "kasus",
      prompt:
        "Juru Sita menyita mobil milik Penanggung Pajak PT Arunika. PT Arunika menilai penyitaan tidak sesuai prosedur. Upaya hukum apa dan berapa tenggatnya?",
      options: [
        "Keberatan ke DJP, 3 bulan sejak penyitaan",
        "Banding ke Pengadilan Pajak, 3 bulan sejak penyitaan",
        "Gugatan ke Pengadilan Pajak, 30 hari sejak penyitaan",
        "Gugatan ke Pengadilan Pajak, 14 hari sejak penyitaan",
      ],
      answer: 3,
      explanation:
        "Pelaksanaan penagihan (Surat Paksa, sita, pengumuman lelang) digugat ke Pengadilan Pajak paling lama 14 hari sejak pelaksanaan. Tenggat 30 hari berlaku untuk gugatan atas keputusan lain.",
      legal: "UU 14/2002 Pasal 40; UU KUP Pasal 23",
      source: SOURCE,
    },
    {
      id: "kl-006",
      levels: AB,
      section: "sengketa",
      kind: "konsep",
      prompt: "Pernyataan mana yang benar tentang Peninjauan Kembali (PK) dalam sengketa pajak?",
      options: [
        "PK adalah tahap lanjutan setelah Surat Paksa bila utang tetap tidak dilunasi",
        "PK diajukan ke Mahkamah Agung atas putusan Pengadilan Pajak, hanya satu kali, dan tidak menunda pelaksanaan putusan",
        "PK diajukan ke DJP atas keputusan keberatan dan menunda penagihan",
        "PK dapat diajukan berkali-kali selama ada bukti baru",
      ],
      answer: 1,
      explanation:
        "PK adalah upaya hukum luar biasa ke Mahkamah Agung atas putusan Pengadilan Pajak, hanya satu kali, dan tidak menangguhkan pelaksanaan putusan. PK bukan kelanjutan Surat Paksa.",
      legal: "UU 14/2002 Pasal 77, 89, 91, 92",
      source: SOURCE,
    },
    {
      id: "kl-007",
      levels: AB,
      section: "stp-skp",
      kind: "konsep",
      prompt:
        "Hasil pemeriksaan menunjukkan jumlah kredit pajak PT Sagara sama dengan pajak terutang, tidak ada kurang atau lebih bayar. Produk hukum apa yang diterbitkan?",
      options: ["SKPKB", "SKPLB", "SKPN", "SKPKBT"],
      answer: 2,
      explanation:
        "SKPN diterbitkan bila kredit pajak sama dengan pajak terutang. SKPLB bila kredit lebih besar, SKPKB bila pajak kurang dibayar, dan SKPKBT bila ada data baru setelah SKP terbit.",
      legal: "UU KUP Pasal 13, 15, 16, 17",
      source: SOURCE,
    },
    {
      id: "kl-008",
      levels: AB,
      section: "bayar-lapor",
      kind: "kasus",
      prompt:
        "PT Gemilang memotong PPh 23 atas jasa konsultan pada 14 Mei 2026. Kapan batas setor dan batas lapor SPT Masa-nya?",
      options: [
        "Setor 10 Juni, lapor 20 Juni",
        "Setor 15 Juni, lapor 20 Juni",
        "Setor 15 Juni, lapor 30 Juni",
        "Setor 31 Mei, lapor 15 Juni",
      ],
      answer: 1,
      explanation:
        "PMK 81/2024 menyeragamkan batas setor PPh potong/pungut menjadi tanggal 15 bulan berikutnya, dan SPT Masa dilaporkan paling lambat tanggal 20. Tanggal 10 adalah aturan lama yang masih tertulis di sebagian rangkuman.",
      legal: "PMK 81/2024",
      source: SOURCE,
    },
    {
      id: "kl-009",
      levels: AB,
      section: "pembukuan",
      kind: "konsep",
      prompt: "Mana yang BUKAN ketentuan pembukuan wajib pajak badan menurut UU KUP?",
      options: [
        "Diselenggarakan dengan iktikad baik dan mencerminkan keadaan usaha sebenarnya",
        "Memakai huruf Latin, angka Arab, mata uang Rupiah, dan bahasa Indonesia, kecuali ada izin Menteri Keuangan",
        "Buku, catatan, dan dokumen disimpan 10 tahun di Indonesia",
        "Boleh memakai bahasa asing dan mata uang dolar AS tanpa izin, asalkan konsisten",
      ],
      answer: 3,
      explanation:
        "Bahasa asing dan mata uang selain Rupiah hanya boleh dipakai setelah mendapat izin Menteri Keuangan. Tiga pernyataan lainnya adalah ketentuan Pasal 28 UU KUP.",
      legal: "UU KUP Pasal 28",
      source: SOURCE,
    },
    {
      id: "kl-010",
      levels: AB,
      section: "npwp-pkp",
      kind: "konsep",
      prompt:
        "Rangkuman lama menyebut pengusaha wajib lapor untuk dikukuhkan sebagai PKP 'sesuai PMK 197/2013'. Menurut ketentuan yang berlaku sekarang, kapan batas laporannya bila omzet melewati Rp4,8 miliar pada bulan Agustus?",
      options: [
        "Akhir September tahun yang sama",
        "Akhir tahun buku saat batas Rp4,8 miliar terlampaui",
        "Paling lama 1 bulan sejak omzet terlampaui",
        "Akhir Maret tahun berikutnya",
      ],
      answer: 1,
      explanation:
        "PMK 164/2023 dan PMK 81/2024 memakai batas akhir tahun buku saat omzet terlampaui. Batas akhir bulan berikutnya adalah pola aturan lama.",
      legal: "PMK 164/2023; PMK 81/2024",
      source: SOURCE,
    },
  ],
  "pph-potong-pungut": [
    {
      id: "kl-011",
      levels: AB,
      section: "hitung-21",
      kind: "hitung",
      prompt:
        "Rani, pegawai tetap TK/0, bekerja setahun penuh. Bruto setahun Rp150.000.000, biaya jabatan Rp6.000.000, iuran pensiun yang dibayar sendiri Rp3.000.000, zakat lewat pemberi kerja Rp2.000.000. PPh 21 Januari–November Rp3.200.000. Berapa PPh 21 masa Desember?",
      options: ["Rp1.050.000", "Rp3.550.000", "Rp3.850.000", "Rp6.750.000"],
      answer: 1,
      explanation:
        "PKP = 150 − 6 − 3 − 2 − 54 = Rp85 juta. PPh setahun = 5% × 60 juta + 15% × 25 juta = Rp3 juta + Rp3,75 juta = Rp6,75 juta. Masa Desember = 6,75 juta − 3,2 juta = Rp3,55 juta. Rp1.050.000 muncul bila seluruh PKP dikali 5% (kekeliruan di infografis), Rp3.850.000 bila zakat lupa dikurangkan.",
      legal: "UU PPh Pasal 17 ayat (1) huruf a; PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-012",
      levels: AB,
      section: "hitung-21",
      kind: "hitung",
      prompt:
        "Doni (TK/0), pegawai tetap, meninggalkan Indonesia untuk selama-lamanya pada akhir Juni setelah bekerja 6 bulan. Penghasilan neto Januari–Juni Rp90.000.000 dan PPh 21 yang sudah dipotong Januari–Mei Rp6.000.000. Dengan metode disetahunkan, berapa PPh 21 masa terakhir?",
      options: ["Rp450.000", "Rp3.450.000", "Rp6.450.000", "Lebih bayar Rp4.200.000"],
      answer: 0,
      explanation:
        "Neto disetahunkan = 90 juta ÷ 6 × 12 = Rp180 juta; PKP = 180 − 54 = Rp126 juta. PPh setahun = 5% × 60 juta + 15% × 66 juta = Rp12,9 juta. Bagian 6 bulan = 12,9 juta × 6/12 = Rp6,45 juta. Masa terakhir = 6,45 juta − 6 juta = Rp450 ribu. Rp3.450.000 muncul bila seluruh PKP dikali 15% seperti pada infografis.",
      legal: "UU PPh Pasal 17; PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-013",
      levels: AB,
      section: "final-21",
      kind: "hitung",
      prompt:
        "Pegawai menerima uang pesangon sekaligus Rp300.000.000. Berapa PPh 21 final atas pesangon tersebut?",
      options: ["Rp17.500.000", "Rp32.500.000", "Rp45.000.000", "Rp75.000.000"],
      answer: 1,
      explanation:
        "Lapisan pesangon: 0% s.d. Rp50 juta, 5% di atas Rp50–100 juta, 15% di atas Rp100–500 juta, 25% di atas Rp500 juta. PPh = 0 + 5% × 50 juta + 15% × 200 juta = Rp2,5 juta + Rp30 juta = Rp32,5 juta. Rp17.500.000 memakai lapisan keliru 50–250 juta (5%) dan 250–500 juta (15%) seperti di infografis.",
      legal: "PP 68/2009 s.t.d.d. PP 58/2023; PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-014",
      levels: AB,
      section: "final-21",
      kind: "hitung",
      prompt:
        "Peserta menarik Jaminan Hari Tua (JHT) sekaligus Rp80.000.000 dari BPJS Ketenagakerjaan. Berapa PPh 21 final yang dipotong?",
      options: ["Rp0", "Rp1.500.000", "Rp2.400.000", "Rp4.000.000"],
      answer: 1,
      explanation:
        "JHT/THT dibayar sekaligus: 0% s.d. Rp50 juta dan 5% atas bagian di atas Rp50 juta. PPh = 5% × (80 − 50) juta = Rp1,5 juta. Rp4.000.000 lupa batas Rp50 juta.",
      legal: "PP 68/2009 s.t.d.d. PP 58/2023",
      source: SOURCE,
    },
    {
      id: "kl-015",
      levels: AB,
      section: "tarif-ter",
      kind: "konsep",
      prompt:
        "Pegawai tetap berstatus tidak kawin dengan 1 tanggungan (TK/1). Kategori TER bulanan mana yang dipakai?",
      options: ["TER A", "TER B", "TER C", "Tidak memakai TER, langsung tarif Pasal 17"],
      answer: 0,
      explanation:
        "TER A: TK/0, TK/1, K/0 (PTKP Rp54 juta–Rp58,5 juta). TER B: TK/2, TK/3, K/1, K/2. TER C: K/3. Tarif Pasal 17 baru dipakai pada masa pajak terakhir.",
      legal: "PP 58/2023; PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-016",
      levels: AB,
      section: "pengurang",
      kind: "hitung",
      prompt:
        "Bima, pegawai tetap, membayar sendiri iuran JHT ke BPJS Ketenagakerjaan Rp250.000 per bulan selama setahun. Berapa iuran yang boleh dikurangkan dari bruto pada penghitungan setahun?",
      options: ["Rp2.400.000", "Rp3.000.000", "Rp6.000.000", "Rp0, karena iuran hanya mengurangi PPh"],
      answer: 1,
      explanation:
        "Iuran pensiun/JHT/THT yang dibayar pegawai boleh dikurangkan seluruhnya: 12 × Rp250 ribu = Rp3 juta. Batas Rp200 ribu per bulan (Rp2,4 juta setahun) adalah batas biaya pensiun bagi penerima pensiun, bukan batas iuran pegawai.",
      legal: "UU PPh Pasal 21 ayat (3); PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-017",
      levels: AB,
      section: "pengurang",
      kind: "hitung",
      prompt:
        "Sari bergaji Rp10.000.000 per bulan dan membayar zakat penghasilan Rp300.000 per bulan melalui pemberi kerjanya kepada BAZNAS. Berapa zakat yang boleh dikurangkan dalam penghitungan PPh 21 setahun?",
      options: ["Rp3.000.000", "Rp3.600.000", "Rp6.000.000", "Rp0, karena zakat hanya diperhitungkan di SPT Tahunan"],
      answer: 1,
      explanation:
        "Zakat atau sumbangan keagamaan wajib yang dibayar melalui pemberi kerja kepada badan resmi boleh dikurangkan sebesar yang dibayar: 12 × Rp300 ribu = Rp3,6 juta. Batas '2,5% atau Rp500 ribu per bulan' pada infografis tidak ada dalam aturan.",
      legal: "UU PPh Pasal 9 ayat (1) huruf g; PP 60/2010; PMK 168/2023",
      source: SOURCE,
    },
    {
      id: "kl-018",
      levels: AB,
      section: "natura",
      kind: "hitung",
      prompt:
        "Perusahaan menyewakan apartemen untuk dipakai sendiri oleh seorang manajer dengan biaya Rp5.000.000 per bulan. Berapa nilai kenikmatan yang menjadi objek PPh 21 setiap bulan?",
      options: ["Rp0", "Rp2.000.000", "Rp3.000.000", "Rp5.000.000"],
      answer: 2,
      explanation:
        "Tempat tinggal perseorangan dikecualikan sampai Rp2 juta per pegawai per bulan. Hanya kelebihannya yang menjadi objek: Rp5 juta − Rp2 juta = Rp3 juta.",
      legal: "PMK 66/2023 Lampiran A",
      source: SOURCE,
    },
    {
      id: "kl-019",
      levels: AB,
      section: "natura",
      kind: "kasus",
      prompt:
        "Pada ulang tahun perusahaan, setiap pegawai menerima bingkisan senilai Rp4.000.000. Tahun itu tidak ada bingkisan lain selain parsel Lebaran untuk seluruh pegawai senilai Rp1.500.000. Berapa nilai bingkisan yang menjadi objek PPh 21 per pegawai?",
      options: ["Rp0", "Rp1.000.000", "Rp2.500.000", "Rp5.500.000"],
      answer: 1,
      explanation:
        "Parsel hari raya keagamaan untuk seluruh pegawai dikecualikan tanpa batas nilai, jadi tidak menghabiskan batas Rp3 juta. Bingkisan ulang tahun perusahaan dibatasi Rp3 juta per tahun, sehingga objeknya Rp4 juta − Rp3 juta = Rp1 juta.",
      legal: "PMK 66/2023 Lampiran A",
      source: SOURCE,
    },
    {
      id: "kl-020",
      levels: AB,
      section: "natura",
      kind: "kasus",
      prompt:
        "Perusahaan membayar keanggotaan klub golf Rp1.200.000 per tahun untuk seorang pegawai. Berapa nilai yang menjadi objek PPh 21?",
      options: ["Rp0, karena di bawah batas fasilitas olahraga Rp1,5 juta", "Rp1.200.000", "Rp300.000", "Rp0, karena termasuk fasilitas kerja"],
      answer: 1,
      explanation:
        "Fasilitas olahraga dikecualikan sampai Rp1,5 juta per tahun, tetapi golf, pacuan kuda, perahu motor, terbang layang, dan otomotif tidak termasuk. Seluruh Rp1,2 juta menjadi objek. Bagian ini tidak ada di infografis yang beredar.",
      legal: "PMK 66/2023 Lampiran A",
      source: SOURCE,
    },
    {
      id: "kl-021",
      levels: AB,
      section: "natura",
      kind: "kasus",
      prompt:
        "Direktur PT Prima memegang 5% saham PT Prima dan rata-rata penghasilan brutonya dari PT Prima Rp60.000.000 per bulan. Ia mendapat fasilitas mobil dinas. Bagaimana perlakuan PPh 21-nya?",
      options: [
        "Dikecualikan, karena penghasilannya di bawah Rp100 juta per bulan",
        "Dikecualikan, karena kepemilikan saham di bawah 25%",
        "Objek PPh 21, karena penerimanya pemegang saham pemberi kerja",
        "Objek PPh 21 hanya bila mobil dipakai di luar jam kerja",
      ],
      answer: 2,
      explanation:
        "Pengecualian fasilitas kendaraan mensyaratkan dua hal sekaligus: penerima bukan pemegang saham dan rata-rata bruto dari pemberi kerja paling banyak Rp100 juta per bulan. Direktur ini pemegang saham, jadi fasilitasnya objek PPh 21 berapa pun persentasenya.",
      legal: "PMK 66/2023 Lampiran A",
      source: SOURCE,
    },
    {
      id: "kl-022",
      levels: AB,
      section: "tata-cara-21",
      kind: "konsep",
      prompt:
        "PPh 21 atas gaji Maret 2026 dipotong PT Kirana. Sejak Coretax, kapan paling lambat PPh 21 itu disetor?",
      options: ["10 April 2026", "15 April 2026", "20 April 2026", "30 April 2026"],
      answer: 1,
      explanation:
        "Mulai 2025, PMK 81/2024 menyeragamkan batas setor PPh 21/26, 22, 23, 4 ayat (2), 15, dan 25 menjadi tanggal 15 bulan berikutnya. Tanggal 20 adalah batas lapor SPT Masa, dan tanggal 10 aturan lama.",
      legal: "PMK 81/2024",
      source: SOURCE,
    },
    {
      id: "kl-023",
      levels: B,
      section: "pph22",
      kind: "kasus",
      prompt:
        "Bendahara dinas membeli alat tulis Rp1.800.000 dalam satu faktur, tidak dipecah. Berapa PPh 22 yang dipungut?",
      options: ["Rp0", "Rp27.000", "Rp36.000", "Rp135.000"],
      answer: 0,
      explanation:
        "Pembelian oleh bendahara dengan nilai paling banyak Rp2 juta dan tidak dipecah dikecualikan dari pemungutan PPh 22. Rp27.000 adalah 1,5% × Rp1,8 juta bila pengecualian diabaikan.",
      legal: "PMK 34/2017 s.t.d.t.d. PMK 41/2022",
      source: SOURCE,
    },
    {
      id: "kl-024",
      levels: B,
      section: "pph22",
      kind: "hitung",
      prompt:
        "CV Lancar mengimpor barang dengan nilai impor Rp200.000.000 dan tidak memiliki Angka Pengenal Impor (API). Berapa PPh 22 impor?",
      options: ["Rp3.000.000", "Rp5.000.000", "Rp15.000.000", "Rp20.000.000"],
      answer: 2,
      explanation:
        "Tanpa API tarifnya 7,5% × nilai impor = Rp15 juta. Dengan API tarifnya 2,5% (Rp5 juta). 1,5% adalah tarif bendahara.",
      legal: "PMK 34/2017 s.t.d.t.d. PMK 41/2022",
      source: SOURCE,
    },
    {
      id: "kl-025",
      levels: B,
      section: "pph22",
      kind: "konsep",
      prompt:
        "Pertamina menjual BBM kepada SPBU yang merupakan penyalur resmi, dan juga kepada pabrik yang bukan penyalur. Bagaimana sifat PPh 22 atas kedua penjualan itu?",
      options: [
        "Keduanya final",
        "Keduanya tidak final",
        "Final untuk penjualan ke penyalur, tidak final untuk penjualan ke selain penyalur",
        "Tidak final untuk penjualan ke penyalur, final untuk penjualan ke selain penyalur",
      ],
      answer: 2,
      explanation:
        "PPh 22 atas penjualan BBM, BBG, dan pelumas kepada penyalur/agen bersifat final. Penjualan kepada selain penyalur/agen tidak final dan dapat dikreditkan pembeli.",
      legal: "PMK 34/2017 s.t.d.t.d. PMK 41/2022",
      source: SOURCE,
    },
    {
      id: "kl-026",
      levels: AB,
      section: "pph23",
      kind: "hitung",
      prompt:
        "PT Delta membayar jasa teknik Rp50.000.000 (tidak termasuk PPN) kepada CV Mesin yang tidak memiliki NPWP. Berapa PPh 23 yang dipotong?",
      options: ["Rp1.000.000", "Rp2.000.000", "Rp7.500.000", "Rp15.000.000"],
      answer: 1,
      explanation:
        "Tarif PPh 23 jasa 2% dari bruto. Tanpa NPWP tarifnya 100% lebih tinggi menjadi 4%: 4% × Rp50 juta = Rp2 juta.",
      legal: "UU PPh Pasal 23 ayat (1a); PMK 141/2015",
      source: SOURCE,
    },
    {
      id: "kl-027",
      levels: AB,
      section: "pph42-kecuali",
      kind: "kasus",
      prompt:
        "Tuan Hadi memiliki deposito Rp100.000.000 di bank umum dalam negeri dan menerima bunga Rp400.000 bulan ini. Apakah bunga dipotong PPh 4 ayat (2)?",
      options: [
        "Tidak, karena bunganya di bawah Rp7,5 juta",
        "Ya, 20% × Rp400.000 = Rp80.000, karena batas Rp7,5 juta berlaku atas jumlah deposito",
        "Ya, 10% × Rp400.000 = Rp40.000",
        "Tidak, karena bunga deposito orang pribadi bukan objek",
      ],
      answer: 1,
      explanation:
        "Pengecualian berlaku bila jumlah deposito/tabungan tidak melebihi Rp7,5 juta (dan bukan hasil pemecahan), bukan bila bunganya kecil. Deposito Rp100 juta melebihi batas sehingga bunga dipotong 20%.",
      legal: "PP 131/2000; PMK 212/2018",
      source: SOURCE,
    },
    {
      id: "kl-028",
      levels: AB,
      section: "pph26",
      kind: "hitung",
      prompt:
        "BUT di Indonesia memperoleh PKP Rp1.000.000.000 dan tidak menanamkan kembali labanya. Tarif PPh badan 22% dan tidak ada P3B. Berapa PPh 26 atas laba setelah pajak BUT (branch profit tax)?",
      options: ["Rp156.000.000", "Rp200.000.000", "Rp220.000.000", "Rp44.000.000"],
      answer: 0,
      explanation:
        "PPh badan = 22% × Rp1 miliar = Rp220 juta. Laba setelah pajak = Rp780 juta. Branch profit tax = 20% × Rp780 juta = Rp156 juta. Rp200 juta salah karena memakai PKP sebelum pajak.",
      legal: "UU PPh Pasal 26 ayat (4)",
      source: SOURCE,
    },
  ],
  "pph-orang-pribadi": [
    {
      id: "kl-029",
      levels: AB,
      section: "ptkp-tarif",
      kind: "hitung",
      prompt: "Penghasilan Kena Pajak orang pribadi setahun Rp6.000.000.000. Berapa PPh terutang menurut tarif Pasal 17 setelah UU HPP?",
      options: ["Rp1.744.000.000", "Rp1.794.000.000", "Rp1.800.000.000", "Rp2.100.000.000"],
      answer: 1,
      explanation:
        "5% × 60 jt = 3 jt; 15% × 190 jt = 28,5 jt; 25% × 250 jt = 62,5 jt; 30% × 4,5 M = 1,35 M; 35% × 1 M = 350 jt. Total Rp1,794 miliar. Rp1,744 miliar muncul bila lapisan 35% di atas Rp5 miliar dilupakan, seperti pada infografis yang berhenti di 30%.",
      legal: "UU PPh Pasal 17 ayat (1) huruf a s.t.d.t.d. UU HPP",
      source: SOURCE,
    },
    {
      id: "kl-030",
      levels: AB,
      section: "keluarga",
      kind: "hitung",
      prompt:
        "Suami-istri tanpa anak berstatus pisah harta (PH). Penghasilan neto suami Rp150.000.000 dan istri Rp100.000.000 setahun (istri bekerja pada satu pemberi kerja). Berapa PPh terutang yang menjadi bagian istri?",
      options: ["Rp2.300.000", "Rp5.850.000", "Rp8.775.000", "Rp14.625.000"],
      answer: 1,
      explanation:
        "Neto digabung Rp250 juta; PTKP K/I/0 = 54 + 4,5 + 54 = Rp112,5 juta; PKP Rp137,5 juta. PPh gabungan = 3 juta + 15% × 77,5 juta = Rp14,625 juta. Bagian istri = 100/250 × 14,625 juta = Rp5,85 juta. Rp2.300.000 menghitung istri sendiri seperti wajib pajak terpisah.",
      legal: "UU PPh Pasal 8 ayat (2) dan (3)",
      source: SOURCE,
    },
    {
      id: "kl-031",
      levels: AB,
      section: "keluarga",
      kind: "konsep",
      prompt: "Apa yang membedakan status MT (memilih terpisah) dari PH (pisah harta)?",
      options: [
        "MT memakai PTKP sendiri dan tidak digabung, sedangkan PH digabung",
        "MT terjadi karena istri memilih menjalankan hak dan kewajiban perpajakannya sendiri tanpa perjanjian pisah harta",
        "MT hanya untuk istri yang tidak bekerja",
        "MT dikenai tarif final, PH dikenai tarif Pasal 17",
      ],
      answer: 1,
      explanation:
        "MT adalah pilihan istri untuk menjalankan kewajiban sendiri tanpa perjanjian pisah harta; PH berdasarkan perjanjian pisah harta tertulis. Cara hitungnya sama: neto digabung, dihitung PPh gabungan, lalu dialokasikan sebanding neto.",
      legal: "UU PPh Pasal 8 ayat (2) dan (3)",
      source: SOURCE,
    },
    {
      id: "kl-032",
      levels: AB,
      section: "nppn",
      kind: "hitung",
      prompt:
        "Intan, konsultan berstatus TK/1, memakai NPPN. Penerimaan bruto setahun Rp600.000.000 dan persentase norma untuk usahanya 45%. Berapa PPh terutang setahun?",
      options: ["Rp25.725.000", "Rp26.400.000", "Rp31.725.000", "Rp40.500.000"],
      answer: 0,
      explanation:
        "Neto = 45% × 600 juta = Rp270 juta. PKP = 270 − 58,5 = Rp211,5 juta. PPh = 5% × 60 juta + 15% × 151,5 juta = 3 juta + 22,725 juta = Rp25,725 juta. Rp26.400.000 memakai PTKP TK/0.",
      legal: "UU PPh Pasal 14 dan 17; PMK 54/2021",
      source: SOURCE,
    },
    {
      id: "kl-033",
      levels: AB,
      section: "nppn",
      kind: "konsep",
      prompt:
        "Dokter praktik mandiri dengan omzet Rp1,2 miliar ingin memakai NPPN untuk tahun pajak 2027. Kapan paling lambat ia memberitahukan penggunaan NPPN ke DJP?",
      options: ["31 Januari 2027", "31 Maret 2027", "30 April 2027", "31 Desember 2026"],
      answer: 1,
      explanation:
        "Pemberitahuan penggunaan NPPN disampaikan dalam 3 bulan pertama tahun pajak, yaitu paling lambat 31 Maret. Bila tidak memberitahukan, ia dianggap memilih menyelenggarakan pembukuan.",
      legal: "UU PPh Pasal 14 ayat (3); PMK 54/2021",
      source: SOURCE,
    },
  ],
  "pph-badan": [
    {
      id: "kl-034",
      levels: B,
      section: "tarif-31e",
      kind: "hitung",
      prompt:
        "PT Nusa (bukan Tbk) memiliki peredaran bruto Rp30.000.000.000 dan PKP Rp2.000.000.000. Berapa PPh badan terutang dengan fasilitas Pasal 31E?",
      options: ["Rp220.000.000", "Rp387.200.000", "Rp404.800.000", "Rp440.000.000"],
      answer: 2,
      explanation:
        "PKP fasilitas = 4,8 M ÷ 30 M × 2 M = Rp320 juta → 11% = Rp35,2 juta. PKP non-fasilitas Rp1,68 miliar → 22% = Rp369,6 juta. Total Rp404,8 juta. Rp387,2 juta adalah hasil bila omzet Rp20 miliar (angka pada contoh infografis yang tertulis Rp30 miliar).",
      legal: "UU PPh Pasal 17 ayat (1) huruf b dan Pasal 31E",
      source: SOURCE,
    },
    {
      id: "kl-035",
      levels: B,
      section: "tarif-31e",
      kind: "kasus",
      prompt:
        "PT Arka memiliki peredaran bruto Rp3.500.000.000, tidak memakai PPh final PP 55/2022, dan PKP Rp400.000.000. Berapa PPh badan terutang?",
      options: ["Rp17.500.000", "Rp44.000.000", "Rp88.000.000", "Rp80.000.000"],
      answer: 1,
      explanation:
        "Omzet di bawah Rp4,8 miliar sehingga seluruh PKP mendapat pengurangan tarif 50%: 11% × Rp400 juta = Rp44 juta. Rp17,5 juta adalah 0,5% × omzet (PPh final UMKM), yang tidak dipakai di soal ini.",
      legal: "UU PPh Pasal 31E",
      source: SOURCE,
    },
    {
      id: "kl-036",
      levels: B,
      section: "penyusutan",
      kind: "hitung",
      prompt:
        "PT Baja membeli mesin kelompok 2 seharga Rp480.000.000 dan mulai dipakai April 2026. Perusahaan memakai metode saldo menurun. Berapa penyusutan fiskal tahun 2026?",
      options: ["Rp45.000.000", "Rp60.000.000", "Rp90.000.000", "Rp120.000.000"],
      answer: 2,
      explanation:
        "Kelompok 2: masa manfaat 8 tahun, tarif saldo menurun 25%. Penyusutan dihitung sejak bulan perolehan/penggunaan secara pro rata: 25% × Rp480 juta × 9/12 = Rp90 juta. Rp45 juta memakai garis lurus 12,5%.",
      legal: "UU PPh Pasal 11; PMK 72/2023",
      source: SOURCE,
    },
    {
      id: "kl-037",
      levels: B,
      section: "penyusutan",
      kind: "konsep",
      prompt: "Berapa masa manfaat dan tarif penyusutan garis lurus untuk bangunan permanen menurut UU PPh setelah UU HPP?",
      options: ["10 tahun, 10%", "16 tahun, 6,25%", "20 tahun, 5%", "Sesuai masa manfaat sebenarnya tanpa batas"],
      answer: 2,
      explanation:
        "Bangunan permanen: 20 tahun, 5% per tahun (wajib garis lurus). Bangunan tidak permanen: 10 tahun, 10%. UU HPP juga membolehkan bangunan permanen dengan masa manfaat lebih dari 20 tahun memakai masa manfaat sebenarnya berdasarkan pembukuan.",
      legal: "UU PPh Pasal 11 ayat (6) s.t.d.t.d. UU HPP; PMK 72/2023",
      source: SOURCE,
    },
    {
      id: "kl-038",
      levels: B,
      section: "kompensasi",
      kind: "kasus",
      prompt:
        "PT Rimba mengalami rugi fiskal tahun 2021 dan baru sebagian terkompensasi. Sampai tahun pajak berapa sisa rugi itu masih dapat dikompensasikan?",
      options: ["2024", "2025", "2026", "Tanpa batas waktu"],
      answer: 2,
      explanation:
        "Rugi fiskal dikompensasikan dengan penghasilan neto mulai tahun berikutnya berturut-turut sampai 5 tahun: 2022–2026. Sisa yang belum terkompensasi setelah 2026 hangus.",
      legal: "UU PPh Pasal 6 ayat (2)",
      source: SOURCE,
    },
    {
      id: "kl-039",
      levels: B,
      section: "pph25",
      kind: "hitung",
      prompt:
        "PPh badan terutang PT Cendana tahun 2025 Rp600.000.000. Kredit PPh 22, 23, dan 24 tahun 2025 Rp120.000.000. Tidak ada penghasilan tidak teratur. Berapa angsuran PPh 25 per bulan untuk 2026?",
      options: ["Rp10.000.000", "Rp40.000.000", "Rp50.000.000", "Rp60.000.000"],
      answer: 1,
      explanation:
        "Angsuran PPh 25 = (PPh terutang tahun lalu − kredit PPh 21, 22, 23, 24 tahun lalu) ÷ 12 = (600 − 120) juta ÷ 12 = Rp40 juta. Rp50 juta lupa mengurangkan kredit pajak.",
      legal: "UU PPh Pasal 25 ayat (1)",
      source: SOURCE,
    },
    {
      id: "kl-040",
      levels: B,
      section: "biaya",
      kind: "konsep",
      prompt:
        "Sebuah rangkuman menyebut 'natura yang melebihi batas PMK harus dikoreksi fiskal positif oleh pemberi kerja'. Bagaimana ketentuan yang benar sejak UU HPP?",
      options: [
        "Benar, seluruh biaya natura dikoreksi positif",
        "Biaya natura dapat dikurangkan pemberi kerja sepanjang memenuhi 3M, baik yang dikecualikan maupun yang menjadi objek bagi pegawai",
        "Hanya natura yang dikecualikan dari objek pegawai yang boleh dibiayakan",
        "Hanya selisih di atas batas PMK yang boleh dibiayakan",
      ],
      answer: 1,
      explanation:
        "Sejak UU HPP dan PMK 66/2023, biaya natura/kenikmatan untuk pegawai boleh dikurangkan pemberi kerja sepanjang terkait 3M. Batas nilai PMK 66/2023 menentukan objek PPh 21 penerima, bukan koreksi fiskal pemberi kerja.",
      legal: "UU PPh Pasal 6 dan 9 s.t.d.t.d. UU HPP; PMK 66/2023",
      source: SOURCE,
    },
    {
      id: "kl-041",
      levels: B,
      section: "tarif-31e",
      kind: "konsep",
      prompt:
        "PT Tbk dengan peredaran bruto Rp900 miliar ingin memakai tarif 19%. Syarat apa yang harus dipenuhi?",
      options: [
        "Paling sedikit 40% saham disetor diperdagangkan di Bursa Efek Indonesia dan memenuhi persyaratan tertentu",
        "Paling sedikit 25% saham dimiliki publik, tanpa syarat lain",
        "Peredaran bruto tidak melebihi Rp50 miliar",
        "Mendapat fasilitas tax holiday",
      ],
      answer: 0,
      explanation:
        "Perseroan terbuka dengan paling sedikit 40% saham disetor diperdagangkan di BEI dan memenuhi persyaratan tertentu mendapat tarif 3% lebih rendah, yaitu 19%. Batas Rp50 miliar adalah syarat Pasal 31E.",
      legal: "UU PPh Pasal 17 ayat (2b); PP 30/2020",
      source: SOURCE,
    },
  ],
  "bea-meterai": [
    {
      id: "kl-042",
      levels: AB,
      section: "objek-tarif",
      kind: "konsep",
      prompt:
        "Dokumen mana yang terutang Bea Meterai Rp10.000 menurut UU 10/2020?",
      options: [
        "Kuitansi pembayaran Rp4.500.000",
        "Surat perjanjian sewa ruko senilai Rp3.000.000",
        "Ijazah sarjana",
        "Tanda terima gaji pegawai Rp8.000.000",
      ],
      answer: 1,
      explanation:
        "Surat perjanjian terutang Bea Meterai tanpa batas nominal. Dokumen yang menyatakan jumlah uang baru terutang bila lebih dari Rp5 juta. Ijazah dan tanda terima gaji dikecualikan.",
      legal: "UU 10/2020 Pasal 3 dan 7",
      source: SOURCE,
    },
  ],
  ppn: [
    {
      id: "kl-043",
      levels: AB,
      section: "dpp-tarif",
      kind: "hitung",
      prompt:
        "Sejak 1 Januari 2025, PKP menjual barang (bukan barang mewah) dengan harga jual Rp120.000.000. Berapa PPN terutang dengan DPP nilai lain?",
      options: ["Rp12.000.000", "Rp13.200.000", "Rp14.400.000", "Rp11.000.000"],
      answer: 1,
      explanation:
        "PMK 131/2024: DPP nilai lain = 11/12 × harga jual = Rp110 juta; PPN = 12% × Rp110 juta = Rp13,2 juta (setara 11% × harga jual). Rp14,4 juta adalah 12% × harga jual penuh yang hanya untuk barang mewah.",
      legal: "UU PPN Pasal 7 s.t.d.t.d. UU HPP; PMK 131/2024",
      source: SOURCE,
    },
  ],
  "pbb-p5l": [
    {
      id: "kl-044",
      levels: B,
      section: "njkp-tarif",
      kind: "hitung",
      prompt:
        "Objek PBB sektor perkebunan memiliki NJOP Rp25.000.000.000. NJOPTKP Rp12.000.000 diterapkan pada objek ini, NJKP 40%, dan tarif 0,5%. Berapa PBB terutang?",
      options: ["Rp49.976.000", "Rp50.000.000", "Rp124.940.000", "Rp99.952.000"],
      answer: 0,
      explanation:
        "NJOP untuk penghitungan = Rp25 miliar − Rp12 juta = Rp24,988 miliar. NJKP = 40% × 24,988 miliar = Rp9,9952 miliar. PBB = 0,5% × 9,9952 miliar = Rp49,976 juta. Rp124,94 juta lupa NJKP.",
      legal: "UU 12/1994 Pasal 5–7; PP 25/2002; PMK 23/2014",
      source: SOURCE,
    },
  ],
};

export function kilatIds(): Set<string> {
  return new Set(
    Object.values(kilatQuestions)
      .flat()
      .map((item) => item!.id),
  );
}
