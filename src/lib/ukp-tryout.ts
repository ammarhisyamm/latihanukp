import type { UkpLevel } from "./ukp";
import type { PracticeItem } from "./ukp-practice";
import { levelPool } from "./ukp-pool";

/**
 * Tryout bertingkat: tiga paket tetap (mudah, sedang, sulit) berisi 100 soal
 * per tingkat. Soal tiap topik diurutkan menurut tingkat kesulitan (konsep →
 * kasus → hitung), dibagi tiga, lalu tiap paket mengambil soal dari sepertiga
 * miliknya dengan kuota sebanding jumlah soal topik. Paket 1–3 tidak saling
 * tumpang tindih dan isinya sama setiap kali dibuka.
 *
 * Paket 4 (mirip ujian) mengambil dari seluruh bank dengan bobot mata ujian
 * seperti UKP sungguhan dan sekitar 70% soal kasus/hitungan, mendahulukan
 * soal kasus mirip ujian dan pola Ortax.
 */

export const tryoutPacks = ["mudah", "sedang", "sulit", "ujian"] as const;
export type TryoutPack = (typeof tryoutPacks)[number];

export const tryoutInfo: Record<TryoutPack, { title: string; text: string }> = {
  mudah: { title: "Paket 1 · Mudah", text: "Dominan konsep dan hafalan angka. Cocok untuk pemanasan." },
  sedang: { title: "Paket 2 · Sedang", text: "Campuran konsep, kasus, dan hitungan satu-dua langkah." },
  sulit: { title: "Paket 3 · Sulit", text: "Dominan hitungan dan kasus berlapis, seperti soal ujian." },
  ujian: {
    title: "Paket 4 · Mirip ujian",
    text: "Bobot mata ujian dan porsi kasus seperti UKP sungguhan, memakai soal kasus terbaru dan pola tryout Ortax.",
  },
};

/** Waktu simulasi per soal: UKP B & C 180 menit untuk 100 soal; Tingkat A 2 menit per soal. */
export const tryoutSecondsPerQuestion: Record<UkpLevel, number> = { a: 120, b: 108, c: 108 };

/** Bobot mata ujian UKP B (per 100 soal), mengikuti sebaran tryout yang beredar. */
const examWeightB: Record<string, number> = {
  "pph-potong-pungut": 20,
  "pph-badan": 15,
  "akuntansi-perpajakan": 15,
  ppn: 15,
  kup: 15,
  "pph-orang-pribadi": 10,
  "pbb-p5l": 5,
  "bea-meterai": 5,
};

/** Bobot mata ujian UKP C (per 100 soal), menitikberatkan Pajak Internasional & PPh Badan lanjutan. */
const examWeightC: Record<string, number> = {
  "pajak-internasional": 25,
  "pph-badan": 18,
  "akuntansi-perpajakan": 14,
  "pph-potong-pungut": 12,
  kup: 10,
  ppn: 10,
  "pph-orang-pribadi": 5,
  "pbb-p5l": 3,
  "bea-meterai": 3,
};

export const TRYOUT_SIZE = 100;

const weight: Record<PracticeItem["kind"], number> = { konsep: 0, kasus: 1, hitung: 2 };

/** Hash FNV-1a agar urutan stabil tanpa bergantung urutan file. */
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const cache = new Map<string, Record<TryoutPack, PracticeItem[]>>();

export function tryoutPacksFor(level: UkpLevel): Record<TryoutPack, PracticeItem[]> {
  const cached = cache.get(level);
  if (cached) return cached;
  const pool = [...new Map(levelPool(level).map((item) => [item.id, item])).values()];
  const byTopic = new Map<string, PracticeItem[]>();
  for (const item of pool) byTopic.set(item.topicSlug, [...(byTopic.get(item.topicSlug) ?? []), item]);

  const thirds: Record<"mudah" | "sedang" | "sulit", Map<string, PracticeItem[]>> = {
    mudah: new Map(),
    sedang: new Map(),
    sulit: new Map(),
  };
  for (const [topic, items] of byTopic) {
    const sorted = [...items].sort(
      (a, b) => weight[a.kind] - weight[b.kind] || hash(a.id) - hash(b.id),
    );
    const cut = Math.round(sorted.length / 3);
    thirds.mudah.set(topic, sorted.slice(0, cut));
    thirds.sedang.set(topic, sorted.slice(cut, cut * 2));
    thirds.sulit.set(topic, sorted.slice(cut * 2));
  }

  const result = {} as Record<TryoutPack, PracticeItem[]>;
  for (const pack of ["mudah", "sedang", "sulit"] as const) {
    const candidates = thirds[pack];
    const total = [...candidates.values()].reduce((sum, items) => sum + items.length, 0);
    const picked: PracticeItem[] = [];
    const rest: PracticeItem[] = [];
    for (const items of candidates.values()) {
      const quota = Math.floor((TRYOUT_SIZE * items.length) / Math.max(1, total));
      const ordered = [...items].sort((a, b) => hash(`${pack}:${a.id}`) - hash(`${pack}:${b.id}`));
      picked.push(...ordered.slice(0, quota));
      rest.push(...ordered.slice(quota));
    }
    rest.sort((a, b) => hash(`${pack}+${a.id}`) - hash(`${pack}+${b.id}`));
    picked.push(...rest.slice(0, Math.max(0, TRYOUT_SIZE - picked.length)));
    result[pack] = picked;
  }
  result.ujian = examPack(level, byTopic, pool.length);
  cache.set(level, result);
  return result;
}

const priority = (item: PracticeItem) =>
  item.id.startsWith("uc-") || item.id.startsWith("pi-")
    ? 0
    : item.id.startsWith("ub-") || item.id.startsWith("ortax-")
      ? 1
      : 2;

function examPack(level: UkpLevel, byTopic: Map<string, PracticeItem[]>, total: number) {
  const picked: PracticeItem[] = [];
  const rest: PracticeItem[] = [];
  for (const [topic, items] of byTopic) {
    const quota =
      level === "b"
        ? (examWeightB[topic] ?? 0)
        : level === "c"
          ? (examWeightC[topic] ?? 0)
          : Math.floor((TRYOUT_SIZE * items.length) / Math.max(1, total));
    const ordered = [...items].sort(
      (a, b) => priority(a) - priority(b) || hash(`ujian:${a.id}`) - hash(`ujian:${b.id}`),
    );
    const hard = ordered.filter((item) => item.kind !== "konsep");
    const easy = ordered.filter((item) => item.kind === "konsep");
    const hardQuota = Math.min(hard.length, Math.round(quota * 0.7));
    const chosen = [...hard.slice(0, hardQuota), ...easy.slice(0, quota - hardQuota)];
    if (chosen.length < quota) {
      chosen.push(...hard.slice(hardQuota, hardQuota + quota - chosen.length));
    }
    picked.push(...chosen);
    rest.push(...ordered.filter((item) => !chosen.includes(item)));
  }
  rest.sort((a, b) => hash(`ujian+${a.id}`) - hash(`ujian+${b.id}`));
  picked.push(...rest.slice(0, Math.max(0, TRYOUT_SIZE - picked.length)));
  // Urutkan per mata ujian seperti lembar ujian, acak di dalam mata ujian.
  const order = [...byTopic.keys()];
  return picked
    .slice(0, TRYOUT_SIZE)
    .sort(
      (a, b) =>
        order.indexOf(a.topicSlug) - order.indexOf(b.topicSlug) ||
        hash(`urut:${a.id}`) - hash(`urut:${b.id}`),
    );
}
