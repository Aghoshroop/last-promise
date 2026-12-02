import { ILLUSTRATIONS } from "./illustrations";
import { MANUSCRIPT_ACTS } from "./manuscript";
import type { ActMeta, BookMeta } from "./types";

export const BOOK_META: BookMeta = {
  title: "The Last Promise of Two Warriors",
  subtitle: "A Historical Romantic Tragedy in Five Acts",
  editionLabel: "Phase 02 — Five-Act Manuscript Architecture",
  sealMark: "契",
  coverNote:
    "The five-act manuscript framework and reading architecture are established below. Individual chapters will be published as each passage is written and approved.",
  coverIllustration: ILLUSTRATIONS.coverMoonlitRidge,
  chronicleNote:
    "Each of the five acts below follows its approved dramatic direction and contains structured chapter slots awaiting approved manuscript text.",
};

export const ACTS: ActMeta[] = MANUSCRIPT_ACTS;
