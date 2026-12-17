import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  GraduationCap,
  Layers,
  RotateCcw,
  Search,
  Shuffle,
  Trophy,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isUkpLevel, ukpHead, type UkpLevel } from "@/lib/ukp";
import { levelPool, levelTopics } from "@/lib/ukp-pool";
import {
  dueQuestions,
  loadResults,
  loadReview,
  loadUnderstood,
  type ReviewHistory,
  type SessionResult,
} from "@/lib/ukp-practice";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ukp/$level/")({
  loader: ({ params }) => {
    if (!isUkpLevel(params.level)) throw notFound();
    return { level: params.level };
  },
  head: ({ loaderData }) =>
    loaderData
      ? ukpHead(
          `UKP Tingkat ${loaderData.level.toUpperCase()}`,
          "Rangkuman, kartu hafalan, latihan soal, dan simulasi ujian per topik.",
        )
      : {},
  component: UkpLevelPage,
});

function UkpLevelPage() {
  const { level } = Route.useLoaderData();
  return <LevelDashboard key={level} level={level} />;
}

const modeName: Record<string, string> = {
  latihan: "Latihan",
  simulasi: "Simulasi",
  ulang: "Ulang",
  hitung: "Drill hitung",
};

function LevelDashboard({ level }: { level: UkpLevel }) {
  const [query, setQuery] = useState("");
  const [review, setReview] = useState<ReviewHistory>({});
  const [understood, setUnderstood] = useState<string[]>([]);
  const [results, setResults] = useState<SessionResult[]>([]);
  useEffect(() => {
    setReview(loadReview(level));
    setUnderstood(loadUnderstood(level));
    setResults(loadResults(level));
  }, [level]);

  const topics = levelTopics(level);
  const pool = levelPool(level);
  const due = dueQuestions(pool, review, pool.length).length;
  const totalQuestions = pool.length;
  const totalSections = topics.reduce((sum, topic) => sum + topic.summary.length, 0);
  const totalCards = topics.reduce((sum, topic) => sum + topic.flashcards.length, 0);
  const totalMastered = pool.filter((q) => review[q.id]?.streak === 3).length;
  const totalRead = topics.reduce(
    (sum, topic) => sum + topic.summary.filter((s) => understood.includes(s.id)).length,
    0,
  );
  const search = query.trim().toLocaleLowerCase("id");

  const rows = topics
    .map((topic) => {
      const matches = search
        ? topic.summary.filter((section) =>
            [section.title, ...section.points, ...(section.traps ?? [])]
              .join(" ")
              .toLocaleLowerCase("id")
              .includes(search),
          )
        : [];
      return {
        topic,
        matches,
        visible:
          !search ||
          matches.length > 0 ||
          `${topic.title} ${topic.description}`.toLocaleLowerCase("id").includes(search),
        mastered: topic.questions.filter((q) => review[q.id]?.streak === 3).length,
        attempted: topic.questions.filter((q) => review[q.id]).length,
        read: topic.summary.filter((s) => understood.includes(s.id)).length,
      };
    })
    .filter((row) => row.visible);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-xs sm:p-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="mb-1 text-xs font-semibold tracking-wider text-primary uppercase">
            Ujian Kompetensi Perpajakan
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tingkat {level.toUpperCase()}
          </h1>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            {level === "c"
              ? "Cakupan penuh 9 mata uji (termasuk Pajak Internasional, P3B, BUT, Transfer Pricing, CFC, MAP/APA, dan Pillar Two) mengacu pada format CAT BPPK, Coretax, dan PMK terbaru."
              : level === "b"
                ? "Cakupan lengkap 8 mata uji (Orang Pribadi, Badan DN, Akuntansi Perpajakan, dan PBB-P5L) mengacu pada format CAT BPPK, Coretax, dan PMK terbaru."
                : "Cakupan 5 mata uji dasar perpajakan Orang Pribadi, KUP, Potput, PPN, dan Bea Meterai."}
          </p>
        </div>
        <dl className="grid shrink-0 grid-cols-3 gap-2 rounded-xl bg-muted/60 p-3 text-center tabular-nums sm:gap-4 sm:px-5">
          <div>
            <dt className="text-[11px] text-muted-foreground">Soal dikuasai</dt>
            <dd className="mt-0.5 text-base font-bold">
              {totalMastered}
              <span className="text-xs font-normal text-muted-foreground">/{totalQuestions}</span>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted-foreground">Rangkuman</dt>
            <dd className="mt-0.5 text-base font-bold">
              {totalRead}
              <span className="text-xs font-normal text-muted-foreground">/{totalSections}</span>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted-foreground">Kartu hafalan</dt>
            <dd className="mt-0.5 text-base font-bold">{totalCards}</dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="sec-ujian" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="sec-ujian"
            className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            Simulasi & Tryout Ujian
          </h2>
          <span className="text-xs text-muted-foreground tabular-nums">
            {level === "c"
              ? "Format CAT BPPK: 100 soal · 180 menit · 9 mata uji · Lulus 60"
              : level === "b"
                ? "Format CAT BPPK: 100 soal · 180 menit · Lulus 60"
                : "Berwaktu · Batas lulus 60"}
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Link
            to="/ukp/$level/campuran"
            params={{ level }}
            search={{ mode: "simulasi" }}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-primary bg-primary p-5 text-primary-foreground shadow-xs transition-colors hover:bg-primary/92"
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15"
                aria-hidden="true"
              >
                <GraduationCap className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-snug">
                  {level === "c"
                    ? "Simulasi CAT UKP C"
                    : level === "b"
                      ? "Simulasi CAT UKP B"
                      : "Simulasi Ujian Acak"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/85">
                  {level === "c"
                    ? "Soal baru acak tiap sesi dengan bobot proporsional 9 mata uji (Pajak Internasional 25% · 100 soal · 180 menit) plus kalkulator CAT."
                    : level === "b"
                      ? "Soal baru acak tiap sesi dengan bobot proporsional 8 mata uji (100 soal · 180 menit) plus kalkulator CAT."
                      : "Latihan berwaktu lintas semua topik dengan urutan soal acak setiap sesi dan pembahasan di akhir."}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
              Mulai simulasi <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/ukp/$level/tryout"
            params={{ level }}
            className="group flex flex-col justify-between gap-4 rounded-2xl border bg-card p-5 shadow-xs transition-all hover:border-primary/45 hover:shadow-sm"
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <Trophy className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-snug">Tryout 4 Paket Bertingkat</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Paket tetap Mudah, Sedang, Sulit, dan Mirip Ujian (100 soal per paket) untuk
                  membandingkan progres skor antarpercobaan.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Pilih paket tryout <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="sec-latihan" className="flex flex-col gap-3">
        <h2
          id="sec-latihan"
          className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
        >
          Latihan Cepat & Ringkasan
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <QuickCard
            to="/ukp/$level/campuran"
            level={level}
            search={{ mode: "latihan" }}
            icon={<Shuffle />}
            title="Latihan fleksibel"
            text="Pilih topik & pola Ortax sendiri, pembahasan langsung per soal."
          />
          <QuickCard
            to="/ukp/$level/kilat"
            level={level}
            icon={<Zap />}
            title="Rangkuman kilat"
            text={`Inti materi 1 halaman (TER, natura, sengketa${level !== "a" ? ", 31E" : ""}) + koreksi infografis.`}
          />
          <QuickCard
            to="/ukp/$level/campuran"
            level={level}
            search={{ mode: "hitung" }}
            icon={<Calculator />}
            title="Drill hitung"
            text="Latihan cepat rumus pajak dengan angka acak setiap sesi."
          />
          <QuickCard
            to="/ukp/$level/campuran"
            level={level}
            search={{ mode: "ulang" }}
            icon={<RotateCcw />}
            title="Ulang soal salah"
            text={due ? `${due} soal siap diulang hari ini.` : "Belum ada soal jatuh tempo."}
            disabled={!due}
          />
        </div>
      </section>

      <section aria-labelledby="ukp-topic-list" className="overflow-hidden rounded-2xl border bg-card shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:p-5">
          <div>
            <h2 id="ukp-topic-list" className="text-lg font-semibold">
              Belajar per topik
            </h2>
            <p className="text-xs text-muted-foreground tabular-nums">
              {topics.length} mata uji · baca rangkuman, hafalkan angka, lalu latihan per bagian
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Cari topik atau istilah di rangkuman"
              placeholder="Cari istilah, mis. SKPKBT"
              className="h-10 pl-9"
            />
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {rows.length} topik ditemukan
        </p>
        {rows.length ? (
          <ul className="divide-y">
            {rows.map(({ topic, matches, mastered, attempted, read }) => (
              <li
                key={topic.slug}
                className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold">{topic.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {topic.description}
                  </p>
                  <div className="mt-3 grid max-w-lg grid-cols-1 gap-2.5 text-xs text-muted-foreground tabular-nums sm:grid-cols-2 sm:gap-3">
                    <Meter label="Rangkuman dipahami" value={read} total={topic.summary.length} />
                    <Meter
                      label={`Soal dikuasai · ${attempted} dijawab`}
                      value={mastered}
                      total={topic.questions.length}
                    />
                  </div>
                  {matches.length > 0 && (
                    <p className="mt-3 text-sm leading-relaxed">
                      Ditemukan di:{" "}
                      {matches.map((section, i) => (
                        <span key={section.id}>
                          {i > 0 && ", "}
                          <Link
                            to="/ukp/$level/$topic/materi"
                            params={{ level, topic: topic.slug }}
                            hash={`bagian-${section.id}`}
                            className="text-primary underline underline-offset-4"
                          >
                            {section.title}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:flex-wrap">
                  <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                    <Link
                      to="/ukp/$level/$topic/materi"
                      params={{ level, topic: topic.slug }}
                      aria-label={`Rangkuman ${topic.title}`}
                    >
                      <BookOpen aria-hidden="true" /> Rangkuman
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                    <Link
                      to="/ukp/$level/$topic/materi"
                      params={{ level, topic: topic.slug }}
                      search={{ tab: "hafalan" }}
                      aria-label={`Kartu hafalan ${topic.title}`}
                    >
                      <Layers aria-hidden="true" /> Hafalan
                    </Link>
                  </Button>
                  <Button size="lg" asChild className="col-span-2 w-full sm:col-span-1 sm:w-auto">
                    <Link
                      to="/ukp/$level/$topic"
                      params={{ level, topic: topic.slug }}
                      aria-label={`Latihan ${topic.title}`}
                    >
                      Latihan · {topic.questions.length} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6">
            <p className="font-semibold">Tidak ada topik yang cocok</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Coba istilah lain atau hapus pencarian.
            </p>
            <Button variant="outline" className="mt-3" onClick={() => setQuery("")}>
              Hapus pencarian
            </Button>
          </div>
        )}
      </section>

      {results.length > 0 && (
        <section aria-labelledby="ukp-history" className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
          <h2 id="ukp-history" className="mb-3 text-lg font-semibold">
            Riwayat latihan terakhir
          </h2>
          <ul className="divide-y text-sm">
            {results.slice(0, 8).map((result) => {
              const score = Math.round((result.correct / result.total) * 100);
              return (
                <li
                  key={result.at}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="font-medium">{modeName[result.mode] ?? result.mode}</span>
                    <span className="text-muted-foreground"> · {result.scope}</span>
                  </span>
                  <span className="flex items-center gap-3 text-muted-foreground tabular-nums">
                    {new Date(result.at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                    })}
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-1 text-xs leading-none font-semibold",
                        score >= 60
                          ? "bg-[var(--soft-green)] text-[var(--green-ink)]"
                          : "bg-[var(--error-soft)] text-destructive",
                      )}
                    >
                      {result.correct}/{result.total} · {score}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function Meter({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between gap-2">
        <span>{label}</span>
        <span>
          {value}/{total}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${(value / Math.max(1, total)) * 100}%` }}
        />
      </div>
    </div>
  );
}

function QuickCard({
  to,
  level,
  search,
  icon,
  title,
  text,
  disabled,
}: {
  to: "/ukp/$level/campuran" | "/ukp/$level/kilat";
  level: UkpLevel;
  search?: { mode: "latihan" | "ulang" | "hitung" } | undefined;
  icon: ReactNode;
  title: string;
  text: string;
  disabled?: boolean;
}) {
  const body = (
    <>
      <span
        className="flex size-9 items-center justify-center rounded-lg bg-muted text-primary [&_svg]:size-4"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="font-semibold">{title}</span>
      <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>
    </>
  );
  const className = cn(
    "flex flex-col gap-2 rounded-xl border bg-card p-4 shadow-xs transition-all hover:border-primary/40 hover:shadow-sm",
    disabled && "pointer-events-none opacity-55",
  );
  if (disabled) {
    return (
      <div className={className} aria-disabled="true">
        {body}
      </div>
    );
  }
  return to === "/ukp/$level/kilat" ? (
    <Link to="/ukp/$level/kilat" params={{ level }} className={className}>
      {body}
    </Link>
  ) : (
    <Link to="/ukp/$level/campuran" params={{ level }} search={search ?? {}} className={className}>
      {body}
    </Link>
  );
}
