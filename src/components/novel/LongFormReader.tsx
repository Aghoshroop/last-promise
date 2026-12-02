import { GentleReveal } from "@/components/motion/primitives";
import { CinematicImage } from "@/components/novel/CinematicImage";
import type { LineRhythm, TextScale } from "@/components/novel/ReaderPreferences";
import type { StorySection } from "@/content/types";

interface LongFormReaderProps {
  sections: StorySection[];
  textScale?: TextScale;
  lineRhythm?: LineRhythm;
}

/**
 * Long-form literary reading engine.
 * Renders prose blocks, spoken dialogue, scene breaks, epigraphs,
 * archival parchment fragments, and column/cinematic illustrations.
 */
export function LongFormReader({
  sections,
  textScale = "standard",
  lineRhythm = "relaxed",
}: LongFormReaderProps) {
  return (
    <div className="w-full space-y-6">
      {sections.map((section) => {
        switch (section.type) {
          case "prose":
            return (
              <div
                key={section.id}
                data-text-scale={textScale}
                data-line-rhythm={lineRhythm}
                className="prose-literary mx-auto w-full max-w-[var(--reading-measure)] space-y-6 px-5 sm:px-6"
              >
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.id}-p-${index}`}
                    className={
                      section.dropCap && index === 0 ? "prose-drop-cap" : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            );

          case "dialogue":
            return (
              <div
                key={section.id}
                data-text-scale={textScale}
                data-line-rhythm={lineRhythm}
                className="prose-literary mx-auto my-8 w-full max-w-[var(--reading-measure)] px-5 sm:px-6"
              >
                <div className="space-y-4 border-l border-antique-gold/30 pl-4 sm:pl-6">
                  {section.exchanges.map((exchange, index) => (
                    <div key={`${section.id}-d-${index}`} className="space-y-1">
                      {(exchange.speaker || exchange.direction) && (
                        <div className="flex flex-wrap items-baseline gap-x-2.5">
                          {exchange.speaker && (
                            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-antique-gold">
                              {exchange.speaker}
                            </span>
                          )}
                          {exchange.direction && (
                            <span className="font-prose text-sm italic text-rose/90">
                              ({exchange.direction})
                            </span>
                          )}
                        </div>
                      )}
                      <p className="text-ivory">“{exchange.line}”</p>
                    </div>
                  ))}
                </div>
              </div>
            );

          case "scene-break":
            return (
              <div
                key={section.id}
                role="separator"
                aria-label={section.label ?? "Scene break"}
                className="mx-auto my-10 flex w-full max-w-[var(--reading-measure)] items-center justify-center gap-4 px-5 sm:my-12"
              >
                <span className="h-px w-12 bg-antique-gold/25" />
                <span
                  aria-hidden="true"
                  className="font-display text-sm tracking-[0.3em] text-rose"
                >
                  {section.motif === "seal"
                    ? "◆"
                    : section.motif === "rule"
                      ? "—"
                      : "❖"}
                </span>
                <span className="h-px w-12 bg-antique-gold/25" />
              </div>
            );

          case "epigraph":
            return (
              <GentleReveal key={section.id}>
                <blockquote className="mx-auto my-9 w-full max-w-[var(--reading-measure)] px-5 sm:my-11 sm:px-6">
                  <div className="border-y border-antique-gold/20 py-5 text-center">
                    <p className="font-display text-xl leading-relaxed italic text-parchment sm:text-2xl">
                      “{section.quote}”
                    </p>
                    {section.attribution && (
                      <footer className="mt-2.5 font-ui text-[11px] uppercase tracking-[0.2em] text-muted-text">
                        — {section.attribution}
                      </footer>
                    )}
                  </div>
                </blockquote>
              </GentleReveal>
            );

          case "parchment-note":
            return (
              <GentleReveal key={section.id}>
                <aside
                  aria-label={section.heading}
                  className="mx-auto my-10 w-full max-w-[var(--reading-measure)] px-4 sm:my-12 sm:px-6"
                >
                  <div className="parchment-folio relative rounded-sm px-5 py-6 sm:px-8 sm:py-8">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-crimson/20 pb-3">
                      <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
                        {section.heading}
                      </span>
                      {section.sealLabel && (
                        <span className="inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-parchment-muted">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-crimson font-display text-[11px] text-ivory"
                          >
                            印
                          </span>
                          {section.sealLabel}
                        </span>
                      )}
                    </div>
                    <div className="space-y-4 font-prose text-[1.0625rem] leading-[1.78] text-parchment-ink sm:text-[1.125rem]">
                      {section.lines.map((line, index) => (
                        <p key={`${section.id}-l-${index}`}>{line}</p>
                      ))}
                    </div>
                  </div>
                </aside>
              </GentleReveal>
            );

          case "illustration":
            return (
              <CinematicImage
                key={section.id}
                asset={section.asset}
                bleed={section.bleed ?? "column"}
              />
            );
        }
      })}
    </div>
  );
}
