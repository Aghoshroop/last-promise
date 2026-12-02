export type ContinuityStatus = "approved-anchor" | "awaiting-approval";

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  approvedSummary: string;
  ambitions: string;
  agencyAndPerspective: string;
  flaws: string;
  status: ContinuityStatus;
}

export interface CharacterRelationship {
  id: string;
  participants: [string, string];
  evolutionAcrossActs: Array<{
    actSlug: string;
    actTitle: string;
    approvedDirection: string;
    continuityNotes: string;
  }>;
  status: ContinuityStatus;
}

export interface LocationOrKingdom {
  id: string;
  workingLabel: string;
  category: "kingdom" | "region" | "landmark" | "coastal-kingdom";
  fictionalGeographyNote: string;
  actAppearances: string[];
  status: ContinuityStatus;
}

export interface TimelineEra {
  id: string;
  actSlug: string;
  actRomanNumeral: string;
  eraLabel: string;
  approvedScope: string;
  timeframeSpan: string;
  status: ContinuityStatus;
}

export interface StoryEventRecord {
  id: string;
  actSlug: string;
  chapterSlug?: string;
  title: string;
  approvedReference: string;
  charactersInvolved: string[];
  locationIds: string[];
  status: ContinuityStatus;
}

export interface ContinuityNote {
  id: string;
  topic: string;
  actSlug?: string;
  guidance: string;
  status: ContinuityStatus;
}
