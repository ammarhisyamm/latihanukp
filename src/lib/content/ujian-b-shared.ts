import type { BankItem } from "./types";

/**
 * Helper paket soal "mirip ujian" UKP Tingkat B: studi kasus satu paragraf
 * berisi fakta transaksi, lalu pertanyaan jumlah pajak, jurnal, tenggat, atau
 * akibat hukum. Pengecoh dibuat dari kesalahan satu langkah yang lazim.
 */

export const UJIAN_B_PREFIX = "ub-";
export const UJIAN_B_SOURCE = "Paket kasus mirip ujian UKP B (aturan per Desember 2026)";

type Opts = readonly [string, string, string, string];

export function ub(
  id: number,
  section: string,
  kind: BankItem["kind"],
  prompt: string,
  options: Opts,
  answer: BankItem["answer"],
  explanation: string,
  legal: string,
): BankItem {
  return {
    id: `${UJIAN_B_PREFIX}${String(id).padStart(3, "0")}`,
    levels: ["b"],
    section,
    kind,
    prompt,
    options,
    answer,
    explanation,
    legal,
    source: UJIAN_B_SOURCE,
  };
}
