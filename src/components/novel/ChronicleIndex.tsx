"use client";

import Link from "next/link";
import { GentleReveal } from "@/components/motion/primitives";
import { useReaderPreferences } from "@/components/novel/ReaderPreferences";
import { ACTS, BOOK_META } from "@/content/book";

/**
 * Five-Act Chronicle Table of Contents.
 * Presents all five approved Acts, their broad story directions,
 * and chapter slots with persistent reading indicators.
 */
export function ChronicleIndex() {
  const { lastVisited, visitedChapters } = useReaderPreferences();

  return (
    <section
      id="chronicle-index"
      aria-labelledby="chronicle-index-heading"
      className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <GentleReveal>
        <div className="mb-8 text-center sm:mb-10">
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.26em] text-antique-gold">
            Chronicle Architecture
          </p>
          <h2
            id="chronicle-index-heading"
            className="mt-2 font-display text-3xl font-medium tracking-wide text-ivory sm:text-4xl"
          >
            Five Acts of the Chronicle
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-prose text-base leading-relaxed text-muted-text">
            {BOOK_META.chronicleNote}
          </p>
        </div>
      </GentleReveal>

      <div className="space-y-4">
        {ACTS.map((act) => {
          const isApproved = act.manuscriptStatus === "approved";
          const isDraft = act.manuscriptStatus === "draft";
          const draftedCount = act.chapters.filter(
            (c) => c.manuscriptStatus !== "awaiting-manuscript"
          ).length;

          return (
            <GentleReveal key={act.id}>
              <article className="rounded-sm border border-ivory/12 bg-ink-soft/75 p-5 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-ui text-xs font-medium uppercase tracking-[0.22em] text-antique-gold">
                        Act {act.romanNumeral}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-sm text-rose/80"
                      >
                        {act.japaneseMotif}
                      </span>
                      <span
                        className={`rounded-sm px-2 py-0.5 font-ui text-[10px] uppercase tracking-[0.14em] ${isApproved
                          ? "border border-antique-gold/45 bg-crimson/20 text-ivory"
                          : isDraft
                            ? "border border-antique-gold/35 bg-ink text-parchment"
                            : "border border-ivory/15 bg-ink/50 text-muted-text"
                          }`}
                      >
                        {isApproved
                          ? "Approved"
                          : isDraft
                            ? `Draft · ${draftedCount} ${draftedCount === 1 ? "Chapter" : "Chapters"}`
                            : "Awaiting Manuscript"}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-medium text-ivory sm:text-[1.75rem]">
                      <Link
                        href={`/acts/${act.slug}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {act.title}
                      </Link>
                    </h3>
                  </div>

                  <Link
                    href={`/acts/${act.slug}`}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-sm border border-ivory/15 px-4 py-2 font-ui text-xs font-medium uppercase tracking-[0.14em] text-parchment transition-colors hover:border-antique-gold/50 hover:bg-ink-elevated active:bg-ink-elevated"
                  >
                    Open Act {act.romanNumeral}
                  </Link>
                </div>

                <p className="mt-3 font-prose text-base leading-relaxed text-ivory-soft/85">
                  {act.direction}
                </p>

                {act.chapters.length > 0 && (
                  <ul className="mt-5 divide-y divide-ivory/10 border-t border-ivory/10">
                    {act.chapters.map((chapter) => {
                      const key = `${act.slug}/${chapter.slug}`;
                      const isLastRead =
                        lastVisited?.actSlug === act.slug &&
                        lastVisited?.chapterSlug === chapter.slug;
                      const isVisited = visitedChapters.includes(key);

                      return (
                        <li key={chapter.slug}>
                          <Link
                            href={`/read/${act.slug}/${chapter.slug}`}
                            className="group flex min-h-[54px] items-center justify-between gap-4 py-3 transition-colors hover:text-parchment"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-ui text-xs uppercase tracking-[0.16em] text-antique-gold">
                                  Chapter {chapter.romanNumeral}
                                </span>
                                {isLastRead ? (
                                  <span className="rounded-sm border border-antique-gold/40 bg-crimson/20 px-1.5 py-0.5 font-ui text-[9px] uppercase tracking-[0.14em] text-ivory">
                                    Last Opened
                                  </span>
                                ) : isVisited ? (
                                  <span className="font-ui text-[9px] uppercase tracking-[0.14em] text-muted-text">
                                    Opened
                                  </span>
                                ) : null}
                              </div>
                              <p className="font-display text-lg font-medium text-ivory group-hover:text-parchment sm:text-xl">
                                {chapter.title}
                              </p>
                              <p className="font-ui text-xs text-muted-text">
                                {chapter.subtitle}
                              </p>
                            </div>
                            <span className="shrink-0 font-ui text-xs uppercase tracking-[0.14em] text-rose group-hover:text-ivory">
                              Open →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            </GentleReveal>
          );
        })}
      </div>
    </section>
  );
}
