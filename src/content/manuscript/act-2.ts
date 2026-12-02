import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_2_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-3",
    actSlug: "act-ii",
    number: 3,
    romanNumeral: "III",
    title: "Chapter III — Awaiting Manuscript",
    subtitle: "Act II · Opening Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved opening chapter within Act II (The Kingdom We Built in Secret). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Chapter III Slot — Awaiting Approved Manuscript.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-4",
    actSlug: "act-ii",
    number: 4,
    romanNumeral: "IV",
    title: "Chapter IV — Awaiting Manuscript",
    subtitle: "Act II · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act II (The Kingdom We Built in Secret). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act II Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_2_META: ActMeta = {
  id: "act-ii",
  slug: "act-ii",
  number: 2,
  romanNumeral: "II",
  title: "The Kingdom We Built in Secret",
  japaneseMotif: "第二幕",
  direction:
    "Friendship, letters, secret meetings, growing affection, and the private world they create.",
  closingReflection:
    "Act II concludes here before the turning point of Act III. Final closing words will be added once the approved manuscript for Act II is complete.",
  manuscriptStatus: "awaiting-manuscript",
  chapters: ACT_2_CHAPTERS.map(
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
