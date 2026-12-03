"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CINEMA_EASE, TitleReveal } from "@/components/motion/primitives";
import { CinematicImage } from "@/components/novel/CinematicImage";
import { BOOK_META } from "@/content/book";
import type { ActMeta, ChapterData } from "@/content/types";

interface ChapterOpeningProps {
  act: ActMeta;
  chapter: ChapterData;
  asHeadingLevel?: "h1" | "h2";
  manuscriptTargetId?: string;
}

/**
 * Cinematic chapter opening experience:
 * dark atmospheric screen -> novel title -> act title -> chapter title ->
 * short epigraph -> cinematic opening illustration -> "Begin Reading" / "Skip".
 * Never blocks reading or forces a wait; supports prefers-reduced-motion.
 */
export function ChapterOpening({
  act,
  chapter,
  asHeadingLevel = "h1",
  manuscriptTargetId = "chapter-manuscript-body",
}: ChapterOpeningProps) {
  const prefersReduced = useReducedMotion();
  const HeadingTag = asHeadingLevel;
  const isDraft = chapter.manuscriptStatus === "draft";
  const isApproved = chapter.manuscriptStatus === "approved";

  const scrollToManuscript = () => {
    const target = document.getElementById(manuscriptTargetId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      aria-label={`Chapter ${chapter.romanNumeral} Opening`}
      className="relative overflow-hidden border-b border-ivory/10 bg-ink-deep/85 pt-6 pb-10 sm:pt-10 sm:pb-14"
    >
      {/* Subtle atmospheric mist gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 15%, rgba(72, 92, 128, 0.13), transparent 72%), radial-gradient(ellipse 70% 45% at 50% 95%, rgba(16, 19, 29, 0.9), transparent 75%)",
        }}
      />

      {/* Restrained drifting leaf/mist accent (hidden under reduced motion) */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: [0, 0.45, 0], y: 70, x: 18 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-12 right-[14%] hidden h-2 w-3.5 rounded-full bg-rose/50 sm:block"
        />
      )}

      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-6">
        {/* 1 & 2. Novel title subtly revealed */}
        <TitleReveal delay={0.02}>
          <p className="font-ui text-[10px] font-medium uppercase tracking-[0.28em] text-muted-text">
            {BOOK_META.title}
          </p>
        </TitleReveal>

        {/* 3. Act title */}
        <TitleReveal delay={0.08}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
            <span>
              Act {act.romanNumeral} · {act.title}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-sm text-rose/85"
            >
              {act.japaneseMotif}
            </span>
          </div>
        </TitleReveal>

        {/* 4. Chapter number & title */}
        <TitleReveal delay={0.14}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-ui text-xs uppercase tracking-[0.24em] text-rose">
              Chapter {chapter.romanNumeral}
            </span>
            {chapter.readingMinutes && (
              <span className="font-ui text-[11px] uppercase tracking-[0.16em] text-muted-text">
                · {chapter.readingMinutes} min read
              </span>
            )}
            <span
              className={`rounded-sm px-2 py-0.5 font-ui text-[10px] uppercase tracking-[0.14em] ${
                isApproved
                  ? "border border-antique-gold/50 bg-crimson/20 text-ivory"
                  : isDraft
                    ? "border border-antique-gold/35 bg-ink-soft text-parchment"
                    : "border border-ivory/15 bg-ink-soft text-muted-text"
              }`}
            >
              {isApproved
                ? "Approved"
                : isDraft
                  ? "Draft Manuscript"
                  : "Awaiting Manuscript"}
            </span>
          </div>

          <HeadingTag className="mx-auto mt-3 max-w-2xl font-display text-[2.1rem] leading-[1.12] font-medium tracking-[0.015em] text-ivory sm:text-[2.85rem]">
            {chapter.title}
          </HeadingTag>

          {chapter.locationAndTime && (
            <p className="mt-3 font-ui text-xs uppercase tracking-[0.16em] text-muted-text">
              {chapter.locationAndTime}
            </p>
          )}
        </TitleReveal>

        {/* 5. Short literary epigraph */}
        {chapter.epigraph && (
          <TitleReveal delay={0.2}>
            <blockquote className="mx-auto mt-6 max-w-xl border-y border-antique-gold/20 py-4 font-prose text-base leading-relaxed italic text-ivory-soft/90 sm:text-[1.0625rem]">
              “{chapter.epigraph.quote}”
              {chapter.epigraph.attribution && (
                <footer className="mt-2 font-ui text-[11px] not-italic uppercase tracking-[0.18em] text-muted-text">
                  — {chapter.epigraph.attribution}
                </footer>
              )}
            </blockquote>
          </TitleReveal>
        )}

        {/* 6. Cinematic opening illustration */}
        {chapter.openingIllustration && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: CINEMA_EASE }}
            className="mt-7 text-left"
          >
            <CinematicImage
              asset={chapter.openingIllustration}
              bleed="cinematic"
              priority
              className="!my-0"
            />
          </motion.div>
        )}

        {/* 7. Clear "Begin Reading" + Skip interaction */}
        <TitleReveal delay={0.28}>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={scrollToManuscript}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm border border-antique-gold/70 bg-crimson px-7 py-2.5 font-ui text-sm font-medium tracking-[0.08em] text-ivory transition-colors hover:bg-crimson-bright active:bg-crimson-bright sm:w-auto"
            >
              Begin Reading
            </button>
            <a
              href={`#${manuscriptTargetId}`}
              className="inline-flex min-h-[44px] items-center justify-center px-4 py-2 font-ui text-xs uppercase tracking-[0.16em] text-muted-text underline-offset-4 hover:text-parchment hover:underline"
            >
              Skip to Prose ↓
            </a>
          </div>
        </TitleReveal>
      </div>
    </section>
  );
}
