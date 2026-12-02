"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AtmosphereBackdrop } from "@/components/motion/primitives";
import { NovelNavigation } from "@/components/novel/NovelNavigation";
import { ReadingProgressBar } from "@/components/novel/ReadingProgressBar";
import { ACTS } from "@/content/book";
import type { ChapterPointer } from "@/content/types";

interface ReadingShellProps {
  children: ReactNode;
  currentActSlug?: string;
  currentChapterSlug?: string;
  contextLabel?: string;
  previous?: ChapterPointer | null;
  next?: ChapterPointer | null;
  showContextualRail?: boolean;
  showBottomBar?: boolean;
}

/**
 * Global mobile-first digital novel shell.
 * Combines atmospheric backdrop, top reading progress hairline, navigation,
 * optional desktop contextual outline rail, and generous colophon footer.
 */
export function ReadingShell({
  children,
  currentActSlug,
  currentChapterSlug,
  contextLabel,
  previous = null,
  next = null,
  showContextualRail = false,
  showBottomBar = true,
}: ReadingShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <AtmosphereBackdrop />
      <ReadingProgressBar />

      <NovelNavigation
        currentActSlug={currentActSlug}
        currentChapterSlug={currentChapterSlug}
        contextLabel={contextLabel}
        previous={previous}
        next={next}
        showBottomBar={showBottomBar}
      />

      <div className="flex-1">
        {showContextualRail ? (
          <div className="mx-auto w-full max-w-6xl lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:px-6">
            {/* Desktop Contextual Navigation Rail */}
            <aside
              aria-label="Chronicle contextual index"
              className="hidden lg:block lg:pt-10"
            >
              <div className="sticky top-24 rounded-sm border border-ivory/10 bg-ink-soft/55 p-5">
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-antique-gold">
                  Reading Folio
                </p>
                <nav aria-label="Chapter quick index" className="mt-4">
                  <ul className="space-y-4">
                    {ACTS.map((act) => {
                      const isAct = act.slug === currentActSlug;
                      return (
                        <li key={act.id}>
                          <Link
                            href={`/acts/${act.slug}`}
                            className={`flex min-h-[36px] items-center font-ui text-[11px] uppercase tracking-[0.16em] transition-colors ${
                              isAct
                                ? "text-antique-gold"
                                : "text-muted-text hover:text-ivory"
                            }`}
                          >
                            Act {act.romanNumeral} · {act.title}
                          </Link>
                          {act.chapters.length > 0 && (
                            <ul className="mt-1 space-y-1 border-l border-ivory/10 pl-3">
                              {act.chapters.map((chapter) => {
                                const isCurrent =
                                  isAct &&
                                  chapter.slug === currentChapterSlug;
                                return (
                                  <li key={chapter.slug}>
                                    <Link
                                      href={`/read/${act.slug}/${chapter.slug}`}
                                      aria-current={
                                        isCurrent ? "page" : undefined
                                      }
                                      className={`flex min-h-[36px] items-center py-1 font-prose text-sm leading-snug transition-colors ${
                                        isCurrent
                                          ? "font-medium text-parchment"
                                          : "text-muted-text hover:text-ivory"
                                      }`}
                                    >
                                      {chapter.romanNumeral}. {chapter.title}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            <main
              id="main-reading-content"
              tabIndex={-1}
              className="min-w-0 pb-24 outline-none md:pb-16"
            >
              {children}
            </main>
          </div>
        ) : (
          <main
            id="main-reading-content"
            tabIndex={-1}
            className="min-w-0 pb-24 outline-none md:pb-16"
          >
            {children}
          </main>
        )}
      </div>

      {/* Colophon Footer */}
      <footer className="border-t border-ivory/10 bg-ink-deep/65 px-5 pt-8 pb-24 text-center md:pb-10">
        <p className="font-display text-base italic text-parchment/85">
          The Last Promise of Two Warriors
        </p>
        <p className="mt-1.5 font-ui text-[11px] uppercase tracking-[0.2em] text-muted-text">
          Five-Act Manuscript Architecture · Awaiting Approved Chapters
        </p>
      </footer>
    </div>
  );
}
