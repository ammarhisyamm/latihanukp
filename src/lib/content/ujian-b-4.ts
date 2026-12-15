import type { UkpTopic } from "../ukp";
import type { BankItem } from "./types";
import { ub } from "./ujian-b-shared";

/**
 * Variasi dari soal tryout Ortax UKP B: nama, angka, dan fakta diubah, pola
 * kasusnya dipertahankan, dan pembahasannya ditulis lengkap.
 */
export const ujianB4: Partial<Record<UkpTopic, BankItem[]>> = {
  "pph-orang-pribadi": [
    ub(801, "nppn", "hitung",
      "dr. Maya berpraktik mandiri dengan NPPN (peredaran bruto 2026 Rp480.000.000, norma 50% diasumsikan) dan juga pegawai tetap sebuah klinik dengan bruto Rp150.000.000 setahun serta iuran JHT yang ia bayar melalui pemberi kerja Rp3.000.000. Ia juga menerima sewa ruko Rp40.000.000 yang sudah dikenai PPh final. Jumlah penghasilan neto yang digabung untuk menghitung PKP 2026…",
      ["Rp421.000.000", "Rp381.000.000", "Rp379.500.000", "Rp384.000.000"], 1,
      "Neto praktik = 50% × 480 = Rp240 juta. Neto pekerjaan = 150 − biaya jabatan (5% × 150 = 7,5 juta, dibatasi Rp6 juta) − JHT 3 = Rp141 juta. Sewa final tidak digabung. Total Rp381 juta. Rp421 juta memasukkan sewa; Rp379,5 juta tidak membatasi biaya jabatan.",
      "UU PPh Pasal 4 ayat (2), 14, 21; PMK 168/2023"),
  ],
  "pph-potong-pungut": [
    ub(802, "tata-cara-21", "kasus",
      "PT Kreatif Media membayar royalti penggunaan merek kepada Hanbit Co. Ltd., badan di Korea Selatan tanpa BUT di Indonesia, dan memotong PPh Pasal 26. Bukti potong yang dibuat di Coretax…",
      ["BP26 dalam SPT Masa PPh 21/26", "BPNR dalam SPT Masa PPh Unifikasi", "BPPU dalam SPT Masa PPh Unifikasi", "BP21 dalam SPT Masa PPh 21/26"], 1,
      "PPh 26 selain atas pekerjaan, jasa, atau kegiatan orang pribadi (misalnya royalti, dividen, bunga, atau imbalan kepada badan luar negeri) dibuatkan BPNR dan dilaporkan di SPT Masa PPh Unifikasi. BP26 khusus PPh 26 atas jasa orang pribadi luar negeri; BPPU untuk penerima dalam negeri.",
      "PER-11/PJ/2025 s.t.d.d. PER-12/PJ/2026"),
    ub(803, "hak-kewajiban", "hitung",
      "Pak Rudi (TK/1 sejak 1 Januari 2026) bekerja di PT Sinar Pagi pada Januari–Mei 2026 dan di PT Bulan Terang pada Juni–Desember 2026. BPA1 pertama: neto Rp60.000.000, PPh 21 dipotong Rp300.000. BPA1 kedua: neto Rp75.000.000, PPh 21 dipotong Rp900.000. Tidak ada penghasilan lain. PPh kurang bayar dalam SPT Tahunan 2026…",
      ["Rp5.475.000", "Rp4.275.000", "Rp0", "Rp1.200.000"], 1,
      "Neto digabung Rp135 juta, PTKP TK/1 dikurangkan sekali Rp58,5 juta → PKP Rp76,5 juta. PPh = 5% × 60 jt + 15% × 16,5 jt = Rp5,475 juta. Dikurangi kredit 0,3 + 0,9 = Rp1,2 juta → kurang bayar Rp4,275 juta. Rp5,475 juta lupa kredit pajak.",
      "UU PPh Pasal 7, 17, 28, 29"),
  ],
  kup: [
    ub(804, "restitusi", "kasus",
      "Pengadilan Pajak mengabulkan seluruh banding CV Mekar Sari atas keputusan keberatan PPh yang pajaknya sudah dilunasi, sehingga timbul kelebihan pembayaran. Salinan putusan dikirim 14 September 2026 dan diterima KPP pelaksana putusan pada 21 September 2026. Batas penerbitan SKPKPP…",
      ["14 Oktober 2026", "21 Oktober 2026", "31 Oktober 2026", "21 Desember 2026"], 1,
      "Untuk putusan banding atau PK, jangka 1 bulan penerbitan SKPKPP dihitung sejak salinan putusan diterima kantor DJP yang melaksanakan putusan: 21 September + 1 bulan = 21 Oktober 2026.",
      "UU KUP Pasal 11; PMK 81/2024 s.t.d.t.d. PMK 1/2026 Pasal 157"),
  ],
  ppn: [
    ub(805, "fasilitas", "konsep",
      "Ciri fasilitas PPN tidak dipungut yang membedakannya dari fasilitas PPN dibebaskan adalah…",
      ["Faktur kode 08 dan Pajak Masukan terkait tidak dapat dikreditkan", "Faktur kode 07 dan Pajak Masukan terkait tetap dapat dikreditkan", "Tidak perlu membuat faktur dan Pajak Masukan direstitusi setiap masa", "Faktur kode 01 dan PPN disetor pembeli"], 1,
      "PPN tidak dipungut (termasuk DTP) memakai faktur kode 07 dan Pajak Masukannya tetap dapat dikreditkan, sehingga PKP sering lebih bayar dan dapat meminta restitusi. PPN dibebaskan memakai kode 08 dan Pajak Masukannya tidak dapat dikreditkan.",
      "UU PPN Pasal 16B ayat (2) dan (3); PER-11/PJ/2025"),
  ],
  "pph-badan": [
    ub(806, "fasilitas", "hitung",
      "PT Logam Prima (WP badan dalam negeri) menyelenggarakan pemagangan siswa SMK pada 2026 dan sudah memenuhi syarat formal (pemberitahuan OSS, perjanjian kerja sama, surat keterangan fiskal); neto fiskal tetap positif. Biayanya: honorarium siswa Rp40 juta, instruktur Rp30 juta, bahan praktik Rp10 juta, jamuan pembukaan Rp15 juta, dan honorarium Rp8 juta bagi siswa magang yang merupakan anak kandung direktur. Tambahan pengurangan bruto paling tinggi (di luar pembebanan 100% biaya)…",
      ["Rp88.000.000", "Rp80.000.000", "Rp103.000.000", "Rp160.000.000"], 1,
      "Tambahan sampai 100% hanya atas biaya pemagangan yang diakui: honorarium peserta, instruktur, dan bahan = 40 + 30 + 10 = Rp80 juta. Jamuan bukan biaya pemagangan, dan honorarium peserta yang memiliki hubungan keluarga sedarah lurus satu derajat dengan direksi tidak mendapat tambahan.",
      "PP 45/2019; PMK 128/PMK.010/2019 Pasal 4 dan 5"),
    ub(807, "kredit", "hitung",
      "PT Cipta Solusi memperoleh neto jasa konsultasi dari Negara Z Rp900 juta pada 2025 dan sudah membayar pajak di sana Rp250 juta. Batas maksimum kredit menurut Pasal 24 sudah dihitung Rp198 juta. PPh 24 yang dapat dikreditkan…",
      ["Rp250.000.000", "Rp198.000.000", "Rp52.000.000", "Rp224.000.000"], 1,
      "Kredit PPh 24 adalah yang lebih rendah antara pajak luar negeri yang dibayar (Rp250 juta) dan batas maksimum (Rp198 juta). Selisih Rp52 juta tidak dapat dikreditkan.",
      "UU PPh Pasal 24 ayat (2)"),
  ],
};
