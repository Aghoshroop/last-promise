import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_1_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-1",
    actSlug: "act-i",
    number: 1,
    romanNumeral: "I",
    title: "Chapter I — Awaiting Manuscript",
    subtitle: "Act I · Opening Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved opening chapter within Act I (The Boy Who Belonged to War). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Chapter I Slot — Awaiting Approved Manuscript.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-2",
    actSlug: "act-i",
    number: 2,
    romanNumeral: "II",
    title: "Chapter II — Awaiting Manuscript",
    subtitle: "Act I · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act I (The Boy Who Belonged to War). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act I Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_1_META: ActMeta = {
  id: "act-i",
  slug: "act-i",
  number: 1,
  romanNumeral: "I",
  title: "The Boy Who Belonged to War",
  japaneseMotif: "第一幕",
  direction:
    "The childhood, ambitions, first encounter, and beginning of an unexpected connection.",
  closingReflection:
    "Act I concludes here before the threshold of Act II. Final closing words will be added once the approved manuscript for Act I is complete.",
  manuscriptStatus: "awaiting-manuscript",
  chapters: ACT_1_CHAPTERS.map(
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
