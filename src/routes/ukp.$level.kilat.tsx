import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Flame,
  GraduationCap,
  ListChecks,
  Trophy,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { KILAT_PREFIX } from "@/lib/content";
import { findUkpTopic, isUkpLevel, ukpHead, ukpTopics, type UkpLevel } from "@/lib/ukp";
import { kilatCorrections, kilatTopics, type KilatBlock, type KilatTopic } from "@/lib/ukp-kilat";
import { levelPool } from "@/lib/ukp-pool";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ukp/$level/kilat")({
  loader: ({ params }) => {
    if (!isUkpLevel(params.level)) throw notFound();
    return { level: params.level };
  },
  head: ({ loaderData }) =>
    loaderData
      ? ukpHead(
          `Rangkuman kilat UKP Tingkat ${loaderData.level.toUpperCase()}`,
          "Ringkasan satu halaman: alur sengketa, TER PPh 21, natura, tarif potput, Pasal 31E, plus koreksi infografis yang beredar.",
        )
      : {},
  component: KilatPage,
});

const tones: Record<KilatTopic["tone"], { bar: string; chip: string; soft: string }> = {
  blue: { bar: "bg-[oklch(0.62_0.14_255)]", chip: "bg-[oklch(0.95_0.03_255)] text-[oklch(0.42_0.12_255)]", soft: "bg-[oklch(0.975_0.015_255)]" },
  violet: { bar: "bg-[oklch(0.6_0.15_295)]", chip: "bg-[oklch(0.95_0.03_295)] text-[oklch(0.45_0.14_295)]", soft: "bg-[oklch(0.975_0.015_295)]" },
  green: { bar: "bg-[oklch(0.62_0.12_155)]", chip: "bg-[var(--soft-green)] text-[var(--green-ink)]", soft: "bg-[oklch(0.98_0.015_155)]" },
  orange: { bar: "bg-[var(--brand-orange)]", chip: "bg-[var(--brand-orange-soft)] text-[var(--orange-ink)]", soft: "bg-[oklch(0.985_0.02_77)]" },
  rose: { bar: "bg-[oklch(0.64_0.16_10)]", chip: "bg-[oklch(0.95_0.03_10)] text-[oklch(0.48_0.15_10)]", soft: "bg-[oklch(0.98_0.012_10)]" },
  teal: { bar: "bg-[oklch(0.62_0.1_195)]", chip: "bg-[oklch(0.95_0.03_195)] text-[oklch(0.45_0.09_195)]", soft: "bg-[oklch(0.98_0.012_195)]" },
};

function KilatPage() {
  const { level } = Route.useLoaderData();
  const effective: "a" | "b" = level === "a" ? "a" : "b";
  const topics = kilatTopics
    .filter((item) => findUkpTopic(level, item.topic))
    .map((item) => ({
      ...item,
      blocks: item.blocks.filter((block) => block.levels.includes(effective) || block.levels.includes(level)),
    }))
    .filter((item) => item.blocks.length > 0);
  const corrections = kilatCorrections.filter((item) => findUkpTopic(level, item.topic));
  const count = levelPool(level).filter((question) => question.id.startsWith(KILAT_PREFIX)).length;

  return (
    <div className="flex flex-col gap-7">
      <Button variant="ghost" asChild className="self-start">
        <Link to="/ukp/$level" params={{ level }}>
          <ArrowLeft aria-hidden="true" /> Daftar topik Tingkat {level.toUpperCase()}
        </Link>
      </Button>

      <header className="overflow-hidden rounded-xl border bg-[var(--hero-tint)]">
        <div className="flex flex-wrap items-end justify-between gap-5 p-5 sm:p-7">
          <div className="min-w-0 max-w-[60ch]">
            <p className="mb-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              <Zap className="size-4" aria-hidden="true" /> Tingkat {level.toUpperCase()} · baca 15 menit
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Rangkuman kilat</h1>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Angka dan alur yang paling sering keluar, disusun ulang dari infografis rangkuman UKP yang
              beredar dan sudah dicek ke aturan terbaru. Bagian yang keliru di infografis aslinya ditandai
              di kotak koreksi.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="lg" asChild>
              <Link to="/ukp/$level/campuran" params={{ level }} search={{ mode: "simulasi", paket: "kilat" }}>
                <GraduationCap aria-hidden="true" /> Simulasi paket kilat · {count}
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-card">
              <Link to="/ukp/$level/campuran" params={{ level }} search={{ mode: "latihan", paket: "kilat" }}>
                <ListChecks aria-hidden="true" /> Latihan dengan pembahasan
              </Link>
            </Button>
          </div>
        </div>
        <nav aria-label="Lompat ke topik" className="flex gap-2 overflow-x-auto border-t bg-card/70 px-5 py-3 sm:px-7">
          {topics.map((item) => (
            <a
              key={item.topic}
              href={`#kilat-${item.topic}`}
              className={cn(
                "inline-flex h-8 shrink-0 items-center rounded-full px-3 text-xs leading-none font-medium transition-opacity hover:opacity-85",
                tones[item.tone].chip,
              )}
            >
              {ukpTopics[item.topic].short}
            </a>
          ))}
          <a
            href="#kilat-koreksi"
            className="inline-flex h-8 shrink-0 items-center rounded-full bg-[var(--error-soft)] px-3 text-xs leading-none font-medium text-destructive transition-opacity hover:opacity-85"
          >
            Koreksi infografis · {corrections.length}
          </a>
        </nav>
      </header>

      {topics.map((item) => (
        <TopicCard key={item.topic} item={item} level={level} />
      ))}

      <section
        id="kilat-koreksi"
        aria-labelledby="judul-koreksi"
        className="scroll-mt-20 rounded-xl border border-destructive/30 bg-[var(--error-soft)] p-4 sm:p-6"
      >
        <h2 id="judul-koreksi" className="flex items-center gap-2 text-xl font-semibold">
          <AlertTriangle className="size-5 text-destructive" aria-hidden="true" /> Koreksi infografis yang beredar
        </h2>
        <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
          Bagian berikut tertulis keliru atau sudah usang pada gambar rangkuman yang banyak dibagikan. Soal di
          paket kilat sengaja menguji bagian ini.
        </p>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {corrections.map((item, i) => (
            <li key={item.claim} className="rounded-lg border bg-card p-3 text-sm leading-relaxed">
              <p className="text-xs font-semibold text-muted-foreground">
                {i + 1}. {ukpTopics[item.topic].short}
              </p>
              <p className="mt-1 text-muted-foreground line-through decoration-destructive/60">{item.claim}</p>
              <p className="mt-1.5 font-medium">{item.fact}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{item.legal}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <p className="max-w-[55ch] text-sm leading-relaxed text-muted-foreground">
          Sudah selesai membaca? Uji dengan {count} soal paket kilat dalam format simulasi ujian, lalu lanjut
          ke tryout 12 paket campuran yang selalu diacak segar tiap sesi.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button size="lg" variant="outline" asChild>
            <Link to="/ukp/$level/tryout" params={{ level }}>
              <Trophy aria-hidden="true" /> Tryout 12 paket
            </Link>
          </Button>
          <Button size="lg" asChild>
            <Link to="/ukp/$level/campuran" params={{ level }} search={{ mode: "simulasi", paket: "kilat" }}>
              Mulai simulasi <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function TopicCard({ item, level }: { item: KilatTopic; level: UkpLevel }) {
  const tone = tones[item.tone];
  return (
    <section id={`kilat-${item.topic}`} aria-labelledby={`judul-kilat-${item.topic}`} className="scroll-mt-20">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id={`judul-kilat-${item.topic}`} className="flex items-center gap-2.5 text-xl font-semibold">
          <span className={cn("h-6 w-1.5 rounded-full", tone.bar)} aria-hidden="true" />
          {ukpTopics[item.topic].title}
        </h2>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/ukp/$level/$topic/materi" params={{ level, topic: item.topic }}>
            <BookOpen aria-hidden="true" /> Rangkuman lengkap
          </Link>
        </Button>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {item.blocks.map((block) => (
          <Block key={block.title} block={block} level={level} topic={item.topic} tone={tone} />
        ))}
      </div>
    </section>
  );
}

function Block({
  block,
  level,
  topic,
  tone,
}: {
  block: KilatBlock;
  level: UkpLevel;
  topic: KilatTopic["topic"];
  tone: (typeof tones)[KilatTopic["tone"]];
}) {
  const wide =
    Boolean(block.table && (block.table.head.length > 2 || block.table.rows.length > 6)) || Boolean(block.steps && block.steps.length > 4);
  return (
    <article className={cn("flex flex-col rounded-xl border bg-card p-4 sm:p-5", wide && "lg:col-span-2")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-semibold text-balance">{block.title}</h3>
        {block.hot && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--error-soft)] px-2.5 py-1 text-xs leading-none font-semibold whitespace-nowrap text-destructive">
            <Flame className="size-3.5" aria-hidden="true" /> Sering keluar
          </span>
        )}
      </div>

      {block.steps && (
        <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {block.steps.map((step, i) => (
            <li key={step.label} className={cn("relative rounded-lg p-3", tone.soft)}>
              <span
                className={cn("mb-1.5 flex size-6 items-center justify-center rounded-full text-xs font-bold text-white", tone.bar)}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <p className="font-medium leading-snug">{step.label}</p>
              <p className="mt-0.5 text-sm leading-snug tabular-nums">{step.when}</p>
              {step.note && <p className="mt-1 text-xs text-muted-foreground">{step.note}</p>}
            </li>
          ))}
        </ol>
      )}

      {block.formula && (
        <div className={cn("mt-3 space-y-1.5 rounded-lg px-3.5 py-3 text-sm font-medium tabular-nums", tone.soft)}>
          {block.formula.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}

      {block.table && (
        <div className="mt-3 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[26rem] text-sm sm:min-w-0">
            <thead className="bg-muted text-left">
              <tr>
                {block.table.head.map((cell, i) => (
                  <th key={`${cell}-${i}`} scope="col" className="px-3 py-2 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y tabular-nums">
              {block.table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className={cn("px-3 py-2 align-top", j === 0 && "font-medium")}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {block.facts && (
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {block.facts.map((fact) => {
            const [label, ...rest] = fact.split(" — ");
            return (
              <li key={fact} className="flex gap-2.5">
                <span className={cn("mt-2 size-1.5 shrink-0 rounded-full", tone.bar)} aria-hidden="true" />
                <span>
                  {rest.length ? (
                    <>
                      <strong className="font-semibold">{label}</strong> — {rest.join(" — ")}
                    </>
                  ) : (
                    fact
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {block.section && (
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Link
            to="/ukp/$level/$topic/materi"
            params={{ level, topic }}
            hash={`bagian-${block.section}`}
            className="text-sm text-primary underline underline-offset-4"
          >
            Baca lengkap
          </Link>
          <span className="text-muted-foreground" aria-hidden="true">
            ·
          </span>
          <Link
            to="/ukp/$level/$topic"
            params={{ level, topic }}
            search={{ bagian: block.section }}
            className="text-sm text-primary underline underline-offset-4"
          >
            Latihan bagian ini
          </Link>
        </div>
      )}
    </article>
  );
}
