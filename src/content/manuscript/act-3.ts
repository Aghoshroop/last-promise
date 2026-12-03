import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_3_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-8",
    actSlug: "act-iii",
    number: 8,
    romanNumeral: "VIII",
    title: "Chapter VIII — Awaiting Manuscript",
    subtitle: "Act III · Opening Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved opening chapter within Act III (When the Gods Turned Against Us). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Chapter VIII Slot — Awaiting Approved Manuscript.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-9",
    actSlug: "act-iii",
    number: 9,
    romanNumeral: "IX",
    title: "Chapter IX — Awaiting Manuscript",
    subtitle: "Act III · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act III (When the Gods Turned Against Us). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act III Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_3_META: ActMeta = {
  id: "act-iii",
  slug: "act-iii",
  number: 3,
  romanNumeral: "III",
  title: "When the Gods Turned Against Us",
  japaneseMotif: "第三幕",
  direction:
    "Conflict, mistakes, misunderstandings, betrayal, separation, and the events that change everything.",
  closingReflection:
    "Act III concludes here before the aftermath of Act IV. Final closing words will be added once the approved manuscript for Act III is complete.",
  manuscriptStatus: "awaiting-manuscript",
  chapters: ACT_3_CHAPTERS.map(
    ({
      slug,
      actSlug,
      number,
      romanNumeral,
      title,
      subtitle,
      readingMinutes,
      manuscriptStatus,
    }) => ({
      slug,
      actSlug,
      number,
      romanNumeral,
      title,
      subtitle,
      readingMinutes,
      manuscriptStatus,
    })
  ),
};
