import { ACTS } from "./book";
import { CHAPTERS } from "./chapters";
import type { ActMeta, ChapterData, ChapterPointer } from "./types";

/**
 * Legacy Phase 01 specimen route aliases mapped cleanly to Phase 02 chapter slots
 * so existing links never break.
 */
export const LEGACY_CHAPTER_ALIASES: Record<string, string> = {
  "act-i/chapter-i-the-silent-watch": "/read/act-i/chapter-1",
  "act-i/chapter-ii-ink-on-unfolded-silk": "/read/act-i/chapter-2",
  "act-ii/chapter-iii-provisional-folio": "/read/act-ii/chapter-3",
};

export function getActBySlug(actSlug: string): ActMeta | undefined {
  return ACTS.find((act) => act.slug === actSlug);
}

export function getAdjacentActs(actSlug: string): {
  previousAct: ActMeta | null;
  nextAct: ActMeta | null;
} {
  const index = ACTS.findIndex((act) => act.slug === actSlug);
  if (index === -1) {
    return { previousAct: null, nextAct: null };
  }
  return {
    previousAct: index > 0 ? ACTS[index - 1] : null,
    nextAct: index < ACTS.length - 1 ? ACTS[index + 1] : null,
  };
}

export function getChapterBySlugs(
  actSlug: string,
  chapterSlug: string
): ChapterData | undefined {
  return CHAPTERS.find(
    (ch) => ch.actSlug === actSlug && ch.slug === chapterSlug
  );
}

export function getAllReadableChapters(): ChapterData[] {
  return CHAPTERS;
}

export function getFirstReadableChapter(): ChapterPointer {
  const first = CHAPTERS[0];
  const act = getActBySlug(first.actSlug)!;
  return {
    actSlug: act.slug,
    actNumber: act.number,
    actRomanNumeral: act.romanNumeral,
    actTitle: act.title,
    chapterSlug: first.slug,
    chapterNumber: first.number,
    chapterRomanNumeral: first.romanNumeral,
    chapterTitle: first.title,
    manuscriptStatus: first.manuscriptStatus,
    crossesActBoundary: false,
  };
}

export function getAdjacentChapters(
  actSlug: string,
  chapterSlug: string
): {
  previous: ChapterPointer | null;
  next: ChapterPointer | null;
} {
  const index = CHAPTERS.findIndex(
    (ch) => ch.actSlug === actSlug && ch.slug === chapterSlug
  );
  if (index === -1) {
    return { previous: null, next: null };
  }

  const toPointer = (
    chapter: ChapterData,
    crossesActBoundary: boolean
  ): ChapterPointer => {
    const act = getActBySlug(chapter.actSlug);
    return {
      actSlug: chapter.actSlug,
      actNumber: act?.number ?? 0,
      actRomanNumeral: act?.romanNumeral ?? "",
      actTitle: act?.title ?? "",
      chapterSlug: chapter.slug,
      chapterNumber: chapter.number,
      chapterRomanNumeral: chapter.romanNumeral,
      chapterTitle: chapter.title,
      manuscriptStatus: chapter.manuscriptStatus,
      crossesActBoundary,
    };
  };

  const prevChapter = index > 0 ? CHAPTERS[index - 1] : null;
  const nextChapter = index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null;

  return {
    previous: prevChapter
      ? toPointer(prevChapter, prevChapter.actSlug !== actSlug)
      : null,
    next: nextChapter
      ? toPointer(nextChapter, nextChapter.actSlug !== actSlug)
      : null,
  };
}

export function getAllChapterStaticParams(): Array<{
  actSlug: string;
  chapterSlug: string;
}> {
  return CHAPTERS.map((ch) => ({
    actSlug: ch.actSlug,
    chapterSlug: ch.slug,
  }));
}

export function getAllActStaticParams(): Array<{ actSlug: string }> {
  return ACTS.map((act) => ({ actSlug: act.slug }));
}
