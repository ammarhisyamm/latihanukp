import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  Clock,
  Flag,
  GraduationCap,
  LayoutGrid,
  ListChecks,
  RotateCcw,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UkpCalculator } from "@/components/ukp-calculator";
import { cn } from "@/lib/utils";
import type { QuestionKind, UkpLevel } from "@/lib/ukp";
import {
  dueQuestions,
  isOrtaxStyle,
  loadReview,
  pickQuestions,
  pickWeightedQuestions,
  recordAnswer,
  rememberQuestion,
  saveResult,
  ukpBExamWeights,
  ukpCExamWeights,
  withShuffledOptions,
  type PracticeItem,
  type ReviewHistory,
} from "@/lib/ukp-practice";

export type QuizMode = "latihan" | "simulasi" | "ulang" | "hitung";

const letters = ["A", "B", "C", "D"] as const;
const kindLabel: Record<QuestionKind, string> = {
  konsep: "Konsep",
  hitung: "Hitungan",
  kasus: "Kasus",
};
const passingGrade = 60;
/** Durasi resmi CAT UKP BPPK: 180 menit untuk 100 soal (108 detik/soal). */
const defaultSecondsPerQuestion = 108;

function perQuestionLabel(seconds: number) {
  return `${(seconds / 60).toLocaleString("id-ID", { maximumFractionDigits: 2 })} menit`;
}

const blueprintLabelsB: [string, string, number][] = [
  ["pph-badan", "PPh Badan", ukpBExamWeights["pph-badan"]!],
  ["pph-potong-pungut", "Potput", ukpBExamWeights["pph-potong-pungut"]!],
  ["kup", "KUP/PPSP", ukpBExamWeights["kup"]!],
  ["ppn", "PPN", ukpBExamWeights["ppn"]!],
  ["akuntansi-perpajakan", "Akuntansi", ukpBExamWeights["akuntansi-perpajakan"]!],
  ["pph-orang-pribadi", "PPh OP", ukpBExamWeights["pph-orang-pribadi"]!],
  ["pbb-p5l", "PBB-P5L", ukpBExamWeights["pbb-p5l"]!],
  ["bea-meterai", "Meterai", ukpBExamWeights["bea-meterai"]!],
];

const blueprintLabelsC: [string, string, number][] = [
  ["pajak-internasional", "Pajak Internasional", ukpCExamWeights["pajak-internasional"]!],
  ["pph-badan", "PPh Badan", ukpCExamWeights["pph-badan"]!],
  ["akuntansi-perpajakan", "Akuntansi", ukpCExamWeights["akuntansi-perpajakan"]!],
  ["pph-potong-pungut", "Potput", ukpCExamWeights["pph-potong-pungut"]!],
  ["kup", "KUP/PPSP", ukpCExamWeights["kup"]!],
  ["ppn", "PPN", ukpCExamWeights["ppn"]!],
  ["pph-orang-pribadi", "PPh OP", ukpCExamWeights["pph-orang-pribadi"]!],
  ["pbb-p5l", "PBB-P5L", ukpCExamWeights["pbb-p5l"]!],
  ["bea-meterai", "Meterai", ukpCExamWeights["bea-meterai"]!],
];

type SectionOption = { id: string; title: string };

export type UkpQuizProps = {
  level: UkpLevel;
  title: string;
  /** Topik tunggal: slug untuk tautan rangkuman. Kosong bila campuran. */
  slug?: string | undefined;
  questions: PracticeItem[];
  sections?: SectionOption[] | undefined;
  /** Pembuat soal drill hitung (angka acak). */
  drill?: (() => PracticeItem[]) | undefined;
  initialMode?: QuizMode | undefined;
  initialSection?: string | undefined;
  /** Jumlah soal awal, mis. 100 untuk paket tryout. */
  initialSize?: number | undefined;
  /** Waktu simulasi per soal dalam detik; UKP B memakai 108 (180 menit per 100 soal). */
  secondsPerQuestion?: number | undefined;
  back: ReactNode;
};

type Run = {
  mode: QuizMode;
  items: PracticeItem[];
  answers: (number | undefined)[];
  checked: boolean[];
  flagged: boolean[];
  index: number;
  startedAt: number;
  deadline?: number | undefined;
  finishedAt?: number | undefined;
};

export function UkpQuiz(props: UkpQuizProps) {
  const [run, setRun] = useState<Run>();
  const [review, setReview] = useState<ReviewHistory>({});
  useEffect(() => setReview(loadReview(props.level)), [props.level, run?.finishedAt]);

  function start(mode: QuizMode, items: PracticeItem[], seconds?: number) {
    if (!items.length) return;
    const now = Date.now();
    setRun({
      mode,
      items: items.map(withShuffledOptions),
      answers: items.map(() => undefined),
      checked: items.map(() => false),
      flagged: items.map(() => false),
      index: 0,
      startedAt: now,
      deadline: seconds ? now + seconds * 1000 : undefined,
    });
    window.scrollTo({ top: 0 });
  }

  function finish(current: Run) {
    if (current.finishedAt) return;
    const finishedAt = Date.now();
    let correct = 0;
    current.items.forEach((item, i) => {
      const answer = current.answers[i];
      const right = answer === item.answer;
      if (right) correct++;
      // Latihan sudah mencatat saat diperiksa; simulasi dicatat di akhir.
      if (answer !== undefined && !current.checked[i]) recordAnswer(props.level, item, right);
    });
    saveResult(props.level, {
      at: finishedAt,
      mode: current.mode,
      scope: props.title,
      correct,
      total: current.items.length,
      seconds: Math.round((finishedAt - current.startedAt) / 1000),
    });
    setRun({ ...current, finishedAt });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      {!run && (
        <>
          <div className="self-start">{props.back}</div>
          <Setup {...props} review={review} onStart={start} />
        </>
      )}
      {run && !run.finishedAt && (
        <Runner
          run={run}
          setRun={setRun}
          level={props.level}
          slug={props.slug}
          title={props.title}
          onFinish={finish}
          onQuit={() => setRun(undefined)}
        />
      )}
      {run?.finishedAt && (
        <Result
          run={run}
          level={props.level}
          slug={props.slug}
          mixed={!props.slug}
          onRetryWrong={(items) => start("latihan", items)}
          onAgain={() => setRun(undefined)}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ setup */

function Setup({
  level,
  title,
  slug,
  questions,
  sections = [],
  drill,
  initialMode = "latihan",
  initialSection = "",
  initialSize,
  secondsPerQuestion = defaultSecondsPerQuestion,
  review,
  onStart,
}: UkpQuizProps & {
  review: ReviewHistory;
  onStart: (mode: QuizMode, items: PracticeItem[], seconds?: number) => void;
}) {
  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const availableTopics = useMemo(() => {
    if (slug) return [];
    const map = new Map<string, { slug: string; title: string; count: number }>();
    for (const item of questions) {
      const entry = map.get(item.topicSlug) ?? { slug: item.topicSlug, title: item.topic, count: 0 };
      entry.count++;
      map.set(item.topicSlug, entry);
    }
    return [...map.values()];
  }, [questions, slug]);

  const ortax = useMemo(() => questions.filter(isOrtaxStyle), [questions]);
  const [ortaxSelectedTopics, setOrtaxSelectedTopics] = useState<string[]>([]);
  const [ortaxSection, setOrtaxSection] = useState(
    sections.some((item) => item.id === initialSection) ? initialSection : "",
  );
  const ortaxTopics = useMemo(() => {
    if (slug) return [];
    const map = new Map<string, { slug: string; title: string; count: number }>();
    for (const item of ortax) {
      const entry = map.get(item.topicSlug) ?? { slug: item.topicSlug, title: item.topic, count: 0 };
      entry.count++;
      map.set(item.topicSlug, entry);
    }
    return [...map.values()];
  }, [ortax, slug]);
  const ortaxByTopic = useMemo(
    () =>
      ortaxSelectedTopics.length
        ? ortax.filter((item) => ortaxSelectedTopics.includes(item.topicSlug))
        : ortax,
    [ortax, ortaxSelectedTopics],
  );
  const ortaxSections = useMemo(() => {
    if (!slug && ortaxSelectedTopics.length !== 1) return [];
    const map = new Map<string, { id: string; title: string; count: number }>();
    for (const item of ortaxByTopic) {
      if (!item.section) continue;
      const entry = map.get(item.section) ?? {
        id: item.section,
        title: item.sectionTitle ?? item.section,
        count: 0,
      };
      entry.count++;
      map.set(item.section, entry);
    }
    return [...map.values()];
  }, [ortaxByTopic, slug, ortaxSelectedTopics.length]);
  const filteredOrtax = useMemo(
    () =>
      ortaxSection && ortaxSections.some((item) => item.id === ortaxSection)
        ? ortaxByTopic.filter((item) => item.section === ortaxSection)
        : ortaxByTopic,
    [ortaxByTopic, ortaxSection, ortaxSections],
  );
  const [section, setSection] = useState(
    sections.some((item) => item.id === initialSection) ? initialSection : "",
  );
  const [kinds, setKinds] = useState<QuestionKind[]>([]);
  const [longStoryOnly, setLongStoryOnly] = useState(false);
  const isMixedExam = (level === "b" || level === "c") && !slug;
  const examWeights = level === "c" ? ukpCExamWeights : ukpBExamWeights;
  const blueprintLabels = level === "c" ? blueprintLabelsC : blueprintLabelsB;
  const [size, setSize] = useState(
    initialSize ?? (mode === "simulasi" ? (isMixedExam ? 100 : 50) : 10),
  );
  const due = dueQuestions(questions, review, questions.length);
  const attempted = questions.filter((item) => review[item.id]).length;
  const mastered = questions.filter((item) => review[item.id]?.streak === 3).length;

  const longStoryCount = useMemo(
    () => questions.filter((item) => item.prompt.length >= 260).length,
    [questions],
  );
  const filtered = questions.filter(
    (item) =>
      (!selectedTopics.length || selectedTopics.includes(item.topicSlug)) &&
      (!section || item.section === section) &&
      (!kinds.length || kinds.includes(item.kind)) &&
      (!longStoryOnly || item.prompt.length >= 260),
  );
  const pool = mode === "ulang" ? due : filtered;
  const sizes = mode === "simulasi" ? [25, 50, 100] : [10, 20, 40];
  const actual = mode === "hitung" ? undefined : Math.min(size, pool.length);

  function chooseMode(next: QuizMode) {
    setMode(next);
    setSize(next === "simulasi" ? (isMixedExam ? 100 : 50) : 10);
  }

  function toggleTopic(target: string) {
    setSelectedTopics((prev) =>
      prev.includes(target) ? prev.filter((item) => item !== target) : [...prev, target],
    );
  }

  function toggleOrtaxTopic(target: string) {
    setOrtaxSelectedTopics((prev) =>
      prev.includes(target) ? prev.filter((item) => item !== target) : [...prev, target],
    );
    setOrtaxSection("");
  }

  function begin() {
    if (mode === "hitung") return drill && onStart("hitung", pickQuestions(drill(), 20, !slug));
    if (mode === "ulang") return onStart("ulang", due.slice(0, 20));
    const useWeightedExam =
      mode === "simulasi" && isMixedExam && !kinds.length && !selectedTopics.length && !longStoryOnly;
    const balance = !slug && selectedTopics.length !== 1;
    const items = useWeightedExam
      ? pickWeightedQuestions(pool, size, examWeights)
      : pickQuestions(pool, size, balance);
    onStart(mode, items, mode === "simulasi" ? items.length * secondsPerQuestion : undefined);
  }

  const modes: {
    id: QuizMode;
    icon: ReactNode;
    label: string;
    text: string;
    off?: boolean;
  }[] = [
    {
      id: "latihan",
      icon: <ListChecks aria-hidden="true" />,
      label: "Latihan soal",
      text: "Jawab, periksa, dan baca pembahasan setiap soal.",
    },
    {
      id: "simulasi",
      icon: <GraduationCap aria-hidden="true" />,
      label: isMixedExam ? `Simulasi CAT UKP ${level.toUpperCase()}` : "Simulasi ujian",
      text: isMixedExam
        ? `Format resmi 100 soal · 180 menit · bobot proporsional ${level === "c" ? 9 : 8} mata uji. Batas lulus ${passingGrade}.`
        : `Waktu berjalan ${perQuestionLabel(secondsPerQuestion)} per soal. Pembahasan muncul setelah selesai. Batas lulus ${passingGrade}.`,
    },
    {
      id: "ulang",
      icon: <RotateCcw aria-hidden="true" />,
      label: "Ulang soal salah",
      text: due.length
        ? `${due.length} soal jatuh tempo untuk diulang.`
        : "Belum ada soal yang perlu diulang.",
      off: !due.length,
    },
    ...(drill
      ? [
          {
            id: "hitung" as const,
            icon: <Calculator aria-hidden="true" />,
            label: "Drill hitung",
            text: "Angka acak setiap sesi, satu soal per pola hitungan.",
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-primary">
            Latihan Tingkat {level.toUpperCase()}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">
            {questions.length} soal · {attempted} pernah dijawab · {mastered} dikuasai
          </p>
        </div>
        {slug && (
          <Button variant="outline" size="lg" asChild>
            <Link to="/ukp/$level/$topic/materi" params={{ level, topic: slug }}>
              <BookOpen aria-hidden="true" /> Buka rangkuman
            </Link>
          </Button>
        )}
      </header>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Pilih mode</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((item) => (
            <label
              key={item.id}
              className={cn(
                "flex cursor-pointer flex-col gap-2 rounded-xl border bg-card p-4 shadow-xs transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50",
                mode === item.id
                  ? "border-primary bg-primary/[0.04] shadow-[inset_0_0_0_1px_var(--primary)]"
                  : "hover:border-primary/40 hover:shadow-sm",
                item.off && "cursor-not-allowed opacity-60",
              )}
            >
              <input
                type="radio"
                name="mode"
                className="sr-only"
                checked={mode === item.id}
                disabled={item.off}
                onChange={() => chooseMode(item.id)}
              />
              <span className="flex items-center gap-2 font-semibold [&_svg]:size-5 [&_svg]:text-primary">
                {item.icon}
                {item.label}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{item.text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {(mode === "latihan" || mode === "simulasi") && (
        <div className="flex flex-col gap-5 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
          {!slug && availableTopics.length > 1 && (
            <fieldset className="flex flex-col gap-2.5 border-b pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-sm font-semibold">Pilih topik</legend>
                <span className="text-xs text-muted-foreground">
                  {selectedTopics.length
                    ? `${selectedTopics.length} topik dipilih · bisa pilih lebih dari satu`
                    : "Semua topik (klik untuk fokus topik tertentu)"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={selectedTopics.length === 0}
                  onClick={() => setSelectedTopics([])}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                    selectedTopics.length === 0
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:border-primary/40 hover:bg-muted/50",
                  )}
                >
                  <span>Semua topik</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                      selectedTopics.length === 0
                        ? "bg-white/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {questions.length}
                  </span>
                </button>
                {availableTopics.map((item) => {
                  const on = selectedTopics.includes(item.slug);
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleTopic(item.slug)}
                      className={cn(
                        "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                        on
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background hover:border-primary/40 hover:bg-muted/50",
                      )}
                    >
                      <span>{item.title}</span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                          on
                            ? "bg-white/20 text-primary-foreground"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
          <div className={cn("grid gap-5", sections.length > 0 ? "md:grid-cols-3" : "md:grid-cols-2")}>
            {sections.length > 0 && (
              <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold">
                Bagian materi
                <select
                  value={section}
                  onChange={(event) => setSection(event.target.value)}
                  className="h-10 w-full min-w-0 truncate rounded-lg border bg-background px-2.5 font-normal"
                >
                  <option value="">Semua bagian ({questions.length})</option>
                  {sections.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} ({questions.filter((q) => q.section === item.id).length})
                    </option>
                  ))}
                </select>
              </label>
            )}
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold">Jenis soal</legend>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(kindLabel) as QuestionKind[]).map((kind) => {
                  const on = kinds.includes(kind);
                  return (
                    <button
                      key={kind}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        setKinds(on ? kinds.filter((item) => item !== kind) : [...kinds, kind])
                      }
                      className={cn(
                        "inline-flex min-h-9 items-center justify-center rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                        on
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background hover:border-primary/40 hover:bg-muted/50",
                      )}
                    >
                      {kindLabel[kind]}
                    </button>
                  );
                })}
                {longStoryCount > 0 && (
                  <button
                    type="button"
                    aria-pressed={longStoryOnly}
                    onClick={() => setLongStoryOnly((prev) => !prev)}
                    className={cn(
                      "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                      longStoryOnly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background hover:border-primary/40 hover:bg-muted/50",
                    )}
                  >
                    <span>Cerita panjang</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                        longStoryOnly
                          ? "bg-white/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {longStoryCount}
                    </span>
                  </button>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {longStoryOnly
                  ? "Khusus soal cerita multi-fakta & skenario panjang"
                  : kinds.length
                    ? "Hanya jenis yang dipilih"
                    : "Semua jenis"}
              </span>
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold">Jumlah soal</legend>
              <div className="flex flex-wrap gap-2">
                {sizes.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={size === value}
                    onClick={() => setSize(value)}
                    className={cn(
                      "inline-flex h-9 min-w-12 items-center justify-center rounded-full border px-3.5 text-xs leading-none font-medium tabular-nums transition-colors sm:text-[13px]",
                      size === value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background hover:border-primary/40 hover:bg-muted/50",
                    )}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <span className="text-xs text-muted-foreground tabular-nums">
                {pool.length} soal tersedia
                {mode === "simulasi" &&
                  actual !== undefined &&
                  ` · waktu ${Math.round((actual * secondsPerQuestion) / 60)} menit`}
              </span>
            </fieldset>
          </div>
        </div>
      )}

      {mode === "simulasi" && isMixedExam && !kinds.length && !selectedTopics.length && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
          <p className="font-semibold text-foreground">
            Proporsi {level === "c" ? 9 : 8} mata uji Simulasi CAT UKP Tingkat {level.toUpperCase()}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Soal ditarik proporsional mengikuti komposisi kisi-kisi BPPK Tingkat{" "}
            {level.toUpperCase()}, dilengkapi kalkulator bantu hitung di layar.
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5 text-xs tabular-nums">
            {blueprintLabels.map(([id, label, pct]) => (
              <li
                key={id}
                className="inline-flex items-center gap-1 rounded-full border bg-card px-2.5 py-1 leading-none font-medium"
              >
                <span>{label}</span>
                <span className="font-semibold text-primary">{pct}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="lg"
          className="h-11 px-5 text-base"
          onClick={begin}
          disabled={mode !== "hitung" && !pool.length}
        >
          {mode === "simulasi" ? "Mulai simulasi" : "Mulai"}
          {actual !== undefined &&
            ` · ${mode === "ulang" ? Math.min(20, pool.length) : actual} soal`}
          <ArrowRight aria-hidden="true" />
        </Button>
        {mode !== "hitung" && !pool.length && (
          <p className="text-sm text-muted-foreground">
            Tidak ada soal untuk pilihan ini. Ubah bagian atau jenis soal.
          </p>
        )}
      </div>
      {ortax.length > 0 && (
        <section
          aria-labelledby="judul-kasus-ujian"
          className="flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-xs sm:p-5"
        >
          <div className="border-b pb-3">
            <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
              Paket kasus khusus
            </p>
            <h2 id="judul-kasus-ujian" className="mt-0.5 text-base font-semibold">
              Latihan Kasus Ujian · {filteredOrtax.length}
              {filteredOrtax.length !== ortax.length && ` dari ${ortax.length}`} soal
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Kumpulan studi kasus panjang multi-fakta setara ujian CAT dengan pembahasan dasar
              hukum lengkap. Bisa difilter per topik atau langsung per bagian materi.
            </p>
          </div>

          {!slug && ortaxTopics.length > 1 && (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Pilih topik</span>
                <span className="text-xs text-muted-foreground">
                  {ortaxSelectedTopics.length
                    ? `${ortaxSelectedTopics.length} topik dipilih`
                    : "Bisa pilih satu atau beberapa topik"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={ortaxSelectedTopics.length === 0}
                  onClick={() => {
                    setOrtaxSelectedTopics([]);
                    setOrtaxSection("");
                  }}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                    ortaxSelectedTopics.length === 0
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:border-primary/40 hover:bg-muted/50",
                  )}
                >
                  <span>Semua topik</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                      ortaxSelectedTopics.length === 0
                        ? "bg-white/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {ortax.length}
                  </span>
                </button>
                {ortaxTopics.map((item) => {
                  const on = ortaxSelectedTopics.includes(item.slug);
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleOrtaxTopic(item.slug)}
                      className={cn(
                        "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs leading-none font-medium transition-colors sm:text-[13px]",
                        on
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background hover:border-primary/40 hover:bg-muted/50",
                      )}
                    >
                      <span>{item.title}</span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                          on
                            ? "bg-white/20 text-primary-foreground"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {ortaxSections.length > 1 && (
            <label className="flex max-w-md min-w-0 flex-col gap-1.5 text-xs font-semibold text-muted-foreground">
              Pilih bagian materi
              <select
                value={ortaxSection}
                onChange={(event) => setOrtaxSection(event.target.value)}
                className="h-10 w-full min-w-0 truncate rounded-lg border bg-background px-2.5 text-sm font-normal text-foreground"
              >
                <option value="">Semua bagian ({ortaxByTopic.length} soal)</option>
                {ortaxSections.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} ({item.count} soal)
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="flex flex-wrap gap-2">
            {filteredOrtax.length > 20 ? (
              <>
                <Button
                  variant="outline"
                  onClick={() =>
                    onStart(
                      "latihan",
                      pickQuestions(filteredOrtax, 20, !slug && ortaxSelectedTopics.length !== 1),
                    )
                  }
                >
                  Latihan 20 soal
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    onStart(
                      "latihan",
                      pickQuestions(
                        filteredOrtax,
                        filteredOrtax.length,
                        !slug && ortaxSelectedTopics.length !== 1,
                      ),
                    )
                  }
                >
                  Semua {filteredOrtax.length} soal
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                onClick={() =>
                  onStart(
                    "latihan",
                    pickQuestions(
                      filteredOrtax,
                      filteredOrtax.length,
                      !slug && ortaxSelectedTopics.length !== 1,
                    ),
                  )
                }
              >
                Latihan {filteredOrtax.length} soal
              </Button>
            )}
            {filteredOrtax.length >= 10 && (
              <Button
                variant="outline"
                onClick={() => {
                  const count = Math.min(50, filteredOrtax.length);
                  const items = pickQuestions(
                    filteredOrtax,
                    count,
                    !slug && ortaxSelectedTopics.length !== 1,
                  );
                  onStart("simulasi", items, items.length * secondsPerQuestion);
                }}
              >
                Simulasi {Math.min(50, filteredOrtax.length)} soal berwaktu
              </Button>
            )}
          </div>
        </section>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        Soal yang belum pernah kamu lihat di browser ini diprioritaskan.{" "}
        Simulasi adalah latihan mandiri. Jumlah soal dan durasi ujian resmi
        mengikuti pengumuman BPPK.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- runner */

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [active]);
  return now;
}

function clock(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

function Runner({
  run,
  setRun,
  level,
  slug,
  title,
  onFinish,
  onQuit,
}: {
  run: Run;
  setRun: (run: Run) => void;
  level: UkpLevel;
  slug?: string | undefined;
  title: string;
  onFinish: (run: Run) => void;
  onQuit: () => void;
}) {
  const exam = run.mode === "simulasi";
  const now = useNow(true);
  const heading = useRef<HTMLHeadingElement>(null);
  const [confirming, setConfirming] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const current = run.items[run.index]!;
  const answer = run.answers[run.index];
  const checked = run.checked[run.index]!;
  const answered = run.answers.filter((item) => item !== undefined).length;
  const remaining = run.deadline ? (run.deadline - now) / 1000 : undefined;
  const last = run.index === run.items.length - 1;

  useEffect(() => {
    if (remaining !== undefined && remaining <= 0) onFinish(run);
  }, [remaining, run, onFinish]);

  useEffect(() => {
    rememberQuestion(current.id);
    heading.current?.focus({ preventScroll: true });
  }, [current.id]);

  function update(patch: Partial<Run>) {
    setRun({ ...run, ...patch });
  }
  function choose(option: number) {
    if (checked) return;
    const answers = [...run.answers];
    answers[run.index] = option;
    update({ answers });
  }
  function go(index: number) {
    if (index < 0 || index >= run.items.length) return;
    setConfirming(false);
    setShowMobileNav(false);
    update({ index });
  }
  function check() {
    if (answer === undefined || checked) return;
    const checkedList = [...run.checked];
    checkedList[run.index] = true;
    recordAnswer(level, current, answer === current.answer);
    update({ checked: checkedList });
  }
  function toggleFlag() {
    const flagged = [...run.flagged];
    flagged[run.index] = !flagged[run.index];
    update({ flagged });
  }
  function next() {
    if (last) {
      if (exam && answered < run.items.length) setConfirming(true);
      else onFinish(run);
    } else go(run.index + 1);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, select, textarea")) return;
      const key = event.key.toLowerCase();
      const pick = "abcd".indexOf(key) >= 0 ? "abcd".indexOf(key) : "1234".indexOf(key);
      if (pick >= 0) {
        event.preventDefault();
        choose(pick);
      } else if (key === "enter" && !target.closest("button, a")) {
        event.preventDefault();
        if (!exam && !checked) check();
        else next();
      } else if (key === "arrowright") go(run.index + 1);
      else if (key === "arrowleft") go(run.index - 1);
      else if (key === "r" && exam) toggleFlag();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const status = (i: number) => {
    if (i === run.index) return "current";
    if (run.flagged[i]) return "flag";
    if (run.checked[i]) return run.answers[i] === run.items[i]!.answer ? "right" : "wrong";
    return run.answers[i] === undefined ? "empty" : "done";
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <section
        aria-labelledby="ukp-question"
        className="flex flex-col gap-5 rounded-xl border bg-card p-4 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground tabular-nums">
            <span className="font-semibold text-foreground">
              Soal {run.index + 1} dari {run.items.length}
            </span>
            {" · "}
            {exam ? "Simulasi" : run.mode === "hitung" ? "Drill hitung" : title}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {remaining !== undefined && (
              <span
                role="timer"
                aria-label="Sisa waktu"
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg border bg-background px-2.5 text-sm font-semibold tabular-nums sm:px-3",
                  remaining < 300 && "border-destructive bg-[var(--error-soft)] text-destructive",
                )}
              >
                <Clock className="size-3.5" aria-hidden="true" /> {clock(remaining)}
              </span>
            )}
            <Button
              variant={showCalc ? "secondary" : "outline"}
              size="sm"
              aria-pressed={showCalc}
              onClick={() => setShowCalc((v) => !v)}
              className="h-8"
            >
              <Calculator aria-hidden="true" />
              <span className="hidden sm:inline">Kalkulator</span>
            </Button>
            <Button
              variant={showMobileNav ? "secondary" : "outline"}
              size="sm"
              aria-expanded={showMobileNav}
              onClick={() => setShowMobileNav((v) => !v)}
              className="h-8 lg:hidden"
            >
              <LayoutGrid aria-hidden="true" />
              <span className="tabular-nums">
                {exam ? answered : run.checked.filter(Boolean).length}/{run.items.length}
              </span>
            </Button>
            <Button variant="ghost" size="sm" onClick={onQuit} className="h-8">
              <X aria-hidden="true" /> <span className="hidden sm:inline">Keluar</span>
            </Button>
          </div>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
            style={{
              width: `${((exam ? answered : run.checked.filter(Boolean).length) / run.items.length) * 100}%`,
            }}
          />
        </div>

        {showMobileNav && (
          <div className="rounded-xl border bg-muted/40 p-3 lg:hidden">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground tabular-nums">
              <span className="font-semibold text-foreground">Pindah nomor soal</span>
              <span>
                {exam ? `${answered} dijawab` : `${run.checked.filter(Boolean).length} diperiksa`} /{" "}
                {run.items.length}
              </span>
            </div>
            <ol className="grid max-h-48 grid-cols-6 gap-1.5 overflow-y-auto p-1 sm:grid-cols-10">
              {run.items.map((item, i) => {
                const state = status(i);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Soal ${i + 1}`}
                      aria-current={state === "current" ? "step" : undefined}
                      className={cn(
                        "flex aspect-square w-full items-center justify-center rounded-lg border bg-card text-xs leading-none font-medium tabular-nums transition-colors",
                        state === "empty" && "hover:border-primary/40 hover:bg-muted/60",
                        state === "current" &&
                          "border-2 border-primary bg-primary/10 font-bold text-primary",
                        state === "done" && "border-primary bg-primary text-primary-foreground",
                        state === "flag" &&
                          "border-[var(--orange-ink)] bg-[var(--brand-orange-soft)] text-[var(--orange-ink)]",
                        state === "right" &&
                          "border-[var(--green-ink)] bg-[var(--soft-green)] text-[var(--green-ink)]",
                        state === "wrong" &&
                          "border-destructive bg-[var(--error-soft)] text-destructive",
                      )}
                    >
                      {i + 1}
                    </button>
                  </li>
                );
              })}
            </ol>
            {exam && (
              <Button
                variant="outline"
                size="sm"
                className="mt-3 w-full"
                onClick={() => (answered < run.items.length ? setConfirming(true) : onFinish(run))}
              >
                Kumpulkan jawaban
              </Button>
            )}
          </div>
        )}

        {showCalc && (
          <div className="w-full max-w-xs">
            <UkpCalculator onClose={() => setShowCalc(false)} />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 leading-none font-semibold text-primary">
            {kindLabel[current.kind]}
          </span>
          {!slug && (
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 leading-none font-medium text-foreground">
              {current.topic}
            </span>
          )}
          {current.sectionTitle && (
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 leading-none text-muted-foreground">
              {current.sectionTitle}
            </span>
          )}
        </div>

        <h2
          id="ukp-question"
          ref={heading}
          tabIndex={-1}
          className="break-words whitespace-pre-line text-base leading-relaxed font-semibold text-pretty tabular-nums outline-none sm:text-xl"
        >
          {current.prompt}
        </h2>

        <div role="radiogroup" aria-labelledby="ukp-question" className="flex flex-col gap-2.5">
          {current.options.map((option, i) => {
            const selected = answer === i;
            const correct = checked && i === current.answer;
            const wrong = checked && selected && i !== current.answer;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={checked}
                onClick={() => choose(i)}
                className={cn(
                  "flex min-h-12 w-full items-start gap-2.5 rounded-xl border bg-background px-3 py-2.5 text-left text-sm leading-relaxed transition-colors sm:min-h-13 sm:gap-3 sm:px-3.5 sm:py-3 sm:text-[15px]",
                  !checked && "hover:border-primary/50 hover:bg-primary/[0.04]",
                  selected &&
                    !checked &&
                    "border-primary bg-primary/[0.05] shadow-[inset_0_0_0_1px_var(--primary)]",
                  correct &&
                    "border-[var(--green-ink)] bg-[var(--soft-green)] shadow-[inset_0_0_0_1px_var(--green-ink)]",
                  wrong &&
                    "border-destructive bg-[var(--error-soft)] shadow-[inset_0_0_0_1px_var(--destructive)]",
                  checked && !correct && !wrong && "opacity-65",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border text-sm leading-none font-semibold transition-colors",
                    selected && !checked && "border-primary bg-primary text-primary-foreground",
                    correct && "border-[var(--green-ink)] bg-[var(--green-ink)] text-white",
                    wrong && "border-destructive bg-destructive text-white",
                  )}
                  aria-hidden="true"
                >
                  {correct ? (
                    <Check className="size-4" />
                  ) : wrong ? (
                    <X className="size-4" />
                  ) : (
                    letters[i]
                  )}
                </span>
                <span className="min-w-0 break-words pt-0.5">{option}</span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite">
          {checked && <Explanation item={current} level={level} chosen={answer} slug={slug} />}
        </div>

        {confirming && (
          <div className="rounded-lg border border-[var(--orange-ink)] bg-[var(--brand-orange-soft)] p-4 text-sm">
            <p className="font-semibold">
              {run.items.length - answered} soal belum dijawab. Kumpulkan sekarang?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => onFinish(run)}>
                Kumpulkan
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => go(run.answers.findIndex((item) => item === undefined))}
              >
                Ke soal kosong
              </Button>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse gap-2.5 border-t pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <Button
              variant="outline"
              size="lg"
              onClick={() => go(run.index - 1)}
              disabled={run.index === 0}
              className={cn(!exam && "col-span-2", "w-full sm:w-auto")}
            >
              <ArrowLeft aria-hidden="true" /> Sebelumnya
            </Button>
            {exam && (
              <Button
                variant="outline"
                size="lg"
                aria-pressed={run.flagged[run.index]}
                onClick={toggleFlag}
                className={cn(
                  "w-full sm:w-auto",
                  run.flagged[run.index] && "border-[var(--orange-ink)] text-[var(--orange-ink)]",
                )}
              >
                <Flag aria-hidden="true" /> Ragu-ragu
              </Button>
            )}
          </div>
          {!exam && !checked ? (
            <Button
              size="lg"
              onClick={check}
              disabled={answer === undefined}
              className="w-full sm:w-auto"
            >
              Periksa jawaban
            </Button>
          ) : (
            <Button size="lg" onClick={next} className="w-full sm:w-auto">
              {last ? (exam ? "Kumpulkan" : "Lihat hasil") : "Berikutnya"}
              <ArrowRight aria-hidden="true" />
            </Button>
          )}
        </div>
        <p className="hidden text-xs text-muted-foreground sm:block">
          Pintasan: A–D pilih jawaban · Enter {exam ? "lanjut" : "periksa/lanjut"} · ← → pindah soal
          {exam && " · R tandai ragu"}
        </p>
      </section>

      <aside className="hidden rounded-xl border bg-card p-4 lg:sticky lg:top-20 lg:block">
        <h2 className="mb-1 text-sm font-semibold">Navigasi soal</h2>
        <p className="mb-3 text-xs text-muted-foreground tabular-nums">
          {exam ? `${answered} dijawab` : `${run.checked.filter(Boolean).length} diperiksa`} dari{" "}
          {run.items.length}
        </p>
        <ol className="grid max-h-[52vh] grid-cols-6 gap-1.5 overflow-y-auto p-1 sm:grid-cols-10 lg:grid-cols-5">
          {run.items.map((item, i) => {
            const state = status(i);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Soal ${i + 1}`}
                  aria-current={state === "current" ? "step" : undefined}
                  className={cn(
                    "flex aspect-square w-full items-center justify-center rounded-lg border text-xs leading-none font-medium tabular-nums transition-colors",
                    state === "empty" && "bg-background hover:border-primary/40 hover:bg-muted/60",
                    state === "current" &&
                      "border-2 border-primary bg-primary/10 font-bold text-primary",
                    state === "done" && "border-primary bg-primary text-primary-foreground",
                    state === "flag" &&
                      "border-[var(--orange-ink)] bg-[var(--brand-orange-soft)] text-[var(--orange-ink)]",
                    state === "right" &&
                      "border-[var(--green-ink)] bg-[var(--soft-green)] text-[var(--green-ink)]",
                    state === "wrong" &&
                      "border-destructive bg-[var(--error-soft)] text-destructive",
                  )}
                >
                  {i + 1}
                </button>
              </li>
            );
          })}
        </ol>
        <ul className="mt-3 grid grid-cols-2 gap-1 text-xs text-muted-foreground">
          {exam ? (
            <>
              <Legend className="border-primary bg-primary">Dijawab</Legend>
              <Legend className="border-[var(--orange-ink)] bg-[var(--brand-orange-soft)]">
                Ragu
              </Legend>
              <Legend className="bg-background">Kosong</Legend>
            </>
          ) : (
            <>
              <Legend className="border-[var(--green-ink)] bg-[var(--soft-green)]">Benar</Legend>
              <Legend className="border-destructive bg-[var(--error-soft)]">Salah</Legend>
              <Legend className="bg-background">Belum</Legend>
            </>
          )}
        </ul>
        {exam && (
          <Button
            variant="outline"
            className="mt-4 w-full"
            onClick={() => (answered < run.items.length ? setConfirming(true) : onFinish(run))}
          >
            Kumpulkan jawaban
          </Button>
        )}
      </aside>
    </div>
  );
}

function Legend({ className, children }: { className: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <span className={cn("size-3 rounded-sm border", className)} aria-hidden="true" />
      {children}
    </li>
  );
}

function Explanation({
  item,
  level,
  chosen,
  slug,
}: {
  item: PracticeItem;
  level: UkpLevel;
  chosen?: number | undefined;
  slug?: string | undefined;
}) {
  const right = chosen === item.answer;
  const topic = slug ?? item.topicSlug;
  return (
    <div
      className={cn(
        "rounded-xl border p-4 text-sm leading-relaxed sm:p-5",
        right
          ? "border-[var(--green-ink)]/30 bg-[var(--soft-green)]/40"
          : "border-destructive/30 bg-[var(--error-soft)]/45",
      )}
    >
      <p className="flex items-center gap-2 font-semibold">
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full text-white",
            right ? "bg-[var(--green-ink)]" : "bg-destructive",
          )}
          aria-hidden="true"
        >
          {right ? <Check className="size-3.5" /> : <X className="size-3.5" />}
        </span>
        {chosen === undefined ? "Tidak dijawab" : right ? "Jawaban benar" : "Jawaban belum tepat"}
      </p>
      {!right && (
        <p className="mt-2 font-medium text-foreground">
          Kunci jawaban: {letters[item.answer]}. {item.options[item.answer]}
        </p>
      )}
      <p className="mt-2 text-foreground/90">{item.explanation}</p>
      <div className="mt-3 flex flex-col gap-1.5 border-t border-border/60 pt-3">
        {item.originalSource ? (
          <p className="text-xs text-muted-foreground">
            Kunci sumber {letters[item.answer]} · {item.originalSource.title} · hlm.{" "}
            {item.originalSource.page} · Soal {item.originalSource.number}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            {item.legal && `${item.legal} · `}
            Booklet Tingkat {level.toUpperCase()}
            {item.bookletItem && ` · butir ${item.bookletItem}`} · hlm.{" "}
            {item.bookletPage ?? item.pages}
            {item.source && ` · ${item.source}`}
          </p>
        )}
        {(item.section || item.legalSource) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {item.section && (
              <Link
                to="/ukp/$level/$topic/materi"
                params={{ level, topic }}
                hash={`bagian-${item.section}`}
                className="text-xs font-medium text-primary underline underline-offset-4 sm:text-sm"
              >
                Baca rangkuman: {item.sectionTitle ?? "bagian ini"}
              </Link>
            )}
            {item.legalSource && (
              <a
                href={item.legalSource.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-primary underline underline-offset-4 sm:text-sm"
              >
                {item.legalSource.label}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- result */

function Result({
  run,
  level,
  slug,
  mixed,
  onRetryWrong,
  onAgain,
}: {
  run: Run;
  level: UkpLevel;
  slug?: string | undefined;
  mixed: boolean;
  onRetryWrong: (items: PracticeItem[]) => void;
  onAgain: () => void;
}) {
  const [filter, setFilter] = useState<"semua" | "salah" | "ragu">("salah");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const rows = run.items.map((item, i) => ({
    item,
    chosen: run.answers[i],
    right: run.answers[i] === item.answer,
    flagged: run.flagged[i],
  }));
  const correct = rows.filter((row) => row.right).length;
  const score = Math.round((correct / rows.length) * 100);
  const wrong = rows.filter((row) => !row.right);
  const seconds = Math.round((run.finishedAt! - run.startedAt) / 1000);
  const groups = useMemo(() => {
    const map = new Map<string, { label: string; right: number; total: number }>();
    for (const row of rows) {
      const key = mixed ? row.item.topic : (row.item.sectionTitle ?? "Drill hitung");
      const group = map.get(key) ?? { label: key, right: 0, total: 0 };
      group.total++;
      if (row.right) group.right++;
      map.set(key, group);
    }
    return [...map.values()].sort((a, b) => a.right / a.total - b.right / b.total);
  }, [rows, mixed]);
  const shown = rows.filter((row) =>
    filter === "semua" ? true : filter === "salah" ? !row.right : row.flagged,
  );
  const exam = run.mode === "simulasi";

  return (
    <div className="flex flex-col gap-5">
      <section className="grid gap-5 rounded-xl border bg-card p-5 text-center sm:p-7 md:grid-cols-[auto_1fr] md:text-left">
        <div
          className={cn(
            "mx-auto flex size-32 flex-col items-center justify-center rounded-full border-8 tabular-nums md:mx-0",
            score >= passingGrade ? "border-[var(--green-ink)]" : "border-destructive",
          )}
        >
          <span className="text-3xl font-bold">{score}</span>
          <span className="text-xs text-muted-foreground">nilai</span>
        </div>
        <div className="flex flex-col justify-center gap-2">
          <h1
            ref={heading}
            tabIndex={-1}
            className="text-2xl font-bold tracking-tight outline-none sm:text-3xl"
          >
            {correct} dari {rows.length} jawaban benar
          </h1>
          <p className="text-sm text-muted-foreground tabular-nums">
            {exam &&
              (score >= passingGrade
                ? `Di atas batas lulus ${passingGrade}. `
                : `Belum mencapai batas lulus ${passingGrade}. `)}
            Waktu {clock(seconds)} · {rows.filter((row) => row.chosen === undefined).length} tidak
            dijawab
          </p>
          <div className="mt-2 grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:justify-center md:justify-start">
            <Button
              size="lg"
              onClick={() => onRetryWrong(wrong.map((row) => row.item))}
              disabled={!wrong.length}
            >
              <RotateCcw aria-hidden="true" /> Ulangi {wrong.length} soal salah
            </Button>
            <Button size="lg" variant="outline" onClick={onAgain}>
              Sesi baru
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/ukp/$level" params={{ level }}>
                Daftar topik
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-5 sm:p-6" aria-labelledby="ukp-breakdown">
        <h2 id="ukp-breakdown" className="mb-4 font-semibold">
          Hasil per {mixed ? "topik" : "bagian"} · terlemah di atas
        </h2>
        <ul className="flex flex-col gap-3">
          {groups.map((group) => {
            const pct = Math.round((group.right / group.total) * 100);
            return (
              <li
                key={group.label}
                className="flex flex-col gap-1.5 text-sm sm:grid sm:grid-cols-[14rem_1fr_4rem] sm:items-center sm:gap-3"
              >
                <div className="flex items-center justify-between gap-2 sm:contents">
                  <span className="truncate font-medium sm:font-normal">{group.label}</span>
                  <span className="text-muted-foreground tabular-nums sm:order-3 sm:text-right">
                    {group.right}/{group.total}
                  </span>
                </div>
                <span className="h-2 overflow-hidden rounded-full bg-muted sm:order-2">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      pct >= passingGrade ? "bg-[var(--green-ink)]" : "bg-destructive",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-xl border bg-card" aria-labelledby="ukp-review">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:px-6">
          <h2 id="ukp-review" className="font-semibold">
            Pembahasan
          </h2>
          <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1 text-sm" role="tablist">
            {(
              [
                ["salah", `Salah (${wrong.length})`],
                ...(exam ? [["ragu", `Ragu (${rows.filter((r) => r.flagged).length})`]] : []),
                ["semua", `Semua (${rows.length})`],
              ] as [typeof filter, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "rounded-md px-3 py-1.5",
                  filter === id && "bg-card font-semibold shadow-sm",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {shown.length ? (
          <ol className="divide-y">
            {shown.map((row) => (
              <li key={row.item.id} className="p-4 sm:px-6">
                <p className="mb-2 font-semibold leading-relaxed">
                  {rows.indexOf(row) + 1}. {row.item.prompt}
                </p>
                {row.chosen !== undefined && !row.right && (
                  <p className="mb-2 text-sm text-destructive">
                    Jawabanmu: {letters[row.chosen]}. {row.item.options[row.chosen]}
                  </p>
                )}
                <Explanation item={row.item} level={level} chosen={row.chosen} slug={slug} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="p-6 text-sm text-muted-foreground">Tidak ada soal di daftar ini.</p>
        )}
      </section>
    </div>
  );
}
