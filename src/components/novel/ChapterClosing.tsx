import Link from "next/link";
import {
  ChapterTransitionMark,
  GentleReveal,
} from "@/components/motion/primitives";
import { CinematicImage } from "@/components/novel/CinematicImage";
import type { ActMeta, ChapterPointer, IllustrationAsset } from "@/content/types";

interface ChapterClosingProps {
  act: ActMeta;
  closingReflection?: string[];
  closingLine: string;
  closingIllustration?: IllustrationAsset;
  nextChapter: ChapterPointer | null;
}

/**
 * Deliberate chapter-ending pause, optional closing coda, literary statement,
 * optional horizon plate, and non-auto-jumping "Continue the Chronicle" / Act Overview actions.
 */
export function ChapterClosing({
  act,
  closingReflection,
  closingLine,
  closingIllustration,
  nextChapter,
}: ChapterClosingProps) {
  return (
    <GentleReveal>
      <section
        aria-label="Chapter ending"
        className="mx-auto w-full max-w-4xl px-5 pt-10 pb-6 text-center sm:px-6 sm:pt-14"
      >
        <ChapterTransitionMark />

        {closingReflection && closingReflection.length > 0 && (
          <div className="mx-auto mt-8 max-w-[var(--reading-measure)] space-y-4 text-left font-prose text-[1.0625rem] leading-[1.8] text-ivory-soft/90 sm:text-[1.125rem]">
            {closingReflection.map((paragraph, index) => (
              <p key={`closing-ref-${index}`}>{paragraph}</p>
            ))}
          </div>
        )}

        <p className="mx-auto mt-7 max-w-xl font-display text-xl leading-relaxed italic text-parchment sm:text-2xl">
          “{closingLine}”
        </p>

        {closingIllustration && (
          <div className="mt-8 text-left">
            <CinematicImage
              asset={closingIllustration}
              bleed="cinematic"
              className="!my-0"
            />
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {nextChapter && !nextChapter.crossesActBoundary && (
            <Link
              href={`/read/${nextChapter.actSlug}/${nextChapter.chapterSlug}`}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-antique-gold/75 bg-crimson px-7 py-3 font-ui text-sm font-medium tracking-[0.06em] text-ivory transition-colors hover:bg-crimson-bright active:bg-crimson-bright sm:w-auto"
            >
              Continue the Chronicle · Chapter {nextChapter.chapterRomanNumeral} →
            </Link>
          )}

          <Link
            href={`/acts/${act.slug}`}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-ivory/20 bg-ink-soft/75 px-6 py-3 font-ui text-sm font-medium tracking-[0.05em] text-parchment transition-colors hover:border-antique-gold/50 hover:bg-ink-elevated active:bg-ink-elevated sm:w-auto"
          >
            Return to Act {act.romanNumeral} Overview
          </Link>
        </div>
      </section>
    </GentleReveal>
  );
}
