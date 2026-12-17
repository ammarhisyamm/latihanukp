import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ukpHead, ukpLevels } from "@/lib/ukp";
import { levelPool, levelTopics } from "@/lib/ukp-pool";

export const Route = createFileRoute("/ukp/")({
  head: () =>
    ukpHead("Belajar UKP", "Rangkuman dan latihan pajak per topik untuk Tingkat A dan B."),
  component: UkpHome,
});

const levelMeta = {
  a: {
    badge: "Dasar · Wajib Pajak Orang Pribadi",
    summary: "Administrasi KUP, Bea Meterai, PPh Orang Pribadi, PPh Potput, dan PPN dasar.",
  },
  b: {
    badge: "Lanjutan · Orang Pribadi & Badan DN",
    summary:
      "Mencakup seluruh materi Tingkat A ditambah PPh Badan, Akuntansi Perpajakan, dan PBB-P5L.",
  },
  c: {
    badge: "Mahir · PMA, BUT & Pajak Internasional",
    summary:
      "Cakupan penuh Tingkat B ditambah Pajak Internasional: P3B, BUT/BPT, Transfer Pricing, CFC, MAP/APA, dan GMT 15%.",
  },
} as const;

function UkpHome() {
  return (
    <div className="flex flex-col gap-8">
      <header className="rounded-2xl border bg-card p-6 shadow-xs sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs leading-none font-semibold text-primary">
          <BookOpen className="size-3.5" aria-hidden="true" />
          Persiapan Ujian Kompetensi Perpajakan
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Belajar UKP</h1>
        <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted-foreground">
          Rangkuman per butir booklet, kartu hafalan angka penting, latihan soal bergaya tryout
          Ortax dengan pembahasan, dan simulasi CAT berwaktu untuk Tingkat A, B, dan C.
        </p>
      </header>

      <section aria-labelledby="ukp-levels" className="flex flex-col gap-3">
        <h2 id="ukp-levels" className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Pilih tingkat ujian
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(["a", "b", "c"] as const).map((level) => {
            const topics = levelTopics(level);
            const totalQuestions = levelPool(level).length;
            const totalCards = topics.reduce((sum, topic) => sum + topic.flashcards.length, 0);
            const meta = levelMeta[level];
            return (
              <div
                key={level}
                className="flex flex-col justify-between gap-5 rounded-2xl border bg-card p-6 shadow-xs transition-all hover:border-primary/40 hover:shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs leading-none font-medium text-muted-foreground">
                    {meta.badge}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">
                    Tingkat {level.toUpperCase()}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {meta.summary}
                  </p>
                  <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-muted/60 p-3 text-center tabular-nums">
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Topik</dt>
                      <dd className="mt-0.5 text-base font-bold">{ukpLevels[level].length}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Soal</dt>
                      <dd className="mt-0.5 text-base font-bold">{totalQuestions}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Hafalan</dt>
                      <dd className="mt-0.5 text-base font-bold">{totalCards}</dd>
                    </div>
                  </dl>
                </div>
                <Button variant={level === "c" ? "default" : "outline"} size="lg" asChild className="w-full">
                  <Link to="/ukp/$level" params={{ level }}>
                    Buka Tingkat {level.toUpperCase()} <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Materi mengacu pada booklet UKP Tingkat A dan B karya Daniel William Legawa, edisi Oktober
        2026. Soal disusun untuk latihan mandiri.{" "}
        <Link to="/ukp/rujukan" className="font-medium text-primary underline underline-offset-4">
          Lihat rujukan dan pola soal
        </Link>
        .
      </p>
    </div>
  );
}
