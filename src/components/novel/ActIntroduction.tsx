import { GentleReveal } from "@/components/motion/primitives";
import type { ActMeta } from "@/content/types";

interface ActIntroductionProps {
  act: ActMeta;
  asHeadingLevel?: "h1" | "h2";
}

/**
 * Ceremonial Act introduction folio clearly distinct from Chapter openings.
 */
export function ActIntroduction({
  act,
  asHeadingLevel = "h2",
}: ActIntroductionProps) {
  const HeadingTag = asHeadingLevel;
  const isApproved = act.manuscriptStatus === "approved";
  const isDraft = act.manuscriptStatus === "draft";

  return (
    <GentleReveal>
      <header className="mx-auto w-full max-w-[var(--reading-measure)] px-5 py-10 text-center sm:px-6 sm:py-14">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-antique-gold/35" aria-hidden="true" />
          <span className="font-ui text-xs font-medium uppercase tracking-[0.26em] text-antique-gold">
            Act {act.romanNumeral}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-sm text-rose/85"
          >
            {act.japaneseMotif}
          </span>
          <span className="h-px w-8 bg-antique-gold/35" aria-hidden="true" />
        </div>

        <HeadingTag className="font-display text-3xl leading-[1.15] font-medium tracking-wide text-ivory sm:text-4xl">
          {act.title}
        </HeadingTag>

        <div className="mt-3 flex justify-center">
          <span
            className={`rounded-sm px-2.5 py-0.5 font-ui text-[10px] uppercase tracking-[0.16em] ${
              isApproved
                ? "border border-antique-gold/50 bg-crimson/20 text-ivory"
                : isDraft
                  ? "border border-antique-gold/35 bg-ink-soft text-parchment"
                  : "border border-ivory/15 bg-ink-soft text-muted-text"
            }`}
          >
            {isApproved
              ? "Approved Act"
              : isDraft
                ? "First Draft · Draft Status"
                : "Awaiting Approved Manuscript"}
          </span>
        </div>

        {act.epigraph && (
          <blockquote className="mx-auto mt-6 max-w-md border-y border-antique-gold/20 py-4 font-prose text-base leading-relaxed italic text-ivory-soft/90 sm:text-[1.0625rem]">
            “{act.epigraph}”
            {act.epigraphAttribution && (
              <footer className="mt-2 font-ui text-[11px] not-italic uppercase tracking-[0.16em] text-muted-text">
                {act.epigraphAttribution}
              </footer>
            )}
          </blockquote>
        )}

        <p className="mx-auto mt-5 max-w-lg border-t border-antique-gold/15 pt-5 font-prose text-base leading-relaxed text-ivory-soft/85">
          {act.direction}
        </p>
      </header>
    </GentleReveal>
  );
}
