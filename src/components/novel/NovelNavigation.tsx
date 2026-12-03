"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CINEMA_EASE, MOTION_DURATION } from "@/components/motion/primitives";
import { useReadingProgress } from "@/components/motion/useReadingProgress";
import { useAtmosphericAudio } from "@/components/novel/AtmosphericAudioContext";
import { useReaderPreferences } from "@/components/novel/ReaderPreferences";
import { ACTS, BOOK_META } from "@/content/book";
import type { ChapterPointer } from "@/content/types";

interface NovelNavigationProps {
  currentActSlug?: string;
  currentChapterSlug?: string;
  contextLabel?: string;
  previous?: ChapterPointer | null;
  next?: ChapterPointer | null;
  showBottomBar?: boolean;
}

/**
 * Responsive literary navigation:
 * - Minimal top masthead (unsticks on short landscape phones)
 * - One-handed bottom thumb bar on mobile with cross-act awareness
 * - Accessible Contents & Typography Comfort drawer
 */
export function NovelNavigation({
  currentActSlug,
  currentChapterSlug,
  contextLabel,
  previous = null,
  next = null,
  showBottomBar = true,
}: NovelNavigationProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const progress = useReadingProgress("main-reading-content");
  const { textScale, setTextScale, lineRhythm, setLineRhythm, lastVisited } =
    useReaderPreferences();
  const {
    playbackStatus,
    muted,
    panelOpen: audioPanelOpen,
    setPanelOpen: setAudioPanelOpen,
  } = useAtmosphericAudio();

  const progressPercent = Math.round(progress * 100);
  const isAudioPlaying = playbackStatus === "playing" && !muted;

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Top Editorial Masthead — unsticks on short landscape phones so reading area stays generous */}
      <header className="pt-safe-top sticky top-0 z-30 border-b border-ivory/10 bg-ink/95 [@media(max-height:500px)]:static">
        <div className="mx-auto flex min-h-[52px] w-full max-w-6xl items-center justify-between gap-2 px-4 sm:min-h-[56px] sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 py-1 text-ivory transition-colors hover:text-parchment"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-crimson/70 bg-crimson/20 font-display text-xs text-ivory"
            >
              {BOOK_META.sealMark}
            </span>
            <span className="truncate font-display text-base font-medium tracking-wide sm:text-lg">
              {BOOK_META.title}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            {contextLabel && (
              <span className="hidden font-ui text-[11px] uppercase tracking-[0.18em] text-muted-text md:inline">
                {contextLabel}
              </span>
            )}
            <button
              type="button"
              onClick={() => setAudioPanelOpen(!audioPanelOpen)}
              aria-expanded={audioPanelOpen}
              aria-controls="atmospheric-audio-panel"
              aria-label={
                isAudioPlaying
                  ? "Sound playing — open audio controls"
                  : "Sound off — open audio controls"
              }
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border px-2.5 py-2 transition-colors md:hidden ${
                isAudioPlaying
                  ? "border-antique-gold/60 bg-crimson/25 text-antique-gold"
                  : "border-ivory/15 bg-ink-soft/80 text-muted-text hover:text-ivory"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M3.5 8.5V11.5H6.5L10.5 14.5V5.5L6.5 8.5H3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {isAudioPlaying ? (
                  <path
                    d="M13.5 7.5C14.3 8.2 14.75 9.05 14.75 10C14.75 10.95 14.3 11.8 13.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M13.5 8.25L16.5 11.75M16.5 8.25L13.5 11.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="chronicle-drawer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-ivory/15 bg-ink-soft/80 px-3.5 py-2 font-ui text-xs font-medium uppercase tracking-[0.14em] text-parchment transition-colors hover:border-antique-gold/50 hover:bg-ink-elevated active:bg-ink-elevated"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 text-antique-gold"
              >
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Contents</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile One-Handed Bottom Reading Bar */}
      {showBottomBar && (
        <nav
          aria-label="Mobile reading bar"
          className="pb-safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-ivory/12 bg-ink-deep/95 md:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 pt-2">
            {previous ? (
              <Link
                href={`/read/${previous.actSlug}/${previous.chapterSlug}`}
                aria-label={`Previous: Act ${previous.actRomanNumeral}, Chapter ${previous.chapterRomanNumeral}`}
                className="inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-sm border border-ivory/12 bg-ink-soft/80 px-3 font-ui text-xs font-medium tracking-wide text-parchment active:bg-ink-elevated"
              >
                {previous.crossesActBoundary
                  ? `← Act ${previous.actRomanNumeral}`
                  : "← Prev"}
              </Link>
            ) : (
              <Link
                href="/"
                aria-label="Return to cover"
                className="inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-sm border border-ivory/10 bg-ink-soft/40 px-3 font-ui text-xs font-medium tracking-wide text-muted-text active:bg-ink-elevated"
              >
                Cover
              </Link>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open contents. Reading progress ${progressPercent} percent`}
              className="flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center rounded-sm px-2 text-center active:bg-ink-soft"
            >
              <span className="max-w-full truncate font-ui text-[11px] font-medium uppercase tracking-[0.14em] text-ivory">
                {contextLabel ?? "Chronicle"}
              </span>
              <span className="font-ui text-[10px] tracking-[0.16em] text-antique-gold">
                {progressPercent}% Read
              </span>
            </button>

            {next ? (
              <Link
                href={`/read/${next.actSlug}/${next.chapterSlug}`}
                aria-label={`Next: Act ${next.actRomanNumeral}, Chapter ${next.chapterRomanNumeral}`}
                className="inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-sm border border-antique-gold/50 bg-crimson/85 px-3 font-ui text-xs font-medium tracking-wide text-ivory active:bg-crimson-bright"
              >
                {next.crossesActBoundary
                  ? `Act ${next.actRomanNumeral} →`
                  : "Next →"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-sm border border-ivory/15 bg-ink-soft/75 px-3 font-ui text-xs font-medium tracking-wide text-parchment active:bg-ink-elevated"
              >
                Index
              </button>
            )}
          </div>
        </nav>
      )}

      {/* Accessible Chronicle Contents & Reading Comfort Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="chronicle-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Chronicle Contents and Reading Options"
            className="fixed inset-0 z-50 flex justify-end"
          >
            {/* Backdrop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: MOTION_DURATION.nav }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-ink-deep/80"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "100%" }}
              transition={{ duration: 0.3, ease: CINEMA_EASE }}
              className="pb-safe-bottom pt-safe-top relative z-10 flex h-full w-full max-w-sm flex-col border-l border-antique-gold/25 bg-ink shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4">
                <div>
                  <p className="font-ui text-[10px] uppercase tracking-[0.22em] text-antique-gold">
                    Chronicle Index
                  </p>
                  <p className="font-display text-xl font-medium text-ivory">
                    Contents &amp; Type
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close contents drawer"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-ivory/15 bg-ink-soft font-ui text-sm text-ivory hover:border-antique-gold/50 active:bg-ink-elevated"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {/* Typography Preferences */}
                <div className="mb-6 space-y-4 rounded-sm border border-ivory/12 bg-ink-soft/80 p-4">
                  <div>
                    <p className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-muted-text">
                      Reading Text Size
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTextScale("standard")}
                        aria-pressed={textScale === "standard"}
                        className={`min-h-[44px] rounded-sm border px-3 py-2 font-ui text-xs font-medium tracking-wide transition-colors ${
                          textScale === "standard"
                            ? "border-antique-gold bg-crimson/35 text-ivory"
                            : "border-ivory/15 bg-ink text-muted-text hover:text-ivory"
                        }`}
                      >
                        Standard (18px)
                      </button>
                      <button
                        type="button"
                        onClick={() => setTextScale("large")}
                        aria-pressed={textScale === "large"}
                        className={`min-h-[44px] rounded-sm border px-3 py-2 font-ui text-xs font-medium tracking-wide transition-colors ${
                          textScale === "large"
                            ? "border-antique-gold bg-crimson/35 text-ivory"
                            : "border-ivory/15 bg-ink text-muted-text hover:text-ivory"
                        }`}
                      >
                        Large (20px)
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-muted-text">
                      Line Spacing
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setLineRhythm("relaxed")}
                        aria-pressed={lineRhythm === "relaxed"}
                        className={`min-h-[44px] rounded-sm border px-3 py-2 font-ui text-xs font-medium tracking-wide transition-colors ${
                          lineRhythm === "relaxed"
                            ? "border-antique-gold bg-crimson/35 text-ivory"
                            : "border-ivory/15 bg-ink text-muted-text hover:text-ivory"
                        }`}
                      >
                        Relaxed (1.8)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLineRhythm("airy")}
                        aria-pressed={lineRhythm === "airy"}
                        className={`min-h-[44px] rounded-sm border px-3 py-2 font-ui text-xs font-medium tracking-wide transition-colors ${
                          lineRhythm === "airy"
                            ? "border-antique-gold bg-crimson/35 text-ivory"
                            : "border-ivory/15 bg-ink text-muted-text hover:text-ivory"
                        }`}
                      >
                        Airy (1.9)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Resume / Cover Shortcuts */}
                <div className="mb-5 space-y-2">
                  <Link
                    href="/"
                    onClick={() => setDrawerOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-sm border border-ivory/12 bg-ink-soft/50 px-4 py-2.5 font-display text-lg text-parchment hover:border-antique-gold/45"
                  >
                    <span>Book Cover &amp; Five-Act Index</span>
                    <span className="font-ui text-xs text-antique-gold">→</span>
                  </Link>

                  {lastVisited && (
                    <Link
                      href={`/read/${lastVisited.actSlug}/${lastVisited.chapterSlug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-sm border border-antique-gold/30 bg-crimson/15 px-4 py-2 font-ui text-xs tracking-wide text-ivory hover:border-antique-gold/60"
                    >
                      <span>
                        Resume: Act {lastVisited.actRomanNumeral} · Ch{" "}
                        {lastVisited.chapterRomanNumeral}
                      </span>
                      <span className="text-antique-gold">→</span>
                    </Link>
                  )}
                </div>

                {/* Five Acts Outline */}
                <nav aria-label="Acts and chapters">
                  <ul className="space-y-5">
                    {ACTS.map((act) => {
                      const isCurrentAct = act.slug === currentActSlug;
                      return (
                        <li
                          key={act.id}
                          className="border-b border-ivory/10 pb-4 last:border-b-0"
                        >
                          <Link
                            href={`/acts/${act.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="flex min-h-[44px] flex-col justify-center py-1"
                          >
                            <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-antique-gold">
                              Act {act.romanNumeral} · {act.japaneseMotif}
                            </span>
                            <span
                              className={`font-display text-lg font-medium ${
                                isCurrentAct ? "text-parchment" : "text-ivory"
                              }`}
                            >
                              {act.title}
                            </span>
                          </Link>

                          {act.chapters.length > 0 && (
                            <ul className="mt-2 space-y-1.5 border-l border-antique-gold/25 pl-3">
                              {act.chapters.map((chapter) => {
                                const isCurrent =
                                  isCurrentAct &&
                                  chapter.slug === currentChapterSlug;
                                return (
                                  <li key={chapter.slug}>
                                    <Link
                                      href={`/read/${act.slug}/${chapter.slug}`}
                                      onClick={() => setDrawerOpen(false)}
                                      aria-current={
                                        isCurrent ? "page" : undefined
                                      }
                                      className={`flex min-h-[44px] items-center justify-between rounded-sm px-3 py-2 font-prose text-sm transition-colors ${
                                        isCurrent
                                          ? "border border-antique-gold/40 bg-crimson/25 text-ivory"
                                          : "text-muted-text hover:bg-ink-soft hover:text-ivory"
                                      }`}
                                    >
                                      <span>
                                        {chapter.romanNumeral}. {chapter.title}
                                      </span>
                                      <span className="font-ui text-[10px] uppercase tracking-wider text-antique-gold">
                                        {chapter.manuscriptStatus === "awaiting-manuscript"
                                          ? "Slot"
                                          : `${chapter.readingMinutes ?? 4}m`}
                                      </span>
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
