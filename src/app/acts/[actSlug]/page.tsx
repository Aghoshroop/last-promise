import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ActEnding } from "@/components/novel/ActEnding";
import { ActIntroduction } from "@/components/novel/ActIntroduction";
import { ReaderLoadingState } from "@/components/novel/ReaderStates";
import { ReadingShell } from "@/components/novel/ReadingShell";
import {
  getActBySlug,
  getAdjacentActs,
  getAllActStaticParams,
} from "@/content/navigation";

export function generateStaticParams() {
  return getAllActStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ actSlug: string }>;
}): Promise<Metadata> {
  const { actSlug } = await params;
  const act = getActBySlug(actSlug);
  if (!act) {
    return { title: "Act Not Found" };
  }
  return {
    title: `Act ${act.romanNumeral}: ${act.title}`,
    description: act.direction,
  };
}

async function ActFolioContent({
  params,
}: {
  params: Promise<{ actSlug: string }>;
}) {
  const { actSlug } = await params;
  const act = getActBySlug(actSlug);

  if (!act) {
    notFound();
  }

  const { previousAct, nextAct } = getAdjacentActs(act.slug);

  const firstChapterInAct = act.chapters[0];
  const nextPointer = firstChapterInAct
    ? {
        actSlug: act.slug,
        actNumber: act.number,
        actRomanNumeral: act.romanNumeral,
        actTitle: act.title,
        chapterSlug: firstChapterInAct.slug,
        chapterNumber: firstChapterInAct.number,
        chapterRomanNumeral: firstChapterInAct.romanNumeral,
        chapterTitle: firstChapterInAct.title,
        manuscriptStatus: firstChapterInAct.manuscriptStatus,
        crossesActBoundary: false,
      }
    : null;

  const prevActLastChapter =
    previousAct && previousAct.chapters.length > 0
      ? previousAct.chapters[previousAct.chapters.length - 1]
      : null;

  const previousPointer =
    previousAct && prevActLastChapter
      ? {
          actSlug: previousAct.slug,
          actNumber: previousAct.number,
          actRomanNumeral: previousAct.romanNumeral,
          actTitle: previousAct.title,
          chapterSlug: prevActLastChapter.slug,
          chapterNumber: prevActLastChapter.number,
          chapterRomanNumeral: prevActLastChapter.romanNumeral,
          chapterTitle: prevActLastChapter.title,
          manuscriptStatus: prevActLastChapter.manuscriptStatus,
          crossesActBoundary: true,
        }
      : null;

  return (
    <ReadingShell
      currentActSlug={act.slug}
      contextLabel={`Act ${act.romanNumeral}`}
      previous={previousPointer}
      next={nextPointer}
      showContextualRail={true}
    >
      <ActIntroduction act={act} asHeadingLevel="h1" />

      <section
        aria-label={`Chapters in Act ${act.romanNumeral}`}
        className="mx-auto w-full max-w-[var(--reading-measure)] px-5 pb-10 sm:px-6"
      >
        {act.chapters.length > 0 ? (
          <div className="space-y-3">
            <h2 className="font-ui text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
              Chapters in Act {act.romanNumeral}
            </h2>
            <ul className="divide-y divide-ivory/12 rounded-sm border border-ivory/12 bg-ink-soft/75">
              {act.chapters.map((chapter) => (
                <li key={chapter.slug}>
                  <Link
                    href={`/read/${act.slug}/${chapter.slug}`}
                    className="group flex min-h-[60px] items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-ink-elevated active:bg-ink-elevated"
                  >
                    <div className="min-w-0">
                      <span className="font-ui text-[11px] uppercase tracking-[0.18em] text-antique-gold">
                        Chapter {chapter.romanNumeral}
                        {chapter.readingMinutes
                          ? ` · ${chapter.readingMinutes} min`
                          : " · Awaiting Manuscript"}
                      </span>
                      <p className="mt-0.5 font-display text-xl font-medium text-ivory group-hover:text-parchment">
                        {chapter.title}
                      </p>
                      <p className="mt-0.5 font-ui text-xs text-muted-text">
                        {chapter.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-ui text-xs uppercase tracking-[0.16em] text-rose group-hover:text-ivory">
                      Open →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-sm border border-ivory/12 bg-ink-soft/60 p-6 text-center">
            <p className="font-display text-xl italic text-parchment">
              Awaiting Approved Chapters
            </p>
            <p className="mt-2 font-prose text-base text-muted-text">
              Chapters for Act {act.romanNumeral} will appear here once authored
              and approved.
            </p>
          </div>
        )}
      </section>

      <ActEnding act={act} nextAct={nextAct ?? undefined} />
    </ReadingShell>
  );
}

export default function ActPage({
  params,
}: {
  params: Promise<{ actSlug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <ReadingShell showBottomBar={false}>
          <ReaderLoadingState label="Opening Act folio…" />
        </ReadingShell>
      }
    >
      <ActFolioContent params={params} />
    </Suspense>
  );
}
