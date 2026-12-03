export type AspectRatioPreset = "16/9" | "4/3" | "3/4" | "21/9";

export type ManuscriptStatus = "awaiting-manuscript" | "draft" | "approved";

export type SceneMood =
  | "northern"
  | "training"
  | "southern"
  | "pavilion"
  | "margin"
  | "cedar"
  | "horizon";

export interface IllustrationAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  plateNumber?: string;
  aspectRatio: AspectRatioPreset;
  width: number;
  height: number;
  /** CSS object-position value so key subjects remain framed on narrow viewports */
  focalPoint?: string;
}

export interface AudioTrackMeta {
  id: string;
  title: string;
  subtitle: string;
  moodDescription: string;
  src: string;
  durationLabel: string;
  sourceAttribution: string;
  license: string;
}

export interface DialogueExchange {
  speaker?: string;
  direction?: string;
  line: string;
}

export type StorySection =
  | {
    type: "prose";
    id: string;
    paragraphs: string[];
    dropCap?: boolean;
    mood?: SceneMood;
  }
  | {
    type: "dialogue";
    id: string;
    exchanges: DialogueExchange[];
    mood?: SceneMood;
  }
  | {
    type: "scene-break";
    id: string;
    motif?: "petal" | "seal" | "rule";
    label?: string;
  }
  | {
    type: "scene-transition";
    id: string;
    title?: string;
    subtitle?: string;
    mood?: SceneMood;
    asset?: IllustrationAsset;
  }
  | {
    type: "epigraph";
    id: string;
    quote: string;
    attribution?: string;
  }
  | {
    type: "illustration";
    id: string;
    asset: IllustrationAsset;
    bleed?: "column" | "cinematic";
  }
  | {
    type: "parchment-note";
    id: string;
    heading: string;
    lines: string[];
    signature?: string;
    postscript?: string;
    sealLabel?: string;
  };

export interface ChapterSummary {
  slug: string;
  actSlug: string;
  number: number;
  romanNumeral: string;
  title: string;
  subtitle: string;
  readingMinutes?: number;
  manuscriptStatus: ManuscriptStatus;
}

export interface ChapterData extends ChapterSummary {
  /** Brief editorial framing or setting note shown under the chapter title */
  introduction?: string;
  locationAndTime?: string;
  mood?: SceneMood;
  audioTrackId?: string;
  epigraph?: {
    quote: string;
    attribution?: string;
  };
  openingIllustration?: IllustrationAsset;
  sections: StorySection[];
  closingReflection?: string[];
  closingLine?: string;
  closingIllustration?: IllustrationAsset;
  isFinalInAct?: boolean;
}

export interface ActMeta {
  id: string;
  slug: string;
  number: number;
  romanNumeral: string;
  title: string;
  japaneseMotif: string;
  /** Broad approved narrative direction for the act */
  direction: string;
  epigraph?: string;
  epigraphAttribution?: string;
  closingHeading?: string;
  closingReflection: string;
  closingSummaryNote?: string;
  closingIllustration?: IllustrationAsset;
  manuscriptStatus: ManuscriptStatus;
  chapters: ChapterSummary[];
}

export interface BookMeta {
  title: string;
  subtitle: string;
  editionLabel: string;
  sealMark: string;
  coverNote: string;
  coverIllustration: IllustrationAsset;
  chronicleNote: string;
}

export interface ChapterPointer {
  actSlug: string;
  actNumber: number;
  actRomanNumeral: string;
  actTitle: string;
  chapterSlug: string;
  chapterNumber: number;
  chapterRomanNumeral: string;
  chapterTitle: string;
  manuscriptStatus: ManuscriptStatus;
  crossesActBoundary?: boolean;
}
