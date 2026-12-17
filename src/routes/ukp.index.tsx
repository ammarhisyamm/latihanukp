import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ukpHead, ukpLevels } from "@/lib/ukp";
import { levelPool, levelTopics } from "@/lib/ukp-pool";

export const Route = createFileRoute("/ukp/")({
  head: () =>
    ukpHead(
      "Taksa · Persiapan UKP",
      "Rangkuman dan latihan pajak per topik untuk UKP Tingkat A, B, dan C.",
    ),
  component: UkpHome,
});

const levelMeta = {
  a: {
    tier: "Dasar",
    audience: "Wajib Pajak Orang Pribadi",
    summary: "Administrasi KUP, Bea Meterai, PPh Orang Pribadi, PPh Potput, dan PPN dasar.",
  },
  b: {
    tier: "Lanjutan",
    audience: "Orang Pribadi & Badan DN",
    summary:
      "Mencakup seluruh materi Tingkat A ditambah PPh Badan, Akuntansi Perpajakan, dan PBB-P5L.",
  },
  c: {
    tier: "Mahir",
    audience: "PMA, BUT & Pajak Internasional",
    summary:
      "Cakupan penuh Tingkat B ditambah Pajak Internasional: P3B, BUT/BPT, Transfer Pricing, CFC, MAP/APA, dan GMT 15%.",
  },
} as const;

function UkpHome() {
  return (
    <div className="flex flex-col gap-8">
      <header className="rounded-2xl border bg-muted/40 p-5 sm:p-8">
        <p className="mb-1.5 text-xs font-semibold tracking-wider text-primary uppercase">
          Persiapan Ujian Kompetensi Perpajakan
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Latihan UKP Tingkat A, B, dan C
        </h1>
        <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          Rangkuman per butir booklet, kartu hafalan angka penting, latihan soal kasus mendalam
          dengan pembahasan dasar hukum, dan simulasi CAT berwaktu.
        </p>
      </header>

      <section aria-labelledby="ukp-levels" className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="ukp-levels"
            className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            Pilih tingkat ujian
          </h2>
          <span className="text-xs text-muted-foreground">
            Setiap tingkat memiliki bank soal, simulasi CAT, dan tryout 4 paket
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {(["a", "b", "c"] as const).map((level) => {
            const topics = levelTopics(level);
            const totalQuestions = levelPool(level).length;
            const totalCards = topics.reduce((sum, topic) => sum + topic.flashcards.length, 0);
            const meta = levelMeta[level];
            return (
              <article
                key={level}
                aria-labelledby={`level-title-${level}`}
                className="group flex flex-col rounded-2xl border bg-card p-5 shadow-xs transition-all hover:border-primary/45 hover:shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-[11px] leading-none font-semibold text-primary">
                    {meta.tier}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-[11px] leading-none font-medium text-muted-foreground">
                    {meta.audience}
                  </span>
                </div>

                <h3
                  id={`level-title-${level}`}
                  className="mt-3.5 text-2xl font-bold tracking-tight text-foreground"
                >
                  Tingkat {level.toUpperCase()}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {meta.summary}
                </p>

                {/* Stat box + CTA selalu sejajar di bagian bawah semua kartu */}
                <div className="mt-auto flex flex-col gap-4 pt-5">
                  <dl className="grid grid-cols-3 divide-x rounded-xl border bg-muted/40 py-2.5 text-center tabular-nums">
                    <div className="px-2">
                      <dt className="text-[11px] font-medium text-muted-foreground">Topik</dt>
                      <dd className="mt-0.5 text-base font-bold text-foreground">
                        {ukpLevels[level].length}
                      </dd>
                    </div>
                    <div className="px-2">
                      <dt className="text-[11px] font-medium text-muted-foreground">Soal</dt>
                      <dd className="mt-0.5 text-base font-bold text-foreground">
                        {totalQuestions}
                      </dd>
                    </div>
                    <div className="px-2">
                      <dt className="text-[11px] font-medium text-muted-foreground">Hafalan</dt>
                      <dd className="mt-0.5 text-base font-bold text-foreground">{totalCards}</dd>
                    </div>
                  </dl>

                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="w-full transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    <Link
                      to="/ukp/$level"
                      params={{ level }}
                      aria-label={`Buka Dashboard UKP Tingkat ${level.toUpperCase()}`}
                    >
                      Buka Tingkat {level.toUpperCase()} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Materi mengacu pada booklet UKP Tingkat A dan B karya Daniel William Legawa (edisi Oktober
        2026) serta silabus resmi BPPK Tingkat C. Soal disusun untuk latihan mandiri.{" "}
        <Link to="/ukp/rujukan" className="font-medium text-primary underline underline-offset-4">
          Lihat rujukan dan pola soal
        </Link>
        .
      </p>
    </div>
  );
}
