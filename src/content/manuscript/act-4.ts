import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_4_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-7",
    actSlug: "act-iv",
    number: 7,
    romanNumeral: "VII",
    title: "Chapter VII — Awaiting Manuscript",
    subtitle: "Act IV · Opening Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved opening chapter within Act IV (The Wound Beneath the Armour). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Chapter VII Slot — Awaiting Approved Manuscript.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-8",
    actSlug: "act-iv",
    number: 8,
    romanNumeral: "VIII",
    title: "Chapter VIII — Awaiting Manuscript",
    subtitle: "Act IV · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act IV (The Wound Beneath the Armour). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act IV Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_4_META: ActMeta = {
  id: "act-iv",
  slug: "act-iv",
  number: 4,
  romanNumeral: "IV",
  title: "The Wound Beneath the Armour",
  japaneseMotif: "第四幕",
  direction:
    "The aftermath, attempts to rebuild trust, emotional wounds, and a rare five-day journey to a distant coastal kingdom.",
  closingReflection:
    "Act IV concludes here before the final reckoning of Act V. Final closing words will be added once the approved manuscript for Act IV is complete.",
  manuscriptStatus: "awaiting-manuscript",
  chapters: ACT_4_CHAPTERS.map(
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
