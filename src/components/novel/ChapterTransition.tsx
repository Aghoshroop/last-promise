import {
  ChapterTransitionMark,
  GentleReveal,
} from "@/components/motion/primitives";

interface ChapterTransitionProps {
  closingLine: string;
  nextChapterHint?: string;
}

/**
 * Quiet chapter-ending breath and seal mark before navigation or act closure.
 */
export function ChapterTransition({
  closingLine,
  nextChapterHint,
}: ChapterTransitionProps) {
  return (
    <GentleReveal>
      <div className="mx-auto w-full max-w-[var(--reading-measure)] px-5 pt-12 pb-8 text-center sm:px-6 sm:pt-14 sm:pb-10">
        <ChapterTransitionMark />
        <p className="mt-6 font-display text-lg italic text-ivory-soft/90 sm:text-xl">
          {closingLine}
        </p>
        {nextChapterHint && (
          <p className="mt-2 font-ui text-xs uppercase tracking-[0.18em] text-muted-text">
            {nextChapterHint}
          </p>
        )}
      </div>
    </GentleReveal>
  );
}
