import Link from "next/link";
import { GentleReveal } from "@/components/motion/primitives";
import { CinematicImage } from "@/components/novel/CinematicImage";
import type { ActMeta } from "@/content/types";

interface ActEndingProps {
  act: ActMeta;
  nextAct?: ActMeta;
  showIllustration?: boolean;
}

/**
 * Ceremonial Act-ending folio marking closure of an Act and inviting
 * passage into the next Act or back to the Chronicle Index.
 */
export function ActEnding({
  act,
  nextAct,
  showIllustration = true,
}: ActEndingProps) {
  return (
    <GentleReveal>
      <section
        aria-labelledby={`act-ending-${act.slug}`}
        className="mx-auto my-8 w-full max-w-4xl px-4 sm:my-12 sm:px-6"
      >
        <div className="relative overflow-hidden rounded-sm border border-antique-gold/35 bg-ink-soft px-5 py-8 text-center sm:px-10 sm:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-antique-gold/12"
          />

          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.26em] text-antique-gold">
            The End of Act {act.romanNumeral}
          </p>

          <h2
            id={`act-ending-${act.slug}`}
            className="mt-3 font-display text-2xl font-medium tracking-wide text-ivory sm:text-3xl"
          >
            {act.closingHeading ?? act.title}
          </h2>

          <p className="mx-auto mt-4 max-w-lg font-prose text-base leading-relaxed italic text-ivory-soft/90 sm:text-[1.0625rem]">
            {act.closingReflection}
          </p>

          {act.closingSummaryNote && (
            <p className="mt-4 font-ui text-[11px] uppercase tracking-[0.18em] text-rose">
              {act.closingSummaryNote}
            </p>
          )}

          {showIllustration && act.closingIllustration && (
            <div className="mt-7 text-left">
              <CinematicImage
                asset={act.closingIllustration}
                bleed="cinematic"
                className="!my-0"
              />
            </div>
          )}

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {nextAct ? (
              <Link
                href={`/acts/${nextAct.slug}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm border border-antique-gold/70 bg-crimson px-6 py-2.5 font-ui text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-crimson-bright active:bg-crimson-bright sm:w-auto"
              >
                {nextAct.manuscriptStatus === "awaiting-manuscript"
                  ? `Act ${nextAct.romanNumeral} (Awaiting Manuscript)`
                  : `Continue to Act ${nextAct.romanNumeral}`}
              </Link>
            ) : null}

            <Link
              href="/#chronicle-index"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm border border-ivory/20 bg-ink/60 px-6 py-2.5 font-ui text-sm font-medium tracking-wide text-parchment transition-colors hover:border-antique-gold/50 hover:bg-ink-elevated active:bg-ink-elevated sm:w-auto"
            >
              Return to Chronicle Index
            </Link>
          </div>
        </div>
      </section>
    </GentleReveal>
  );
}
