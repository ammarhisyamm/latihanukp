import type { UkpLevel } from "./ukp";
import type { PracticeItem } from "./ukp-practice";
import { levelPool } from "./ukp-pool";

/**
 * Tryout bertingkat: tiga paket tetap (mudah, sedang, sulit) berisi 100 soal
 * per tingkat. Soal tiap topik diurutkan menurut tingkat kesulitan (konsep →
 * kasus → hitung), dibagi tiga, lalu tiap paket mengambil soal dari sepertiga
 * miliknya dengan kuota sebanding jumlah soal topik. Paket tidak saling
 * tumpang tindih dan isinya sama setiap kali dibuka.
 */

export const tryoutPacks = ["mudah", "sedang", "sulit"] as const;
export type TryoutPack = (typeof tryoutPacks)[number];

export const tryoutInfo: Record<TryoutPack, { title: string; text: string }> = {
  mudah: { title: "Paket 1 · Mudah", text: "Dominan konsep dan hafalan angka. Cocok untuk pemanasan." },
  sedang: { title: "Paket 2 · Sedang", text: "Campuran konsep, kasus, dan hitungan satu-dua langkah." },
  sulit: { title: "Paket 3 · Sulit", text: "Dominan hitungan dan kasus berlapis, seperti soal ujian." },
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

  const thirds: Record<TryoutPack, Map<string, PracticeItem[]>> = {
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
  for (const pack of tryoutPacks) {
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
  cache.set(level, result);
  return result;
}
