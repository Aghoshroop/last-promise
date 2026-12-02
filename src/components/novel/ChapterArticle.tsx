"use client";

import { useEffect } from "react";
import { ChapterEntrance, GentleReveal } from "@/components/motion/primitives";
import { useReadingProgress } from "@/components/motion/useReadingProgress";
import { ActEnding } from "@/components/novel/ActEnding";
import { ChapterHeading } from "@/components/novel/ChapterHeading";
import { ChapterPager } from "@/components/novel/ChapterPager";
import { ChapterTransition } from "@/components/novel/ChapterTransition";
import { CinematicImage } from "@/components/novel/CinematicImage";
import { LongFormReader } from "@/components/novel/LongFormReader";
import { useReaderPreferences } from "@/components/novel/ReaderPreferences";
import type { ActMeta, ChapterData, ChapterPointer } from "@/content/types";

interface ChapterArticleProps {
  act: ActMeta;
  nextAct?: ActMeta;
  chapter: ChapterData;
  previous: ChapterPointer | null;
  next: ChapterPointer | null;
  headingLevel?: "h1" | "h2";
  showPager?: boolean;
  showActEnding?: boolean;
}

/**
 * Full chapter reading assembly combining heading, opening plate,
 * user-scaled prose (or awaiting-manuscript notice), persistent progress,
 * chapter transition, cross-act pager, and act closure.
 */
export function ChapterArticle({
  act,
  nextAct,
  chapter,
  previous,
  next,
  headingLevel = "h1",
  showPager = true,
  showActEnding = Boolean(chapter.isFinalInAct),
}: ChapterArticleProps) {
  const { textScale, lineRhythm, recordChapterProgress } =
    useReaderPreferences();
  const scrollProgress = useReadingProgress("main-reading-content");

  useEffect(() => {
    recordChapterProgress({
      actSlug: act.slug,
      actRomanNumeral: act.romanNumeral,
      chapterSlug: chapter.slug,
      chapterRomanNumeral: chapter.romanNumeral,
      chapterTitle: chapter.title,
      scrollPercent: Math.round(scrollProgress * 100),
    });
  }, [
    act.slug,
    act.romanNumeral,
    chapter.slug,
    chapter.romanNumeral,
    chapter.title,
    scrollProgress,
    recordChapterProgress,
  ]);

  const isAwaitingManuscript =
    chapter.manuscriptStatus === "awaiting-manuscript" ||
    chapter.sections.length === 0;

  return (
    <ChapterEntrance>
      <article aria-label={`Chapter ${chapter.romanNumeral}: ${chapter.title}`}>
        <ChapterHeading
          act={act}
          chapter={chapter}
          asHeadingLevel={headingLevel}
        />

        {chapter.openingIllustration && (
          <CinematicImage
            asset={chapter.openingIllustration}
            bleed="column"
          />
        )}

        {isAwaitingManuscript ? (
          <GentleReveal>
            <section
              aria-label="Manuscript slot status"
              className="mx-auto my-6 w-full max-w-[var(--reading-measure)] px-5 sm:px-6"
            >
              <div className="rounded-sm border border-antique-gold/25 bg-ink-soft/80 px-5 py-7 sm:px-8 sm:py-9">
                <p className="font-ui text-[11px] font-medium uppercase tracking-[0.2em] text-antique-gold">
                  Manuscript Slot Reserved
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-ivory sm:text-[1.75rem]">
                  Awaiting Approved Chapter Text
                </h2>
                <p
                  data-text-scale={textScale}
                  data-line-rhythm={lineRhythm}
                  className="prose-literary mt-4 text-ivory-soft/90"
                >
                  This chapter belongs to{" "}
                  <span className="text-parchment">
                    Act {act.romanNumeral} — {act.title}
                  </span>
                  . In accordance with editorial approval rules, no unapproved
                  story prose, dialogue, or plot events have been published in
                  this slot.
                </p>

                <div className="mt-6 border-t border-ivory/10 pt-5">
                  <p className="font-ui text-[10px] font-medium uppercase tracking-[0.2em] text-muted-text">
                    Act {act.romanNumeral} Broad Direction
                  </p>
                  <p className="mt-1.5 font-prose text-base italic text-rose/95">
                    {act.direction}
                  </p>
                </div>

                <div className="mt-6 border-t border-ivory/10 pt-5">
                  <p className="font-ui text-[10px] font-medium uppercase tracking-[0.2em] text-muted-text">
                    Supported Chapter Elements Ready
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 font-ui text-xs text-muted-text sm:grid-cols-2">
                    <li>• Chapter Title &amp; Epigraph</li>
                    <li>• Long-Form Narrative Prose</li>
                    <li>• Attributed Dialogue Exchanges</li>
                    <li>• Scene-Break Motifs</li>
                    <li>• Archival Parchment Notes</li>
                    <li>• Responsive Illustrations</li>
                  </ul>
                </div>
              </div>
            </section>
          </GentleReveal>
        ) : (
          <LongFormReader
            sections={chapter.sections}
            textScale={textScale}
            lineRhythm={lineRhythm}
          />
        )}

        <ChapterTransition
          closingLine={
            chapter.closingLine ??
            `End of Chapter ${chapter.romanNumeral} Folio.`
          }
          nextChapterHint={
            next
              ? next.crossesActBoundary
                ? `Across Act Threshold: Act ${next.actRomanNumeral} · Chapter ${next.chapterRomanNumeral}`
                : `Next: Chapter ${next.chapterRomanNumeral} — ${next.chapterTitle}`
              : undefined
          }
        />

        {showPager && <ChapterPager previous={previous} next={next} />}

        {showActEnding && <ActEnding act={act} nextAct={nextAct} />}
      </article>
    </ChapterEntrance>
  );
}
