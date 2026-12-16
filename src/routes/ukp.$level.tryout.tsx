import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock, Flag, ListOrdered, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UkpQuiz } from "@/components/ukp-quiz";
import { isUkpLevel, ukpHead } from "@/lib/ukp";
import {
  TRYOUT_SIZE,
  tryoutInfo,
  tryoutPacks,
  tryoutPacksFor,
  tryoutSecondsPerQuestion,
  type TryoutPack,
} from "@/lib/ukp-tryout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ukp/$level/tryout")({
  validateSearch: (search: Record<string, unknown>): { paket?: TryoutPack | undefined } => ({
    paket: tryoutPacks.find((pack) => pack === search["paket"]),
  }),
  loader: ({ params }) => {
    if (!isUkpLevel(params.level)) throw notFound();
    return { level: params.level };
  },
  head: ({ loaderData }) =>
    loaderData
      ? ukpHead(
          `Tryout UKP Tingkat ${loaderData.level.toUpperCase()}`,
          "Empat paket tryout: mudah, sedang, sulit, dan mirip ujian. 100 soal per paket, berwaktu dengan tanda ragu-ragu dan pembahasan.",
        )
      : {},
  component: TryoutPage,
});

const accent: Record<TryoutPack, string> = {
  mudah: "bg-[var(--soft-green)] text-[var(--green-ink)]",
  sedang: "bg-[var(--brand-orange-soft)] text-[var(--orange-ink)]",
  sulit: "bg-[var(--error-soft)] text-destructive",
  ujian: "bg-primary/10 text-primary",
};

function TryoutPage() {
  const { level } = Route.useLoaderData();
  const { paket } = Route.useSearch();
  const packs = tryoutPacksFor(level);
  const seconds = tryoutSecondsPerQuestion[level];
  const minutes = Math.round((TRYOUT_SIZE * seconds) / 60);

  if (paket) {
    return (
      <UkpQuiz
        key={`${level}/${paket}`}
        level={level}
        title={`Tryout Tingkat ${level.toUpperCase()} · ${tryoutInfo[paket].title}`}
        questions={packs[paket]}
        initialMode="simulasi"
        initialSize={TRYOUT_SIZE}
        secondsPerQuestion={seconds}
        back={
          <Button variant="ghost" asChild>
            <Link to="/ukp/$level/tryout" params={{ level }}>
              <ArrowLeft aria-hidden="true" /> Pilih paket tryout
            </Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <Button variant="ghost" asChild className="self-start">
        <Link to="/ukp/$level" params={{ level }}>
          <ArrowLeft aria-hidden="true" /> Daftar topik Tingkat {level.toUpperCase()}
        </Link>
      </Button>
      <header>
        <p className="mb-1 text-sm font-medium text-primary">Tryout UKP Tingkat {level.toUpperCase()}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">4 paket tryout</h1>
        <p className="mt-2 max-w-[65ch] leading-relaxed text-muted-foreground">
          Paket 1 sampai 3 berisi {TRYOUT_SIZE} soal bertingkat yang tidak saling tumpang tindih. Paket 4
          meniru ujian sungguhan: bobot mata ujian dan porsi kasus seperti UKP, dengan soal kasus terbaru dan
          pola tryout Ortax. Isi tiap paket tetap, jadi skor antarpercobaan bisa dibandingkan.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" /> {TRYOUT_SIZE} soal, {minutes} menit
          </li>
          <li className="flex items-center gap-1.5">
            <Flag className="size-4" aria-hidden="true" /> Tandai ragu-ragu
          </li>
          <li className="flex items-center gap-1.5">
            <ListOrdered className="size-4" aria-hidden="true" /> Navigasi nomor soal
          </li>
          <li className="flex items-center gap-1.5">
            <Trophy className="size-4" aria-hidden="true" /> Skor dan pembahasan di akhir
          </li>
        </ul>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tryoutPacks.map((pack) => {
          const items = packs[pack];
          const hitung = items.filter((item) => item.kind !== "konsep").length;
          return (
            <Link
              key={pack}
              to="/ukp/$level/tryout"
              params={{ level }}
              search={{ paket: pack }}
              className="group flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-xs transition-all hover:border-primary/50 hover:shadow-sm"
            >
              <span
                className={cn(
                  "inline-flex self-start items-center rounded-full px-2.5 py-1 text-[11px] leading-none font-semibold tracking-wide",
                  accent[pack],
                )}
              >
                {pack.toUpperCase()}
              </span>
              <span className="text-lg font-semibold">{tryoutInfo[pack].title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{tryoutInfo[pack].text}</span>
              <span className="text-sm text-muted-foreground tabular-nums">
                {items.length} soal · {hitung} kasus/hitungan
              </span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary">
                Mulai tryout <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
