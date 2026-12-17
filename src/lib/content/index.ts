import type { UkpTopic } from "../ukp";
import type { TopicContent } from "./types";
import akuntansi from "./akuntansi-perpajakan";
import beaMeterai from "./bea-meterai";
import { kilatQuestions } from "./kilat";
import { kilatQuestions2 } from "./kilat-2";
import kup from "./kup";
import pajakInternasional from "./pajak-internasional";
import pbb from "./pbb-p5l";
import badan from "./pph-badan";
import orangPribadi from "./pph-orang-pribadi";
import potongPungut from "./pph-potong-pungut";
import ppn from "./ppn";
import { ujianB1 } from "./ujian-b-1";
import { ujianB2 } from "./ujian-b-2";
import { ujianB3 } from "./ujian-b-3";
import { ujianB4 } from "./ujian-b-4";
import { ujianB5 } from "./ujian-b-5";
import { ujianB6 } from "./ujian-b-6";
import { ujianB7 } from "./ujian-b-7";
import { ujianC } from "./ujian-c";

const base: Record<UkpTopic, TopicContent> = {
  "bea-meterai": beaMeterai,
  kup,
  "pph-orang-pribadi": orangPribadi,
  "pph-potong-pungut": potongPungut,
  ppn,
  "pbb-p5l": pbb,
  "akuntansi-perpajakan": akuntansi,
  "pph-badan": badan,
  "pajak-internasional": pajakInternasional,
};

/** Bank per topik, ditambah paket Rangkuman kilat dan kasus mirip ujian UKP B di akhir tiap topik. */
export const topicContent = Object.fromEntries(
  Object.entries(base).map(([slug, content]) => [
    slug,
    { ...content, questions: [...content.questions, ...(kilatQuestions[slug as UkpTopic] ?? []),
      ...(kilatQuestions2[slug as UkpTopic] ?? []),
      ...(ujianB1[slug as UkpTopic] ?? []),
      ...(ujianB2[slug as UkpTopic] ?? []),
      ...(ujianB3[slug as UkpTopic] ?? []),
      ...(ujianB4[slug as UkpTopic] ?? []),
      ...(ujianB5[slug as UkpTopic] ?? []),
      ...(ujianB6[slug as UkpTopic] ?? []),
      ...(ujianB7[slug as UkpTopic] ?? []),
      ...(ujianC[slug as UkpTopic] ?? []),
    ] },
  ]),
) as unknown as Record<UkpTopic, TopicContent>;

export { KILAT_PREFIX, kilatQuestions } from "./kilat";
export { UJIAN_B_PREFIX } from "./ujian-b-shared";
export type { BankItem, Flashcard, SummarySection, TopicContent } from "./types";
