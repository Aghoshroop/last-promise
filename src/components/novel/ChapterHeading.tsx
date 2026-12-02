import { TitleReveal } from "@/components/motion/primitives";
import type { ActMeta, ChapterData } from "@/content/types";

interface ChapterHeadingProps {
  act: ActMeta;
  chapter: ChapterData;
  asHeadingLevel?: "h1" | "h2";
}

/**
 * Chapter title treatment — visually distinct from ActIntroduction via left-aligned
 * folio hierarchy, chapter numeral metadata, reading duration, and optional epigraph.
 */
export function ChapterHeading({
  act,
  chapter,
  asHeadingLevel = "h1",
}: ChapterHeadingProps) {
  const HeadingTag = asHeadingLevel;
  const isApproved = chapter.manuscriptStatus === "approved";

  return (
    <header className="mx-auto w-full max-w-[var(--reading-measure)] px-5 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-10">
      <TitleReveal>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-ui text-[11px] font-medium uppercase tracking-[0.2em] text-antique-gold">
          <span>
            Act {act.romanNumeral} · Chapter {chapter.romanNumeral}
          </span>
          {chapter.readingMinutes && (
            <>
              <span aria-hidden="true" className="text-ivory/30">
                /
              </span>
              <span className="text-muted-text">
                {chapter.readingMinutes} min read
              </span>
            </>
          )}
          <span
            className={`rounded-sm px-2 py-0.5 text-[10px] tracking-[0.14em] ${
              isApproved
                ? "border border-antique-gold/50 bg-crimson/20 text-ivory"
                : "border border-ivory/15 bg-ink-soft text-muted-text"
            }`}
          >
            {isApproved ? "Approved Chapter" : "Awaiting Approved Manuscript"}
          </span>
        </div>

        <HeadingTag className="mt-4 font-display text-[2rem] leading-[1.15] font-medium tracking-[0.01em] text-ivory sm:text-[2.65rem]">
          {chapter.title}
        </HeadingTag>

        <p className="mt-2 font-display text-lg italic text-rose/95 sm:text-xl">
          {chapter.subtitle}
        </p>

        {chapter.introduction && (
          <p className="mt-4 font-prose text-base leading-relaxed text-muted-text">
            {chapter.introduction}
          </p>
        )}

        {chapter.locationAndTime && (
          <p className="mt-3 font-ui text-xs tracking-[0.12em] text-muted-text uppercase">
            {chapter.locationAndTime}
          </p>
        )}
      </TitleReveal>

      {chapter.epigraph && (
        <TitleReveal delay={0.12}>
          <blockquote className="mt-7 border-l-2 border-crimson/70 pl-4 font-prose text-base leading-relaxed italic text-ivory-soft/90 sm:text-[1.0625rem]">
            “{chapter.epigraph.quote}”
            {chapter.epigraph.attribution && (
              <footer className="mt-1.5 font-ui text-[11px] not-italic uppercase tracking-[0.16em] text-muted-text">
                — {chapter.epigraph.attribution}
              </footer>
            )}
          </blockquote>
        </TitleReveal>
      )}

      <div
        aria-hidden="true"
        className="mt-8 h-px w-full bg-gradient-to-r from-antique-gold/35 via-antique-gold/15 to-transparent"
      />
    </header>
  );
}
