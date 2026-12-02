import type { CharacterProfile, CharacterRelationship } from "./types";

/**
 * Internal character registry.
 * Only approved facts from project direction are recorded; all further
 * biography, traits, and scene details remain awaiting author approval.
 */
export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: "kael",
    name: "Kael",
    role: "Central Warrior",
    approvedSummary:
      "One of the two central warriors. Carries independent ambitions, agency, flaws, and perspective.",
    ambitions: "Awaiting author approval.",
    agencyAndPerspective: "Awaiting author approval.",
    flaws: "Awaiting author approval.",
    status: "approved-anchor",
  },
  {
    id: "seren",
    name: "Seren",
    role: "Central Warrior",
    approvedSummary:
      "One of the two central warriors. Carries independent ambitions, agency, flaws, and perspective.",
    ambitions: "Awaiting author approval.",
    agencyAndPerspective: "Awaiting author approval.",
    flaws: "Awaiting author approval.",
    status: "approved-anchor",
  },
];

export const CHARACTER_RELATIONSHIPS: CharacterRelationship[] = [
  {
    id: "kael-and-seren",
    participants: ["kael", "seren"],
    evolutionAcrossActs: [
      {
        actSlug: "act-i",
        actTitle: "The Boy Who Belonged to War",
        approvedDirection:
          "First encounter and beginning of an unexpected connection.",
        continuityNotes: "Awaiting approved Act I chapters.",
      },
      {
        actSlug: "act-ii",
        actTitle: "The Kingdom We Built in Secret",
        approvedDirection:
          "Friendship, letters, secret meetings, growing affection, and the private world they create.",
        continuityNotes: "Awaiting approved Act II chapters.",
      },
      {
        actSlug: "act-iii",
        actTitle: "When the Gods Turned Against Us",
        approvedDirection:
          "Conflict, mistakes, misunderstandings, betrayal, separation, and the events that change everything.",
        continuityNotes: "Awaiting approved Act III chapters.",
      },
      {
        actSlug: "act-iv",
        actTitle: "The Wound Beneath the Armour",
        approvedDirection:
          "The aftermath, attempts to rebuild trust, emotional wounds, and a rare five-day journey to a distant coastal kingdom.",
        continuityNotes: "Awaiting approved Act IV chapters.",
      },
      {
        actSlug: "act-v",
        actTitle: "The Last Promise",
        approvedDirection:
          "Memories, distance, consequences, and the final emotional resolution.",
        continuityNotes: "Awaiting approved Act V chapters.",
      },
    ],
    status: "approved-anchor",
  },
];
