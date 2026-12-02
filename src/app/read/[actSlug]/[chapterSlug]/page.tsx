import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ChapterArticle } from "@/components/novel/ChapterArticle";
import { ReaderLoadingState } from "@/components/novel/ReaderStates";
import { ReadingShell } from "@/components/novel/ReadingShell";
import {
  getActBySlug,
  getAdjacentActs,
  getAdjacentChapters,
  getAllChapterStaticParams,
  getChapterBySlugs,
  LEGACY_CHAPTER_ALIASES,
} from "@/content/navigation";

export function generateStaticParams() {
  return getAllChapterStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ actSlug: string; chapterSlug: string }>;
}): Promise<Metadata> {
  const { actSlug, chapterSlug } = await params;
  const act = getActBySlug(actSlug);
  const chapter = getChapterBySlugs(actSlug, chapterSlug);

  if (!act || !chapter) {
    return { title: "Chapter Not Found" };
  }

  return {
    title: `Act ${act.romanNumeral}, Chapter ${chapter.romanNumeral}: ${chapter.title}`,
    description: chapter.subtitle,
  };
}

async function ChapterFolioContent({
  params,
}: {
  params: Promise<{ actSlug: string; chapterSlug: string }>;
}) {
  const { actSlug, chapterSlug } = await params;

  const legacyTarget = LEGACY_CHAPTER_ALIASES[`${actSlug}/${chapterSlug}`];
  if (legacyTarget) {
    redirect(legacyTarget);
  }

  const act = getActBySlug(actSlug);
  const chapter = getChapterBySlugs(actSlug, chapterSlug);

  if (!act || !chapter) {
    notFound();
  }

  const { nextAct } = getAdjacentActs(act.slug);
  const { previous, next } = getAdjacentChapters(actSlug, chapterSlug);

  return (
    <ReadingShell
      currentActSlug={act.slug}
      currentChapterSlug={chapter.slug}
      contextLabel={`Act ${act.romanNumeral} · Ch ${chapter.romanNumeral}`}
      previous={previous}
      next={next}
      showContextualRail={true}
    >
      <ChapterArticle
        act={act}
        nextAct={nextAct ?? undefined}
        chapter={chapter}
        previous={previous}
        next={next}
        headingLevel="h1"
        showPager={true}
        showActEnding={Boolean(chapter.isFinalInAct)}
      />
    </ReadingShell>
  );
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ actSlug: string; chapterSlug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <ReadingShell showBottomBar={false}>
          <ReaderLoadingState label="Opening chapter folio…" />
        </ReadingShell>
      }
    >
      <ChapterFolioContent params={params} />
    </Suspense>
  );
}
