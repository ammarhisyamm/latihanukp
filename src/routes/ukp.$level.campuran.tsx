import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UkpQuiz, type QuizMode } from "@/components/ukp-quiz";
import { KILAT_PREFIX } from "@/lib/content";
import { isUkpLevel, ukpHead } from "@/lib/ukp";
import { levelDrill, levelPool } from "@/lib/ukp-pool";

const modes = ["latihan", "simulasi", "ulang", "hitung"] as const;
const packs = ["kilat"] as const;
type Pack = (typeof packs)[number];

export const Route = createFileRoute("/ukp/$level/campuran")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { mode?: QuizMode | undefined; paket?: Pack | undefined } => ({
    mode: modes.find((mode) => mode === search["mode"]),
    paket: packs.find((pack) => pack === search["paket"]),
  }),
  loader: ({ params }) => {
    if (!isUkpLevel(params.level)) throw notFound();
    return { level: params.level };
  },
  head: ({ loaderData }) =>
    loaderData
      ? ukpHead(
          `Latihan Campuran & Simulasi UKP Tingkat ${loaderData.level.toUpperCase()}`,
          "Latihan acak lintas topik dan simulasi ujian berwaktu.",
        )
      : {},
  component: MixedPractice,
});

function MixedPractice() {
  const { level } = Route.useLoaderData();
  const { mode, paket } = Route.useSearch();
  const kilat = paket === "kilat";
  return (
    <UkpQuiz
      key={`${level}/${mode ?? ""}/${paket ?? ""}`}
      level={level}
      title={
        kilat
          ? `Paket Rangkuman kilat Tingkat ${level.toUpperCase()}`
          : `Campuran semua topik Tingkat ${level.toUpperCase()}`
      }
      questions={
        kilat
          ? levelPool(level).filter((question) => question.id.startsWith(KILAT_PREFIX))
          : levelPool(level)
      }
      drill={kilat ? undefined : () => levelDrill(level)}
      initialMode={mode}
      back={
        <Button variant="ghost" asChild>
          {kilat ? (
            <Link to="/ukp/$level/kilat" params={{ level }}>
              <ArrowLeft aria-hidden="true" /> Rangkuman kilat
            </Link>
          ) : (
            <Link to="/ukp/$level" params={{ level }}>
              <ArrowLeft aria-hidden="true" /> Daftar topik
            </Link>
          )}
        </Button>
      }
    />
  );
}
