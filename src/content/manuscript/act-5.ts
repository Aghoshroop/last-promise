import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_5_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-9",
    actSlug: "act-v",
    number: 9,
    romanNumeral: "IX",
    title: "Chapter IX — Awaiting Manuscript",
    subtitle: "Act V · Opening Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved opening chapter within Act V (The Last Promise). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Chapter IX Slot — Awaiting Approved Manuscript.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-10",
    actSlug: "act-v",
    number: 10,
    romanNumeral: "X",
    title: "Chapter X — Awaiting Manuscript",
    subtitle: "Act V · Closing Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved closing chapter within Act V (The Last Promise). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of the Five-Act Chronicle — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_5_META: ActMeta = {
  id: "act-v",
  slug: "act-v",
  number: 5,
  romanNumeral: "V",
  title: "The Last Promise",
  japaneseMotif: "第五幕",
  direction:
    "Memories, distance, consequences, and the final emotional resolution.",
  closingReflection:
    "Thus closes the fifth and final act of the chronicle. Final closing words will be added upon manuscript completion.",
  manuscriptStatus: "awaiting-manuscript",
  chapters: ACT_5_CHAPTERS.map(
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
