import type { UkpTopic } from "../ukp";
import type { BankItem } from "./types";

const C = ["c"] as const;
const SOURCE = "Paket kasus lanjutan UKP Tingkat C (aturan per Desember 2026)";

function uc(
  id: number,
  section: string,
  kind: BankItem["kind"],
  prompt: string,
  options: readonly [string, string, string, string],
  answer: BankItem["answer"],
  explanation: string,
  legal: string,
): BankItem {
  return {
    id: `uc-${String(id).padStart(3, "0")}`,
    levels: C,
    section,
    kind,
    prompt,
    options,
    answer,
    explanation,
    legal,
    source: SOURCE,
  };
}

/**
 * Soal kasus lanjutan khusus UKP Tingkat C untuk 8 mata uji lintas-tingkat
 * (PMA, BUT, M&A, transaksi valas, ekspatriat, ekspor/impor JKP, dan sengketa internasional).
 */
export const ujianC: Partial<Record<UkpTopic, BankItem[]>> = {
  "pph-badan": [
    uc(
      1,
      "kredit",
      "kasus",
      "PT Multinasional Indo (omzet > Rp50M, tarif 22%) pada 2026 mencatat neto DN Rp4 miliar, neto Negara P Rp2 miliar (pajak dibayar Rp500 juta), neto Negara Q Rp1 miliar (pajak dibayar Rp180 juta), serta rugi cabang Negara R Rp1 miliar. Berapa total kredit PPh Pasal 24 yang dapat dikreditkan?",
      ["Rp620.000.000", "Rp680.000.000", "Rp660.000.000", "Rp500.000.000"],
      0,
      "Rugi cabang Negara R (Rp1M) tidak boleh digabung. PKP = Rp4M + Rp2M + Rp1M = Rp7M; PPh terutang = 22% × Rp7M = Rp1.540 juta. Batas Negara P = (2/7) × Rp1.540 jt = Rp440 jt (pajak dibayar Rp500 jt → kredit Rp440 jt). Batas Negara Q = (1/7) × Rp1.540 jt = Rp220 jt (pajak dibayar Rp180 jt → kredit Rp180 jt). Total PPh 24 = Rp440 jt + Rp180 jt = Rp620.000.000.",
      "UU PPh Pasal 24; PMK 192/PMK.03/2018",
    ),
    uc(
      2,
      "hubungan-istimewa",
      "kasus",
      "PT PMA Indo membayar royalti Rp4 miliar kepada induknya di luar negeri, padahal berdasarkan uji kewajaran transfer pricing (CUP), nilai royalti wajar hanya Rp2,5 miliar. Selain koreksi fiskal positif Rp1,5 miliar pada PPh Badan, konsekuensi pajak apa yang dapat timbul atas selisih Rp1,5 miliar tersebut menurut PMK 172/2023?",
      [
        "Diperlakukan sebagai pembagian laba tidak langsung (secondary adjustment) yang terutang PPh Pasal 26 dividen, kecuali dilakukan repatriasi dana",
        "Otomatis menjadi beban penyusutan yang diamortisasi selama 4 tahun",
        "Hanya dikenai sanksi denda Rp100.000 tanpa konsekuensi pemotongan PPh",
        "Dapat dikompensasikan sebagai kerugian fiskal tahun berikutnya",
      ],
      0,
      "PMK 172/2023 Pasal 37 mengatur bahwa selisih koreksi primer transfer pricing diperlakukan sebagai pembagian laba secara tidak langsung (secondary adjustment) yang terutang PPh sesuai ketentuan dividen, kecuali WP memenuhi syarat repatriasi.",
      "UU PPh Pasal 18 ayat (3); PMK 172/2023 Pasal 37",
    ),
    uc(
      3,
      "objek",
      "kasus",
      "BUT Konstruksi X di Indonesia mengerjakan proyek gedung senilai Rp20 miliar. Pada tahun yang sama, kantor pusatnya di luar negeri langsung menjual bahan bangunan sejenis kepada pemilik proyek di Indonesia senilai Rp5 miliar tanpa melalui BUT. Berdasarkan prinsip force of attraction Pasal 5 ayat (1) huruf b UU PPh, bagaimana perlakuan penghasilan Rp5 miliar tersebut?",
      [
        "Menjadi objek pajak BUT di Indonesia karena berasal dari kegiatan usaha yang sejenis dengan kegiatan BUT",
        "Bukan objek pajak Indonesia karena kontraknya langsung dengan kantor pusat",
        "Hanya dikenai PPh 22 Impor tanpa masuk penghitungan PKP BUT",
        "Dikenai PPh Final 0,5% UMKM",
      ],
      0,
      "Prinsip force of attraction (Pasal 5 ayat (1) huruf b UU PPh) menarik penghasilan kantor pusat dari usaha/kegiatan atau penjualan barang di Indonesia yang sejenis dengan yang dijalankan BUT menjadi objek pajak BUT.",
      "UU PPh Pasal 5 ayat (1) huruf b",
    ),
  ],
  "akuntansi-perpajakan": [
    uc(
      4,
      "aset-tetap-liabilitas",
      "hitung",
      "PT Eksporindo (pembukuan Rupiah) pada 1 Oktober 2026 mencatat piutang dagang valas USD100.000 saat kurs tengah BI Rp16.000/USD. Pada 31 Desember 2026, piutang belum dilunasi dan kurs tengah BI menjadi Rp16.300/USD. Bagaimana pengakuan selisih kurs pada akhir tahun menurut akuntansi (PSAK 221) dan fiskal?",
      [
        "Diakui laba selisih kurs Rp30.000.000 baik secara komersial maupun fiskal (tanpa koreksi fiskal)",
        "Diakui laba komersial Rp30.000.000 tetapi dikoreksi negatif karena belum terealisasi",
        "Tidak diakui baik secara komersial maupun fiskal sampai pelunasan kas",
        "Diakui sebagai penghasilan PPh final 10%",
      ],
      0,
      "Berdasarkan PSAK 221 dan Pasal 4 ayat (1) huruf l UU PPh (PP 94/2010), keuntungan/kerugian selisih kurs dari penjabaran pos moneter akhir tahun dengan sistem kurs tetap/tengah BI yang taat asas diakui sebagai penghasilan/biaya fiskal (tidak ada koreksi fiskal): USD100.000 × Rp300 = Rp30.000.000.",
      "UU PPh Pasal 4 ayat (1) huruf l; PP 94/2010; PSAK 221",
    ),
    uc(
      5,
      "pajak-kini-tangguhan",
      "kasus",
      "PT PMA Global (tarif 22%) memiliki saldo Aset Pajak Tangguhan (DTA) awal tahun Rp44 juta atas cadangan imbalan kerja Rp200 juta. Selama 2026, imbalan kerja sebesar Rp80 juta benar-benar dibayarkan kepada karyawan yang pensiun, dan tidak ada tambahan cadangan baru. Bagaimana jurnal pembalikan pajak tangguhan akhir 2026?",
      [
        "Debit Beban Pajak Tangguhan Rp17,6 juta; Kredit Aset Pajak Tangguhan Rp17,6 juta",
        "Debit Aset Pajak Tangguhan Rp17,6 juta; Kredit Manfaat Pajak Tangguhan Rp17,6 juta",
        "Debit Beban Pajak Kini Rp17,6 juta; Kredit Utang PPh 29 Rp17,6 juta",
        "Tidak ada jurnal pajak tangguhan karena merupakan beda tetap",
      ],
      0,
      "Pembayaran nyata Rp80 juta dapat dibiayakan secara fiskal (koreksi negatif Rp80 juta), sehingga beda temporer berkurang Rp80 juta dan DTA dibalik sebesar 22% × Rp80 juta = Rp17,6 juta (Debit Beban Pajak Tangguhan, Kredit Aset Pajak Tangguhan).",
      "PSAK 212 (Pajak Penghasilan)",
    ),
  ],
  "pph-potong-pungut": [
    uc(
      6,
      "pph26",
      "kasus",
      "Tuan Smith (WNA dengan KITAS, baru tiba di Indonesia 1 Oktober 2026 dan bekerja penuh di PT PMA untuk kontrak 2 tahun) menerima gaji Oktober Rp50 juta. Karena ia berniat bertempat tinggal di Indonesia (memiliki kontrak > 183 hari / KITAS), pemotongan pajak atas gajinya pada Oktober 2026 menggunakan…",
      [
        "PPh Pasal 21 (TER pegawai tetap SPDN), bukan PPh Pasal 26",
        "PPh Pasal 26 sebesar 20% sampai lewat 183 hari",
        "PPh Pasal 23 sebesar 2% atas jasa manajemen",
        "Dibebaskan dari pemotongan PPh selama tahun pertama",
      ],
      0,
      "WNA yang datang ke Indonesia dengan niat bertempat tinggal (dibuktikan KITAS/kontrak kerja > 183 hari) langsung menjadi SPDN sejak tanggal kedatangan (Pasal 2A ayat (1) UU PPh), sehingga dipotong PPh Pasal 21 (TER), bukan PPh 26.",
      "UU PPh Pasal 2 ayat (3) & Pasal 2A ayat (1); PMK 168/2023",
    ),
    uc(
      7,
      "pph26",
      "hitung",
      "PT Industri Baja membayar imbalan jasa teknik Rp300 juta kepada Tech GmbH (Jerman, tidak memiliki BUT di Indonesia) yang dikerjakan di Indonesia selama 20 hari. P3B Indonesia–Jerman mengatur jasa teknik di bawah time test BUT hanya dipajaki di negara domisili (Jerman). Form DGT sah telah diserahkan. Berapa PPh Pasal 26 yang dipotong?",
      ["Rp0 (0% sesuai P3B, tetap dibuatkan BPNR)", "Rp60.000.000", "Rp30.000.000", "Rp6.000.000"],
      0,
      "Karena tidak melewati time test BUT dalam P3B dan Form DGT sah telah diserahkan, hak pemajakan laba usaha/jasa teknik berada sepenuhnya di negara domisili (tarif di Indonesia 0%), namun pemotong tetap wajib menerbitkan BPNR nihil di Coretax.",
      "UU PPh Pasal 32A; PMK 112/2025; PER-11/PJ/2025",
    ),
  ],
  ppn: [
    uc(
      8,
      "objek",
      "kasus",
      "PKP PT Konsultan Ekspor menyerahkan jasa konsultasi manajemen kepada perusahaan klien di Singapura; hasil konsultasi dimanfaatkan di luar daerah pabean dan seluruh syarat PMK 32/PMK.010/2019 (perikatan tertulis, pembayaran non-tunai, rincian kegiatan) terpenuhi. Berapa tarif PPN atas ekspor jasa tersebut dan bagaimana hak kredit Pajak Masukannya?",
      [
        "Tarif PPN 0% dan Pajak Masukan yang berhubungan langsung tetap dapat dikreditkan",
        "Dibebaskan dari PPN (kode 08) dan Pajak Masukan tidak dapat dikreditkan",
        "Terutang PPN efektif 11% karena dikerjakan dari kantor di Jakarta",
        "Bukan objek PPN sehingga tidak perlu dilaporkan dalam SPT Masa PPN",
      ],
      0,
      "Ekspor JKP tertentu yang memenuhi syarat PMK 32/PMK.010/2019 (termasuk jasa konsultasi manajemen yang dimanfaatkan di luar daerah pabean) dikenai PPN tarif 0% dan Pajak Masukan terkait tetap dapat dikreditkan.",
      "UU PPN Pasal 7 ayat (2); PMK 32/PMK.010/2019",
    ),
    uc(
      9,
      "pengkreditan",
      "hitung",
      "Pada Masa Oktober 2026, PT Digital (PKP) membayar royalti hak cipta perangkat lunak dari luar negeri (pemanfaatan BKP Tidak Berwujud dari luar daerah pabean) sebesar Rp200 juta (beban efektif PPN 11% sesuai PMK 131/2024). SSP penyetoran PPN setor sendiri sebesar Rp22 juta telah disetor sah tanggal 14 November 2026. Bagaimana perlakuan SSP Rp22 juta tersebut?",
      [
        "Kedudukannya dipersamakan dengan Faktur Pajak dan dapat dikreditkan sebagai Pajak Masukan oleh PT Digital",
        "Tidak dapat dikreditkan karena tidak diterbitkan melalui e-Faktur penjual luar negeri",
        "Hanya dapat dibiayakan sebagai beban usaha di PPh Badan",
        "Wajib dimintakan SKB PPN terlebih dahulu sebelum disetor",
      ],
      0,
      "SSP/dokumen penyetoran PPN atas pemanfaatan BKPTB/JKP dari luar daerah pabean merupakan dokumen tertentu yang kedudukannya dipersamakan dengan Faktur Pajak dan dapat dikreditkan sebagai Pajak Masukan sepanjang memenuhi syarat formal dan material.",
      "UU PPN Pasal 13 ayat (6); PER-16/PJ/2021",
    ),
  ],
  kup: [
    uc(
      10,
      "sengketa",
      "kasus",
      "Dalam sengketa koreksi transfer pricing, PT Global telah memperoleh Keputusan Persetujuan Bersama (SKPB) dari proses MAP yang menurunkan pajak terutang, sehingga timbul kelebihan pembayaran pajak. Berapa lama batas waktu penerbitan SKPKPP atas kelebihan pajak akibat SKPB MAP?",
      [
        "Paling lama 1 bulan sejak Surat Keputusan Persetujuan Bersama (SKPB) diterbitkan",
        "Paling lama 12 bulan sejak permohonan MAP diajukan",
        "Paling lama 3 bulan sejak SKPB diterima Wajib Pajak",
        "Tidak dapat direstitusi dan hanya dikompensasikan ke tahun berikutnya",
      ],
      0,
      "Berdasarkan Pasal 11 UU KUP dan PMK 81/2024 Pasal 157, SKPKPP atas kelebihan pembayaran pajak akibat Surat Keputusan Persetujuan Bersama (MAP) diterbitkan paling lama 1 bulan sejak SKPB diterbitkan.",
      "UU KUP Pasal 11 & Pasal 27C; PMK 81/2024 Pasal 157",
    ),
  ],
  "pph-orang-pribadi": [
    uc(
      11,
      "ptkp-tarif",
      "kasus",
      "Tuan Marco (WNA dengan keahlian tertentu sesuai PMK 18/PMK.03/2021) menjadi SPDN Indonesia sejak 2025. Pada 2026, ia menerima gaji di Indonesia Rp1,2 miliar dan dividen dari saham perusahaan di Italia Rp300 juta. Apabila ia memenuhi syarat fasilitas WNA keahlian tertentu (4 tahun pertama sejak menjadi SPDN), penghasilan mana yang dikenai PPh di Indonesia?",
      [
        "Hanya penghasilan yang diterima atau diperoleh dari Indonesia (teritorial) sebesar Rp1,2 miliar; dividen dari Italia tidak dipajaki di Indonesia",
        "Seluruh penghasilan dunia (worldwide income) sebesar Rp1,5 miliar tanpa pengecualian",
        "Hanya dividen dari Italia sebesar Rp300 juta",
        "Keduanya dibebaskan dari PPh selama 4 tahun",
      ],
      0,
      "Pasal 4 ayat (1a) UU PPh (UU Cipta Kerja / PMK 18/2021) memberikan pemajakan berbasis teritorial selama 4 tahun pajak pertama bagi WNA dengan keahlian tertentu, sehingga hanya penghasilan dari Indonesia yang dikenai PPh di Indonesia.",
      "UU PPh Pasal 4 ayat (1a); PMK 18/PMK.03/2021",
    ),
  ],
  "pbb-p5l": [
    uc(
      12,
      "sektor-njop",
      "kasus",
      "Kontraktor Kontrak Kerja Sama (KKKS) migas asing mengoperasikan blok eksploitasi lepas pantai (offshore) di wilayah perairan Indonesia. Bagaimana pengenaan PBB-P5L atas tubuh bumi eksploitasi migas tersebut?",
      [
        "Merupakan objek PBB-P5L sektor pertambangan migas dengan NJOP tubuh bumi eksploitasi dihitung dari hasil produksi migas dikali angka kapitalisasi",
        "Bukan objek PBB karena berada di lepas pantai di luar wilayah kabupaten/kota",
        "Dikenai PBB-P2 oleh pemerintah daerah setempat",
        "Dibebaskan dari PBB karena operatornya berbentuk BUT asing",
      ],
      0,
      "Areal offshore dan tubuh bumi eksploitasi pertambangan migas adalah objek PBB-P5L yang diadministrasikan DJP, dengan NJOP tubuh bumi eksploitasi berbasis hasil produksi yang terjual × angka kapitalisasi sesuai PMK 186/PMK.03/2019.",
      "UU PBB; PMK 186/PMK.03/2019",
    ),
  ],
};
