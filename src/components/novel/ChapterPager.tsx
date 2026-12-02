import Link from "next/link";
import type { ChapterPointer } from "@/content/types";

interface ChapterPagerProps {
  previous: ChapterPointer | null;
  next: ChapterPointer | null;
}

/**
 * Previous / Next chapter navigation cards.
 * Supports seamless navigation both within an act and across act boundaries.
 */
export function ChapterPager({ previous, next }: ChapterPagerProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Chapter pagination"
      className="mx-auto w-full max-w-[var(--reading-measure)] px-5 py-6 sm:px-6 sm:py-8"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {previous ? (
          <Link
            href={`/read/${previous.actSlug}/${previous.chapterSlug}`}
            className="group flex min-h-[68px] flex-col justify-center rounded-sm border border-ivory/15 bg-ink-soft/75 px-5 py-4 text-left transition-colors hover:border-antique-gold/45 hover:bg-ink-elevated active:bg-ink-elevated"
          >
            <span className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-muted-text">
              {previous.crossesActBoundary
                ? `← Previous Act (Act ${previous.actRomanNumeral})`
                : "← Previous Chapter"}
            </span>
            <span className="mt-1 font-display text-lg font-medium text-ivory group-hover:text-parchment">
              {previous.chapterRomanNumeral}. {previous.chapterTitle}
            </span>
            <span className="mt-0.5 font-ui text-[11px] text-rose/90">
              Act {previous.actRomanNumeral} · {previous.actTitle}
            </span>
          </Link>
        ) : (
          <Link
            href="/"
            className="group flex min-h-[68px] flex-col justify-center rounded-sm border border-ivory/15 bg-ink-soft/50 px-5 py-4 text-left transition-colors hover:border-antique-gold/45 hover:bg-ink-elevated active:bg-ink-elevated"
          >
            <span className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-muted-text">
              ← Frontispiece
            </span>
            <span className="mt-1 font-display text-lg font-medium text-ivory">
              Return to Book Cover
            </span>
          </Link>
        )}

        {next ? (
          <Link
            href={`/read/${next.actSlug}/${next.chapterSlug}`}
            className="group flex min-h-[68px] flex-col justify-center rounded-sm border border-antique-gold/40 bg-ink-soft/90 px-5 py-4 text-left transition-colors hover:border-antique-gold/80 hover:bg-ink-elevated active:bg-ink-elevated sm:text-right"
          >
            <span className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-antique-gold">
              {next.crossesActBoundary
                ? `Next Act (Act ${next.actRomanNumeral}) →`
                : "Next Chapter →"}
            </span>
            <span className="mt-1 font-display text-lg font-medium text-ivory group-hover:text-parchment">
              {next.chapterRomanNumeral}. {next.chapterTitle}
            </span>
            <span className="mt-0.5 font-ui text-[11px] text-rose/90">
              Act {next.actRomanNumeral} · {next.actTitle}
            </span>
          </Link>
        ) : (
          <Link
            href="/#chronicle-index"
            className="group flex min-h-[68px] flex-col justify-center rounded-sm border border-ivory/15 bg-ink-soft/50 px-5 py-4 text-left transition-colors hover:border-antique-gold/45 hover:bg-ink-elevated active:bg-ink-elevated sm:text-right"
          >
            <span className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-muted-text">
              Final Chronicle Threshold
            </span>
            <span className="mt-1 font-display text-lg font-medium text-ivory group-hover:text-parchment">
              Return to Five-Act Index
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
