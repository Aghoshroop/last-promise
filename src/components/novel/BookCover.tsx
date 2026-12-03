"use client";

import Image from "next/image";
import Link from "next/link";
import { TitleReveal } from "@/components/motion/primitives";
import { useReaderPreferences } from "@/components/novel/ReaderPreferences";
import type { BookMeta } from "@/content/types";

interface BookCoverProps {
  book: BookMeta;
  startHref: string;
  indexAnchorHref?: string;
}

/**
 * Literary cover frontispiece for "The Last Promise of Two Warriors".
 * Displays persistent resume cue if the reader has previously visited a chapter.
 */
export function BookCover({
  book,
  startHref,
  indexAnchorHref = "#chronicle-index",
}: BookCoverProps) {
  const { lastVisited } = useReaderPreferences();

  const resumeHref = lastVisited
    ? `/read/${lastVisited.actSlug}/${lastVisited.chapterSlug}`
    : startHref;

  return (
    <section
      aria-labelledby="book-cover-title"
      className="relative mx-auto w-full max-w-5xl px-4 pt-6 pb-12 sm:px-6 md:py-14 lg:py-20"
    >
      <div className="relative overflow-hidden rounded-sm border border-antique-gold/25 bg-ink-soft/75 px-5 py-8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        {/* Subtle inner hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-antique-gold/12 sm:inset-3.5"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
          {/* Typography & Action Column */}
          <div className="order-2 flex flex-col items-center text-center md:order-1 md:col-span-7 md:items-start md:text-left">
            <TitleReveal delay={0.02}>
              <div className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-crimson/70 bg-crimson/20 font-display text-sm text-ivory"
                >
                  {book.sealMark}
                </span>
                <span className="font-ui text-[11px] font-medium uppercase tracking-[0.2em] text-antique-gold">
                  {book.editionLabel}
                </span>
              </div>
            </TitleReveal>

            <TitleReveal delay={0.08}>
              <h1
                id="book-cover-title"
                className="font-display text-[2.15rem] leading-[1.1] font-medium tracking-[0.015em] text-ivory sm:text-5xl lg:text-[3.4rem]"
              >
                {book.title}
              </h1>
            </TitleReveal>

            <TitleReveal delay={0.14}>
              <p className="mt-3 font-display text-lg italic tracking-wide text-rose sm:text-xl">
                {book.subtitle}
              </p>
            </TitleReveal>

            <div
              aria-hidden="true"
              className="my-6 flex w-full max-w-[14rem] items-center gap-3 md:max-w-[16rem]"
            >
              <span className="h-px flex-1 bg-antique-gold/35" />
              <span className="h-1.5 w-1.5 rotate-45 bg-crimson-bright" />
              <span className="h-px flex-1 bg-antique-gold/35" />
            </div>

            <TitleReveal delay={0.2}>
              <p className="max-w-lg font-prose text-base leading-relaxed text-ivory-soft/90 sm:text-[1.0625rem]">
                {book.coverNote}
              </p>
            </TitleReveal>

            <TitleReveal delay={0.26} className="mt-8 w-full sm:w-auto">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href={resumeHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-antique-gold/75 bg-crimson px-7 py-3 font-ui text-sm font-medium tracking-[0.08em] text-ivory transition-colors hover:bg-crimson-bright active:bg-crimson-bright sm:w-auto"
                >
                  {lastVisited
                    ? `Resume Act ${lastVisited.actRomanNumeral} · Ch ${lastVisited.chapterRomanNumeral}`
                    : "Begin Act I · Chapter I"}
                </Link>
                <a
                  href={indexAnchorHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-ivory/20 bg-ink/55 px-6 py-3 font-ui text-sm font-medium tracking-[0.06em] text-parchment transition-colors hover:border-antique-gold/50 hover:bg-ink-elevated active:bg-ink-elevated sm:w-auto"
                >
                  Five-Act Index
                </a>
              </div>
            </TitleReveal>
          </div>

          {/* Frontispiece Plate Column */}
          <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[300px] md:order-2 md:col-span-5 md:max-w-none">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-antique-gold/30 bg-ink-deep shadow-xl">
              <Image
                src={book.coverIllustration.src}
                alt={book.coverIllustration.alt}
                fill
                priority
                sizes="(max-width: 767px) 280px, 380px"
                className="object-cover"
                style={{
                  objectPosition: book.coverIllustration.focalPoint ?? "50% 34%",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(10,12,19,0.55)]"
              />
            </div>
            <p className="mt-2.5 text-center font-ui text-[11px] tracking-[0.14em] text-muted-text uppercase">
              {book.coverIllustration.plateNumber}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
