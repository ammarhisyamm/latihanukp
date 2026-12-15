# Latihan UKP

Situs persiapan Ujian Kompetensi Perpajakan (UKP) Tingkat A dan B. Setiap topik punya rangkuman per butir booklet (poin inti, tabel angka, jebakan soal), contoh langkah demi langkah, dan kartu hafalan. Bank latihan memuat 793 soal, ditambah drill hitung dengan angka acak. Mode latihan mencakup latihan dengan pembahasan langsung, simulasi ujian berwaktu dengan navigasi nomor soal dan tanda ragu-ragu, serta ulang soal salah. Riwayat dan jadwal ulang disimpan per tingkat di browser.

Halaman Rangkuman kilat (`/ukp/a/kilat` dan `/ukp/b/kilat`) meringkas angka dan alur yang paling sering keluar dalam satu halaman, disusun dari infografis rangkuman yang beredar di Threads dan dicek ke aturan terbaru, lengkap dengan daftar koreksi atas bagian infografis yang keliru. Poin yang sering keluar ditandai "Sering keluar". Paket 190 soal kilat (`src/lib/content/kilat.ts` dan `kilat-2.ts`) bisa dikerjakan sebagai latihan atau simulasi berwaktu dari halaman itu, dan juga ikut masuk latihan per topik.

Halaman Tryout (`/ukp/a/tryout` dan `/ukp/b/tryout`) menyediakan 4 paket berisi 100 soal: mudah, sedang, sulit (tanpa soal tumpang tindih, `src/lib/ukp-tryout.ts`), dan Paket 4 mirip ujian yang memakai bobot mata ujian UKP B dan sekitar 70% soal kasus/hitungan. Tryout Tingkat B memakai waktu 180 menit per 100 soal seperti ujian sungguhan. Semua paket punya timer, tanda ragu-ragu, navigasi nomor, skor otomatis, dan pembahasan.

Paket kasus mirip ujian UKP B (`src/lib/content/ujian-b-*.ts`, id `ub-`) berisi studi kasus satu paragraf dengan pengecoh dari kesalahan satu langkah, ditulis mengikuti pola tryout Ortax (bukti potong Coretax, hitung tanggal jatuh tempo, sanksi, rekonsiliasi fiskal) tanpa menyalin soalnya.

Bagian **Latihan mirip Ortax** di latihan per topik dan campuran Tingkat B mengumpulkan semua kasus berpola tryout Ortax (nama, angka, dan fakta diubah) dalam satu tempat: latihan 20 soal, semua soal, atau simulasi berwaktu.

Situs publik tersedia di [latihanukp.vercel.app](https://latihanukp.vercel.app).

## Menjalankan proyek

Gunakan Bun dan Node.js 24 atau lebih baru.

```sh
bun install --frozen-lockfile
bun run dev
```

## Pengujian dan build

```sh
bun run typecheck
bun run test
VERCEL=1 bun run build
```

Build produksi memakai Nitro dengan preset Vercel. Aplikasi tidak memerlukan variabel lingkungan untuk materi atau latihan.

Rangkuman, soal, dan kartu hafalan ada di `src/lib/content/<topik>.ts` (tipe di `src/lib/content/types.ts`). Pola drill hitung ada di `src/lib/ukp-calculations.ts`. Hasil audit November 2026 dicatat di [audit soal dan materi](docs/audit-soal-november-2026.md). Cakupan, sumber, dan tahapan pengembangan dicatat di [rencana konten UKP](docs/ukp-content-plan.md).
