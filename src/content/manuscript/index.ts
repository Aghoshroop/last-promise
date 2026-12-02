import { ACT_1_CHAPTERS, ACT_1_META } from "./act-1";
import { ACT_2_CHAPTERS, ACT_2_META } from "./act-2";
import { ACT_3_CHAPTERS, ACT_3_META } from "./act-3";
import { ACT_4_CHAPTERS, ACT_4_META } from "./act-4";
import { ACT_5_CHAPTERS, ACT_5_META } from "./act-5";
import type { ActMeta, ChapterData } from "@/content/types";

export const MANUSCRIPT_ACTS: ActMeta[] = [
  ACT_1_META,
  ACT_2_META,
  ACT_3_META,
  ACT_4_META,
  ACT_5_META,
];

export const MANUSCRIPT_CHAPTERS: ChapterData[] = [
  ...ACT_1_CHAPTERS,
  ...ACT_2_CHAPTERS,
  ...ACT_3_CHAPTERS,
  ...ACT_4_CHAPTERS,
  ...ACT_5_CHAPTERS,
];
