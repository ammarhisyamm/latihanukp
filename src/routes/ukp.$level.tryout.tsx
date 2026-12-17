import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock, Flag, ListOrdered, RefreshCw, Shuffle, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { UkpQuiz } from "@/components/ukp-quiz";
import { isUkpLevel, ukpHead } from "@/lib/ukp";
import { levelPool } from "@/lib/ukp-pool";
import {
  TRYOUT_SIZE,
  generateTryoutQuestions,
  tryoutInfo,
  tryoutPacks,
  tryoutSecondsPerQuestion,
  type TryoutPack,
} from "@/lib/ukp-tryout";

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
          `Tryout CAT UKP Tingkat ${loaderData.level.toUpperCase()}`,
          "12 paket tryout campuran 100 soal proporsional lintas mata uji. Soal diacak segar setiap kali diakses, lengkap dengan timer CAT dan pembahasan.",
        )
      : {},
  component: TryoutPage,
});

function TryoutPage() {
  const { level } = Route.useLoaderData();
  const { paket } = Route.useSearch();
  const [shuffleNonce, setShuffleNonce] = useState(0);
  const seconds = tryoutSecondsPerQuestion[level];
  const minutes = Math.round((TRYOUT_SIZE * seconds) / 60);
  const totalBank = useMemo(() => levelPool(level).length, [level]);

  const activeQuestions = useMemo(
    () => (paket ? generateTryoutQuestions(level) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, paket, shuffleNonce],
  );

  if (paket) {
    return (
      <UkpQuiz
        key={`${level}/${paket}/${shuffleNonce}`}
        level={level}
        title={`Tryout Tingkat ${level.toUpperCase()} · ${tryoutInfo[paket].title}`}
        questions={activeQuestions}
        initialMode="simulasi"
        initialSize={TRYOUT_SIZE}
        secondsPerQuestion={seconds}
        back={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/ukp/$level/tryout" params={{ level }}>
                <ArrowLeft aria-hidden="true" /> Semua paket tryout
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShuffleNonce((n) => n + 1)}
              title="Acak ulang 100 soal baru untuk sesi ini"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" /> Acak soal baru
            </Button>
          </div>
        }
      />
    );
  }

  const quickPack = tryoutPacks[Math.floor(Math.random() * tryoutPacks.length)] ?? "to-1";

  return (
    <div className="flex flex-col gap-6">
      <Button variant="ghost" asChild className="self-start">
        <Link to="/ukp/$level" params={{ level }}>
          <ArrowLeft aria-hidden="true" /> Dashboard Tingkat {level.toUpperCase()}
        </Link>
      </Button>

      <header className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="mb-1 text-xs font-semibold tracking-wider text-primary uppercase">
            Tryout CAT · UKP Tingkat {level.toUpperCase()}
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">12 Paket Tryout Campuran</h1>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
            Tidak dibagi berdasarkan mudah, sedang, atau sulit. Setiap paket mencampur seluruh tipe soal
            (konsep, hitungan, dan studi kasus multi-fakta) secara proporsional dari{" "}
            <span className="font-semibold text-foreground tabular-nums">{totalBank} soal</span> bank Tingkat{" "}
            {level.toUpperCase()}, dan <span className="font-semibold text-foreground">diacak segar setiap kali diakses</span>.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
            <li className="flex items-center gap-1.5">
              <Clock className="size-4 text-primary" aria-hidden="true" /> {TRYOUT_SIZE} soal · {minutes} menit
            </li>
            <li className="flex items-center gap-1.5">
              <Shuffle className="size-4 text-primary" aria-hidden="true" /> Mix semua topik & acak segar
            </li>
            <li className="flex items-center gap-1.5">
              <Flag className="size-4 text-primary" aria-hidden="true" /> Tandai ragu-ragu
            </li>
            <li className="flex items-center gap-1.5">
              <ListOrdered className="size-4 text-primary" aria-hidden="true" /> Navigasi soal & kalkulator
            </li>
            <li className="flex items-center gap-1.5">
              <Trophy className="size-4 text-primary" aria-hidden="true" /> Passing grade 60
            </li>
          </ul>
        </div>

        <Button size="lg" asChild className="w-full shrink-0 sm:w-auto">
          <Link to="/ukp/$level/tryout" params={{ level }} search={{ paket: quickPack }}>
            <Shuffle className="size-4" aria-hidden="true" /> Mulai Tryout Acak
          </Link>
        </Button>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tryoutPacks.map((pack, index) => (
          <Link
            key={pack}
            to="/ukp/$level/tryout"
            params={{ level }}
            search={{ paket: pack }}
            className="group flex flex-col gap-2.5 rounded-xl border bg-card p-4 shadow-xs transition-all hover:border-primary/50 hover:shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-primary tabular-nums">
                TO {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                {TRYOUT_SIZE} soal · {minutes} mnt
              </span>
            </div>
            <span className="text-base font-semibold text-foreground">{tryoutInfo[pack].title}</span>
            <span className="text-xs leading-relaxed text-muted-foreground">{tryoutInfo[pack].text}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-primary">
              Mulai campuran acak{" "}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
