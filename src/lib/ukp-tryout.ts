import type { UkpLevel } from "./ukp";
import {
  pickQuestions,
  pickWeightedQuestions,
  shuffled,
  ukpBExamWeights,
  ukpCExamWeights,
  type PracticeItem,
} from "./ukp-practice";
import { levelPool } from "./ukp-pool";

/**
 * Tryout Campuran (12 paket): tidak dipisah berdasarkan tingkat kesulitan
 * (mudah/sedang/sulit). Setiap paket berisi 100 soal campuran proporsional
 * lintas mata uji (konsep, hitungan, studi kasus, dan pola Ortax) yang diacak
 * segar setiap kali diakses agar latihan tidak pernah monoton.
 */

export const tryoutPacks = [
  "to-1",
  "to-2",
  "to-3",
  "to-4",
  "to-5",
  "to-6",
  "to-7",
  "to-8",
  "to-9",
  "to-10",
  "to-11",
  "to-12",
] as const;

export type TryoutPack = (typeof tryoutPacks)[number];

const packFocus: Record<TryoutPack, { label: string; note: string }> = {
  "to-1": { label: "Tryout 1", note: "Campuran proporsional semua mata uji, acak segar tiap sesi." },
  "to-2": { label: "Tryout 2", note: "Kombinasi konsep, hitungan, dan studi kasus lintas topik." },
  "to-3": { label: "Tryout 3", note: "Simulasi CAT 100 soal dengan proporsi bobot ujian resmi." },
  "to-4": { label: "Tryout 4", note: "Mix soal regulasi terbaru, Coretax, dan studi kasus panjang." },
  "to-5": { label: "Tryout 5", note: "Campuran acak segar untuk melatih ketahanan tempo CAT." },
  "to-6": { label: "Tryout 6", note: "Proporsi lintas topik seimbang tanpa sekat tingkat kesulitan." },
  "to-7": { label: "Tryout 7", note: "Paket simulasi penuh 100 soal dengan pengacakan baru." },
  "to-8": { label: "Tryout 8", note: "Latihan komprehensif: konsep, jurnal, hitung, & kasus." },
  "to-9": { label: "Tryout 9", note: "Campuran soal terbaru untuk uji konsistensi skor ≥ 60." },
  "to-10": { label: "Tryout 10", note: "Simulasi CAT penuh lintas mata uji, urutan selalu baru." },
  "to-11": { label: "Tryout 11", note: "Mix mendalam seluruh bank soal dan kasus lanjutan CAT." },
  "to-12": { label: "Tryout 12", note: "Paket pemantapan akhir 100 soal campuran acak segar." },
};

export const tryoutInfo: Record<TryoutPack, { title: string; text: string }> = Object.fromEntries(
  tryoutPacks.map((pack) => [pack, { title: packFocus[pack].label, text: packFocus[pack].note }]),
) as Record<TryoutPack, { title: string; text: string }>;

/** Waktu simulasi per soal: UKP B & C 180 menit untuk 100 soal; Tingkat A 2 menit per soal. */
export const tryoutSecondsPerQuestion: Record<UkpLevel, number> = { a: 120, b: 108, c: 108 };

/** Bobot proporsional UKP Tingkat A (5 mata uji, total 100). */
const ukpAExamWeights: Record<string, number> = {
  "pph-potong-pungut": 25,
  ppn: 22,
  kup: 22,
  "pph-orang-pribadi": 21,
  "bea-meterai": 10,
};

export const TRYOUT_SIZE = 100;

/**
 * Bangun 100 soal Tryout Campuran secara acak segar tiap kali diakses.
 * Memprioritaskan soal yang belum pernah/lama tidak dikerjakan, menjaga bobot
 * proporsional mata uji, serta mencampur semua tipe soal (konsep, kasus, hitung).
 */
export function generateTryoutQuestions(level: UkpLevel): PracticeItem[] {
  const pool = [...new Map(levelPool(level).map((item) => [item.id, item])).values()];
  if (pool.length === 0) return [];
  const weights =
    level === "b" ? ukpBExamWeights : level === "c" ? ukpCExamWeights : ukpAExamWeights;
  const picked = pickWeightedQuestions(shuffled(pool), TRYOUT_SIZE, weights);
  if (picked.length < Math.min(TRYOUT_SIZE, pool.length)) {
    const used = new Set(picked.map((item) => item.id));
    const extras = pickQuestions(
      pool.filter((item) => !used.has(item.id)),
      TRYOUT_SIZE - picked.length,
      true,
    );
    return shuffled([...picked, ...extras]);
  }
  return shuffled(picked);
}
