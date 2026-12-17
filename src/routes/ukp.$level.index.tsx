import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Layers,
  RotateCcw,
  Search,
  Shuffle,
  TrendingUp,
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
          `UKP Tingkat ${loaderData.level.toUpperCase()} · Taksa`,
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
  simulasi: "Simulasi CAT",
  ulang: "Ulang salah",
  hitung: "Drill hitung",
};

function LevelDashboard({ level }: { level: UkpLevel }) {
  const [query, setQuery] = useState("");
  const [chartTab, setChartTab] = useState<"sebaran" | "progres">("sebaran");
  const [review, setReview] = useState<ReviewHistory>({});
  const [understood, setUnderstood] = useState<string[]>([]);
  const [results, setResults] = useState<SessionResult[]>([]);
  useEffect(() => {
    const rev = loadReview(level);
    const und = loadUnderstood(level);
    setReview(rev);
    setUnderstood(und);
    setResults(loadResults(level));
    if (Object.keys(rev).length > 0 || und.length > 0) setChartTab("progres");
    else setChartTab("sebaran");
  }, [level]);

  const topics = levelTopics(level);
  const pool = levelPool(level);
  const due = dueQuestions(pool, review, pool.length).length;
  const totalQuestions = pool.length;
  const totalSections = topics.reduce((sum, topic) => sum + topic.summary.length, 0);
  const totalCards = topics.reduce((sum, topic) => sum + topic.flashcards.length, 0);
  const maxTopicQuestions = Math.max(1, ...topics.map((topic) => topic.questions.length));
  const yMaxCount = Math.ceil(maxTopicQuestions / 20) * 20;
  const totalMastered = pool.filter((q) => review[q.id]?.streak === 3).length;
  const totalAttempted = pool.filter((q) => review[q.id]).length;
  const totalRead = topics.reduce(
    (sum, topic) => sum + topic.summary.filter((s) => understood.includes(s.id)).length,
    0,
  );
  const avgScore = results.length
    ? Math.round(
        results.reduce((sum, r) => sum + (r.correct / Math.max(1, r.total)) * 100, 0) /
          results.length,
      )
    : undefined;
  const masteredPct = Math.round((totalMastered / Math.max(1, totalQuestions)) * 100);
  const readPct = Math.round((totalRead / Math.max(1, totalSections)) * 100);

  const search = query.trim().toLocaleLowerCase("id");
  const topicStats = topics.map((topic) => {
    const mastered = topic.questions.filter((q) => review[q.id]?.streak === 3).length;
    const attempted = topic.questions.filter((q) => review[q.id]).length;
    const read = topic.summary.filter((s) => understood.includes(s.id)).length;
    return {
      topic,
      mastered,
      attempted,
      read,
      masteredPct: Math.round((mastered / Math.max(1, topic.questions.length)) * 100),
      readPct: Math.round((read / Math.max(1, topic.summary.length)) * 100),
    };
  });

  const rows = topicStats
    .map((stat) => {
      const matches = search
        ? stat.topic.summary.filter((section) =>
            [section.title, ...section.points, ...(section.traps ?? [])]
              .join(" ")
              .toLocaleLowerCase("id")
              .includes(search),
          )
        : [];
      return {
        ...stat,
        matches,
        visible:
          !search ||
          matches.length > 0 ||
          `${stat.topic.title} ${stat.topic.description}`.toLocaleLowerCase("id").includes(search),
      };
    })
    .filter((row) => row.visible);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Title */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Dashboard UKP Tingkat {level.toUpperCase()}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {level === "c"
              ? "9 mata uji (Pajak Internasional, PMA/BUT, PPh Badan, Akuntansi) · Format CAT 100 soal / 180 menit."
              : level === "b"
                ? "8 mata uji (PPh Badan, Potput, KUP, PPN, Akuntansi, PPh OP, PBB-P5L, Meterai) · Format CAT 100 soal / 180 menit."
                : "5 mata uji dasar perpajakan Orang Pribadi, KUP, Potput, PPN, dan Bea Meterai."}
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
          <Button variant="outline" size="sm" asChild className="h-9 w-full sm:w-auto">
            <Link to="/ukp/$level/kilat" params={{ level }}>
              <Zap className="size-3.5" aria-hidden="true" /> Rangkuman Kilat
            </Link>
          </Button>
          <Button size="sm" asChild className="h-9 w-full sm:w-auto">
            <Link to="/ukp/$level/campuran" params={{ level }} search={{ mode: "simulasi" }}>
              <GraduationCap className="size-3.5" aria-hidden="true" /> Simulasi CAT
            </Link>
          </Button>
        </div>
      </header>

      {/* Finpoint-style Double-Layered KPI Stat Cards */}
      <section aria-label="Ringkasan progres" className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        <KpiCard
          title="Soal Dikuasai"
          value={String(totalMastered)}
          badge={`${masteredPct}%`}
          sub={`dari ${totalQuestions} soal · ${totalAttempted} dijawab`}
          icon={<CheckCircle2 className="size-3.5" />}
        />
        <KpiCard
          title="Rangkuman Dipahami"
          value={String(totalRead)}
          badge={`${readPct}%`}
          sub={`dari ${totalSections} bagian materi`}
          icon={<BookOpen className="size-3.5" />}
        />
        <KpiCard
          title="Perlu Diulang"
          value={String(due)}
          badge={due ? "Jatuh tempo" : "Aman"}
          badgeTone={due ? "warn" : "ok"}
          sub={due ? "Siap diulang hari ini" : "Belum ada jadwal ulang"}
          icon={<RotateCcw className="size-3.5" />}
        />
        <KpiCard
          title="Rata-rata Skor"
          value={avgScore !== undefined ? `${avgScore}` : "—"}
          badge={
            avgScore !== undefined ? (avgScore >= 60 ? "Lulus ≥60" : "Di bawah 60") : "Belum ada"
          }
          badgeTone={
            avgScore !== undefined ? (avgScore >= 60 ? "ok" : "warn") : "neutral"
          }
          sub={results.length ? `Dari ${results.length} sesi latihan` : "Kerjakan 1 sesi dulu"}
          icon={<TrendingUp className="size-3.5" />}
        />
      </section>

      {/* Visual Progress Bar Chart (Finpoint "Money Flow" style) + Quick Launch */}
      <section className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
        <div className="flex flex-col rounded-2xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                {chartTab === "sebaran" ? "Sebaran Bank Soal per Mata Uji" : "Progres per Mata Uji"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {chartTab === "sebaran"
                  ? "Jumlah soal kurasi dan kartu hafalan di setiap mata uji"
                  : "Persentase penguasaan soal dan pemahaman rangkumanmu"}
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Mode grafik"
              className="inline-flex rounded-lg border bg-muted/60 p-0.5 text-xs"
            >
              {(
                [
                  ["sebaran", "Sebaran soal"],
                  ["progres", "Progres saya"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={chartTab === id}
                  onClick={() => setChartTab(id)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-medium transition-colors",
                    chartTab === id
                      ? "bg-card font-semibold text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-xs bg-primary" aria-hidden="true" />
              {chartTab === "sebaran" ? "Bank soal" : "Soal dikuasai (%)"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-xs bg-[#3B82F6]/35" aria-hidden="true" />
              {chartTab === "sebaran" ? "Kartu hafalan" : "Rangkuman dipahami (%)"}
            </span>
          </div>

          <div className="mt-4 overflow-x-auto pb-1">
            <div className={cn(topics.length > 6 ? "min-w-[34rem] md:min-w-0" : "min-w-[24rem] sm:min-w-0")}>
              {/* Plot area: 5 gridlines (100/75/50/25/0 atau skala soal) + batang rata 0 */}
              <div className="relative h-52">
                <div
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                  aria-hidden="true"
                >
                  {[1, 0.75, 0.5, 0.25, 0].map((ratio) => {
                    const label =
                      chartTab === "sebaran"
                        ? `${Math.round(yMaxCount * ratio)}`
                        : `${Math.round(100 * ratio)}%`;
                    return (
                      <div key={ratio} className="flex items-center gap-2.5">
                        <span className="w-9 text-right text-[11px] leading-none text-muted-foreground/75 tabular-nums">
                          {label}
                        </span>
                        <span
                          className={cn(
                            "h-px flex-1 border-t",
                            ratio === 0
                              ? "border-solid border-border"
                              : "border-dashed border-border/75",
                          )}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="relative z-10 flex h-full items-end gap-2 pl-11 sm:gap-3">
                  {topicStats.map(({ topic, masteredPct: mPct, readPct: rPct }) => {
                    const leftPct =
                      chartTab === "sebaran"
                        ? Math.round((topic.questions.length / yMaxCount) * 100)
                        : mPct;
                    const rightPct =
                      chartTab === "sebaran"
                        ? Math.round((topic.flashcards.length / yMaxCount) * 100)
                        : rPct;
                    const tip =
                      chartTab === "sebaran"
                        ? `${topic.title}: ${topic.questions.length} soal, ${topic.flashcards.length} kartu hafalan`
                        : `${topic.title}: ${mPct}% soal dikuasai, ${rPct}% rangkuman dipahami`;
                    return (
                      <Link
                        key={topic.slug}
                        to="/ukp/$level/$topic"
                        params={{ level, topic: topic.slug }}
                        title={tip}
                        className="group flex h-full min-w-0 flex-1 items-end justify-center gap-1.5 px-1"
                      >
                        <span
                          className="w-4 rounded-t-md bg-primary transition-all group-hover:bg-primary/85 sm:w-5"
                          style={{ height: leftPct > 0 ? `${Math.max(4, leftPct)}%` : "0%" }}
                        />
                        <span
                          className="w-4 rounded-t-md bg-[#3B82F6]/35 transition-all group-hover:bg-[#3B82F6]/55 sm:w-5"
                          style={{ height: rightPct > 0 ? `${Math.max(4, rightPct)}%` : "0%" }}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* X-axis topic labels */}
              <div className="mt-2.5 flex gap-2 pl-11 sm:gap-3">
                {topicStats.map(({ topic }) => (
                  <Link
                    key={topic.slug}
                    to="/ukp/$level/$topic"
                    params={{ level, topic: topic.slug }}
                    className="min-w-0 flex-1 truncate text-center text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {topic.short}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs text-muted-foreground tabular-nums">
            <span>
              Total <strong className="font-semibold text-foreground">{totalQuestions} soal</strong>{" "}
              · <strong className="font-semibold text-foreground">{totalCards} kartu hafalan</strong>
            </span>
            <span className="hidden sm:inline">Klik batang mata uji untuk langsung mulai latihan</span>
            {topics.length > 6 && (
              <span className="text-[11px] text-primary md:hidden">Geser grafik →</span>
            )}
          </div>
        </div>

        {/* Right Action Stack */}
        <div className="flex flex-col gap-3">
          <Link
            to="/ukp/$level/campuran"
            params={{ level }}
            search={{ mode: "simulasi" }}
            className="group flex flex-col justify-between gap-3 rounded-2xl border border-primary bg-primary p-4 text-primary-foreground shadow-xs transition-colors hover:bg-primary/92"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/15">
                <GraduationCap className="size-4" aria-hidden="true" />
              </span>
              <span className="font-semibold">Simulasi CAT UKP {level.toUpperCase()}</span>
            </div>
            <p className="text-xs leading-relaxed text-white/85">
              {level === "a"
                ? "Acak lintas 5 topik berwaktu dengan pembahasan di akhir."
                : `100 soal proporsional ${level === "c" ? 9 : 8} mata uji, 180 menit, nilai lulus 60.`}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold">
              Mulai sekarang{" "}
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>

          <CompactAction
            to="/ukp/$level/tryout"
            level={level}
            icon={<Trophy />}
            title="Tryout 12 Paket"
            text="100 soal campuran lintas topik, acak segar tiap sesi."
          />
          <CompactAction
            to="/ukp/$level/campuran"
            level={level}
            search={{ mode: "latihan" }}
            icon={<Shuffle />}
            title="Latihan Fleksibel"
            text="Pilih topik & paket kasus ujian dengan pembahasan langsung."
          />
          <CompactAction
            to="/ukp/$level/campuran"
            level={level}
            search={{ mode: "hitung" }}
            icon={<Calculator />}
            title="Drill Hitung"
            text="Rumus pajak dengan angka acak tiap sesi."
          />
        </div>
      </section>

      {/* Finpoint-style Topic Table ("Daftar Mata Uji") */}
      <section aria-labelledby="ukp-topic-list" className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5">
          <div>
            <h2 id="ukp-topic-list" className="text-sm font-semibold">
              Daftar Mata Uji ({topics.length})
            </h2>
            <p className="text-xs text-muted-foreground">
              Pilih rangkuman, kartu hafalan, atau langsung latihan soal per topik
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Cari topik atau istilah di rangkuman"
              placeholder="Cari istilah, mis. SKPKBT, P3B"
              className="h-9 bg-background pl-8 text-sm"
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
                className="grid gap-3.5 px-4 py-4 transition-colors hover:bg-muted/30 sm:px-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-foreground">{topic.title}</h3>
                    <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] leading-none font-medium text-muted-foreground tabular-nums">
                      {topic.questions.length} soal
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {topic.description}
                  </p>
                  <div className="mt-2.5 grid max-w-md grid-cols-1 gap-2 text-xs text-muted-foreground tabular-nums sm:grid-cols-2 sm:gap-3">
                    <Meter label="Rangkuman" value={read} total={topic.summary.length} />
                    <Meter
                      label={`Dikuasai (${attempted} dijawab)`}
                      value={mastered}
                      total={topic.questions.length}
                    />
                  </div>
                  {matches.length > 0 && (
                    <p className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                      Ditemukan di:{" "}
                      {matches.map((section, i) => (
                        <span key={section.id}>
                          {i > 0 && ", "}
                          <Link
                            to="/ukp/$level/$topic/materi"
                            params={{ level, topic: topic.slug }}
                            hash={`bagian-${section.id}`}
                            className="font-medium text-primary underline underline-offset-4"
                          >
                            {section.title}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:flex-wrap">
                  <Button size="sm" variant="outline" asChild className="h-9 w-full sm:w-auto">
                    <Link
                      to="/ukp/$level/$topic/materi"
                      params={{ level, topic: topic.slug }}
                      aria-label={`Rangkuman ${topic.title}`}
                    >
                      <BookOpen className="size-3.5" aria-hidden="true" /> Rangkuman
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" asChild className="h-9 w-full sm:w-auto">
                    <Link
                      to="/ukp/$level/$topic/materi"
                      params={{ level, topic: topic.slug }}
                      search={{ tab: "hafalan" }}
                      aria-label={`Kartu hafalan ${topic.title}`}
                    >
                      <Layers className="size-3.5" aria-hidden="true" /> Hafalan
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    asChild
                    className="col-span-2 h-9 w-full sm:col-span-1 sm:w-auto"
                  >
                    <Link
                      to="/ukp/$level/$topic"
                      params={{ level, topic: topic.slug }}
                      aria-label={`Latihan ${topic.title}`}
                    >
                      Latihan <ArrowRight className="size-3.5" aria-hidden="true" />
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
            <Button variant="outline" size="sm" className="mt-3" onClick={() => setQuery("")}>
              Hapus pencarian
            </Button>
          </div>
        )}
      </section>

      {/* Recent Activities Table (Finpoint style) */}
      {results.length > 0 && (
        <section aria-labelledby="ukp-history" className="overflow-hidden rounded-2xl border bg-card">
          <div className="border-b px-4 py-3.5 sm:px-5">
            <h2 id="ukp-history" className="text-sm font-semibold">
              Aktivitas Latihan Terakhir
            </h2>
          </div>
          <ul className="divide-y text-sm">
            {results.slice(0, 8).map((result) => {
              const score = Math.round((result.correct / result.total) * 100);
              return (
                <li
                  key={result.at}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <span className="min-w-0 break-words">
                    <span className="font-medium text-foreground">
                      {modeName[result.mode] ?? result.mode}
                    </span>
                    <span className="text-muted-foreground"> · {result.scope}</span>
                  </span>
                  <span className="flex shrink-0 items-center justify-between gap-3 text-xs text-muted-foreground tabular-nums sm:justify-end">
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

function KpiCard({
  title,
  value,
  badge,
  badgeTone = "primary",
  sub,
  icon,
}: {
  title: string;
  value: string;
  badge: string;
  badgeTone?: "primary" | "ok" | "warn" | "neutral";
  sub: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border bg-muted/45 p-1 sm:p-1.5">
      <div className="flex items-center justify-between gap-1.5 px-2 py-1 text-[11px] font-medium text-muted-foreground sm:px-2.5 sm:py-1.5 sm:text-xs">
        <span className="truncate">{title}</span>
        <span className="shrink-0 text-muted-foreground/70" aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-1.5 rounded-xl border bg-card p-2.5 shadow-xs sm:gap-2 sm:p-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-1.5">
          <span className="text-xl font-bold tracking-tight tabular-nums sm:text-2xl">{value}</span>
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] leading-none font-semibold tabular-nums sm:text-[11px]",
              badgeTone === "primary" && "bg-primary/10 text-primary",
              badgeTone === "ok" && "bg-[var(--soft-green)] text-[var(--green-ink)]",
              badgeTone === "warn" && "bg-[var(--brand-orange-soft)] text-[var(--orange-ink)]",
              badgeTone === "neutral" && "bg-muted text-muted-foreground",
            )}
          >
            {badge}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground tabular-nums sm:text-xs">{sub}</p>
      </div>
    </div>
  );
}

function CompactAction({
  to,
  level,
  search,
  icon,
  title,
  text,
}: {
  to: "/ukp/$level/tryout" | "/ukp/$level/campuran";
  level: UkpLevel;
  search?: { mode: "latihan" | "hitung" };
  icon: ReactNode;
  title: string;
  text: string;
}) {
  const inner = (
    <>
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-primary [&_svg]:size-4"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="block text-xs leading-snug text-muted-foreground">{text}</span>
      </span>
      <ArrowRight
        className="size-4 shrink-0 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </>
  );
  const cls =
    "group flex items-center gap-3 rounded-xl border bg-card px-3.5 py-3 transition-colors hover:border-primary/40 hover:bg-muted/25";
  return to === "/ukp/$level/tryout" ? (
    <Link to="/ukp/$level/tryout" params={{ level }} className={cls}>
      {inner}
    </Link>
  ) : (
    <Link to="/ukp/$level/campuran" params={{ level }} search={search ?? {}} className={cls}>
      {inner}
    </Link>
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
