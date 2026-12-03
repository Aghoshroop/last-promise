import { ILLUSTRATIONS } from "./illustrations";
import { MANUSCRIPT_ACTS } from "./manuscript";
import type { ActMeta, BookMeta } from "./types";

export const BOOK_META: BookMeta = {
  title: "The Last Promise of Two Warriors",
  subtitle: "A Historical Romantic Tragedy in Five Acts",
  editionLabel: "Book I · Act I First Draft",
  sealMark: "契",
  coverNote:
    "Before the kingdoms fell, before the promises were broken, before two warriors learned that the heart could bleed without a single wound... Act I is now open to read in five chapters.",
  coverIllustration: ILLUSTRATIONS.coverMoonlitRidge,
  chronicleNote:
    "Act I (Chapters I–V) presents the canonical first-draft manuscript with original illustrations and optional instrumental scoring. Acts II–V remain reserved for future chapters.",
};

export const ACTS: ActMeta[] = MANUSCRIPT_ACTS;
