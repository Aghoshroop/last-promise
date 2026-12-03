import type {
  ContinuityNote,
  StoryEventRecord,
  TimelineEra,
} from "./types";

/**
 * High-level five-act historical timeline aligned solely with approved act scopes.
 */
export const HISTORICAL_TIMELINE: TimelineEra[] = [
  {
    id: "era-act-1",
    actSlug: "act-i",
    actRomanNumeral: "I",
    eraLabel: "Childhood & First Encounter",
    approvedScope:
      "Childhood, ambitions, first encounter, and beginning of an unexpected connection.",
    timeframeSpan: "Awaiting approved chronology.",
    status: "approved-anchor",
  },
  {
    id: "era-act-2",
    actSlug: "act-ii",
    actRomanNumeral: "II",
    eraLabel: "The Little Kingdom They Built",
    approvedScope:
      "Friendship, letters, secret meetings, growing affection, and the private world they create.",
    timeframeSpan:
      "Winter correspondence (Ch VI draft), Seren's arrival in Elarion (Ch VII draft), and their mutual unspoken truth beneath the cedar (Ch VIII draft).",
    status: "approved-anchor",
  },
  {
    id: "era-act-3",
    actSlug: "act-iii",
    actRomanNumeral: "III",
    eraLabel: "Rupture & Separation",
    approvedScope:
      "Conflict, mistakes, misunderstandings, betrayal, separation, and the events that change everything.",
    timeframeSpan:
      "Opens with a quiet afternoon without witnesses at the riverside clearing (Ch IX draft).",
    status: "approved-anchor",
  },
  {
    id: "era-act-4",
    actSlug: "act-iv",
    actRomanNumeral: "IV",
    eraLabel: "Aftermath & Five-Day Coastal Journey",
    approvedScope:
      "The aftermath, attempts to rebuild trust, emotional wounds, and a rare five-day journey to a distant coastal kingdom.",
    timeframeSpan: "Includes a five-day coastal journey.",
    status: "approved-anchor",
  },
  {
    id: "era-act-5",
    actSlug: "act-v",
    actRomanNumeral: "V",
    eraLabel: "Distance & Resolution",
    approvedScope:
      "Memories, distance, consequences, and the final emotional resolution.",
    timeframeSpan: "Awaiting approved chronology.",
    status: "approved-anchor",
  },
];

/**
 * Approved story events log — empty until individual chapters are authored and approved.
 */
export const STORY_EVENTS: StoryEventRecord[] = [];

/**
 * Editorial continuity rules governing manuscript authoring.
 */
export const CONTINUITY_NOTES: ContinuityNote[] = [
  {
    id: "rule-fictional-world",
    topic: "Fictional Names & Geography",
    guidance:
      "All characters, kingdoms, landmarks, and historical events must remain strictly fictional. Never introduce real-life names, places, or identifiable personal events.",
    status: "approved-anchor",
  },
  {
    id: "rule-dual-agency",
    topic: "Character Agency (Kael & Seren)",
    guidance:
      "Both Kael and Seren are warriors with independent ambitions, agency, flaws, and perspectives across all five acts.",
    status: "approved-anchor",
  },
  {
    id: "rule-chapter-approval",
    topic: "Chapter-by-Chapter Approval",
    guidance:
      "Chapters are written and approved individually before changing manuscriptStatus from 'awaiting-manuscript' to 'approved'.",
    status: "approved-anchor",
  },
];
